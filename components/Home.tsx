import React from 'react';
import { ProjectGrid } from './ProjectGrid';
import { FEATURED_PROJECTS, UI_UX_PROJECTS, BRANDING_PROJECTS, WEB_PROJECTS } from '../data/projects';
import { WORK_EXPERIENCE } from '../data/experience';
import { ABOUT_INFO } from '../data/about';
import { Project } from '../types/project';
import { Footer } from './Footer';

interface HomeProps {
  onProjectClick: (item: Project) => void;
}

export const Home: React.FC<HomeProps> = ({ onProjectClick }) => {
  // Split projects for asymmetric layout
  const photographyMain = FEATURED_PROJECTS[0];
  const photographySecondary = FEATURED_PROJECTS.slice(1, 3);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section - Fullscreen with Background Image */}
      <section className="relative w-screen left-1/2 -ml-[50vw] min-h-screen mb-32 flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 bg-gray-900">
          <img
            src="https://picsum.photos/seed/artist-portrait/1920/1080"
            alt="Hero"
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          {/* Noise/Grain overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-30"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 w-full px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
            {/* Left Side - Title */}
            <div className="flex flex-col justify-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4 leading-tight">
                I'm Too Sad to Tell You
              </h1>
              <p className="text-xl md:text-2xl font-light text-gray-300">
                Bas Jan Ader
              </p>
            </div>

            {/* Right Side - Description */}
            <div className="flex flex-col justify-center">
              <p className="text-sm md:text-base font-light text-gray-200 leading-relaxed">
                Dutch/Californian artist Bas Jan Ader was last seen in 1975 when he took off in what would have been the smallest sailboat ever to cross the Atlantic. He left behind a small oeuvre, often using gravity as a medium, which more than 30 years after his disappearance at sea is more influential than ever before.
              </p>

              <div className="mt-8">
                <a
                  href="#more"
                  className="inline-block text-sm md:text-base font-light text-white border-b border-white/50 hover:border-white transition-colors"
                >
                  More
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-white/30"></div>
        </div>
      </section>

      {/* Container for all non-hero sections */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        {/* About Section - Personal Introduction */}
        <section id="about" className="mb-32 scroll-mt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            {/* Image - Left */}
            <div>
              <div className="aspect-square bg-gray-100 overflow-hidden">
                <img
                  src="https://picsum.photos/seed/person-photo/600/600"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Text Content - Right */}
            <div className="flex flex-col justify-between">
              {/* Greeting and Introduction */}
              <div>
                <h2 className="text-2xl md:text-3xl font-light text-gray-900 mb-8">
                  Hiiiiiii everyone,
                </h2>

                <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-700">
                  <p>
                    I'm Zixin from China, and I'm an interaction designer.
                  </p>
                  <p>
                    My background combines industrial design, digital and interaction design, and interface culture. While I define myself as an interaction designer, I don't limit myself to a specific medium. Interaction, to me, operates at different scales — from the relationship between people and products, to interactions between people, between humans and technological artifacts, and between humans and various sensory media. These layered interactions are the focus of my research and design practice.
                  </p>
                  <p>
                    My goal is to design the mediums through which these interactions occur, and to create meaningful connections through them.
                  </p>
                </div>
              </div>

              {/* Bottom Section - Hashtags and CV Links */}
              <div className="mt-8 space-y-6">
                {/* Hashtags */}
                <div className="text-sm text-gray-400 space-y-1">
                  <p>When I'm not designing, you'll probably find me...</p>
                  <p>#RunningWithNoHate</p>
                  <p>#RockNRoll_nerd</p>
                  <p>#CuriousAboutSociety</p>
                  <p>#ProudFeminist</p>
                  <p>#LivingThroughExperience</p>
                </div>

                {/* CV Links */}
                <div>
                  <a
                    href="#cv"
                    className="text-sm text-gray-900 hover:opacity-60 transition-opacity inline-flex items-center gap-1"
                  >
                    → View my CV
                    <span className="text-gray-500">
                      ( <span className="underline hover:no-underline">Chinese Version</span> / <span className="underline hover:no-underline">English Version</span> )
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photography Section - Left large, Right small (only 1) */}
        <section id="projects" className="mb-20 scroll-mt-24">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-base font-normal text-gray-900">Photography</h2>
            <a href="#" className="text-xs text-blue-600 hover:underline">See more</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Large Image - Left */}
            <div
              className="cursor-pointer group"
              onClick={() => onProjectClick(photographyMain)}
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 mb-3">
                <img
                  src={photographyMain.coverImage}
                  alt={photographyMain.title}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
              <h3 className="text-sm font-normal text-gray-900 mb-1">{photographyMain.title}</h3>
              <p className="text-xs text-gray-500">{photographyMain.year}</p>
            </div>

            {/* Small Image - Right (only first one) */}
            <div
              className="cursor-pointer group"
              onClick={() => onProjectClick(photographySecondary[0])}
            >
              <div className="aspect-square overflow-hidden bg-gray-100 mb-3">
                <img
                  src={photographySecondary[0].coverImage}
                  alt={photographySecondary[0].title}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
              <h3 className="text-sm font-normal text-gray-900 mb-1">{photographySecondary[0].title}</h3>
              <p className="text-xs text-gray-500">{photographySecondary[0].year}</p>
            </div>
          </div>
        </section>

        {/* Painting & Drawing Section - 3 Columns */}
        <section className="mb-20">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-base font-normal text-gray-900">Painting & Drawing</h2>
            <a href="#" className="text-xs text-blue-600 hover:underline">See more</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UI_UX_PROJECTS.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className="cursor-pointer group"
                onClick={() => onProjectClick(item)}
              >
                <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-3">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                  />
                </div>
                <h3 className="text-sm font-normal text-gray-900 mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sculpture Section - 3 Columns */}
        <section className="mb-20">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-base font-normal text-gray-900">Sculpture</h2>
            <a href="#" className="text-xs text-blue-600 hover:underline">See more</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRANDING_PROJECTS.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className="cursor-pointer group"
                onClick={() => onProjectClick(item)}
              >
                <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-3">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                  />
                </div>
                <h3 className="text-sm font-normal text-gray-900 mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* This Month Section - 4 Columns Text Cards */}
        <section className="mb-20">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-base font-normal text-gray-900">This Month</h2>
            <a href="#" className="text-xs text-blue-600 hover:underline">See more</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORK_EXPERIENCE.slice(0, 4).map((exp, idx) => (
              <div key={idx} className="space-y-3">
                <div>
                  <h3 className="text-sm font-normal text-gray-900 mb-1">{exp.title}</h3>
                  <p className="text-xs text-gray-500">{exp.period}</p>
                </div>
                <a href="#" className="text-xs text-blue-600 hover:underline inline-block">
                  View
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Next Month Section - 4 Columns Text Cards */}
        <section className="mb-32">
          <div className="flex items-start justify-between mb-6">
            <h2 className="text-base font-normal text-gray-900">Next Month</h2>
            <a href="#" className="text-xs text-blue-600 hover:underline">See more</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WEB_PROJECTS.slice(0, 4).map((project, idx) => (
              <div key={idx} className="space-y-3 cursor-pointer" onClick={() => onProjectClick(project)}>
                <div>
                  <h3 className="text-sm font-normal text-gray-900 mb-1">{project.title}</h3>
                  <p className="text-xs text-gray-500">{project.year}</p>
                </div>
                <a href="#" className="text-xs text-blue-600 hover:underline inline-block">
                  View
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div id="contact" className="scroll-mt-24">
          <Footer />
        </div>
      </div>
    </div>
  );
};