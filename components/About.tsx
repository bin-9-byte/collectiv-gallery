import React from 'react';
import { ABOUT_INFO, SOCIAL_LINKS } from '../data/about';
import { WORK_EXPERIENCE, EDUCATION } from '../data/experience';
import { SKILLS_BY_CATEGORY } from '../data/skills';

export const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <header className="mb-20 text-center">
        <h1 className="text-3xl font-light tracking-[0.2em] mb-4 text-gray-800">about</h1>
        <p className="text-sm font-light text-gray-600">{ABOUT_INFO.tagline}</p>
      </header>

      {/* Bio Section */}
      <section className="mb-24 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Photo */}
          <div className="md:col-span-2">
            <div className="aspect-[3/4] bg-gray-200 rounded-sm overflow-hidden">
              <img
                src="https://picsum.photos/seed/designer-portrait/600/800"
                alt="Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Bio Text */}
          <div className="md:col-span-3 flex flex-col justify-center">
            <div className="text-sm leading-relaxed text-gray-700 space-y-4">
              {ABOUT_INFO.bio.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-light text-gray-900">{ABOUT_INFO.stats.experience}</div>
                <div className="text-xs text-gray-500 mt-1">experience</div>
              </div>
              <div>
                <div className="text-2xl font-light text-gray-900">{ABOUT_INFO.stats.projects}</div>
                <div className="text-xs text-gray-500 mt-1">projects</div>
              </div>
              <div>
                <div className="text-2xl font-light text-gray-900">{ABOUT_INFO.stats.clients}</div>
                <div className="text-xs text-gray-500 mt-1">clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mb-24">
        <h2 className="text-xl font-light tracking-wide mb-10 text-center text-gray-800">skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(SKILLS_BY_CATEGORY).map(([key, skills]) => (
            <div key={key}>
              <h3 className="text-sm font-light text-gray-600 mb-4 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </h3>
              <div className="space-y-2">
                {skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="text-sm font-light text-gray-800"
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-24">
        <h2 className="text-xl font-light tracking-wide mb-10 text-center text-gray-800">experience</h2>
        <div className="max-w-3xl mx-auto space-y-8">
          {WORK_EXPERIENCE.map((exp, idx) => (
            <div key={idx} className="border-l-2 border-gray-200 pl-6">
              <div className="text-xs text-gray-500 mb-1">{exp.period}</div>
              <h3 className="text-base font-light text-gray-900 mb-1">{exp.title}</h3>
              <div className="text-sm text-gray-600 mb-2">
                {exp.company && exp.location && `${exp.company} • ${exp.location}`}
              </div>
              {exp.description && (
                <p className="text-sm text-gray-700 mb-3">{exp.description}</p>
              )}
              {exp.highlights && (
                <ul className="space-y-1">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="text-sm text-gray-600 flex items-start">
                      <span className="mr-2 text-gray-400">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-24">
        <h2 className="text-xl font-light tracking-wide mb-10 text-center text-gray-800">education</h2>
        <div className="max-w-3xl mx-auto space-y-8">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="border-l-2 border-gray-200 pl-6">
              <div className="text-xs text-gray-500 mb-1">{edu.period}</div>
              <h3 className="text-base font-light text-gray-900 mb-1">{edu.title}</h3>
              <div className="text-sm text-gray-600">
                {edu.company && edu.location && `${edu.company} • ${edu.location}`}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Links */}
      <section className="text-center">
        <h2 className="text-xl font-light tracking-wide mb-10 text-gray-800">connect</h2>
        <div className="flex justify-center gap-6">
          {SOCIAL_LINKS.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-light text-gray-700 hover:opacity-60 transition-opacity"
            >
              {social.platform}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};