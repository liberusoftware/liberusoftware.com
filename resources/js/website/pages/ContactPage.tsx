import React from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactSection } from '../components/ContactSection';
import { TextReveal } from '../components/Reveal';
import { ORGANIZATION } from '../data/organization';
import { useDocumentMeta } from '../lib/router';

export function ContactPage() {
  useDocumentMeta(
    'Contact Engineering & Commercial Support | Liberu Software',
    'Get in touch with Liberu Software and Liberu Group Ltd in Swindon, UK for technical support, custom development, or commercial deployment enquiries.'
  );

  return (
    <div className="bg-transparent">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact' }]} className="mb-8" />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-[#91A8FF]">Contact Liberu Software</p>
              <TextReveal
                as="h1"
                className="optical-title mt-3 text-3xl font-bold text-white sm:text-5xl"
              >
                Get in Touch With Our Team
              </TextReveal>
              <p className="prose-measure mt-4 text-base leading-relaxed text-[#AAB5C2]">
                Submit technical, commercial, or partnership enquiries directly to our Swindon desk,
                or connect via telephone, email, or official WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-[rgba(170,181,194,0.18)] pt-4 font-mono text-xs lg:border-t-0 lg:pt-0">
              <div>
                <span className="block text-[#AAB5C2]">WhatsApp &amp; UK Desk</span>
                <a
                  href={ORGANIZATION.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-link-underline mt-1 inline-block font-semibold text-white tabular-nums transition-colors hover:text-[#91A8FF]"
                >
                  {ORGANIZATION.whatsappDisplay}
                </a>
              </div>
              <div>
                <span className="block text-[#AAB5C2]">Technical Support</span>
                <a
                  href={`mailto:${ORGANIZATION.supportEmail}`}
                  className="hover-link-underline mt-1 inline-block font-semibold text-white transition-colors hover:text-[#91A8FF]"
                >
                  {ORGANIZATION.supportEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection compactHeader />
    </div>
  );
}
