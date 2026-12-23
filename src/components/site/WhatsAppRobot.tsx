import { motion } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/918825508237?text=Hi%20VND%20Tech!%20I'd%20like%20to%20discuss%20a%20project.";

export function WhatsAppRobot() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VND Tech on WhatsApp"
      className="group fixed bottom-5 right-4 z-30 flex items-end gap-2 select-none sm:bottom-7 sm:right-7"
      initial={{ opacity: 0, scale: 0.6, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
    >
      {/* Desktop hover pill */}
      <span className="pointer-events-none mb-4 hidden translate-x-2 rounded-full border border-primary/40 bg-[#0d0d10]/95 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-glow backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-block">
        Chat on WhatsApp
      </span>

      <motion.div
        className="relative h-20 w-20 sm:h-24 sm:w-24"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Red ambient glow behind robot */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-2 rounded-full bg-primary/35 blur-xl transition-opacity duration-300 group-hover:opacity-90"
        />

        {/* Animated Red Robot SVG */}
        <svg
          viewBox="0 0 120 120"
          className="relative h-full w-full drop-shadow-[0_10px_18px_rgba(255,26,26,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="robotRedBody" x1="25" y1="20" x2="95" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF5252" />
              <stop offset="48%" stopColor="#FF1A1A" />
              <stop offset="100%" stopColor="#8F0000" />
            </linearGradient>
            <linearGradient id="robotRedHighlight" x1="35" y1="22" x2="75" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF9A9A" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FF1A1A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="robotVisor" x1="36" y1="34" x2="84" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1A1A24" />
              <stop offset="100%" stopColor="#07070B" />
            </linearGradient>
          </defs>

          {/* Waving Left Arm */}
          <motion.g
            style={{ originX: "34px", originY: "74px" }}
            animate={{ rotate: [0, -24, 8, -20, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
          >
            <path
              d="M34 74 C24 69, 19 59, 18 50"
              stroke="url(#robotRedBody)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx="17" cy="46" r="6" fill="url(#robotRedBody)" stroke="#FF8A8A" strokeWidth="1" />
            {/* Tiny waving fingers */}
            <path d="M13 42 L11 37 M17 40 L17 35 M21 42 L23 38" stroke="#FF8A8A" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* Right Arm */}
          <path
            d="M86 74 C94 79, 97 88, 96 96"
            stroke="url(#robotRedBody)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="96" cy="98" r="5" fill="url(#robotRedBody)" stroke="#FF8A8A" strokeWidth="1" />

          {/* Torso */}
          <rect x="37" y="68" width="46" height="36" rx="16" fill="url(#robotRedBody)" stroke="#FF7A7A" strokeOpacity="0.45" strokeWidth="1.2" />
          {/* Chest core */}
          <circle cx="60" cy="84" r="6" fill="#0B0B10" stroke="#FF7A7A" strokeOpacity="0.6" strokeWidth="1.2" />
          <motion.circle
            cx="60"
            cy="84"
            r="2.8"
            fill="#FF3B3B"
            animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Neck */}
          <rect x="52" y="62" width="16" height="8" rx="3" fill="#4A0000" />

          {/* Side Ear Pods */}
          <rect x="27" y="39" width="7" height="16" rx="3.5" fill="url(#robotRedBody)" />
          <rect x="86" y="39" width="7" height="16" rx="3.5" fill="url(#robotRedBody)" />

          {/* Left Antenna */}
          <line x1="40" y1="26" x2="36" y2="15" stroke="#FF4D4D" strokeWidth="2.5" strokeLinecap="round" />
          <motion.circle
            cx="36"
            cy="14"
            r="3"
            fill="#FF1A1A"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />

          {/* Head */}
          <rect x="31" y="22" width="58" height="43" rx="20" fill="url(#robotRedBody)" stroke="#FF8A8A" strokeOpacity="0.5" strokeWidth="1.2" />
          <rect x="33" y="23" width="54" height="20" rx="14" fill="url(#robotRedHighlight)" />

          {/* Face Visor */}
          <rect x="37" y="31" width="46" height="27" rx="12" fill="url(#robotVisor)" stroke="#FF4D4D" strokeOpacity="0.35" strokeWidth="1" />

          {/* Animated Blinking Eyes */}
          <motion.ellipse
            cx="50"
            cy="43"
            rx="4"
            ry="4.8"
            fill="#67E8F9"
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
          />
          <motion.ellipse
            cx="70"
            cy="43"
            rx="4"
            ry="4.8"
            fill="#67E8F9"
            animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
          />
          <circle cx="48.8" cy="41.5" r="1.2" fill="#FFFFFF" />
          <circle cx="68.8" cy="41.5" r="1.2" fill="#FFFFFF" />

          {/* Friendly Smile */}
          <path d="M53 51.5 Q60 56 67 51.5" stroke="#67E8F9" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>

        {/* Green WhatsApp Badge */}
        <div className="absolute -right-0.5 top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#050505] bg-[#25D366] shadow-[0_0_14px_rgba(37,211,102,0.75)] sm:h-9 sm:w-9">
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-50 animate-ping" />
          <svg
            viewBox="0 0 24 24"
            className="relative h-4 w-4 fill-white sm:h-5 sm:w-5"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
        </div>
      </motion.div>
    </motion.a>
  );
}
