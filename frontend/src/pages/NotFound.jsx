import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export default function NotFound() {
  return <section className="container page not-found">
    <p className="eyebrow">ERROR / 404</p>
    <h1>Lost in the code.</h1>
    <p className="lede">The page you are looking for doesn't exist.</p>
    <Link className="button primary" to="/"><ArrowLeft size={18} /> Return home</Link>
  </section>;
}
