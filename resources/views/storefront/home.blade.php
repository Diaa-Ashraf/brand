@extends('layouts.storefront')

@section('title', settings('site_name', 'حورس للأزياء') . ' | الأناقة اليومية والملابس العصرية')
@section('meta_description', 'اكتشف تشكيلة حورس للأزياء: ملابس رجالي، حريمي، أطفال، وإكسسوارات بخامات فاخرة ومقاسات دقيقة.')

@section('content')
    @isset($sectionsHtml)
        {!! $sectionsHtml !!}
    @else
        @include('storefront.partials.home-sections')
    @endisset
@endsection
