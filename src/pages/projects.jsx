import { useState } from "react";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  
  const projects = [
    {
      title: "Web Programming Course Project",
      description: "In this Web Programming course, we built a website from scratch by simulating a real client project with a banking theme, and I was responsible for developing the front-end.",
      image: "/images/pw.png",
      tags: ["React", "CSS", "Laravel", "Responsive"],
      featured: false,
      category: "frontend"
    },
    {
      title: "Platform-Based Programming Course Project",
      description: "In this course, I worked on a project to develop a travel application using Dart. My teammate and I shared responsibilities in building both the front-end and back-end, with my main focus being on the front-end development.",
      image: "/images/pbp.png",
      tags: ["Laravel", "Dart", "MySQL", "PHP"],
      featured: false,
      category: "fullstack"
    },
    {
      title: "Software Development Project Course",
      description: "We developed both a web and mobile application for a simulated client project called Reuse Mart, a platform for buying and selling second-hand goods. In this project, I was responsible for both front-end and back-end development.",
      image: "/images/p3l.png",
      tags: ["Laravel", "MySQL", "Dart", "API"],
      featured: true,
      category: "fullstack"
    },
    {
      title: "Community Service (KKN) Project",
      description: "I worked on creating a profile video and developing the Padukuhan Pucung website, which includes UMKM information, community activities, and local history. I was responsible for the front-end development.",
      image: "/images/kkn.png",
      tags: ["Laravel", "MySQL", "HTML", "CSS"],
      featured: true,
      category: "frontend"
    }
  ];

  const filters = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    { id: "frontend", label: "Frontend" },
    { id: "fullstack", label: "Fullstack" }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === "all") return true;
    if (activeFilter === "featured") return project.featured;
    return project.category === activeFilter;
  });

  return (
    <div className="page fade page-container">
      <div className="projects-wrapper">
        <div className="projects-header">
          <h1 className="page-title">My Projects</h1>
          <p className="page-subtitle">
            A collection of my latest works that reflect my learning journey and the development of my skills.
          </p>
        </div>

        {/* Stats */}
        <div className="projects-stats">
          <div className="stat-card">
            <div className="stat-number">{projects.length}</div>
            <div className="stat-label">Total Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{projects.filter(p => p.featured).length}</div>
            <div className="stat-label">Featured Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">8+</div>
            <div className="stat-label">Technology</div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="filter-container">
          <div className="filter-title">Category Filter</div>
          <div className="filter-buttons">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className={`project-card ${project.featured ? 'featured' : ''}`}>
              <div className="project-image-container">
                <div className="project-image">
  <img
    src={project.image}
    alt={project.title}
    className="project-img"
  />
  {project.featured && (
    <div className="featured-badge">Featured</div>
  )}
</div>
              </div>
              
              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
                
                <div className="project-preview">
                  <div className="preview-text">Preview Project</div>
                  <div className="tech-stack">
                    <span>Tech Stack:</span>
                    <div className="tech-icons">
                      {project.tags.slice(0, 3).map((tag, idx) => (
                        <div key={idx} className="tech-icon">{tag.charAt(0)}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📂</div>
            <h3 className="empty-title">Tidak ada projek ditemukan</h3>
            <p className="empty-text">Coba pilih filter yang berbeda</p>
            <button 
              onClick={() => setActiveFilter("all")}
              className="reset-btn"
            >
              Tampilkan Semua Projek
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
  .page {
    width: 100%;
    max-width: 100%;
    padding: 0;
    overflow-x: hidden;
  }
  
  .page-container {
    padding: 40px 20px;
    min-height: 100vh;
    background: linear-gradient(135deg, 
      rgba(15, 23, 42, 0.95) 0%,
      rgba(15, 23, 42, 0.98) 100%
    );
    position: relative;
  }
  
  .page-container::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 90% 10%, rgba(59, 130, 246, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 10% 90%, rgba(139, 92, 246, 0.08) 0%, transparent 50%);
    z-index: -1;
  }
  
  .projects-wrapper {
    max-width: 1400px;
    margin: 0 auto;
    width: 100%;
  }
  
  .projects-header {
    text-align: center;
    margin-bottom: 60px;
    padding: 0 20px;
  }
  
  .page-title {
    font-size: 3.5rem;
    font-weight: 800;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6, #10b981);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 1.1;
  }
  
  .page-subtitle {
     font-size: 1.5rem;
    color: #94a3b8;
    font-weight: 500;
    max-width: 600px;
    margin: 0 auto;
  }
  
  .projects-stats {
    display: flex;
    justify-content: center;
    gap: 40px;
    margin: 70px 0;
    flex-wrap: wrap;
  }
  
  .stat-card {
    background: linear-gradient(135deg, 
      rgba(30, 41, 59, 0.9) 0%,
      rgba(15, 23, 42, 0.95) 100%
    );
    border-radius: 25px;
    padding: 40px 30px;
    text-align: center;
    border: 1px solid rgba(255, 255, 255, 0.15);
    min-width: 180px;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
  }
  
  .stat-card:hover {
    transform: translateY(-10px);
    border-color: rgba(59, 130, 246, 0.5);
    box-shadow: 
      0 20px 50px rgba(0, 0, 0, 0.3),
      0 0 60px rgba(59, 130, 246, 0.2);
  }
  
  .stat-number {
    font-size: 3.5rem;
    font-weight: 800;
    margin-bottom: 10px;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6, #10b981);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .stat-label {
    color: #94a3b8;
    font-size: 1.1rem;
    font-weight: 500;
    letter-spacing: 0.5px;
  }
  
  .filter-container {
    max-width: 900px;
    margin: 0 auto 60px;
    padding: 40px;
    background: linear-gradient(135deg, 
      rgba(30, 41, 59, 0.9) 0%,
      rgba(15, 23, 42, 0.95) 100%
    );
    border-radius: 25px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;
  }
  
  .filter-container:hover {
    border-color: rgba(59, 130, 246, 0.3);
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.2),
      0 0 40px rgba(59, 130, 246, 0.1);
  }
  
  .filter-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #f1f5f9;
    margin-bottom: 25px;
    text-align: center;
  }
  
  .filter-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 15px;
  }
  
  .filter-btn {
    padding: 14px 32px;
    border-radius: 25px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: rgba(255, 255, 255, 0.12);
    color: #cbd5e1;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1.05rem;
    font-weight: 600;
    backdrop-filter: blur(10px);
  }
  
  .filter-btn:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-3px);
  }
  
  .filter-btn.active {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    border-color: transparent;
    transform: translateY(-5px);
    box-shadow: 
      0 10px 30px rgba(59, 130, 246, 0.4),
      0 0 40px rgba(59, 130, 246, 0.2);
  }
  
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
    gap: 40px;
    max-width: 1300px;
    margin: 0 auto;
  }
  
  .project-card {
    background: linear-gradient(135deg, 
      rgba(30, 41, 59, 0.9) 0%,
      rgba(15, 23, 42, 0.95) 100%
    );
    border-radius: 30px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.15);
    transition: all 0.4s ease;
    position: relative;
    backdrop-filter: blur(10px);
  }
  
  .project-card.featured {
    border: 2px solid rgba(59, 130, 246, 0.5);
    background: linear-gradient(135deg, 
      rgba(59, 130, 246, 0.15) 0%,
      rgba(30, 41, 59, 0.9) 50%,
      rgba(15, 23, 42, 0.95) 100%
    );
  }
  
  .project-card:hover {
    transform: translateY(-15px);
    border-color: rgba(59, 130, 246, 0.6);
    box-shadow: 
      0 25px 60px rgba(0, 0, 0, 0.3),
      0 0 80px rgba(59, 130, 246, 0.2);
  }
  
  .project-image-container {
    position: relative;
    height: 250px;
    overflow: hidden;
  }
  
  .project-image {
    width: 100%;
    height: 100%;
    position: relative;
  }
  
