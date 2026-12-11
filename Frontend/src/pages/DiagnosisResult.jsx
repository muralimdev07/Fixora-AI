import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  FileCheck2,
  Info,
  ListChecks,
  MapPin,
  ScanEye,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import EmptyState from '../components/portal/EmptyState';
import PageHeader from '../components/portal/PageHeader';

const SEVERITY_LEVELS = ['Low', 'Moderate', 'High', 'Critical'];

function DiagnosisResult() {
  return (
    <div>
      <PageHeader
        kicker="Diagnostic Report"
        icon={FileCheck2}
        title="AI Diagnosis Result"
        subtitle="Structured layout for Gemini Vision fault findings, LangGraph safety evaluation, and repair recommendations."
        actions={
          <Link to="/diagnosis/upload" className="fx-pbtn fx-pbtn-primary">
            <Upload size={16} aria-hidden="true" />
            <span>Upload Device Image</span>
          </Link>
        }
      />

      <div className="fx-notice-banner" role="status">
        <Info size={18} aria-hidden="true" />
        <div>
          <strong>Awaiting backend &amp; AI integration:</strong> No diagnosis
          has been processed yet. When the Backend and Gemini Vision + LangGraph
          AI Service are connected, this page will render live results from your
          submitted device image.
        </div>
      </div>

      <div className="fx-result-grid">
        {/* Left Column: Summary, Detected Issue, Next Steps */}
        <div className="fx-result-stack">
          {/* Diagnosis Summary Layout */}
          <section className="fx-card" aria-labelledby="summary-heading">
            <div className="fx-card-header">
              <h2 id="summary-heading" className="fx-card-title">
                <FileCheck2 size={18} aria-hidden="true" />
                <span>Diagnosis Summary</span>
              </h2>
            </div>

            <EmptyState
              icon={ScanEye}
              title="No active diagnosis selected"
              description="Submit an appliance or machinery image on the Upload Diagnosis page to generate a structured visual fault summary."
              primaryAction={{
                label: 'Go to Upload Diagnosis',
                to: '/diagnosis/upload',
              }}
              secondaryAction={{
                label: 'View Repair History',
                to: '/repair-history',
              }}
            />
          </section>

          {/* Detected Issue Section */}
          <section className="fx-card" aria-labelledby="detected-issue-heading">
            <div className="fx-card-header">
              <h2 id="detected-issue-heading" className="fx-card-title">
                <ScanEye size={18} aria-hidden="true" />
                <span>Detected Issue</span>
              </h2>
            </div>

            <p style={{ margin: 0, color: '#64748b', fontSize: '0.94rem', lineHeight: 1.6 }}>
              Pending Gemini Vision analysis. Visual anomalies, affected
              component regions, and probable root causes will appear here once
              an image is analyzed by the AI service.
            </p>
          </section>

          {/* Recommended Next Steps */}
          <section className="fx-card" aria-labelledby="next-steps-heading">
            <div className="fx-card-header">
              <h2 id="next-steps-heading" className="fx-card-title">
                <ListChecks size={18} aria-hidden="true" />
                <span>Recommended Next Steps</span>
              </h2>
            </div>

            <p style={{ margin: 0, color: '#64748b', fontSize: '0.94rem', lineHeight: 1.6 }}>
              Pending LangGraph repair planning. Ordered inspection steps and
              guidance on safe checks versus technician servicing will populate
              here after backend integration.
            </p>
          </section>
        </div>

        {/* Right Column: Severity Indicator, Safety Precautions, Technician CTA */}
        <aside className="fx-result-stack" aria-label="Safety and Technician Guidance">
          {/* Severity Indicator */}
          <section className="fx-card" aria-labelledby="severity-heading">
            <div className="fx-card-header" style={{ marginBottom: '0.5rem' }}>
              <h2 id="severity-heading" className="fx-card-title">
                <Activity size={18} aria-hidden="true" />
                <span>Severity Indicator</span>
              </h2>
            </div>

            <p style={{ margin: 0, fontSize: '0.86rem', color: '#64748b' }}>
              Status: <strong>Pending Assessment</strong>
            </p>

            <div className="fx-severity-scale" aria-label="Severity Levels">
              {SEVERITY_LEVELS.map((level) => (
                <div key={level} className="fx-severity-pill">
                  {level}
                </div>
              ))}
            </div>

            <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
              Severity will be assigned automatically after visual and safety
              agent evaluation.
            </p>
          </section>

          {/* Safety Precautions */}
          <section
            className="fx-card fx-safety-card"
            aria-labelledby="safety-heading"
          >
            <div className="fx-card-header" style={{ marginBottom: '0.65rem' }}>
              <h2
                id="safety-heading"
                className="fx-card-title fx-safety-title"
              >
                <ShieldAlert size={18} aria-hidden="true" />
                <span>Safety Precautions</span>
              </h2>
            </div>

            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                lineHeight: 1.6,
                color: '#78350f',
              }}
            >
              Fault-specific electrical, thermal, and mechanical safety
              precautions will be generated here. Until a diagnosis runs, always
              unplug devices, shut off gas or water valves, and avoid touching
              exposed wiring or hot components.
            </p>
          </section>

          {/* Repair Technician CTA */}
          <section
            className="fx-card fx-tech-cta-card"
            aria-labelledby="tech-cta-heading"
          >
            <div className="fx-card-header" style={{ marginBottom: '0.75rem' }}>
              <h2 id="tech-cta-heading" className="fx-card-title">
                <MapPin size={18} color="#22d3ee" aria-hidden="true" />
                <span>Need a Repair Technician?</span>
              </h2>
            </div>

            <p className="fx-tech-cta-text">
              Once your diagnosis is complete, Fixora-AI can match your device
              category and fault summary with qualified nearby repair shops.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <Link to="/diagnosis/upload" className="fx-pbtn fx-pbtn-primary">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>Start New Visual Diagnosis</span>
              </Link>
              <Link to="/repair-history" className="fx-pbtn fx-pbtn-dark-ghost">
                <span>Check Repair History</span>
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default DiagnosisResult;
