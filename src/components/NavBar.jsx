import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const categories = [
    { to: '/', label: 'Home', end: true },
    { to: '/business', label: 'Business' },
    { to: '/entertainment', label: 'Entertainment' },
    { to: '/general', label: 'General' },
    { to: '/health', label: 'Health' },
    { to: '/science', label: 'Science' },
    { to: '/sports', label: 'Sports' },
    { to: '/technology', label: 'Technology' },
];

const NavBar = () => {
    return (
        <header className="site-header">
            <nav className="navbar container" aria-label="Main navigation">
                <Link className="navbar__brand" to="/">
                    <span className="navbar__logo" aria-hidden="true">N</span>
                    <span className="navbar__brand-text">
                        <span className="navbar__brand-name">NewsMonkey</span>
                        <span className="navbar__brand-tag">Top headlines</span>
                    </span>
                </Link>

                <ul className="navbar__links">
                    {categories.map((item) => (
                        <li key={item.to}>
                            <NavLink
                                to={item.to}
                                end={item.end}
                                className="navbar__link"
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default NavBar;
