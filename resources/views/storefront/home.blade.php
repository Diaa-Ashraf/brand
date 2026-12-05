@extends('layouts.storefront')

@section('title', settings('site_name', 'سَديم للأزياء') . ' | الأناقة اليومية والملابس العصرية')
@section('meta_description', 'اكتشف تشكيلة سَديم للأزياء: ملابس رجالي، حريمي، أطفال، وإكسسوارات بخامات طبيعية فاخرة ومقاسات دقيقة.')

@section('content')
    @isset($sectionsHtml)
        {!! $sectionsHtml !!}
    @else
        @include('storefront.partials.home-sections')
    @endisset
@endsection
