import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import H from '../config/hotel.js';

export default function NotFound() {
  return (
    <section className="notfound">
      <Seo title={`Page not found | ${H.name}`} description="The page you are looking for could not be found." path="/404" />
      <div>
        <p className="eyebrow" style={{ justifyContent: 'center' }}>404</p>
        <h1>Page not found</h1>
        <p>The page you were looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn btn--dark">Back to Home</Link>
      </div>
    </section>
  );
}
