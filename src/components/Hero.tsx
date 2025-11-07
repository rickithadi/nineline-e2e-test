import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeroProps {
  heading: string;
  subheading: string;
  fullText: string;
  cta: {
    html: string;
    links: Array<{ text: string; href: string }>;
  }[];
  backgroundImage: string;
}

const Hero: React.FC<HeroProps> = ({
  heading,
  subheading,
  fullText,
  cta,
  backgroundImage,
}) => {
  return (
    <div
      className="hero min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="hero-overlay bg-opacity-60"></div>
      <div className="hero-content text-center text-neutral-content">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">{heading}</h1>
          <p className="mb-5">{subheading}</p>
          <p className="mb-5">{fullText}</p>
          {cta.map((item, index) => (
            <div key={index} className="flex flex-col md:flex-row">
              {item.links.map((link, linkIndex) => (
                <Link
                  key={linkIndex}
                  to={link.href}
                  className="btn btn-primary m-2"
                >
                  {link.text}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;