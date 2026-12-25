import React from 'react';
import { ArrowRight, Code2, ExternalLink, ShieldCheck } from 'lucide-react';
import { ECOSYSTEM_STATS, STANDALONE_PACKAGES } from '../data/catalog';
import { ORGANIZATION } from '../data/organization';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  DivisionAvatarGroup,
  EditorialImage,
  NumberPopIn,
} from '../components/Interactions';
import { Reveal, TextReveal } from '../components/Reveal';
import { GoIcon, RustIcon } from '../components/TechIcons';
import { EcosystemMarquee } from '../components/TechnologyMarquee';
import { Link, useDocumentMeta } from '../lib/router';

const ABOUT_STUDIO_IMAGE = '/images/website/liberu-about-studio.jpg';

export function AboutPage() {
  useDocumentMeta(
    'About Liberu Software | Liberu Group Ltd',
    'Learn about Liberu Software, the non-profit open-source engineering initiative of Liberu Group Ltd headquartered in Swindon, United Kingdom.'
  );

  return (
    <div className="bg-transparent">
      {/* Midnight Ink Asymmetric Editorial Hero */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'About' }]} className="mb-10" />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-[#91A8FF]">Organisation &amp; Governance</p>
              <TextReveal
                as="h1"
                className="optical-title mt-3 text-3xl font-bold text-white sm:text-5xl"
              >
                Open-Source Software Engineered Under Liberu Group Ltd
              </TextReveal>
              <p className="prose-measure mt-5 text-base leading-relaxed text-[#AAB5C2]">
                Liberu Software is the non-profit open-source software division of{' '}
                <span className="font-semibold text-white">{ORGANIZATION.legalEntity}</span> (
                {ORGANIZATION.registration}), operating from Swindon, Wiltshire, United Kingdom. Our
                mandate is to build durable, MIT-licensed alternatives to proprietary enterprise
                software without SaaS vendor lock-in.
              </p>

              <div className="mt-8 border-t border-[rgba(170,181,194,0.18)] pt-6">
                <DivisionAvatarGroup surface="dark" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={ABOUT_STUDIO_IMAGE}
                alt="Architectural engineering studio environment representing Liberu Software and Liberu Group Ltd in the United Kingdom"
                aspectClass="aspect-[16/10]"
                caption="Liberu Group Ltd · Swindon, Wiltshire, United Kingdom"
                priority
                parallax
              />
            </div>
          </div>
        </div>
      </section>

      {/* Porcelain Contrast Band: Engineering Philosophy & Corporate Registry */}
      <section className="border-y border-[#101923]/12 bg-[#F5F4EF] py-16 text-[#101923] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-mono text-xs text-[oklch(0.45_0.165_264)]">
                  Engineering Mandate
                </p>
                <h2 className="optical-heading mt-2 text-2xl font-bold text-[#101923] sm:text-3xl">
                  Engineering Philosophy
                </h2>
              </div>

              <p className="prose-measure text-base leading-relaxed text-[#283746]">
                Enterprise applications fail organisations when core business records—general
                ledgers, customer pipelines, property listings, or family archives—are trapped
                behind opaque proprietary schemas and escalating per-seat subscriptions.
              </p>
              <p className="prose-measure text-base leading-relaxed text-[#283746]">
                We solve this by maintaining thin, structured host repositories that compose shared
                domain modules across PHP 8.5, Laravel 13, Filament 5, and Livewire 4, paired
                cleanly with headless Sanctum APIs, decoupled TypeScript and Dart clients, and Go
                and Rust services where compiled concurrency or memory-safe native compute is
                required.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                <Reveal>
                  <div className="hover-lift group h-full rounded-[12px] border border-[#101923]/12 bg-white p-6 hover:border-[#101923]/30">
                    <Code2
                      className="h-5 w-5 text-[oklch(0.45_0.165_264)] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3.5 text-base font-bold text-[#101923]">
                      Multi-Stack Continuity
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#283746]">
                      All {ECOSYSTEM_STATS.totalProducts} products share consistent architecture
                      across {ECOSYSTEM_STATS.totalTechnologyTracks} technology tracks, simplifying
                      team onboarding across repositories.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.08}>
                  <div className="hover-lift group h-full rounded-[12px] border border-[#101923]/12 bg-white p-6 hover:border-[#101923]/30">
                    <ShieldCheck
                      className="h-5 w-5 text-[oklch(0.45_0.165_264)] transition-transform duration-150 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3.5 text-base font-bold text-[#101923]">
                      Auditability &amp; Honesty
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#283746]">
                      We document actual implementation maturity transparently—distinguishing
                      production suites from foundation hosts and early-stage skeletons.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.14} className="sm:col-span-2">
                  <div className="hover-lift group rounded-[12px] border border-[#101923]/14 bg-[#101923] p-6 text-[#F5F4EF]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[rgba(170,181,194,0.2)] bg-[#14202d] text-[#91A8FF]">
                          <GoIcon className="h-4 w-4" />
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[rgba(170,181,194,0.2)] bg-[#14202d] text-[#91A8FF]">
                          <RustIcon className="h-4 w-4" />
                        </span>
                        <h3 className="text-base font-bold text-white">
                          Systems Engineering with Go &amp; Rust
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-[#91A8FF]">
                        Concurrency · Memory Safety · WASM
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#AAB5C2]">
                      For high-concurrency network services, infrastructure daemons, CLI tooling,
                      and low-latency compute engines, Liberu Software pairs Go&apos;s lightweight
                      goroutine runtime and single-binary deployment model with Rust&apos;s
                      compile-time memory safety, zero-cost abstractions, and WebAssembly support.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[14px] border border-[#101923]/14 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-3 border-b border-[#101923]/10 pb-5">
                  <BrandLogo size="sm" surface="light" />
                  <div>
                    <p className="font-mono text-[11px] text-[oklch(0.45_0.165_264)]">
                      Corporate Registry
                    </p>
                    <h2 className="text-base font-bold text-[#101923]">
                      {ORGANIZATION.legalEntity}
                    </h2>
                  </div>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] text-[#283746]/75">Jurisdiction</dt>
                    <dd className="mt-0.5 font-medium text-[#101923]">
                      {ORGANIZATION.registration}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] text-[#283746]/75">Headquarters</dt>
                    <dd className="mt-0.5 text-[#283746]">{ORGANIZATION.headquarters}</dd>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-t border-[#101923]/10 pt-4">
                    <div>
                      <dt className="font-mono text-[11px] text-[#283746]/75">Core Products</dt>
                      <dd className="mt-1 text-2xl font-bold text-[#101923]">
                        <NumberPopIn value={ECOSYSTEM_STATS.totalProducts} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#283746]/75">
                        Technology Tracks
                      </dt>
                      <dd className="mt-1 text-2xl font-bold text-[#101923]">
                        <NumberPopIn value={ECOSYSTEM_STATS.totalTechnologyTracks} delay={0.06} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#283746]/75">Live Project Repos</dt>
                      <dd className="mt-1 text-2xl font-bold text-[oklch(0.45_0.165_264)]">
                        <NumberPopIn value={ECOSYSTEM_STATS.liveProjectRepos} delay={0.12} />
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] text-[#283746]/75">
                        Standalone Libraries
                      </dt>
                      <dd className="mt-1 text-2xl font-bold text-[#101923]">
                        <NumberPopIn value={STANDALONE_PACKAGES.length} delay={0.18} />
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#101923]/10 pt-5">
                  <Link
                    to="/products"
                    className="hover-btn group inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] bg-[#101923] px-4 py-2 text-xs font-semibold text-[#F5F4EF] hover:bg-[#283746]"
                  >
                    <span>Browse Catalogue</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#91A8FF] transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/contact"
                    className="hover-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-[#101923]/20 px-4 py-2 text-xs font-semibold text-[#101923] hover:border-[#101923]"
                  >
                    <span>Contact Team</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Midnight Ink Band: Liberu Group Operating Divisions */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[#91A8FF]">Group Architecture</p>
            <h2 className="optical-heading mt-2 text-2xl font-bold text-white sm:text-3xl">
              Liberu Group Operating Divisions
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C2]">
              Four coordinated divisions uniting open-source engineering, infrastructure hosting,
              and technical consultancy.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ORGANIZATION.groupDivisions.map((division, idx) => (
              <Reveal key={division.domain} delay={idx * 0.05}>
                <a
                  href={division.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-lift group flex h-full flex-col justify-between rounded-[12px] border border-[rgba(170,181,194,0.18)] bg-[#14202d] p-6 hover:border-[#91A8FF]/55 hover:bg-[#172433]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#91A8FF]">
                        0{idx + 1} · {division.status}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[#AAB5C2]/65 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#91A8FF]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-white group-hover:text-[#91A8FF]">
                      {division.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#AAB5C2]/80">{division.domain}</p>
                    <p className="mt-3.5 text-sm leading-relaxed text-[#AAB5C2]">
                      {division.role}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EcosystemMarquee variant="group" surface="dark" />
    </div>
  );
}
