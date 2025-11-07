import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section4Props {
  heading: string;
  content: string;
  images: string[];
  links: { text: string; href: string }[];
  id: string;
}

const Section4: React.FC<Section4Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <div className="hero py-16 bg-white">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="w-full lg:w-1/2">
          <h2 className="text-3xl font-bold text-brand-1">{heading}</h2>
          <p className="py-6 text-brand-2">{content}</p>
          <div className="card-actions">
            {links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="btn btn-primary text-white"
              >
                {link.text}
              </Link>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="card shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="card-body">
                <h3 className="card-title text-brand-1">Image {index + 1}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Section4;