import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileClock,
  Layers,
  MapPin,
  ScanEye,
  ShieldAlert,
  Sparkles,
  Store,
  Upload,
  Wrench,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import HeroIllustration from '../components/HeroIllustration';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import '../styles/home.css';

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    icon: Upload,
    title: 'Upload Device Image',
    description:
      'Capture and upload a clear photo of the affected appliance or machinery component along with brief symptom context.',
  },
  {
    number: '02',
    icon: ScanEye,
    title: 'AI Fault Analysis',
    description:
      'Gemini Vision and coordinated diagnostic agents inspect visible wear, corrosion, leaks, or electrical anomalies.',
  },
  {
    number: '03',
    icon: ShieldAlert,
    title: 'Receive Repair Guidance',
    description:
      'Get likely root causes, safety risk classifications, and clear guidance on safe checks versus professional intervention.',
  },
  {
    number: '04',
    icon: MapPin,
    title: 'Find Nearby Technicians',
    description:
      'Connect directly with nearby repair shops equipped for your device type, complete with your diagnostic summary.',
  },
];

const CORE_FEATURES = [
  {
    icon: Camera,
    accent: 'cyan',
    title: 'Gemini Vision-powered Visual Fault Analysis',
    description:
      'Multimodal image understanding examines damaged components, burnt terminals, worn belts, and surface defects directly from photos.',
  },
  {
    icon: Bot,
    accent: 'blue',
    title: 'Agentic AI Fault Diagnosis',
    description:
      'Specialized LangGraph agents collaborate across visual inspection, symptom reasoning, and repair planning for structured diagnostics.',
  },
  {
    icon: ShieldAlert,
    accent: 'amber',
    title: 'Safety Assessment',
    description:
      'Every diagnosis includes electrical, thermal, and mechanical risk checks to warn against unsafe DIY handling before action is taken.',
  },
  {
    icon: Wrench,
    accent: 'blue',
    title: 'Intelligent Repair Recommendations',
    description:
      'Actionable next steps tailored to fault severity, distinguishing simple maintenance tasks from repairs requiring certified technicians.',
  },
  {
    icon: Compass,
    accent: 'cyan',
    title: 'Nearby Technician Discovery',
    description:
      'Locate qualified local repair professionals and service centers matched to your appliance category and location.',
  },
  {
    icon: FileClock,
    accent: 'indigo',
    title: 'Digital Repair History',
    description:
      'Maintain an organized timeline of past fault reports, safety notes, and completed repairs as a digital device health record.',
  },
];

const SHOP_BENEFITS = [
  {
    icon: ClipboardList,
    title: 'Pre-Intake Visual Context',
    description:
      'Review uploaded device photos and AI-structured fault summaries before dispatching a technician or scheduling drop-off.',
  },
  {
    icon: Layers,
    title: 'Streamlined Service Queue',
    description:
      'Manage incoming repair requests, categorize job complexity, and keep service status organized in one portal.',
  },
  {
    icon: Store,
    title: 'Local Discovery Visibility',
    description:
      'Reach customers actively searching for verified repair specialists near them when safety assessments advise professional help.',
  },
];

