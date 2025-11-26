import React from 'react';
import { Project } from '../types/project';

interface ProjectGridProps {
  title: string;
  items: Project[];
  onProjectClick: (item: Project) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ title, items, onProjectClick }) => {
  return (
    <section className="mb-24">
      {title && <h2 className="text-xl font-light tracking-wide mb-12 text-gray-800">{title}</h2>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-3 group cursor-pointer"
            onClick={() => onProjectClick(item)}
          >
            <div className={`w-full overflow-hidden bg-gray-100 ${item.aspect}`}>
              <img
                src={item.coverImage}
                alt={item.title}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-light text-gray-900 group-hover:opacity-60 transition-opacity">
                {item.title}
              </span>
              <span className="text-xs font-light text-gray-500">{item.client} • {item.year}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};