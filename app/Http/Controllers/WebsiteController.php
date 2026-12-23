<?php

namespace App\Http\Controllers;

use Illuminate\Http\Response;
use Illuminate\View\View;

class WebsiteController extends Controller
{
    private const PRODUCT_SLUGS = [
        'accounting',
        'automation',
        'billing',
        'boilerplate',
        'browser-game',
        'cms',
        'control-panel',
        'crm',
        'ecommerce',
        'enterprise-sap',
        'genealogy',
        'liberu-platform',
        'maintenance',
        'music-daw',
        'real-estate',
        'social-network',
    ];

    public function home(): View
    {
        return view('website', [
            'pageTitle' => 'Liberu Software | Open-Source Product Catalogue & Technical Directory',
            'metaDescription' => 'Open-source software ecosystem by Liberu Group Ltd. Explore 16 modular products across Laravel Filament, headless Laravel API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.',
        ]);
    }

    public function products(): View
    {
        return view('website', [
            'pageTitle' => 'Product Catalogue & Technology Matrix | Liberu Software',
            'metaDescription' => 'Browse all 16 open-source software products and compare all 10 verified technology implementations across Laravel Filament, Headless API, Inertia, Next.js, Nuxt, React Native, Flutter, and Dart.',
        ]);
    }

    public function product(string $slug): View
    {
        return view('website', [
            'pageTitle' => ucwords(str_replace('-', ' ', $slug)) . ' | Liberu Software',
            'metaDescription' => 'Explore verified GitHub implementations, capabilities, and documentation for Liberu Software products.',
        ]);
    }

    public function documentation(): View
    {
        return view('website', [
            'pageTitle' => 'Central Documentation Directory | Liberu Software',
            'metaDescription' => 'Verified technical documentation, scope specifications, API modules, presentation guides, and user manuals from github.com/liberusoftware/documentation.',
        ]);
    }

    public function about(): View
    {
        return view('website', [
            'pageTitle' => 'About Liberu Software | Liberu Group Ltd',
            'metaDescription' => 'Learn about Liberu Software, the non-profit open-source engineering initiative of Liberu Group Ltd headquartered in Swindon, United Kingdom.',
        ]);
    }

    public function privacy(): View
    {
        return view('website', [
            'pageTitle' => 'Privacy Policy | Liberu Software',
            'metaDescription' => 'Privacy notice and UK GDPR data protection commitments for Liberu Software and Liberu Group Ltd.',
        ]);
    }

    public function cookies(): View
    {
        return view('website', [
            'pageTitle' => 'Cookie Policy | Liberu Software',
            'metaDescription' => 'Cookie usage, strictly necessary storage, and privacy preference controls for Liberu Software.',
        ]);
    }

    public function terms(): View
    {
        return view('website', [
            'pageTitle' => 'Terms & Conditions | Liberu Software',
            'metaDescription' => 'Website terms of use, MIT open-source repository licensing, and Liberu Group SLA terms.',
        ]);
    }

    public function refund(): View
    {
        return view('website', [
            'pageTitle' => 'Refund & Commercial Terms Policy | Liberu Software',
            'metaDescription' => 'Licensing transparency for free MIT open-source repositories and commercial service agreements delivered by Liberu Group Ltd.',
        ]);
    }

    public function sitemap(): Response
    {
        $baseUrl = rtrim(url('/'), '/');
        $today = now()->toDateString();

        $staticRoutes = [
            '/',
            '/products',
            '/documentation',
            '/about',
            '/contact',
            '/privacy-policy',
            '/cookies',
            '/terms',
            '/refund-policy',
        ];

        $allRoutes = array_merge(
            $staticRoutes,
            array_map(fn (string $slug) => "/products/{$slug}", self::PRODUCT_SLUGS)
        );

        $lines = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ];

        foreach ($allRoutes as $route) {
            $changefreq = in_array($route, ['/', '/products'], true) ? 'weekly' : 'monthly';
            $loc = htmlspecialchars("{$baseUrl}{$route}", ENT_XML1 | ENT_QUOTES, 'UTF-8');
            $lines[] = "  <url><loc>{$loc}</loc><lastmod>{$today}</lastmod><changefreq>{$changefreq}</changefreq></url>";
        }

        $lines[] = '</urlset>';

        return response(implode("\n", $lines), 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }

    public function health(): \Illuminate\Http\JsonResponse
    {
        return response()->json([
            'ok' => true,
            'service' => 'liberu-software',
            'productsCount' => count(self::PRODUCT_SLUGS),
            'timestamp' => now()->toIso8601String(),
        ]);
    }
}
