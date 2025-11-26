import React from 'react';
import {
  UI_UX_PROJECTS,
  BRANDING_PROJECTS,
  WEB_PROJECTS
} from '../data/projects';
import { Project } from '../types/project';

interface ProjectItemProps {
  item: Project;
  onClick: (item: Project) => void;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ item, onClick }) => (
  <div className="flex flex-col gap-3 group cursor-pointer" onClick={() => onClick(item)}>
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
);

interface PortfolioProps {
  onProjectClick: (item: Project) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onProjectClick }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-20 text-center">
        <h1 className="text-3xl font-light tracking-[0.2em] mb-4 text-gray-800">projects</h1>
        <p className="text-sm font-light text-gray-600 max-w-2xl mx-auto">
          A curated selection of design work spanning UI/UX, branding, and web design.
        </p>
      </header>

      {/* UI/UX Design */}
      <section className="mb-24">
        <h2 className="text-lg font-light tracking-wide mb-10 text-gray-700">UI/UX Design</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {UI_UX_PROJECTS.map((item, idx) => <ProjectItem key={idx} item={item} onClick={onProjectClick} />)}
        </div>
      </section>

      {/* Branding */}
      <section className="mb-24">
        <h2 className="text-lg font-light tracking-wide mb-10 text-gray-700">Branding</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {BRANDING_PROJECTS.map((item, idx) => <ProjectItem key={idx} item={item} onClick={onProjectClick} />)}
        </div>
      </section>

      {/* Web Design */}
      <section className="mb-24">
        <h2 className="text-lg font-light tracking-wide mb-10 text-gray-700">Web Design</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {WEB_PROJECTS.map((item, idx) => <ProjectItem key={idx} item={item} onClick={onProjectClick} />)}
        </div>
      </section>
    </div>
  );
};