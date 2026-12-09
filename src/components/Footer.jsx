import { Link } from 'react-router';
import '../Footer.css';

export default function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>React<span>Lab</span></h2>
          <p>Practise Arena</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/props">Props</Link>
          <Link to="/context-api">Context API</Link>
          <Link to="/axios">Axios</Link>
          
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ReactLab.
        </p>
      </div>

    </footer>
  );
}
