import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Home } from 'lucide-react';
import '../styles/portal.css';

function NotFound() {
  return (
    <main className="fx-notfound-page">
      <section className="fx-notfound-card" aria-labelledby="notfound-heading">
        <div className="fx-notfound-icon" aria-hidden="true">
          <Compass size={28} />
        </div>

        <span className="fx-notfound-code">ERROR 404</span>

        <h1 id="notfound-heading" className="fx-notfound-title">
          Page Not Found
        </h1>

        <p className="fx-notfound-desc">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Return to the Fixora-AI home page or jump back into your workspace.
        </p>

        <div className="fx-notfound-actions">
          <Link to="/" className="fx-pbtn fx-pbtn-primary">
            <Home size={17} aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link to="/customer/dashboard" className="fx-pbtn fx-pbtn-dark-ghost">
            <ArrowLeft size={17} aria-hidden="true" />
            <span>Customer Portal</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
