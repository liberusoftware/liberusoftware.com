@php
    $siteSettingsPayload = [];
    try {
        $settings = app(\App\Settings\SiteSettings::class);
        $siteSettingsPayload = array_filter([
            'site_phone' => $settings->site_phone ?? null,
            'site_address' => $settings->site_address ?? null,
            'whatsapp_url' => $settings->whatsapp_url ?? null,
            'youtube_url' => $settings->youtube_url ?? null,
            'facebook_url' => $settings->facebook_url ?? null,
            'instagram_url' => $settings->instagram_url ?? null,
            'twitter_url' => $settings->twitter_url ?? null,
            'linkedin_url' => $settings->linkedin_url ?? null,
            'github_url' => $settings->github_url ?? null,
        ], fn ($value) => is_string($value) && trim($value) !== '');
    } catch (\Throwable) {
        $siteSettingsPayload = [];
    }

    $pageTitle = $pageTitle ?? 'Liberu Software | Open-Source Product Catalogue & Technical Directory';
    $metaDescription = $metaDescription ?? 'Open-source software ecosystem by Liberu Group Ltd. Explore 16 modular products across Laravel Filament, headless Laravel API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.';
    $ogTitle = $ogTitle ?? $pageTitle;
    $ogDescription = $ogDescription ?? $metaDescription;
    $emblemUrl = asset('images/website/liberu-emblem.jpg');

    $organizationSchema = [
        '@context' => 'https://schema.org',
        '@type' => 'Organization',
        'name' => 'Liberu Software',
        'url' => url('/'),
        'logo' => $emblemUrl,
        'sameAs' => [
            $siteSettingsPayload['github_url'] ?? 'https://www.github.com/liberusoftware',
            $siteSettingsPayload['linkedin_url'] ?? 'https://www.linkedin.com/company/liberugroup',
            $siteSettingsPayload['twitter_url'] ?? 'https://www.x.com/liberusoftware',
            $siteSettingsPayload['youtube_url'] ?? 'https://www.youtube.com/@liberusoftware',
            $siteSettingsPayload['facebook_url'] ?? 'https://www.facebook.com/liberusoftware',
            $siteSettingsPayload['instagram_url'] ?? 'https://www.instagram.com/liberusoftware',
        ],
        'parentOrganization' => [
            '@type' => 'Organization',
            'name' => 'Liberu Group Ltd',
            'url' => 'https://liberugroup.com',
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => '15 Commercial Road',
                'addressLocality' => 'Swindon',
                'addressRegion' => 'Wiltshire',
                'postalCode' => 'SN1 5NF',
                'addressCountry' => 'GB',
            ],
            'telephone' => '+441793200950',
        ],
    ];
@endphp
<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="dark scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="csrf-token" content="{{ csrf_token() }}" />
    <meta name="robots" content="index, follow" />
    <title>{{ $pageTitle }}</title>
    <meta name="description" content="{{ $metaDescription }}" />
    <link rel="canonical" href="{{ url()->current() }}" />

    <meta property="og:title" content="{{ $ogTitle }}" />
    <meta property="og:description" content="{{ $ogDescription }}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Liberu Software" />
    <meta property="og:url" content="{{ url()->current() }}" />
    <meta property="og:image" content="{{ $emblemUrl }}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="{{ $ogTitle }}" />
    <meta name="twitter:description" content="{{ $ogDescription }}" />
    <meta name="twitter:image" content="{{ $emblemUrl }}" />

    <meta name="theme-color" content="#101923" />
    <link rel="icon" type="image/jpeg" href="{{ $emblemUrl }}" />
    <link rel="apple-touch-icon" href="{{ $emblemUrl }}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />

    <script type="application/ld+json">{!! json_encode($organizationSchema, JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) !!}</script>

    @if(!empty($siteSettingsPayload))
    <script>
      window.__LIBERU_SITE_SETTINGS__ = @json($siteSettingsPayload);
    </script>
    @endif

    @viteReactRefresh
    @vite(['resources/css/website.css', 'resources/js/website/main.tsx'])
  </head>
  <body class="bg-[#101923] text-[#F5F4EF] font-sans antialiased selection:bg-[#91A8FF]/30 selection:text-white">
    <div id="root"></div>
  </body>
</html>
