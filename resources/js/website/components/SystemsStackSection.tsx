import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../lib/router';
import { LearnMoreLink } from './Interactions';
import { Reveal } from './Reveal';
import { GoIcon, RustIcon } from './TechIcons';

interface SystemsLanguageSpec {
  id: 'go' | 'rust';
  index: string;
  name: string;
  subtitle: string;
  runtimeFocus: string;
  description: string;
  useCases: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const SYSTEMS_LANGUAGES: SystemsLanguageSpec[] = [
  {
    id: 'go',
    index: '01.',
    name: 'Go',
    subtitle: 'Concurrent Services, API Gateways & Cloud Operations',
    runtimeFocus: 'Goroutines · net/http · gRPC · Static Linux Binaries',
    description:
      'Go powers high-concurrency backend services, background queue workers, deployment orchestrators, and fast operational CLIs that complement our Laravel application hosts with minimal memory overhead and predictable deployment.',
    useCases: [
      'High-throughput API gateways, reverse proxies & webhook dispatchers',
      'Concurrent background workers, schedulers & streaming data pipelines',
      'Single-binary Linux daemons & infrastructure automation tools',
      'Developer CLIs, telemetry collectors & containerised microservices',
    ],
    icon: GoIcon,
  },
  {
    id: 'rust',
    index: '02.',
    name: 'Rust',
    subtitle: 'Memory-Safe Core Engines, Compute & Native Tooling',
    runtimeFocus: 'Tokio Async · Cargo · WebAssembly (WASM) · Native FFI',
    description:
      'Rust is selected for latency-sensitive services, memory-safe native libraries, CPU-intensive data parsers, real-time audio/DSP processing, and portable WebAssembly modules where deterministic performance matters.',
    useCases: [
      'Compile-time memory and thread safety with zero garbage-collection pauses',
      'Fast document, GEDCOM, XML & structured data indexing engines',
      'Real-time media, audio/DSP kernels & WebAssembly browser runtimes',
      'Hardened edge agents, cryptographic utilities & FFI native extensions',
    ],
    icon: RustIcon,
  },
];

interface SystemsStackSectionProps {
  compact?: boolean;
}

export function SystemsStackSection({ compact = false }: SystemsStackSectionProps) {
  return (
    <div id="systems-stack" className={compact ? 'mt-14' : 'mt-16 border-t border-[#101923]/12 pt-14'}>
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[oklch(0.45_0.165_264)]">
              Systems &amp; High-Performance Languages
            </p>
            <h3 className="optical-heading mt-2.5 text-2xl font-bold text-[#101923] sm:text-3xl">
              Go &amp; Rust for Infrastructure, Concurrency &amp; Native Compute
            </h3>
            <p className="prose-measure mt-3 text-sm leading-relaxed text-[#283746] sm:text-base">
              Alongside PHP 8.5 / Laravel 13, TypeScript, and Dart across our 16 modular product hosts, Liberu Software applies Go and Rust where compiled concurrency, memory safety, single-binary distribution, or native compute performance are essential.
            </p>
          </div>

          <LearnMoreLink
            to="/contact"
            className="text-[oklch(0.45_0.165_264)] hover:text-[#101923]"
          >
            Commission Go or Rust engineering
          </LearnMoreLink>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SYSTEMS_LANGUAGES.map((lang) => {
            const Icon = lang.icon;
            return (
              <article
                key={lang.id}
                className="hover-lift group flex flex-col justify-between rounded-[14px] border border-[#101923] bg-[#101923] p-6 text-[#F5F4EF] sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-[rgba(170,181,194,0.16)] pb-5">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[rgba(170,181,194,0.22)] bg-[#14202d] text-[#91A8FF] transition-transform duration-150 group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs text-[#91A8FF]">
                          <span className="tabular-nums">{lang.index}</span>
                          <span>Systems Stack</span>
                        </div>
                        <h4 className="mt-0.5 text-xl font-bold tracking-tight text-white">
                          {lang.name}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm font-semibold text-[#91A8FF]">{lang.subtitle}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#AAB5C2]">
                    {lang.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[rgba(170,181,194,0.14)] pt-5 text-xs leading-relaxed text-[#F5F4EF]/90 sm:text-sm">
                    {lang.useCases.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#91A8FF]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(170,181,194,0.14)] pt-4">
                  <span className="font-mono text-[11px] text-[#AAB5C2]">{lang.runtimeFocus}</span>
                  <Link
                    to="/contact"
                    className="group/cta inline-flex items-center gap-1.5 text-xs font-semibold text-[#91A8FF] transition-colors hover:text-white whitespace-nowrap"
                  >
                    <span>Discuss {lang.name} project</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
