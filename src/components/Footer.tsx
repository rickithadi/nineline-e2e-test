import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface FooterProps {
  siteName: string;
  text: string;
  links: Array<{ text: string; href: string; internal: boolean }>;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
  socialLinks: Array<{ text: string; href: string; internal: boolean }>;
  html: string;
}

const Footer: React.FC<FooterProps> = ({
  siteName,
  text,
  links,
  contactInfo,
  socialLinks,
  html,
}) => {
  return (
    <footer className="bg-brand-1 text-brand-2 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">{siteName}</h3>
            <p className="text-brand-2 mb-4">{text}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={index}>
                  {link.internal ? (
                    <Link to={link.href} className="text-brand-2 hover:text-brand-3">
                      {link.text}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-2 hover:text-brand-3"
                    >
                      {link.text}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <p className="mb-2">
              Phone: <a href={`tel:${contactInfo.phone}`} className="text-brand-2 hover:text-brand-3">
                {contactInfo.phone}
              </a>
            </p>
            <p className="mb-2">
              Email:{' '}
              <a href={`mailto:${contactInfo.email}`} className="text-brand-2 hover:text-brand-3">
                {contactInfo.email}
              </a>
            </p>
            <p className="mb-2">{contactInfo.address}</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Social Links</h3>
            <ul className="space-y-2">
              {socialLinks.map((link, index) => (
                <li key={index}>
                  {link.internal ? (
                    <Link to={link.href} className="text-brand-2 hover:text-brand-3">
                      {link.text}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-2 hover:text-brand-3"
                    >
                      {link.text}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-brand-2 mt-8 pt-8 text-center">
          <p className="text-brand-2" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </footer>
  );
}

export default Footer;