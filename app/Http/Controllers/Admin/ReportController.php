<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Repositories\AnalyticsRepository;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    public function __construct(
        protected AnalyticsRepository $analyticsRepo
    ) {}

    public function index(Request $request): View
    {
        $period = $request->get('period', 'month');
        if (! in_array($period, ['today', 'week', 'month', 'year', 'all'])) {
            $period = 'month';
        }

        $reports = $this->analyticsRepo->getComprehensiveReports($period);

        return view('admin.reports.index', compact('reports', 'period'));
    }

    public function exportCsv(Request $request): StreamedResponse
    {
        $period = $request->get('period', 'month');
        if (! in_array($period, ['today', 'week', 'month', 'year', 'all'], true)) {
            $period = 'month';
        }

        $reports = $this->analyticsRepo->getComprehensiveReports($period);
        $filename = 'sadeem-report-'.$period.'-'.now()->format('Y-m-d').'.csv';

        return response()->streamDownload(function () use ($reports, $period): void {
            $handle = fopen('php://output', 'w');
            // UTF-8 BOM for proper Arabic display in Excel
            fwrite($handle, "\xEF\xBB\xBF");

            fputcsv($handle, ['تقرير المبيعات والأداء', $period, now()->format('Y-m-d H:i')]);
            fputcsv($handle, []);
            fputcsv($handle, ['المؤشر', 'القيمة']);
            fputcsv($handle, ['إجمالي الإيرادات (ج.م)', $reports['summary']['total_revenue'] ?? 0]);
            fputcsv($handle, ['عدد الطلبات', $reports['summary']['total_orders'] ?? 0]);
            fputcsv($handle, ['متوسط قيمة الطلب (ج.م)', $reports['summary']['avg_order_value'] ?? 0]);
            fputcsv($handle, []);

            if (! empty($reports['branches'])) {
                fputcsv($handle, ['الفرع', 'عدد الطلبات', 'الإيرادات (ج.م)']);
                foreach ($reports['branches'] as $branch) {
                    fputcsv($handle, [
                        $branch['name'] ?? ($branch->name ?? ''),
                        $branch['orders_count'] ?? ($branch->orders_count ?? 0),
                        $branch['revenue'] ?? ($branch->revenue ?? 0),
                    ]);
                }
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }
}
