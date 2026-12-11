import {
  Activity,
  AlertTriangle,
  Bot,
  Eye,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';

/**
 * Custom product illustration depicting an appliance/machinery assembly
 * undergoing multi-agent visual fault inspection.
 */
function HeroIllustration() {
  return (
    <div
      className="fx-illustration-card"
      role="img"
      aria-label="Illustration of an appliance motor assembly being inspected by Fixora-AI visual fault detection and safety agents"
    >
      <div className="fx-illustration-topbar">
        <div className="fx-window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="fx-illustration-title">
          <ScanLine size={14} />
          Fixora Visual Inspection Workspace
        </span>
        <span className="fx-status-pill">
          <span className="fx-status-dot" />
          Live Pipeline
        </span>
      </div>

      <div className="fx-illustration-body">
        <div className="fx-viewport-panel">
          <div className="fx-scan-beam" aria-hidden="true" />

          <svg
            viewBox="0 0 360 250"
            className="fx-appliance-svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fxShell" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <linearGradient id="fxCyanGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.08" />
              </linearGradient>
            </defs>

            {/* Technical grid backdrop */}
            <g stroke="#1e3a5f" strokeOpacity="0.45" strokeWidth="1">
              <line x1="0" y1="50" x2="360" y2="50" />
              <line x1="0" y1="100" x2="360" y2="100" />
              <line x1="0" y1="150" x2="360" y2="150" />
              <line x1="0" y1="200" x2="360" y2="200" />
              <line x1="60" y1="0" x2="60" y2="250" />
              <line x1="120" y1="0" x2="120" y2="250" />
              <line x1="180" y1="0" x2="180" y2="250" />
              <line x1="240" y1="0" x2="240" y2="250" />
              <line x1="300" y1="0" x2="300" y2="250" />
            </g>

            {/* Appliance / Motor chassis */}
            <rect
              x="54"
              y="34"
              width="252"
              height="182"
              rx="16"
              fill="url(#fxShell)"
              stroke="#334155"
              strokeWidth="2"
            />
            <rect
              x="70"
              y="50"
              width="220"
              height="150"
              rx="10"
              fill="#0b1324"
              stroke="#1e293b"
              strokeWidth="1.5"
            />

            {/* Cooling fan / rotor assembly */}
            <circle
              cx="145"
              cy="125"
              r="46"
              fill="#111c33"
              stroke="#3b82f6"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            <circle
              cx="145"
              cy="125"
              r="30"
              fill="none"
              stroke="#22d3ee"
              strokeDasharray="6 4"
              strokeWidth="1.5"
            />
            <circle
              cx="145"
              cy="125"
              r="11"
              fill="#1d4ed8"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <path
              d="M145 79 V95 M145 155 V171 M99 125 H115 M175 125 H191 M113 93 L124 104 M166 146 L177 157 M177 93 L166 104 M124 146 L113 157"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Control board & wiring harness */}
            <rect
              x="212"
              y="68"
              width="62"
              height="52"
              rx="6"
              fill="#13223e"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <rect x="222" y="78" width="18" height="12" rx="2" fill="#2563eb" />
            <rect x="246" y="78" width="18" height="12" rx="2" fill="#0ea5e9" />
            <circle cx="228" cy="104" r="4" fill="#22d3ee" />
            <circle cx="243" cy="104" r="4" fill="#f59e0b" />
            <circle cx="258" cy="104" r="4" fill="#38bdf8" />

            {/* Fault hotspot indicator (bearing / terminal zone) */}
            <rect
              x="206"
              y="134"
              width="74"
              height="48"
              rx="6"
              fill="url(#fxCyanGlow)"
              stroke="#22d3ee"
              strokeWidth="1.8"
            />
            {/* Corner brackets */}
            <path
              d="M206 146 V134 H218 M268 134 H280 V146 M206 170 V182 H218 M268 182 H280 V170"
              stroke="#38bdf8"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M218 158 H266"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="242" cy="158" r="6" fill="#f59e0b" fillOpacity="0.9" />
          </svg>

          <div className="fx-viewport-tag">
            <Eye size={13} />
            <span>Region flagged: Terminal &amp; Drive Assembly</span>
          </div>
        </div>

        <div className="fx-agent-panel">
          <div className="fx-agent-step">
            <span className="fx-agent-icon fx-icon-cyan">
              <Eye size={15} />
            </span>
            <div>
              <div className="fx-agent-label">Gemini Vision Analysis</div>
              <div className="fx-agent-desc">
                Inspecting visible wear, discoloration &amp; loose connectors
              </div>
            </div>
          </div>

          <div className="fx-agent-step">
            <span className="fx-agent-icon fx-icon-blue">
              <Bot size={15} />
            </span>
            <div>
              <div className="fx-agent-label">LangGraph Agent Reasoning</div>
              <div className="fx-agent-desc">
                Cross-referencing fault patterns &amp; likely root causes
              </div>
            </div>
          </div>

          <div className="fx-agent-step">
            <span className="fx-agent-icon fx-icon-amber">
              <AlertTriangle size={15} />
            </span>
            <div>
              <div className="fx-agent-label">Safety Assessment</div>
              <div className="fx-agent-desc">
                Evaluating electrical hazard &amp; isolation precautions
              </div>
            </div>
          </div>

          <div className="fx-agent-footer">
            <span className="fx-agent-footer-badge">
              <ShieldCheck size={14} />
              Risk-Aware Guidance Ready
            </span>
            <Activity size={14} className="fx-pulse-icon" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroIllustration;
