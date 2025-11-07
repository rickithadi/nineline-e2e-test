import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: string[];
  links: { text: string; href: string }[];
  id: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id
}) => {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-1 mb-4">{heading}</h2>
            <p className="text-brand-2 text-lg md:text-xl mb-6">{content}</p>
            <div className="flex gap-4">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="inline-flex items-center px-4 py-2 border border-brand-3 text-brand-3 font-medium rounded-md hover:bg-brand-3 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-3"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div key={index} className="shadow-md rounded-md overflow-hidden">
                <img src={image} alt={`Image ${index}`} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section1;