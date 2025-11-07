import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: any[];
  navigation: Array<{ text: string; href: string }>;
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-brand-1 shadow-md">
      <nav className="navbar container mx-auto py-4 px-6 md:px-0">
        <div className="navbar-start">
          <Link to="/" className="flex items-center gap-2">
            {logo.length > 0 && (
              <img
                src={logo[0].src}
                alt={logo[0].alt}
                className="h-8 w-auto"
              />
            )}
            <span className="text-xl font-bold text-white">{siteName}</span>
          </Link>
        </div>

        <div className="navbar-end">
          <ul className="menu menu-horizontal px-1 gap-4">
            {navigation.map((link, index) => (
              <li key={index}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `font-medium text-white transition-colors duration-300 ${
                      isActive
                        ? 'bg-brand-2 rounded-md px-4 py-2'
                        : 'hover:bg-brand-2 rounded-md px-4 py-2'
                    }`
                  }
                >
                  {link.text}
                </NavLink>
              </li>
            ))}
            {contactInfo.phone && (
              <li>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="font-medium text-white transition-colors duration-300 hover:bg-brand-2 rounded-md px-4 py-2"
                >
                  {contactInfo.phone}
                </a>
              </li>
            )}
            {contactInfo.email && (
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="font-medium text-white transition-colors duration-300 hover:bg-brand-2 rounded-md px-4 py-2"
                >
                  {contactInfo.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;