function Home() {
  return (
    <div className="fx-page">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="fx-hero" aria-labelledby="hero-heading">
          <div className="fx-hero-glow" aria-hidden="true" />
          <div className="fx-container fx-hero-grid">
            <div className="fx-hero-content">
              <div className="fx-eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                <span>Visual AI Diagnostics for Appliances &amp; Machinery</span>
              </div>

              <h1 id="hero-heading" className="fx-hero-title">
                From Fault Detection to{' '}
                <span className="fx-text-gradient">Intelligent Repair.</span>
              </h1>

              <p className="fx-hero-subtitle">
                Upload an image of your appliance or machinery. Let AI analyze
                visible faults, identify possible causes, and guide you toward
                safer repair decisions.
              </p>

              <div className="fx-hero-actions">
                <Link
                  to="/diagnosis/upload"
                  className="fx-btn fx-btn-primary fx-btn-lg"
                >
                  <span>Diagnose Your Device</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <a
                  href="#how-it-works"
                  className="fx-btn fx-btn-secondary fx-btn-lg"
                >
                  Explore How It Works
                </a>
              </div>

              <ul className="fx-hero-highlights">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Gemini Vision Inspection</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Multi-Agent Safety Checks</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Customer &amp; Repair Shop Portals</span>
                </li>
              </ul>
            </div>

            <div className="fx-hero-visual">
              <HeroIllustration />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="fx-section fx-section-light"
          aria-labelledby="how-heading"
        >
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-section-kicker">How It Works</span>
              <h2 id="how-heading" className="fx-section-title">
                Four structured steps from image to resolution
              </h2>
              <p className="fx-section-subtitle">
                Designed to turn complex mechanical and electrical symptoms into
                clear, safety-first guidance.
              </p>
            </div>

            <div className="fx-steps-grid">
              {HOW_IT_WORKS_STEPS.map((step) => {
                const StepIcon = step.icon;
                return (
                  <article key={step.number} className="fx-step-card">
                    <div className="fx-step-top">
                      <span className="fx-step-number">{step.number}</span>
                      <span className="fx-step-icon" aria-hidden="true">
                        <StepIcon size={20} strokeWidth={2} />
                      </span>
                    </div>
                    <h3 className="fx-step-title">{step.title}</h3>
                    <p className="fx-step-desc">{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section
          id="features"
          className="fx-section fx-section-muted"
          aria-labelledby="features-heading"
        >
          <div className="fx-container">
            <div className="fx-section-header">
              <span className="fx-section-kicker">Core Features</span>
              <h2 id="features-heading" className="fx-section-title">
                Built for accurate visual context and safer repair decisions
              </h2>
              <p className="fx-section-subtitle">
                Every capability works together to diagnose faults responsibly,
                protect users from hazards, and preserve device health history.
              </p>
            </div>

            <div className="fx-features-grid">
              {CORE_FEATURES.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  icon={feature.icon}
                  accent={feature.accent}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* For Repair Professionals */}
        <section
          id="for-repair-shops"
          className="fx-section fx-section-dark"
          aria-labelledby="shops-heading"
        >
          <div className="fx-container fx-shops-grid">
            <div className="fx-shops-intro">
              <span className="fx-section-kicker fx-kicker-cyan">
                For Repair Professionals
              </span>
              <h2 id="shops-heading" className="fx-section-title fx-title-light">
                A dedicated Repair Shop Portal built for faster, clearer intake
              </h2>
              <p className="fx-shops-subtitle">
                Stop troubleshooting blind over phone calls. Fixora-AI equips
                independent technicians and repair workshops with pre-assessed
                visual context, safety flags, and structured job histories.
              </p>

              <div className="fx-shops-actions">
                <Link
                  to="/shop/dashboard"
                  className="fx-btn fx-btn-primary fx-btn-lg"
                >
                  <span>Explore Shop Portal</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  to="/register"
                  className="fx-btn fx-btn-secondary fx-btn-lg"
                >
                  Register Your Shop
                </Link>
              </div>
            </div>

            <div className="fx-shops-cards">
              {SHOP_BENEFITS.map((benefit) => {
                const BenefitIcon = benefit.icon;
                return (
                  <article key={benefit.title} className="fx-shop-card">
                    <div className="fx-shop-icon" aria-hidden="true">
                      <BenefitIcon size={20} strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="fx-shop-card-title">{benefit.title}</h3>
                      <p className="fx-shop-card-desc">{benefit.description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="fx-cta-section" aria-labelledby="cta-heading">
          <div className="fx-container">
            <div className="fx-cta-box">
              <div className="fx-cta-glow" aria-hidden="true" />
              <div className="fx-cta-content">
                <h2 id="cta-heading" className="fx-cta-title">
                  Give Your Devices a Smarter Way to Get Repaired.
                </h2>
                <p className="fx-cta-subtitle">
                  Start diagnosing appliance and machinery faults with visual AI
                  analysis, safety-first recommendations, and seamless repair
                  tracking.
                </p>
                <div className="fx-cta-actions">
                  <Link
                    to="/register"
                    className="fx-btn fx-btn-primary fx-btn-lg"
                  >
                    <span>Get Started</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
