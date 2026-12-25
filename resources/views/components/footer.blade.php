@php
    try {
        $siteSettings = app(\App\Settings\SiteSettings::class);
    } catch (\Throwable) {
        $siteSettings = null;
    }
    $whatsappUrl = ($siteSettings?->whatsapp_url ?: 'https://wa.me/441793200950');
    $githubUrl = ($siteSettings?->github_url ?: 'https://www.github.com/liberusoftware');
    $linkedinUrl = ($siteSettings?->linkedin_url ?: 'https://www.linkedin.com/company/liberugroup');
    $twitterUrl = ($siteSettings?->twitter_url ?: 'https://www.x.com/liberusoftware');
    $youtubeUrl = ($siteSettings?->youtube_url ?: 'https://www.youtube.com/@liberusoftware');
    $facebookUrl = ($siteSettings?->facebook_url ?: 'https://www.facebook.com/liberusoftware');
    $instagramUrl = ($siteSettings?->instagram_url ?: 'https://www.instagram.com/liberusoftware');
    $siteAddress = ($siteSettings?->site_address ?: '15 Commercial Road, Swindon, Wiltshire, United Kingdom SN1 5NF');
    $sitePhone = ($siteSettings?->site_phone ?: '+44 1793 200 950');
@endphp
<footer class="relative w-full border-t border-[rgba(170,181,194,0.18)] bg-[#0c131b] text-[#AAB5C2]">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div class="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

            {{-- Brand column --}}
            <div class="space-y-4">
                <a href="{{ url('/') }}" class="group inline-flex items-center gap-3" aria-label="Liberu Software home">
                    <span class="relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#0b121a] ring-1 ring-[rgba(170,181,194,0.28)]">
                        <img src="{{ asset('images/website/liberu-emblem.jpg') }}" alt="Liberu Software official emblem" class="h-full w-full object-cover" />
                    </span>
                    <span class="text-base font-bold tracking-tight text-white transition-colors group-hover:text-[#91A8FF]">
                        Liberu Software
                    </span>
                </a>
                <p class="text-xs leading-relaxed text-[#AAB5C2]">
                    Non-Profit Open-Source Software Initiative within Liberu Group Ltd. Open-source ERP, commerce, community, and modular developer platforms across 10 technology tracks.
                </p>
                <p class="text-xs leading-relaxed text-[#AAB5C2]">{{ $siteAddress }}</p>
            </div>

            {{-- Liberu Group column --}}
            <div>
                <h2 class="mb-4 font-mono text-xs font-medium text-[#91A8FF]">Liberu Group</h2>
                <ul class="space-y-2.5 text-xs text-[#AAB5C2]">
                    <li><a href="https://liberusoftware.com" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Liberu Software</a></li>
                    <li><a href="https://liberuhosting.com" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Liberu Hosting</a></li>
                    <li><a href="https://liberuservices.com" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Liberu Services</a></li>
                    <li><a href="https://liberugroup.com" target="_blank" rel="noopener noreferrer" class="hover:text-white transition-colors">Liberu Group</a></li>
                </ul>
            </div>

            {{-- Documentation & Legal column --}}
            <div>
                <h2 class="mb-4 font-mono text-xs font-medium text-[#91A8FF]">Documentation &amp; Legal</h2>
                <ul class="space-y-2.5 text-xs text-[#AAB5C2]">
                    <li><a href="{{ url('/products') }}" class="hover:text-white transition-colors">All 16 Products</a></li>
                    <li><a href="{{ url('/documentation') }}" class="hover:text-white transition-colors">Central Documentation Hub</a></li>
                    <li><a href="{{ url('/about') }}" class="hover:text-white transition-colors">About Liberu Software</a></li>
                    <li><a href="{{ url('/contact') }}" class="hover:text-white transition-colors">Engineering Enquiry Desk</a></li>
                    <li><a href="{{ url('/privacy-policy') }}" class="hover:text-[#91A8FF] transition-colors">Privacy Policy</a></li>
                    <li><a href="{{ url('/cookies') }}" class="hover:text-[#91A8FF] transition-colors">Cookie Policy</a></li>
                    <li><a href="{{ url('/terms') }}" class="hover:text-[#91A8FF] transition-colors">Terms &amp; Conditions</a></li>
                    <li><a href="{{ url('/refund-policy') }}" class="hover:text-[#91A8FF] transition-colors">Refund &amp; Commercial Policy</a></li>
                </ul>
            </div>

            {{-- Official Channels column --}}
            <div>
                <h2 class="mb-4 font-mono text-xs font-medium text-[#91A8FF]">Official Channels</h2>
                <ul class="space-y-2.5 text-xs text-[#AAB5C2]">
                    <li><a href="tel:{{ preg_replace('/[^+\d]/', '', $sitePhone) }}" class="text-[#F5F4EF]/90 hover:text-[#91A8FF] transition-colors">{{ $sitePhone }}</a></li>
                    <li><a href="mailto:sales@liberu.co.uk" class="text-[#F5F4EF]/90 hover:text-[#91A8FF] transition-colors">Sales: sales@liberu.co.uk</a></li>
                    <li><a href="mailto:support@liberu.co.uk" class="text-[#F5F4EF]/90 hover:text-[#91A8FF] transition-colors">Support: support@liberu.co.uk</a></li>
                    <li><a href="mailto:info@liberugroup.com" class="text-[#F5F4EF]/90 hover:text-[#91A8FF] transition-colors">Group: info@liberugroup.com</a></li>
                </ul>
                <div class="mt-4 flex flex-wrap items-center gap-3 text-xs">
                    <a href="{{ $githubUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">GitHub</a>
                    <a href="{{ $linkedinUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">LinkedIn</a>
                    <a href="{{ $twitterUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">X</a>
                    <a href="{{ $youtubeUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">YouTube</a>
                    <a href="{{ $facebookUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">Facebook</a>
                    <a href="{{ $instagramUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">Instagram</a>
                    <a href="{{ $whatsappUrl }}" target="_blank" rel="noopener noreferrer" class="hover:text-[#91A8FF] transition-colors">WhatsApp</a>
                </div>
            </div>

        </div>

        <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[rgba(170,181,194,0.14)] pt-7 text-xs text-[#AAB5C2] md:flex-row">
            <p class="text-center md:text-left">
                © {{ now()->year }} Liberu Group Ltd. Registered in England &amp; Wales. Open-source initiative dedicated to software independence.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-3">
                <a href="{{ url('/privacy-policy') }}" class="hover:text-white transition-colors">Privacy</a>
                <span aria-hidden="true">·</span>
                <a href="{{ url('/cookies') }}" class="hover:text-white transition-colors">Cookies</a>
                <span aria-hidden="true">·</span>
                <a href="{{ url('/terms') }}" class="hover:text-white transition-colors">Terms</a>
                <span aria-hidden="true">·</span>
                <a href="{{ url('/refund-policy') }}" class="hover:text-white transition-colors">Refund Policy</a>
            </div>
        </div>

    </div>
</footer>
