import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ORGANIZATION } from '../data/organization';
import { EDITORIAL_EASE } from './Interactions';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingContact() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.a
      href={ORGANIZATION.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message Liberu Software on WhatsApp (${ORGANIZATION.whatsappDisplay})`}
      title={`WhatsApp ${ORGANIZATION.whatsappDisplay}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={prefersReduced ? undefined : { scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
      className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-[#128C7E]/40 bg-[#25D366] text-white shadow-xl transition-colors hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      style={{
        bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
      }}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </motion.a>
  );
}
