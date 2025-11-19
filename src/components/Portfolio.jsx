import React, { useState, useRef } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const scrollContainerRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: 'Audio NLP Learning Platform',
      category: 'web',
      image: 'fas fa-headphones',
      description: 'An interactive platform for learning Natural Language Processing concepts through audio processing. Features real-time audio analysis, speech recognition, and educational modules.',
      technologies: ['React', 'Python', 'TensorFlow', 'Web Audio API', 'FastAPI', 'SQL', 'Docker'],
      liveLink: '#',
      githubLink: 'https://github.com/umar-zayyar/Audio-NLP',
      featured: true
    },
    {
      id: 2,
      title: 'HomeSure Application',
      category: 'app',
      image: 'fas fa-home',
      description: 'A comprehensive property management mobile app for homeowners and tenants. Includes maintenance tracking, payment processing, document storage, and real-time communication features.',
      technologies: ['React Native', 'Stripe', 'Node.js', 'MongoDB'],
      liveLink: '#',
      githubLink: 'https://github.com/umar-zayyar/Home-Sure-App',
      featured: true
    },
    {
      id: 3,
      title: 'AI Automation ChatBot',
      category: 'web',
      image: 'fas fa-robot',
      description: 'Intelligent chatbot powered by advanced AI for customer service automation. Features natural language understanding, multi-platform integration, and customizable workflows.',
      technologies: ['Python', 'OpenAI API', 'React', 'WebSocket', 'PostgreSQL'],
      liveLink: '+1 (555)-169-2906',
      githubLink: '#',
      featured: true
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'web', label: 'Web Applications' },
    { key: 'app', label: 'Mobile Apps' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <div className="section-title">
          <h2>My Portfolio</h2>
          <p>Showcasing my latest projects and creative work</p>
        </div>
        
        <div className="portfolio-header">
          <div className="portfolio-filters">
            {filters.map(filter => (
              <button
                key={filter.key}
                className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
          
          <div className="portfolio-controls">
            <button className="control-btn" onClick={scrollLeft}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="control-btn" onClick={scrollRight}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        <div className="portfolio-horizontal-container">
          <div className="portfolio-scroll-container" ref={scrollContainerRef}>
            {filteredProjects.map(project => (
              <div key={project.id} className="portfolio-horizontal-item">
                <div className={`portfolio-horizontal-card ${project.featured ? 'featured' : ''}`}>
                  {project.featured && (
                    <div className="featured-badge">
                      <i className="fas fa-star"></i>
                      Featured
                    </div>
                  )}
                  
                  <div className="card-header">
                    <div className="project-icon">
                      <i className={project.image}></i>
                    </div>
                    <div className="project-info">
                      <h3>{project.title}</h3>
                      <span className="project-category">{project.category}</span>
                    </div>
                  </div>

                  <div className="card-body">
                    <p>{project.description}</p>
                    
                    <div className="technologies">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="card-footer">
                    <div className="project-links">
                      <a href={project.liveLink} className="project-link">
                        <i className="fas fa-external-link-alt"></i>
                        Live Demo
                      </a>
                      <a href={project.githubLink} className="project-link">
                        <i className="fab fa-github"></i>
                        GitHub
                      </a>
                    </div>
                    <div className="project-actions">
                      <button className="action-btn primary">
                        <i className="fas fa-eye"></i>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="portfolio-indicators">
          <div className="scroll-indicator">
            <i className="fas fa-arrows-alt-h"></i>
            <span>Scroll horizontally to view more projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;