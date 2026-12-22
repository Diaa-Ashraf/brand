<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Branch;
use App\Models\JobApplication;
use App\Support\CacheVersion;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class JobApplicationService
{
    public function getActiveBranches(): Collection
    {
        return CacheVersion::remember('branches', 'careers_active', [], 1800, static function (): Collection {
            return Branch::select(['id', 'name'])
                ->where('is_active', true)
                ->orderBy('sort_order', 'asc')
                ->get();
        });
    }

    /**
     * @return list<array{title: string, department: string, type: string, description: string}>
     */
    public function getOpenPositions(): array
    {
        return [[
            'title' => 'طلبات توظيف عامة',
            'department' => 'الأزياء والمبيعات وخدمة العملاء',
            'type' => 'تسجيل اهتمام',
            'description' => 'أرسل خبراتك في مجال المبيعات وتنسيق الأزياء أو التسويق الإلكتروني. سنتواصل عند توفر فرصة مناسبة.',
        ]];
    }

    /**
     * Get paginated job applications with optional status and branch filtering.
     */
    public function paginate(?string $status = null, ?int $branchId = null, int $perPage = 15): LengthAwarePaginator
    {
        $query = JobApplication::select([
            'id',
            'name',
            'phone',
            'email',
            'branch_id',
            'position',
            'cv_file',
            'status',
            'created_at',
        ])
            ->with(['branch' => function ($q) {
                $q->select('id', 'name');
            }]);

        if ($status && in_array($status, ['pending', 'reviewed', 'accepted', 'rejected'])) {
            $query->where('status', $status);
        }

        if ($branchId) {
            $query->where('branch_id', $branchId);
        }

        return $query->latest('id')->paginate($perPage)->withQueryString();
    }

    /**
     * Find job application by ID or fail.
     */
    public function find(int $id): JobApplication
    {
        return JobApplication::select([
            'id',
            'name',
            'phone',
            'email',
            'branch_id',
            'position',
            'cv_file',
            'message',
            'status',
            'created_at',
        ])
            ->with(['branch' => function ($q) {
                $q->select('id', 'name', 'address');
            }])
            ->findOrFail($id);
    }

    /**
     * Update application review status.
     */
    public function updateStatus(JobApplication $application, string $status): JobApplication
    {
        if (! in_array($status, ['pending', 'reviewed', 'accepted', 'rejected'])) {
            throw new \InvalidArgumentException('حالة الطلب غير صالحة.');
        }

        $application->update(['status' => $status]);

        return $application->fresh();
    }

    /**
     * Delete application and its CV file.
     */
    public function delete(JobApplication $application): bool
    {
        return DB::transaction(function () use ($application) {
            if ($application->cv_file && Storage::disk('public')->exists($application->cv_file)) {
                Storage::disk('public')->delete($application->cv_file);
            }

            \App\Models\AdminNotification::where('type', 'job')
                ->where('link', 'like', '%/job-applications/'.$application->id)
                ->delete();

            return (bool) $application->delete();
        });
    }

    /**
     * Download or stream the CV file.
     */
    public function downloadCv(JobApplication $application): StreamedResponse
    {
        if (! $application->cv_file || ! Storage::disk('public')->exists($application->cv_file)) {
            abort(404, 'ملف السيرة الذاتية غير موجود.');
        }

        return Storage::disk('public')->download(
            $application->cv_file,
            'CV_'.preg_replace('/\s+/', '_', $application->name).'.'.pathinfo($application->cv_file, PATHINFO_EXTENSION)
        );
    }

    /**
     * Create a new job application and store its CV.
     */
    public function create(array $data, $cvFile): JobApplication
    {
        return DB::transaction(function () use ($data, $cvFile) {
            $cvPath = $cvFile->store('cvs', 'public');

            $application = JobApplication::create([
                'name' => trim($data['name']),
                'phone' => trim($data['phone']),
                'email' => ! empty($data['email']) ? strtolower(trim($data['email'])) : null,
                'branch_id' => ! empty($data['branch_id']) ? (int) $data['branch_id'] : null,
                'position' => trim($data['position']),
                'cv_file' => $cvPath,
                'message' => $data['message'] ?? null,
                'status' => 'pending',
            ]);

            try {
                \App\Models\AdminNotification::createForJobApplication($application);
            } catch (\Throwable $e) {
                // Ignore notification error
            }

            return $application;
        });
    }
}
