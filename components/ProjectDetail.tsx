import React, { useEffect } from 'react';
import { Project } from '../types/project';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onClose }) => {
  useEffect(() => {
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-in fade-in duration-300">
      <div className="relative w-full h-full max-w-7xl max-h-[95vh] m-4 bg-white overflow-hidden flex">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Section (Left) */}
        <div className="w-full md:w-3/5 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Info Section (Right) */}
        <div className="w-full md:w-2/5 p-8 md:p-12 overflow-y-auto">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-medium mb-3">{project.title}</h2>
              <p className="text-lg text-gray-600">{project.client}</p>
              <p className="text-sm text-gray-500 mt-1">{project.role} • {project.year}</p>
            </div>

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Description */}
            {project.description && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 uppercase mb-2">About</h3>
                <p className="text-gray-800 leading-relaxed">{project.description}</p>
              </div>
            )}

            {/* Challenge */}
            {project.challenge && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 uppercase mb-2">Challenge</h3>
                <p className="text-gray-800 leading-relaxed">{project.challenge}</p>
              </div>
            )}

            {/* Solution */}
            {project.solution && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 uppercase mb-2">Solution</h3>
                <p className="text-gray-800 leading-relaxed">{project.solution}</p>
              </div>
            )}

            {/* Outcome */}
            {project.outcome && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 uppercase mb-2">Outcome</h3>
                <p className="text-gray-800 leading-relaxed">{project.outcome}</p>
              </div>
            )}

            {/* Tools */}
            {project.tools && project.tools.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 uppercase mb-2">Tools Used</h3>
                <p className="text-gray-800">{project.tools.join(', ')}</p>
              </div>
            )}

            {/* Duration */}
            {project.duration && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 uppercase mb-2">Duration</h3>
                <p className="text-gray-800">{project.duration}</p>
              </div>
            )}

            {/* External Link */}
            {project.url && (
              <div className="mt-auto pt-6">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  View Live Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};