// pages/home.jsx
import { Link } from "react-router-dom";
import { ArrowRight, Download, Code, Server, Globe } from "lucide-react";

export default function Home() {
  const skills = [
    {
      icon: <Code size={24} />,
      title: "Frontend",
      items: ["React", "JavaScript", "HTML/CSS"],
    },
    {
      icon: <Server size={24} />,
      title: "Backend",
      items: ["PHP", "Laravel", "MySQL"],
    },
    {
      icon: <Globe size={24} />,
      title: "Tools",
      items: ["Git & GitHub", "Figma", "VSCode"],
    },
  ];

  return (
    <div className="page fade">
      <div className="home-wrapper">
        <section className="hero-section">
          {/* HERO */}
          <div className="hero-container">
            <div className="profile-frame">
              <img
                src="/images/profile.JPG"
                alt="Jawara Theo Christo"
                className="profile-img"
              />
              <span className="profile-badge">Available for Work</span>
            </div>

            <div className="hero-content">
              <h1 className="page-title">Jawara Theo Christo</h1>
              <p className="page-subtitle">
Informatics Student | Beginner Web Developer              </p>

              <p className="hero-description">
                A Computer Science student who is passionate about web development, continuously learning and building real-world projects to sharpen practical skills.
              </p>

              
            </div>
          </div>

          {/* STATS */}
          <div className="stats-section">
            <div className="stats-grid">
              <StatCard value="4+" label="Projects Completed" />
              <StatCard value="2+" label="Years of Learning" />
              <StatCard value="∞" label="Motivation to Learn" />
            </div>
          </div>

          {/* SKILLS */}
          <div className="skills-section">
            <h2 className="section-title">Core Competencies</h2>

            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-icon">{skill.icon}</div>

                  <h3 className="skill-title">{skill.title}</h3>

                  <div className="skill-tags">
                    {skill.items.map((item, idx) => (
                      <span key={idx} className="skill-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <style jsx>{`
        /* ================== LAYOUT ================== */
        .page {
          width: 100%;
          padding: 0;
        }

        .home-wrapper {
          min-height: 100vh;
          padding: 40px;
          background: rgba(15, 23, 42, 0.3);
        }

        .hero-section {
          max-width: none;
          padding-left: 5vw;
          padding-right: 7vw;
        }


        /* ================== HERO ================== */
        .hero-container {
          display: flex;
          align-items: center;
          gap: 60px;
          margin-bottom: 60px;
          flex-wrap: wrap;
        }

        .profile-frame {
          position: relative;
          flex-shrink: 0;
        }

        .profile-img {
          width: 280px;
          height: 280px;
          border-radius: 50%;
          object-fit: cover;
          border: 8px solid rgba(59, 130, 246, 0.3);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
        }

        .profile-badge {
          position: absolute;
          bottom: 20px;
          right: -15px;
          padding: 10px 20px;
          border-radius: 25px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #10b981, #3b82f6);
          animation: pulse 2s infinite;
        }

        .hero-content {
          max-width: 700px;
        }

        .page-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 15px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .page-subtitle {
          font-size: 1.5rem;
          color: #94a3b8;
          margin-bottom: 25px;
        }

        .hero-description {
          font-size: 1.125rem;
          line-height: 1.7;
          color: #cbd5e1;
          margin-bottom: 35px;
        }

        .hero-actions {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        /* ================== BUTTONS ================== */
        .btn-primary,
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 16px 32px;
          border-radius: 12px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .btn-primary {
          color: #fff;
          text-decoration: none;
          border: none;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        }

        .btn-primary:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(59, 130, 246, 0.4);
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-5px);
        }

        /* ================== STATS ================== */
        .stats-section {
          margin: 60px 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 900px;
          margin: 0 auto;
        }

        .stat-card {
          padding: 30px;
          text-align: center;
          border-radius: 20px;
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-10px);
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          color: #94a3b8;
        }

        /* ================== SKILLS ================== */
        .skills-section {
          margin-top: 80px;
        }

        .section-title {
          text-align: center;
          font-size: 2.5rem;
          margin-bottom: 50px;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .skill-card {
          padding: 40px 30px;
          text-align: center;
          border-radius: 20px;
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: 0.3s ease;
        }

        .skill-card:hover {
          transform: translateY(-10px);
        }

        .skill-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 25px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #3b82f6;
          background: rgba(59, 130, 246, 0.15);
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .skill-tag {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          color: #3b82f6;
          background: rgba(59, 130, 246, 0.15);
        }

        /* ================== ANIMATION ================== */
        @keyframes pulse {
          50% {
            transform: scale(1.05);
          }
        }

        /* ================== RESPONSIVE ================== */
        @media (max-width: 768px) {
          .hero-container {
            flex-direction: column;
            text-align: center;
          }

          .stats-grid,
          .skills-grid {
            grid-template-columns: 1fr;
            max-width: 400px;
          }
        }
      `}</style>
    </div>
  );
}

/* ================== COMPONENT ================== */
function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-number">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
