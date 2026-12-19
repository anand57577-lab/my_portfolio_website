export default function ProjectVisual({ type, title }) {
  return (
    <div className="project-visual" role="img" aria-label={`${title} visual illustration`}>
      {type === "campaign" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-camp" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <linearGradient id="bar-camp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-camp)" />
          <circle cx="345" cy="35" r="70" fill="#38bdf8" fillOpacity="0.08" />
          {/* Dashboard window */}
          <rect x="28" y="24" width="344" height="172" rx="12" fill="#0b1120" stroke="#334155" strokeWidth="1.2" />
          <circle cx="46" cy="40" r="4" fill="#f87171" fillOpacity="0.8" />
          <circle cx="59" cy="40" r="4" fill="#fbbf24" fillOpacity="0.8" />
          <circle cx="72" cy="40" r="4" fill="#34d399" fillOpacity="0.8" />
          <rect x="255" y="34" width="98" height="12" rx="6" fill="#1e293b" />
          {/* KPI pills */}
          <rect x="44" y="58" width="94" height="36" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="54" y="67" width="38" height="6" rx="3" fill="#38bdf8" />
          <rect x="54" y="79" width="60" height="5" rx="2.5" fill="#64748b" />
          <rect x="150" y="58" width="94" height="36" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="160" y="67" width="46" height="6" rx="3" fill="#818cf8" />
          <rect x="160" y="79" width="54" height="5" rx="2.5" fill="#64748b" />
          <rect x="256" y="58" width="100" height="36" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="266" y="67" width="40" height="6" rx="3" fill="#34d399" />
          <rect x="266" y="79" width="66" height="5" rx="2.5" fill="#64748b" />
          {/* Analytics bar chart */}
          <rect x="44" y="106" width="194" height="76" rx="8" fill="#0f172a" stroke="#1e293b" />
          <rect x="62" y="148" width="16" height="22" rx="4" fill="url(#bar-camp)" />
          <rect x="88" y="134" width="16" height="36" rx="4" fill="url(#bar-camp)" />
          <rect x="114" y="122" width="16" height="48" rx="4" fill="url(#bar-camp)" />
          <rect x="140" y="138" width="16" height="32" rx="4" fill="url(#bar-camp)" />
          <rect x="166" y="116" width="16" height="54" rx="4" fill="url(#bar-camp)" />
          <rect x="192" y="128" width="16" height="42" rx="4" fill="url(#bar-camp)" />
          {/* Tracking links panel */}
          <rect x="250" y="106" width="106" height="76" rx="8" fill="#0f172a" stroke="#1e293b" />
          <circle cx="268" cy="126" r="7" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="282" y="123" width="60" height="6" rx="3" fill="#94a3b8" />
          <circle cx="268" cy="147" r="7" fill="#818cf8" fillOpacity="0.2" stroke="#818cf8" strokeWidth="1.2" />
          <rect x="282" y="144" width="52" height="6" rx="3" fill="#94a3b8" />
          <circle cx="268" cy="168" r="7" fill="#34d399" fillOpacity="0.2" stroke="#34d399" strokeWidth="1.2" />
          <rect x="282" y="165" width="58" height="6" rx="3" fill="#94a3b8" />
        </svg>
      )}

      {type === "smarthire" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-sh" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#09111e" />
              <stop offset="100%" stopColor="#132a2e" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-sh)" />
          <circle cx="90" cy="110" r="85" fill="#2dd4bf" fillOpacity="0.06" />
          {/* Resume document node */}
          <rect x="34" y="42" width="104" height="136" rx="10" fill="#0f172a" stroke="#2dd4bf" strokeOpacity="0.5" strokeWidth="1.4" />
          <circle cx="62" cy="68" r="12" fill="#1e293b" stroke="#2dd4bf" strokeWidth="1.3" />
          <rect x="82" y="61" width="42" height="6" rx="3" fill="#e2e8f0" />
          <rect x="82" y="72" width="30" height="5" rx="2.5" fill="#64748b" />
          <rect x="48" y="96" width="76" height="5" rx="2.5" fill="#334155" />
          <rect x="48" y="108" width="64" height="5" rx="2.5" fill="#334155" />
          <rect x="48" y="124" width="32" height="14" rx="7" fill="#134e4a" />
          <rect x="86" y="124" width="38" height="14" rx="7" fill="#1e293b" />
          <rect x="48" y="146" width="74" height="14" rx="7" fill="#0f293a" />
          {/* ML Pipeline connector lines */}
          <path d="M138 110 C175 110, 170 60, 212 60" stroke="#2dd4bf" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M138 110 L212 110" stroke="#38bdf8" strokeWidth="1.6" />
          <path d="M138 110 C175 110, 170 160, 212 160" stroke="#818cf8" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="176" cy="110" r="14" fill="#0b1120" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="176" y="114" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="700" fontFamily="monospace">ML</text>
          {/* Output clusters */}
          <rect x="212" y="38" width="154" height="42" rx="9" fill="#0f172a" stroke="#2dd4bf" strokeOpacity="0.45" />
          <rect x="226" y="50" width="78" height="6" rx="3" fill="#2dd4bf" />
          <rect x="226" y="62" width="110" height="5" rx="2.5" fill="#64748b" />
          <rect x="212" y="89" width="154" height="42" rx="9" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.45" />
          <rect x="226" y="101" width="90" height="6" rx="3" fill="#38bdf8" />
          <rect x="226" y="113" width="102" height="5" rx="2.5" fill="#64748b" />
          <rect x="212" y="140" width="154" height="42" rx="9" fill="#0f172a" stroke="#818cf8" strokeOpacity="0.45" />
          <rect x="226" y="152" width="68" height="6" rx="3" fill="#818cf8" />
          <rect x="226" y="164" width="118" height="5" rx="2.5" fill="#64748b" />
        </svg>
      )}

      {type === "verityai" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-ver" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0d111d" />
              <stop offset="100%" stopColor="#261737" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-ver)" />
          <circle cx="310" cy="60" r="90" fill="#a855f7" fillOpacity="0.08" />
          {/* Ad creative card */}
          <rect x="34" y="34" width="154" height="152" rx="12" fill="#111827" stroke="#374151" strokeWidth="1.2" />
          <rect x="48" y="48" width="126" height="64" rx="8" fill="#1e1b4b" />
          <path d="M72 95 L98 68 L118 88 L134 74 L154 95 Z" fill="#818cf8" fillOpacity="0.5" />
          <rect x="48" y="124" width="110" height="7" rx="3.5" fill="#e2e8f0" />
          <rect x="48" y="138" width="90" height="5" rx="2.5" fill="#64748b" />
          <rect x="48" y="154" width="64" height="16" rx="8" fill="#6366f1" fillOpacity="0.25" stroke="#818cf8" />
          {/* Governance Shield & Checks */}
          <rect x="208" y="34" width="158" height="152" rx="12" fill="#0b1120" stroke="#a855f7" strokeOpacity="0.45" strokeWidth="1.2" />
          <path d="M287 48 L313 58 V78 C313 94 301 106 287 112 C273 106 261 94 261 78 V58 L287 48 Z" fill="#7c3aed" fillOpacity="0.2" stroke="#c084fc" strokeWidth="1.5" />
          <path d="M277 79 L284 86 L298 71" stroke="#34d399" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Checklist rows */}
          <circle cx="228" cy="132" r="5" fill="#34d399" />
          <rect x="240" y="129" width="106" height="6" rx="3" fill="#cbd5e1" />
          <circle cx="228" cy="150" r="5" fill="#34d399" />
          <rect x="240" y="147" width="94" height="6" rx="3" fill="#cbd5e1" />
          <circle cx="228" cy="168" r="5" fill="#fbbf24" />
          <rect x="240" y="165" width="84" height="6" rx="3" fill="#94a3b8" />
        </svg>
      )}

      {type === "ecommerce" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-ec" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#09131d" />
              <stop offset="100%" stopColor="#1b2234" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-ec)" />
          <circle cx="200" cy="110" r="95" fill="#f59e0b" fillOpacity="0.06" />
          {/* Storefront window */}
          <rect x="30" y="28" width="230" height="164" rx="12" fill="#0b1120" stroke="#334155" strokeWidth="1.2" />
          <rect x="30" y="28" width="230" height="26" rx="12" fill="#111c33" />
          <rect x="46" y="38" width="60" height="6" rx="3" fill="#f59e0b" />
          <rect x="212" y="36" width="34" height="10" rx="5" fill="#1e293b" />
          {/* Product grid */}
          <rect x="44" y="66" width="94" height="52" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="52" y="74" width="78" height="22" rx="4" fill="#1e293b" />
          <rect x="52" y="102" width="44" height="5" rx="2.5" fill="#e2e8f0" />
          <rect x="108" y="102" width="22" height="5" rx="2.5" fill="#f59e0b" />

          <rect x="150" y="66" width="94" height="52" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="158" y="74" width="78" height="22" rx="4" fill="#1e293b" />
          <rect x="158" y="102" width="48" height="5" rx="2.5" fill="#e2e8f0" />
          <rect x="214" y="102" width="22" height="5" rx="2.5" fill="#34d399" />

          <rect x="44" y="128" width="94" height="52" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="52" y="136" width="78" height="22" rx="4" fill="#1e293b" />
          <rect x="52" y="164" width="52" height="5" rx="2.5" fill="#e2e8f0" />

          <rect x="150" y="128" width="94" height="52" rx="8" fill="#111c33" stroke="#1e293b" />
          <rect x="158" y="136" width="78" height="22" rx="4" fill="#1e293b" />
          <rect x="158" y="164" width="42" height="5" rx="2.5" fill="#e2e8f0" />

          {/* PostgreSQL / Prisma Stack */}
          <rect x="278" y="42" width="94" height="136" rx="12" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.4" />
          <ellipse cx="325" cy="70" rx="26" ry="9" fill="#0284c7" fillOpacity="0.35" stroke="#38bdf8" strokeWidth="1.4" />
          <path d="M299 70 V98 C299 103 311 107 325 107 C339 107 351 103 351 98 V70" stroke="#38bdf8" strokeWidth="1.4" />
          <path d="M299 84 C299 89 311 93 325 93 C339 93 351 89 351 84" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x="295" y="124" width="60" height="14" rx="7" fill="#1e293b" />
          <text x="325" y="134" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace">PRISMA</text>
          <rect x="295" y="146" width="60" height="14" rx="7" fill="#0c4a6e" />
          <text x="325" y="156" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">ORDERS</text>
        </svg>
      )}

      {type === "careerlens" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-cl" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0b1020" />
              <stop offset="100%" stopColor="#162447" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-cl)" />
          <circle cx="195" cy="110" r="85" fill="#38bdf8" fillOpacity="0.07" />
          {/* Left: Resume */}
          <rect x="30" y="42" width="102" height="136" rx="10" fill="#0f172a" stroke="#334155" />
          <rect x="44" y="56" width="54" height="6" rx="3" fill="#38bdf8" />
          <rect x="44" y="72" width="74" height="5" rx="2.5" fill="#475569" />
          <rect x="44" y="84" width="66" height="5" rx="2.5" fill="#475569" />
          <rect x="44" y="102" width="74" height="5" rx="2.5" fill="#334155" />
          <rect x="44" y="114" width="58" height="5" rx="2.5" fill="#334155" />
          <rect x="44" y="136" width="62" height="22" rx="6" fill="#1e293b" />
          {/* Center: Match Ring */}
          <circle cx="200" cy="110" r="46" fill="#0b1120" stroke="#1e293b" strokeWidth="8" />
          <circle
            cx="200"
            cy="110"
            r="46"
            stroke="#22d3ee"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="225 290"
            transform="rotate(-90 200 110)"
          />
          <text x="200" y="108" textAnchor="middle" fill="#f8fafc" fontSize="18" fontWeight="700" fontFamily="sans-serif">88%</text>
          <text x="200" y="124" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="monospace">MATCH</text>
          {/* Right: JD & Interview Prep */}
          <rect x="268" y="42" width="102" height="136" rx="10" fill="#0f172a" stroke="#334155" />
          <rect x="282" y="56" width="58" height="6" rx="3" fill="#818cf8" />
          <rect x="282" y="74" width="72" height="18" rx="5" fill="#172554" />
          <rect x="290" y="81" width="46" height="4" rx="2" fill="#93c5fd" />
          <rect x="282" y="100" width="72" height="18" rx="5" fill="#064e3b" />
          <rect x="290" y="107" width="52" height="4" rx="2" fill="#6ee7b7" />
          <rect x="282" y="126" width="72" height="18" rx="5" fill="#1e293b" />
          <rect x="290" y="133" width="42" height="4" rx="2" fill="#cbd5e1" />
        </svg>
      )}

      {type === "resume-notebook" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-nb" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-nb)" />
          <circle cx="330" cy="175" r="75" fill="#f97316" fillOpacity="0.08" />
          {/* Notebook Cells */}
          <rect x="34" y="28" width="332" height="164" rx="12" fill="#090d16" stroke="#334155" strokeWidth="1.2" />
          <rect x="34" y="28" width="332" height="26" rx="12" fill="#111827" />
          <rect x="52" y="38" width="84" height="6" rx="3" fill="#fb923c" />
          <rect x="304" y="36" width="46" height="10" rx="5" fill="#1e293b" />
          {/* Code cell 1 */}
          <text x="50" y="76" fill="#64748b" fontSize="9" fontFamily="monospace">In [1]:</text>
          <rect x="94" y="64" width="254" height="32" rx="6" fill="#0f172a" stroke="#1e293b" />
          <rect x="106" y="73" width="110" height="5" rx="2.5" fill="#38bdf8" />
          <rect x="106" y="83" width="164" height="5" rx="2.5" fill="#818cf8" />
          {/* Code cell 2 */}
          <text x="50" y="122" fill="#64748b" fontSize="9" fontFamily="monospace">In [2]:</text>
          <rect x="94" y="108" width="254" height="32" rx="6" fill="#0f172a" stroke="#1e293b" />
          <rect x="106" y="117" width="132" height="5" rx="2.5" fill="#fb923c" />
          <rect x="106" y="127" width="98" height="5" rx="2.5" fill="#94a3b8" />
          {/* Output bar */}
          <text x="48" y="164" fill="#34d399" fontSize="9" fontFamily="monospace">Out:</text>
          <rect x="94" y="150" width="254" height="28" rx="6" fill="#064e3b" fillOpacity="0.35" stroke="#10b981" strokeOpacity="0.4" />
          <rect x="106" y="161" width="178" height="6" rx="3" fill="#34d399" />
        </svg>
      )}

      {type === "cnn" && (
        <svg viewBox="0 0 400 220" className="project-svg" fill="none">
          <defs>
            <linearGradient id="bg-cnn" x1="0" y1="0" x2="400" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#09101d" />
              <stop offset="100%" stopColor="#1b1438" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#bg-cnn)" />
          <circle cx="200" cy="110" r="95" fill="#06b6d4" fillOpacity="0.07" />
          {/* Input image frame */}
          <rect x="30" y="54" width="84" height="112" rx="10" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.5" />
          <rect x="40" y="66" width="64" height="64" rx="8" fill="#1e293b" />
          <circle cx="62" cy="94" r="10" fill="#38bdf8" fillOpacity="0.35" />
          <circle cx="82" cy="100" r="12" fill="#818cf8" fillOpacity="0.35" />
          <rect x="44" y="142" width="56" height="6" rx="3" fill="#94a3b8" />
          {/* Conv feature maps */}
          <rect x="138" y="64" width="38" height="92" rx="6" fill="#0f172a" stroke="#22d3ee" strokeOpacity="0.5" />
          <rect x="148" y="76" width="18" height="18" rx="3" fill="#22d3ee" fillOpacity="0.3" />
          <rect x="148" y="101" width="18" height="18" rx="3" fill="#22d3ee" fillOpacity="0.55" />
          <rect x="148" y="126" width="18" height="18" rx="3" fill="#22d3ee" fillOpacity="0.3" />

          <rect x="194" y="76" width="34" height="68" rx="6" fill="#0f172a" stroke="#818cf8" strokeOpacity="0.6" />
          <circle cx="211" cy="96" r="6" fill="#818cf8" />
          <circle cx="211" cy="122" r="6" fill="#38bdf8" />
          {/* Connectors */}
          <line x1="114" y1="110" x2="138" y2="110" stroke="#38bdf8" strokeWidth="1.5" />
          <line x1="176" y1="110" x2="194" y2="110" stroke="#818cf8" strokeWidth="1.5" />
          <line x1="228" y1="96" x2="254" y2="82" stroke="#34d399" strokeWidth="1.5" />
          <line x1="228" y1="122" x2="254" y2="138" stroke="#64748b" strokeWidth="1.5" />
          {/* Classification output */}
          <rect x="254" y="58" width="116" height="44" rx="9" fill="#064e3b" fillOpacity="0.45" stroke="#34d399" strokeOpacity="0.6" />
          <text x="270" y="77" fill="#f8fafc" fontSize="11" fontWeight="700" fontFamily="sans-serif">Cat</text>
          <text x="354" y="77" textAnchor="end" fill="#34d399" fontSize="10" fontFamily="monospace">96.4%</text>
          <rect x="270" y="86" width="84" height="5" rx="2.5" fill="#34d399" />

          <rect x="254" y="116" width="116" height="44" rx="9" fill="#0f172a" stroke="#334155" />
          <text x="270" y="135" fill="#94a3b8" fontSize="11" fontWeight="600" fontFamily="sans-serif">Dog</text>
          <text x="354" y="135" textAnchor="end" fill="#64748b" fontSize="10" fontFamily="monospace">3.6%</text>
          <rect x="270" y="144" width="18" height="5" rx="2.5" fill="#475569" />
        </svg>
      )}
    </div>
  );
}
