import { Link } from 'react-router';
import '../NotFound.css';

export default function NotFound() {
    return (
        <div className="notfound-container">
            <div className="notfound-content">
                <h1 className="error-code">404</h1>

                <h2>Oops! Page Not Found</h2>

                <p>
                    The page you're looking for doesn't exist
                    or may have been moved.
                </p>

                <Link to="/" className="back-home-btn">
                    ← Back to Home
                </Link>
            </div>
        </div>
    );
}
