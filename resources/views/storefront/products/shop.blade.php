@extends('layouts.storefront')

@section('title', 'تسوق الأزياء | ' . settings('site_name', 'سَديم للأزياء'))

@section('content')
    @isset($shopContentHtml)
        {!! $shopContentHtml !!}
    @else
        @include('storefront.partials.shop-content')
    @endisset
@endsection
