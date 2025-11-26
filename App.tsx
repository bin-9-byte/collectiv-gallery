import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ProjectDetail } from './components/ProjectDetail';
import { Project } from './types/project';
import { PageRoute } from './types/routes';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showHeader, setShowHeader] = useState(false);

  // Scroll listener to show header after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      // Show header after scrolling 80vh (most of hero section)
      const scrollThreshold = window.innerHeight * 0.8;
      setShowHeader(window.scrollY > scrollThreshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset header visibility when changing pages
  useEffect(() => {
    if (currentPage !== 'home') {
      setShowHeader(true);
    } else {
      setShowHeader(window.scrollY > window.innerHeight * 0.8);
    }
  }, [currentPage]);

  const handleNavigation = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'portfolio':
        return <Portfolio onProjectClick={handleProjectClick} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onProjectClick={handleProjectClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <Header
        onNavigate={handleNavigation}
        currentPage={currentPage}
        showHeader={showHeader}
      />

      <main className={currentPage === 'home' ? '' : 'pt-24'}>
        <div className={currentPage === 'home' ? '' : 'max-w-7xl mx-auto px-8 md:px-12 py-12'}>
          {renderContent()}
        </div>
        {currentPage !== 'home' && <Footer />}
      </main>

      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
};

export default App;