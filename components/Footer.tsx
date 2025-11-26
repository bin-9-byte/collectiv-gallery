import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-32 pt-16 pb-16">
      {/* Top 4-Column Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Gallery Info */}
        <div>
          <h3 className="text-sm font-normal text-gray-900 mb-4">Collectiv Gallery</h3>
          <div className="space-y-1 text-sm font-light text-gray-700">
            <p>147 Candyland Lane,</p>
            <p>Brooklyn, NY</p>
            <p>11211</p>
          </div>
          <div className="space-y-1 text-sm font-light text-gray-700 mt-6">
            <p>(646) 555-4567</p>
            <p>hello@figma.com</p>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h3 className="text-sm font-normal text-gray-900 mb-4">Hours:</h3>
          <div className="space-y-1 text-sm font-light text-gray-700">
            <p>Monday: Closed</p>
            <p>Tuesday – Friday:</p>
            <p>11:00 AM – 7:00 PM</p>
            <p className="mt-3">Saturday – Sunday:</p>
            <p>10:00 AM – 8:00 PM</p>
          </div>
        </div>

        {/* Admission */}
        <div>
          <h3 className="text-sm font-normal text-gray-900 mb-4">Admission:</h3>
          <div className="space-y-1 text-sm font-light text-gray-700">
            <p>General: $15</p>
            <p>Students & Seniors: $10</p>
            <p>Children under 12: Free</p>
          </div>
        </div>

        {/* Membership */}
        <div>
          <h3 className="text-sm font-normal text-gray-900 mb-4">Membership</h3>
          <div className="text-sm font-light text-gray-700 leading-relaxed">
            <p>Saturday and Sunday mornings from 9:30 to 10:30 a.m, select galleries are open to members and their guests only.</p>
          </div>
        </div>
      </div>

      {/* Social & Legal Links Row */}
      <div className="flex justify-between items-center mb-20">
        {/* Social Links - Left */}
        <div className="flex gap-6 text-sm font-light text-gray-900">
          <a href="#" className="hover:opacity-60 transition-opacity">Twitter</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Instagram</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Facebook</a>
        </div>

        {/* Legal Links - Right */}
        <div className="flex gap-6 text-sm font-light text-gray-500">
          <span>©All Rights Reserved</span>
          <a href="#" className="hover:opacity-60 transition-opacity">Accessibility</a>
          <a href="#" className="hover:opacity-60 transition-opacity">Privacy Policy</a>
        </div>
      </div>

      {/* Visual Branding Elements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
        {/* Blue Circle with "collectiv" */}
        <div className="flex justify-center md:justify-start">
          <div className="w-80 h-80 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-white text-5xl font-light tracking-wide">collectiv</span>
          </div>
        </div>

        {/* Bordered Box with "cllv." */}
        <div className="flex justify-center md:justify-end items-center">
          <div className="w-80 h-80 border border-gray-300 flex items-center justify-center">
            <span className="text-gray-900 text-4xl font-light">cllv.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};