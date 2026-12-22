import type { Project } from '../types/portfolio';

interface ProjectVisualProps {
  projectId: Project['id'];
  compact?: boolean;
}

/**
 * Complete conceptual system architecture diagrams aligned with each project's
 * confirmed key areas, tech stack, and AI focus.
 */
export function ProjectVisual({ projectId, compact = false }: ProjectVisualProps) {
  const heightClass = compact
    ? 'min-h-[210px] sm:min-h-[260px]'
    : 'min-h-[235px] sm:min-h-[295px] lg:h-full lg:min-h-[360px]';

  if (projectId === 'sambhrama') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#0F1330] via-[#0B1020] to-[#050816] p-4 sm:p-6 ${heightClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#7657FF]/22 blur-[70px]"
        />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
          <span>System Architecture</span>
          <span className="font-mono text-[11px] text-[#C4B5FD]">Role-Based · GenAI</span>
        </div>

        <svg
          viewBox="0 0 460 250"
          role="img"
          aria-label="Complete architecture diagram for Sambhrama showing customers, vendors, and organizers connected to the FastAPI booking core, AI assistant layer with chatbot, recommendations, and vendor assistant, PostgreSQL database, and Razorpay payment gateway"
          className="relative z-10 my-3 block h-auto w-full shrink-0"
        >
          <defs>
            <linearGradient id="sambGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7657FF" />
              <stop offset="100%" stopColor="#00D4FF" />
            </linearGradient>
            <marker
              id="sambArrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00D4FF" fillOpacity="0.8" />
            </marker>
            <marker
              id="sambArrowPurple"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C4B5FD" fillOpacity="0.8" />
            </marker>
          </defs>

          {/* Connections: Roles -> Booking Core */}
          <path
            d="M110 42 L152 88"
            stroke="rgba(118,87,255,0.7)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#sambArrowPurple)"
          />
          <path
            d="M110 102 L152 102"
            stroke="rgba(0,212,255,0.65)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#sambArrow)"
          />
          <path
            d="M110 162 L152 116"
            stroke="rgba(196,181,253,0.6)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#sambArrowPurple)"
          />

          {/* Booking Core <-> AI Layer */}
          <path
            d="M226 138 L226 165"
            stroke="url(#sambGrad)"
            strokeWidth="1.5"
            fill="none"
            markerEnd="url(#sambArrow)"
          />

          {/* Booking Core -> PostgreSQL & Razorpay */}
          <path
            d="M298 88 L338 66"
            stroke="url(#sambGrad)"
            strokeWidth="1.5"
            fill="none"
            markerEnd="url(#sambArrow)"
          />
          <path
            d="M298 118 L338 140"
            stroke="rgba(196,181,253,0.68)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#sambArrowPurple)"
          />

          {/* AI Layer -> PostgreSQL (routed cleanly outside Razorpay) */}
          <path
            d="M328 200 L452 200 L452 63 L449 63"
            stroke="rgba(0,212,255,0.35)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            fill="none"
          />

          {/* Left Role Nodes */}
          {[
            { y: 20, label: 'Customers', sub: 'Book · Chat' },
            { y: 80, label: 'Vendors', sub: 'Services · Assist' },
            { y: 140, label: 'Organizers', sub: 'Manage Events' },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x="12"
                y={node.y}
                width="98"
                height="44"
                rx="9"
                fill="rgba(255,255,255,0.04)"
                stroke="rgba(255,255,255,0.16)"
              />
              <text
                x="61"
                y={node.y + 20}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11.5"
                fontWeight="600"
              >
                {node.label}
              </text>
              <text
                x="61"
                y={node.y + 34}
                textAnchor="middle"
                fill="#A1A1AA"
                fontSize="8.8"
              >
                {node.sub}
              </text>
            </g>
          ))}

          {/* Center Core Node */}
          <rect
            x="154"
            y="66"
            width="144"
            height="72"
            rx="12"
            fill="rgba(118,87,255,0.16)"
            stroke="rgba(118,87,255,0.78)"
            strokeWidth="1.5"
          />
          <text x="226" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600">
            Booking Core
          </text>
          <text x="226" y="109" textAnchor="middle" fill="#C4B5FD" fontSize="9.8">
            Python · FastAPI · Auth
          </text>
          <text x="226" y="124" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            Lifecycle &amp; Role APIs
          </text>

          {/* Lower AI Layer Node */}
          <rect
            x="124"
            y="168"
            width="204"
            height="64"
            rx="12"
            fill="rgba(0,212,255,0.09)"
            stroke="url(#sambGrad)"
            strokeWidth="1.5"
          />
          <text x="226" y="191" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
            AI &amp; Agent Layer
          </text>
          <text x="226" y="207" textAnchor="middle" fill="#7DE8FF" fontSize="9.2">
            Chatbot · Recommendations · Vendor Assist
          </text>
          <text x="226" y="221" textAnchor="middle" fill="#A1A1AA" fontSize="8.5">
            Generative AI · LLM Integration · AI Agents
          </text>

          {/* Right Data Node */}
          <rect
            x="340"
            y="34"
            width="108"
            height="58"
            rx="10"
            fill="rgba(0,212,255,0.1)"
            stroke="rgba(0,212,255,0.58)"
            strokeWidth="1.4"
          />
          <text x="394" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
            PostgreSQL
          </text>
          <text x="394" y="75" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            Users · Bookings · Data
          </text>

          {/* Right Payment Node */}
          <rect
            x="340"
            y="118"
            width="108"
            height="52"
            rx="10"
            fill="rgba(118,87,255,0.1)"
            stroke="rgba(196,181,253,0.55)"
            strokeWidth="1.4"
          />
          <text x="394" y="141" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
            Razorpay
          </text>
          <text x="394" y="156" textAnchor="middle" fill="#C4B5FD" fontSize="8.8">
            Payment Gateway
          </text>
        </svg>

        <p className="relative z-10 text-[11px] text-[#A1A1AA]">
          Full-stack architecture schematic · Python, FastAPI, PostgreSQL &amp; GenAI.
        </p>
      </div>
    );
  }

  if (projectId === 'freshlot') {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#071828] via-[#0B1020] to-[#050816] p-4 sm:p-6 ${heightClass}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-[#00D4FF]/20 blur-[70px]"
        />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
          <span>System Architecture</span>
          <span className="font-mono text-[11px] text-[#00D4FF]">Marketplace · GenAI</span>
        </div>

        <svg
          viewBox="0 0 460 250"
          role="img"
          aria-label="Complete architecture diagram for FreshLot connecting farmer and buyer apps through FastAPI backend, cold storage and shelf-life tracking, product traceability, PostgreSQL database, and AI listing assistant"
          className="relative z-10 my-3 block h-auto w-full shrink-0"
        >
          <defs>
            <linearGradient id="freshGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="100%" stopColor="#7657FF" />
            </linearGradient>
            <marker
              id="freshArrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00D4FF" fillOpacity="0.85" />
            </marker>
            <marker
              id="freshArrowPurple"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C4B5FD" fillOpacity="0.85" />
            </marker>
          </defs>

          {/* Horizontal main flow */}
          <path
            d="M126 62 L162 62"
            stroke="#00D4FF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            markerEnd="url(#freshArrow)"
          />
          <path
            d="M298 62 L334 62"
            stroke="#00D4FF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            markerEnd="url(#freshArrow)"
          />

          {/* Vertical links down to Backend / AI / DB */}
          <path
            d="M70 96 L70 128 L162 152"
            stroke="rgba(196,181,253,0.6)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#freshArrowPurple)"
          />
          <path
            d="M230 96 L230 132"
            stroke="url(#freshGrad)"
            strokeWidth="1.5"
            markerEnd="url(#freshArrow)"
          />
          <path
            d="M390 96 L390 128 L298 152"
            stroke="rgba(0,212,255,0.55)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#freshArrow)"
          />

          {/* API -> AI Assistant & PostgreSQL */}
          <path
            d="M192 184 L132 195"
            stroke="rgba(196,181,253,0.65)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#freshArrowPurple)"
          />
          <path
            d="M268 184 L328 195"
            stroke="rgba(0,212,255,0.65)"
            strokeWidth="1.4"
            fill="none"
            markerEnd="url(#freshArrow)"
          />

          {/* Top Row: Farmer App -> Cold Storage -> Buyer App */}
          <rect
            x="14"
            y="30"
            width="112"
            height="64"
            rx="10"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.18)"
          />
          <text x="70" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
            Farmer App
          </text>
          <text x="70" y="72" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            React · Produce Lots
          </text>

          <rect
            x="164"
            y="30"
            width="132"
            height="64"
            rx="10"
            fill="rgba(0,212,255,0.12)"
            stroke="rgba(0,212,255,0.68)"
            strokeWidth="1.5"
          />
          <text x="230" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
            Cold Storage
          </text>
          <text x="230" y="72" textAnchor="middle" fill="#7DE8FF" fontSize="9">
            Shelf-Life Tracking
          </text>

          <rect
            x="336"
            y="30"
            width="110"
            height="64"
            rx="10"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.18)"
          />
          <text x="391" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
            Buyer App
          </text>
          <text x="391" y="72" textAnchor="middle" fill="#A1A1AA" fontSize="9">
            React · Traceability
          </text>

          {/* Center API Layer */}
          <rect
            x="164"
            y="134"
            width="132"
            height="50"
            rx="10"
            fill="rgba(118,87,255,0.14)"
            stroke="rgba(118,87,255,0.72)"
            strokeWidth="1.4"
          />
          <text x="230" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
            FastAPI Core
          </text>
          <text x="230" y="171" textAnchor="middle" fill="#C4B5FD" fontSize="8.8">
            Python · Lot &amp; Storage APIs
          </text>

          {/* Bottom Left: AI Listing Assistant */}
          <rect
            x="14"
            y="196"
            width="184"
            height="42"
            rx="9"
            fill="rgba(118,87,255,0.12)"
            stroke="url(#freshGrad)"
            strokeWidth="1.4"
          />
          <text x="106" y="214" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="600">
            AI Listing Assistant
          </text>
          <text x="106" y="228" textAnchor="middle" fill="#7DE8FF" fontSize="8.5">
            GenAI · LLMs · Recommendations
          </text>

          {/* Bottom Right: PostgreSQL */}
          <rect
            x="262"
            y="196"
            width="184"
            height="42"
            rx="9"
            fill="rgba(0,212,255,0.1)"
            stroke="rgba(0,212,255,0.58)"
            strokeWidth="1.4"
          />
          <text x="354" y="214" textAnchor="middle" fill="#FFFFFF" fontSize="10.8" fontWeight="600">
            PostgreSQL Database
          </text>
          <text x="354" y="228" textAnchor="middle" fill="#A1A1AA" fontSize="8.5">
            Lots · Storage Logs · Traceability
          </text>
        </svg>

        <p className="relative z-10 text-[11px] text-[#A1A1AA]">
          Full-stack architecture schematic · React, Python, FastAPI, PostgreSQL &amp; GenAI.
        </p>
      </div>
    );
  }

  // ProoflyX complete architecture schematic
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#12112B] via-[#0B1020] to-[#071522] p-4 sm:p-6 ${heightClass}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-[#7657FF]/18 blur-[65px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-[#00D4FF]/14 blur-[65px]"
      />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-[#A1A1AA]">
        <span>System Architecture</span>
        <span className="font-mono text-[11px] text-white/85">Verify Trust. Detect Fraud.</span>
      </div>

      <svg
        viewBox="0 0 460 250"
        role="img"
        aria-label="Complete architecture diagram for ProoflyX connecting React user interface and FastAPI backend through OpenCV and Tesseract OCR extraction, machine learning fraud detection engine, PostgreSQL database, and administrative review dashboard"
        className="relative z-10 my-3 block h-auto w-full shrink-0"
      >
        <defs>
          <linearGradient id="proofGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7657FF" />
            <stop offset="100%" stopColor="#00D4FF" />
          </linearGradient>
          <marker
            id="proofArrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00D4FF" fillOpacity="0.85" />
          </marker>
          <marker
            id="proofArrowPurple"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C4B5FD" fillOpacity="0.85" />
          </marker>
        </defs>

        {/* Tiered orthogonal arrows: User -> FastAPI -> OCR -> Fraud ML -> PostgreSQL -> FastAPI -> Admin */}
        <path
          d="M118 72 L118 96"
          stroke="rgba(0,212,255,0.75)"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#proofArrow)"
        />
        <path
          d="M342 98 L342 74"
          stroke="rgba(196,181,253,0.8)"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#proofArrowPurple)"
        />
        <path
          d="M82 150 L82 174"
          stroke="rgba(0,212,255,0.72)"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#proofArrow)"
        />
        <path
          d="M144 205 L166 205"
          stroke="url(#proofGrad)"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#proofArrow)"
        />
        <path
          d="M292 205 L314 205"
          stroke="rgba(0,212,255,0.72)"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#proofArrow)"
        />
        <path
          d="M378 176 L378 152"
          stroke="rgba(196,181,253,0.75)"
          strokeWidth="1.5"
          fill="none"
          markerEnd="url(#proofArrowPurple)"
        />

        {/* Tier 1: User & Admin Interfaces */}
        <rect
          x="20"
          y="18"
          width="196"
          height="54"
          rx="10"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.18)"
        />
        <text x="118" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
          User Interface
        </text>
        <text x="118" y="57" textAnchor="middle" fill="#A1A1AA" fontSize="9">
          React.js · Document Upload
        </text>

        <rect
          x="244"
          y="18"
          width="196"
          height="54"
          rx="10"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(196,181,253,0.48)"
        />
        <text x="342" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600">
          Admin Review
        </text>
        <text x="342" y="57" textAnchor="middle" fill="#C4B5FD" fontSize="9">
          React.js · Oversight Dashboard
        </text>

        {/* Tier 2: FastAPI Backend Hub */}
        <rect
          x="20"
          y="98"
          width="420"
          height="52"
          rx="11"
          fill="rgba(118,87,255,0.14)"
          stroke="url(#proofGrad)"
          strokeWidth="1.5"
        />
        <text x="230" y="121" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
          FastAPI Backend
        </text>
        <text x="230" y="137" textAnchor="middle" fill="#C4B5FD" fontSize="9.2">
          Python · REST APIs · Verification Pipeline
        </text>

        {/* Tier 3: OCR -> Fraud Detection ML -> PostgreSQL */}
        <rect
          x="20"
          y="176"
          width="124"
          height="58"
          rx="10"
          fill="rgba(0,212,255,0.1)"
          stroke="rgba(0,212,255,0.62)"
          strokeWidth="1.4"
        />
        <text x="82" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          OCR &amp; Vision
        </text>
        <text x="82" y="217" textAnchor="middle" fill="#7DE8FF" fontSize="8.8">
          OpenCV · Tesseract
        </text>

        <rect
          x="168"
          y="176"
          width="124"
          height="58"
          rx="10"
          fill="rgba(118,87,255,0.13)"
          stroke="rgba(118,87,255,0.72)"
          strokeWidth="1.4"
        />
        <text x="230" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          Fraud Detection
        </text>
        <text x="230" y="217" textAnchor="middle" fill="#C4B5FD" fontSize="8.8">
          Machine Learning
        </text>

        <rect
          x="316"
          y="176"
          width="124"
          height="58"
          rx="10"
          fill="rgba(0,212,255,0.09)"
          stroke="rgba(0,212,255,0.55)"
          strokeWidth="1.4"
        />
        <text x="378" y="201" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
          PostgreSQL
        </text>
        <text x="378" y="217" textAnchor="middle" fill="#A1A1AA" fontSize="8.8">
          Records · Flags
        </text>
      </svg>

      <p className="relative z-10 text-[11px] text-[#A1A1AA]">
        Full-stack architecture schematic · React.js, Python, FastAPI, OpenCV, Tesseract OCR &amp; PostgreSQL.
      </p>
    </div>
  );
}
