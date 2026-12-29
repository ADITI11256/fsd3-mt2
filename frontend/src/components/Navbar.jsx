import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, ListFilter, Menu, Plus, Search, X } from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={closeMenu} id="brand-logo-link">
          <span className="brand-mark" aria-hidden="true">
            <Search size={18} strokeWidth={2.4} />
          </span>
          <span className="brand-text">
            <span className="brand-title">Campus Lost &amp; Found</span>
            <span className="brand-sub">Student Recovery Portal</span>
          </span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          id="mobile-menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`nav-links${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
          <NavLink
            to="/"
            end
            id="nav-dashboard"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={closeMenu}
          >
            <LayoutDashboard size={16} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/items"
            id="nav-browse"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={closeMenu}
          >
            <ListFilter size={16} />
            <span>Browse Items</span>
          </NavLink>

          <NavLink
            to="/report"
            id="nav-report"
            className={({ isActive }) =>
              `nav-link nav-link-cta${isActive ? ' active' : ''}`
            }
            onClick={closeMenu}
          >
            <Plus size={16} />
            <span>Report Item</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
