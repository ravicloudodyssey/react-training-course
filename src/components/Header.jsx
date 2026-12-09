
import { Link, NavLink } from 'react-router';
import '../Header.css';

export default function Header() {
  return (
    <header className="main-header">
      <div className="header-container">

        <Link to="/" className="header-logo">
          <span>React<span className="logo-highlight">Lab</span></span>
        </Link>

        <nav className="header-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            About
          </NavLink>

          <NavLink
            to="/props"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Props
          </NavLink>

          <NavLink
            to="/context-api"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Context API
          </NavLink>

          <NavLink
            to="/axios"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Axios
          </NavLink>
        </nav>

        <div className="header-badge">
          React Learner
        </div>

      </div>
    </header>
  );
}
