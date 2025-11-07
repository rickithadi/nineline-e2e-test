import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section2Props {
  heading: string;
  content: string;
  images: string[];
  links: Array<{ text: string; href: string }>;
  id: string;
}

const Section2: React.FC<Section2Props> = ({
  heading,
  content,
  images,
  links,
  id,
}) => {
  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:space-x-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-brand-1 mb-4">{heading}</h2>
            <p className="text-brand-2 mb-8">{content}</p>
            <div className="flex space-x-4">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="btn btn-primary btn-sm shadow-md hover:shadow-lg transition-shadow duration-300"
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 mt-8 md:mt-0">
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="bg-brand-3 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300"
                  >
                    <img src={image} alt={`Image ${index}`} className="w-full h-auto" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;