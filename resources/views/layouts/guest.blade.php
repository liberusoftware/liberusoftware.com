<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="dark scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="robots" content="index, follow">

    {{-- Page title --}}
    <title>@yield('page_title', config('app.name', 'Liberu Software')) | Liberu Software</title>

    {{-- Primary meta description --}}
    <meta name="description" content="@yield('meta_description', 'Open-source software ecosystem by Liberu Group Ltd. Explore 16 modular products across Laravel Filament, headless Laravel API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.')">
    <meta name="keywords" content="@yield('meta_keywords', 'Liberu Software, Liberu Group, open-source ERP, Laravel Filament, headless Laravel API, modular software')">
    <meta name="author" content="Liberu Group Ltd">

    {{-- Canonical URL --}}
    <link rel="canonical" href="{{ url()->current() }}">

    {{-- Favicon --}}
    <link rel="icon" type="image/jpeg" href="{{ asset('images/website/liberu-emblem.jpg') }}">
    <link rel="apple-touch-icon" href="{{ asset('images/website/liberu-emblem.jpg') }}">
    <meta name="theme-color" content="#101923">

    {{-- Open Graph --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Liberu Software">
    <meta property="og:title" content="@yield('og_title', 'Liberu Software | Open-Source Product Catalogue & Technical Directory')">
    <meta property="og:description" content="@yield('og_description', 'Explore 16 open-source software products with multi-technology implementations, verified GitHub repositories, and central technical documentation.')">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ asset('images/website/liberu-emblem.jpg') }}">
    <meta property="og:locale" content="en_GB">

    {{-- Twitter / X Card --}}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@liberusoftware">
    <meta name="twitter:title" content="@yield('og_title', 'Liberu Software | Open-Source Software Ecosystem')">
    <meta name="twitter:description" content="@yield('og_description', '16 modular open-source software products across 10 technology tracks by Liberu Group Ltd.')">
    <meta name="twitter:image" content="{{ asset('images/website/liberu-emblem.jpg') }}">

    {{-- Fonts --}}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">

    @vite('resources/css/app.css')

    {{-- Additional head content --}}
    @yield('head')
</head>
<body class="antialiased bg-[#101923] text-[#F5F4EF] selection:bg-[#91A8FF]/30 selection:text-white" style="font-family: 'Manrope', system-ui, -apple-system, sans-serif;">

    {{-- Site Navigation matching redesigned Midnight Ink header --}}
    <header class="sticky top-0 z-40 border-b border-[rgba(170,181,194,0.18)] bg-[#101923]/95 backdrop-blur-md">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="flex h-16 items-center justify-between gap-8">

                {{-- Brand --}}
                <a href="{{ url('/') }}" class="group flex shrink-0 items-center gap-3 whitespace-nowrap text-[#F5F4EF]" aria-label="Liberu Software home">
                    <span class="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0b121a] ring-1 ring-[rgba(170,181,194,0.28)] transition-colors group-hover:ring-[#91A8FF]/70">
                        <img src="{{ asset('images/website/liberu-emblem.jpg') }}" alt="Liberu Software official emblem" class="h-full w-full object-cover">
                    </span>
                    <span class="text-[15px] font-bold tracking-tight text-white transition-colors group-hover:text-[#91A8FF]">
                        Liberu Software
                    </span>
                </a>

                {{-- Primary navigation --}}
                <nav class="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
                    <a href="{{ url('/products') }}"
                       class="text-sm font-medium transition-colors {{ request()->is('products*') ? 'text-[#91A8FF]' : 'text-[#AAB5C2] hover:text-white' }}">
                        Products
                    </a>
                    <a href="{{ url('/documentation') }}"
                       class="text-sm font-medium transition-colors {{ request()->is('documentation') ? 'text-[#91A8FF]' : 'text-[#AAB5C2] hover:text-white' }}">
                        Documentation
                    </a>
                    <a href="{{ url('/about') }}"
                       class="text-sm font-medium transition-colors {{ request()->is('about') ? 'text-[#91A8FF]' : 'text-[#AAB5C2] hover:text-white' }}">
                        About
                    </a>
                    <a href="{{ url('/contact') }}"
                       class="text-sm font-medium transition-colors {{ request()->is('contact') ? 'text-[#91A8FF]' : 'text-[#AAB5C2] hover:text-white' }}">
                        Contact
                    </a>
                </nav>

                {{-- Right side actions --}}
                <div class="flex items-center gap-3">
                    <a href="{{ url('/products') }}"
                       class="hidden lg:inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#F5F4EF] px-4 py-2 text-sm font-semibold text-[#101923] transition-colors hover:bg-[#91A8FF]">
                        Explore Catalogue
                    </a>

                    {{-- Mobile menu button --}}
                    <button type="button" id="mobile-menu-btn"
                            class="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[rgba(170,181,194,0.22)] bg-[#14202d] text-[#F5F4EF] transition-colors hover:border-[#91A8FF]"
                            aria-controls="mobile-menu" aria-expanded="false">
                        <span class="sr-only">Open main menu</span>
                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>
            </div>

            {{-- Mobile menu --}}
            <div id="mobile-menu" class="hidden lg:hidden border-t border-[rgba(170,181,194,0.18)] py-4">
                <nav class="flex flex-col gap-1" aria-label="Mobile navigation">
                    <a href="{{ url('/') }}" class="rounded-[9px] px-3 py-2.5 text-sm font-medium {{ request()->is('/') ? 'bg-[#91A8FF]/15 text-[#91A8FF]' : 'text-[#F5F4EF] hover:bg-[#182433]' }}">Home</a>
                    <a href="{{ url('/products') }}" class="rounded-[9px] px-3 py-2.5 text-sm font-medium {{ request()->is('products*') ? 'bg-[#91A8FF]/15 text-[#91A8FF]' : 'text-[#F5F4EF] hover:bg-[#182433]' }}">Products</a>
                    <a href="{{ url('/documentation') }}" class="rounded-[9px] px-3 py-2.5 text-sm font-medium {{ request()->is('documentation') ? 'bg-[#91A8FF]/15 text-[#91A8FF]' : 'text-[#F5F4EF] hover:bg-[#182433]' }}">Documentation</a>
                    <a href="{{ url('/about') }}" class="rounded-[9px] px-3 py-2.5 text-sm font-medium {{ request()->is('about') ? 'bg-[#91A8FF]/15 text-[#91A8FF]' : 'text-[#F5F4EF] hover:bg-[#182433]' }}">About</a>
                    <a href="{{ url('/contact') }}" class="rounded-[9px] px-3 py-2.5 text-sm font-medium {{ request()->is('contact') ? 'bg-[#91A8FF]/15 text-[#91A8FF]' : 'text-[#F5F4EF] hover:bg-[#182433]' }}">Contact</a>
                </nav>
            </div>
        </div>
    </header>

    <main class="w-full flex-1 min-h-[70vh] flex flex-col items-center">
        @yield('content')
        {{ $slot ?? '' }}
    </main>

    @include('components.footer')

    {{-- Mobile menu toggle --}}
    <script>
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        btn?.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('hidden') === false;
            btn.setAttribute('aria-expanded', isOpen);
        });
    </script>
</body>
</html>
