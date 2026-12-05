<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="{{ app()->getLocale() == 'ar' ? 'rtl' : 'ltr' }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Store') }} - @yield('title', 'Welcome')</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Cairo', sans-serif;
            min-height: 100vh;
            background: linear-gradient(135deg, #F6F0E6 0%, #EFE7DA 55%, #EADCC4 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            color: #3D3632;
        }

        .auth-container {
            width: 100%;
            max-width: 1000px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #ffffff;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 25px 80px -12px rgba(38, 34, 32, 0.25);
            animation: slideUp 0.34s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .auth-banner {
            background: linear-gradient(145deg, #262220 0%, #3D3632 100%);
            padding: 60px 40px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .auth-banner::before {
            content: '';
            position: absolute;
            width: 300px;
            height: 300px;
            background: radial-gradient(circle, rgba(181, 80, 47, 0.28) 0%, transparent 70%);
            border-radius: 50%;
            top: -100px;
            inset-inline-end: -100px;
        }

        .auth-banner::after {
            content: '';
            position: absolute;
            width: 200px;
            height: 200px;
            background: radial-gradient(circle, rgba(217, 185, 140, 0.22) 0%, transparent 70%);
            border-radius: 50%;
            bottom: -50px;
            inset-inline-start: -50px;
        }

        .auth-banner h1 {
            color: #ffffff;
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 16px;
            position: relative;
            z-index: 1;
        }

        .auth-banner p {
            color: rgba(255, 255, 255, 0.8);
            font-size: 1.1rem;
            line-height: 1.6;
            max-width: 320px;
            position: relative;
            z-index: 1;
        }

        .auth-banner .logo-icon {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #B5502F 0%, #8A3A20 100%);
            border: 1px solid #D9B98C;
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 32px;
            position: relative;
            z-index: 1;
        }

        .auth-banner .logo-icon svg {
            width: 48px;
            height: 48px;
            fill: #ffffff;
        }

        .auth-form-section {
            padding: 60px 50px;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .auth-form-header {
            margin-bottom: 32px;
        }

        .auth-form-header h2 {
            font-size: 1.875rem;
            font-weight: 700;
            color: #262220;
            margin-bottom: 8px;
        }

        .auth-form-header p {
            color: #6E655F;
            font-size: 0.9375rem;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            color: #3D3632;
            font-weight: 600;
            margin-bottom: 8px;
            font-size: 0.875rem;
        }

        .form-control {
            width: 100%;
            padding: 14px 16px;
            border: 2px solid #E3D7C5;
            border-radius: 12px;
            font-family: inherit;
            font-size: 1rem;
            transition: border-color 0.25s ease, background-color 0.25s ease;
            background: #FAF6EE;
            color: #262220;
        }

        .form-control:focus {
            outline: none;
            border-color: #B5502F;
            background: #ffffff;
            box-shadow: 0 0 0 4px rgba(181, 80, 47, 0.12);
        }

        .form-control::placeholder {
            color: #9E938B;
        }

        .form-control.is-invalid {
            border-color: #ef4444;
        }

        .invalid-feedback {
            color: #ef4444;
            font-size: 0.8125rem;
            margin-top: 6px;
            display: block;
        }

        .form-check {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 24px;
        }

        .form-check input[type="checkbox"] {
            width: 18px;
            height: 18px;
            accent-color: #B5502F;
            cursor: pointer;
        }

        .form-check label {
            color: #6E655F;
            font-size: 0.875rem;
            cursor: pointer;
        }

        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            padding: 14px 28px;
            border: none;
            border-radius: 12px;
            font-family: inherit;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.25s ease, opacity 0.25s ease;
            text-decoration: none;
        }

        .btn-primary {
            background: linear-gradient(135deg, #B5502F 0%, #8A3A20 100%);
            color: #ffffff;
            width: 100%;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px -5px rgba(181, 80, 47, 0.45);
        }

        .btn-primary:active {
            transform: translateY(0);
        }

        .auth-footer {
            margin-top: 24px;
            text-align: center;
        }

        .auth-footer p {
            color: #6E655F;
            font-size: 0.9375rem;
        }

        .auth-footer a {
            color: #B5502F;
            text-decoration: none;
            font-weight: 600;
            transition: color 0.3s ease;
        }

        .auth-footer a:hover {
            color: #8A3A20;
        }

        .forgot-password {
            text-align: end;
            margin-bottom: 24px;
        }

        .forgot-password a {
            color: #B5502F;
            font-size: 0.875rem;
            text-decoration: none;
            transition: color 0.3s ease;
        }

        .forgot-password a:hover {
            color: #8A3A20;
        }

        .social-divider {
            display: flex;
            align-items: center;
            margin: 24px 0;
        }

        .social-divider::before,
        .social-divider::after {
            content: '';
            flex: 1;
            height: 1px;
            background: #E3D7C5;
        }

        .social-divider span {
            padding: 0 16px;
            color: #9E938B;
            font-size: 0.875rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
            .auth-container {
                grid-template-columns: 1fr;
                max-width: 450px;
            }

            .auth-banner {
                display: none;
            }

            .auth-form-section {
                padding: 40px 30px;
            }
        }

        /* Alert Messages */
        .alert {
            padding: 14px 18px;
            border-radius: 10px;
            margin-bottom: 20px;
            display: flex;
            align-items: flex-start;
            gap: 12px;
        }

        .alert-danger {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
            color: #dc2626;
        }

        .alert-success {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.2);
            color: #059669;
        }

        .password-wrapper {
            position: relative;
        }

        .password-toggle {
            position: absolute;
            inset-inline-end: 16px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            color: #9E938B;
            cursor: pointer;
            padding: 0;
        }

        .password-toggle:hover {
            color: #B5502F;
        }

        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
    </style>
</head>
<body>
    @yield('content')
</body>
</html>
