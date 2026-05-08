import { motion } from "framer-motion";

const NUMBER_DISPLAY = "+977 9812370089";
const WA_URL = "https://wa.me/9779812370089?text=" + encodeURIComponent(
  "Namaste, I'm enquiring about Jajoo Cloth Centre fabrics."
);

/**
 * Floating WhatsApp action button — bottom-right, all pages.
 * Pulses softly, expands to show the number on hover.
 */
export function WhatsAppFab() {
  return (
    <motion.a
      className="wa-fab"
      href={WA_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp: ${NUMBER_DISPLAY}`}
      title="WhatsApp our trade desk"
      data-cursor="link"
      data-cursor-label="WhatsApp"
      initial={{ opacity: 0, y: 80, scale: 0.6 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 1.6 }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="wa-fab__pulse" aria-hidden />
      <span className="wa-fab__icon" aria-hidden>
        <svg viewBox="0 0 32 32" width="26" height="26">
          <path
            fill="currentColor"
            d="M16 3C9 3 3.4 8.6 3.4 15.6c0 2.5.7 4.9 2 7L3 29l6.6-2.3c2 1.1 4.2 1.6 6.4 1.6 7 0 12.6-5.6 12.6-12.6S23 3 16 3zm0 23.1c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1.4 1.4-3.7-.3-.5a10.5 10.5 0 0 1-1.7-5.8c0-5.8 4.7-10.5 10.6-10.5 5.8 0 10.5 4.7 10.5 10.5 0 5.8-4.7 10.5-10.5 10.5zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.4-.5-2.7-1.6-1-.9-1.7-2-1.9-2.4-.2-.3 0-.5.1-.7l.4-.5c.2-.2.2-.3.4-.5l.2-.5c0-.2 0-.4-.1-.5-.1-.1-.7-1.7-1-2.3-.3-.6-.6-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.3 3.2c.2.3 2.2 3.4 5.4 4.7.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"
          />
        </svg>
      </span>
    </motion.a>
  );
}

export const WHATSAPP_NUMBER = "+977 9812370089";
export const WHATSAPP_URL = WA_URL;
export const WHATSAPP_TEL = "tel:+9779812370089";
