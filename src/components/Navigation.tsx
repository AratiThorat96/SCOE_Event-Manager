import { Link, NavLink } from 'react-router-dom';
import './Navigation.css';

export default function Navigation() {
  return (
    <header className="topbar">
      <Link className="brand" to="/">
        <span className="brand-mark">S</span>
        <div>
          <strong>Sanjivani Campus Events</strong>
          <small>React event management portal</small>
        </div>
      </Link>
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/clubs">Club Activities</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/create-event">Create Event</NavLink>
      </nav>
    </header>
  );
}