.project-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

  .image-placeholder {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #0f172a, #1e293b);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .placeholder-content {
    text-align: center;
  }
  
  .project-initial {
    font-size: 5rem;
    font-weight: 800;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    opacity: 0.3;
  }
  
  .featured-badge {
    position: absolute;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #f59e0b, #d97706);
    color: white;
    padding: 10px 25px;
    border-radius: 25px;
    font-size: 1rem;
    font-weight: 700;
    box-shadow: 
      0 8px 20px rgba(245, 158, 11, 0.4),
      0 0 30px rgba(245, 158, 11, 0.2);
    z-index: 2;
    letter-spacing: 0.5px;
  }
  
  .project-content {
    padding: 40px;
  }
  
  .project-category {
    display: inline-block;
    background: linear-gradient(135deg, rgba(139, 92, 246, 0.25), rgba(59, 130, 246, 0.25));
    color: #8b5cf6;
    padding: 10px 25px;
    border-radius: 25px;
    font-size: 0.95rem;
    font-weight: 700;
    margin-bottom: 20px;
    border: 1px solid rgba(139, 92, 246, 0.3);
  }
  
  .project-title {
    font-size: 2rem;
    font-weight: 800;
    color: #f1f5f9;
    margin-bottom: 20px;
    line-height: 1.3;
  }
  
  .project-description {
    color: #cbd5e1;
    line-height: 1.7;
    margin-bottom: 25px;
    font-size: 1.125rem;
  }
  
  .project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 30px;
  }
  
  .tag {
    background: rgba(59, 130, 246, 0.2);
    color: #3b82f6;
    padding: 10px 22px;
    border-radius: 25px;
    font-size: 0.95rem;
    font-weight: 600;
    border: 1px solid rgba(59, 130, 246, 0.3);
    transition: all 0.3s ease;
  }
  
  .tag:hover {
    background: rgba(59, 130, 246, 0.3);
    transform: translateY(-2px);
  }
  
  .project-preview {
    padding-top: 25px;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .preview-text {
    color: #f1f5f9;
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: 0.5px;
  }
  
  .tech-stack {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .tech-stack span {
    color: #94a3b8;
    font-size: 0.95rem;
    font-weight: 500;
  }
  
  .tech-icons {
    display: flex;
    gap: 8px;
  }
  
  .tech-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #f1f5f9;
    font-size: 0.95rem;
    font-weight: 700;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;
  }
  
  .tech-icon:hover {
    transform: scale(1.1);
    background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3));
  }
  
  .empty-state {
    text-align: center;
    padding: 100px 20px;
    max-width: 600px;
    margin: 0 auto;
  }
  
  .empty-icon {
    font-size: 5rem;
    margin-bottom: 30px;
    opacity: 0.7;
  }
  
  .empty-title {
    font-size: 2.5rem;
    color: #f1f5f9;
    margin-bottom: 15px;
    font-weight: 700;
  }
  
  .empty-text {
    color: #94a3b8;
    margin-bottom: 40px;
    font-size: 1.25rem;
    line-height: 1.6;
  }
  
  .reset-btn {
    padding: 18px 45px;
    border-radius: 15px;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    border: none;
    cursor: pointer;
    font-weight: 700;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
  }
  
  .reset-btn:hover {
    transform: translateY(-5px);
    box-shadow: 
      0 15px 35px rgba(59, 130, 246, 0.4),
      0 0 50px rgba(59, 130, 246, 0.2);
  }
  
  /* Animation */
  .fade {
    animation: fadeIn 0.8s ease-out;
  }
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* Responsive Design */
  @media (max-width: 1200px) {
    .page-container {
      padding: 30px 15px;
    }
    
    .page-title {
      font-size: 3.5rem;
    }
    
    .projects-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 30px;
    }
  }
  
  @media (max-width: 1024px) {
    .page-title {
      font-size: 3rem;
    }
    
    .page-subtitle {
      font-size: 1.25rem;
    }
    
    .projects-stats {
      gap: 30px;
      margin: 50px 0;
    }
    
    .stat-card {
      padding: 35px 25px;
      min-width: 160px;
    }
    
    .stat-number {
      font-size: 3rem;
    }
    
    .project-title {
      font-size: 1.75rem;
    }
    
    .project-description {
      font-size: 1rem;
    }
  }
  
  @media (max-width: 900px) {
    .projects-grid {
      grid-template-columns: 1fr;
      max-width: 600px;
    }
    
    .filter-buttons {
      justify-content: center;
    }
    
    .filter-btn {
      padding: 12px 28px;
    }
    
    .project-image-container {
      height: 220px;
    }
  }
  
  @media (max-width: 768px) {
    .page-container {
      padding: 20px 10px;
    }
    
    .page-title {
      font-size: 2.5rem;
    }
    
    .page-subtitle {
      font-size: 1.125rem;
    }
    
    .projects-stats {
      flex-direction: column;
      align-items: center;
      margin: 40px 0;
    }
    
    .stat-card {
      width: 100%;
      max-width: 300px;
    }
    
    .filter-container {
      padding: 30px 20px;
      margin-bottom: 40px;
    }
    
    .filter-title {
      font-size: 1.3rem;
    }
    
    .project-content {
      padding: 30px 25px;
    }
    
    .project-title {
      font-size: 1.5rem;
    }
    
    .project-preview {
      flex-direction: column;
      gap: 20px;
      align-items: flex-start;
    }
    
    .empty-title {
      font-size: 2rem;
    }
    
    .empty-icon {
      font-size: 4rem;
    }
  }
  
  @media (max-width: 640px) {
    .page-title {
      font-size: 2.25rem;
    }
    
    .filter-buttons {
      flex-direction: column;
      align-items: center;
    }
    
    .filter-btn {
      width: 100%;
      max-width: 250px;
    }
    
    .project-image-container {
      height: 180px;
    }
    
    .project-initial {
      font-size: 4rem;
    }
    
    .featured-badge {
      padding: 8px 20px;
      font-size: 0.9rem;
    }
  }
  
  @media (max-width: 480px) {
    .page-container {
      padding: 15px 5px;
    }
    
    .page-title {
      font-size: 2rem;
    }
    
    .page-subtitle {
      font-size: 1rem;
    }
    
    .stat-card {
      padding: 30px 20px;
    }
    
    .stat-number {
      font-size: 2.5rem;
    }
    
    .stat-label {
      font-size: 1rem;
    }
    
    .project-content {
      padding: 25px 20px;
    }
    
    .project-category {
      padding: 8px 20px;
      font-size: 0.9rem;
    }
    
    .tag {
      padding: 8px 18px;
      font-size: 0.9rem;
    }
    
    .reset-btn {
      padding: 16px 35px;
      font-size: 1rem;
    }
    
    .empty-icon {
      font-size: 3.5rem;
    }
    
    .empty-title {
      font-size: 1.75rem;
    }
    
    .empty-text {
      font-size: 1.1rem;
    }
  }
`}</style>
    </div>
  );
}

export default Projects;