// pages/about.jsx
import { Calendar, MapPin, GraduationCap, Award } from "lucide-react";

function About() {
  return (
    <div className="page fade page-container">
      <div className="about-container">
        <div className="text-center mb-12">
          <h1 className="page-title">About Me</h1>
          <p className="page-subtitle">
            Learn more about my background, education, and experience
          </p>
        </div>

        {/* Introduction */}
        <div className="card mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-2xl font-bold">JC</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Jawara Theo Christo</h2>
              <div className="flex gap-6 mt-2">
                <span className="flex items-center gap-2 text-gray-400">
                  <Calendar size={16} /> 22 Years
                </span>
                <span className="flex items-center gap-2 text-gray-400">
                  <MapPin size={16} /> Yogyakarta, Sleman, ID
                </span>
              </div>
            </div>
          </div>
          <p className="text-gray-300 leading-relaxed">
I am a Computer Science student with a strong interest in web development, currently learning and building projects to improve my skills. Outside of programming, I enjoy hiking, photography, and exploring basic design, which help me develop creativity, attention to detail, and a balanced perspective in my work.          </p>
        </div>

        {/* Education & Experience */}
        <div className="grid grid-2 gap-8 mb-8">
          <div>
            <h2 className="section-title flex items-center gap-2">
              <GraduationCap size={24} /> Education
            </h2>
            <div className="space-y-4">
              <div className="card">
                <div className="text-sm text-blue-400 mb-1">2022 - Present</div>
                <h3 className="text-lg font-semibold">Bachelor of Computer Science (Informatics)</h3>
                <p className="text-gray-400">Atma Jaya University Yogyakarta</p>
              </div>
              <div className="card">
                <div className="text-sm text-blue-400 mb-1">2019 - 2022</div>
                <h3 className="text-lg font-semibold">Senior High School - Social Sciences</h3>
                <p className="text-gray-400">SMA Budya Wacana Yogyakarta</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="section-title flex items-center gap-2">
              <Award size={24} /> Experience
            </h2>
            <div className="space-y-4">
              <div className="card">
                <div className="text-sm text-blue-400 mb-1">2022 - Present</div>
                <h3 className="text-lg font-semibold">Campus Project Experience</h3>
                <p className="text-gray-400">Developed and completed various web-based projects during university studies.</p>
              </div>
              <div className="card">
                <div className="text-sm text-blue-400 mb-1">2022 - Present</div>
                <h3 className="text-lg font-semibold">Multimedia Ministry Volunteer</h3>
                <p className="text-gray-400">Handling multimedia, visuals, and technical support for church services.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="card">
          <h2 className="section-title mb-6">Technical Skills</h2>
          <div className="grid grid-3 gap-4">
            <div>
              <h3 className="font-semibold mb-3">Frontend</h3>
              <div className="space-y-2">
                {['React', 'Responsive Design', 'HTML/CSS', 'JavaScript'].map(skill => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Backend</h3>
              <div className="space-y-2">
                {['Node.js', 'Database Fundamentals', 'MongoDB', 'MySQL'].map(skill => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Tools</h3>
              <div className="space-y-2">
                {['Git', 'VS Code', 'Figma'].map(skill => (
                  <div key={skill} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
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
      radial-gradient(circle at 10% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%);
    z-index: -1;
  }
  
  .about-container {
    max-width: none;
          padding-left: 5vw;
          padding-right: 10vw;
  }
  
  .text-center {
    text-align: center;
    margin-bottom: 60px;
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
  
  .card {
    background: linear-gradient(135deg, 
      rgba(30, 41, 59, 0.9) 0%,
      rgba(15, 23, 42, 0.95) 100%
    );
    border-radius: 25px;
    padding: 40px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
  }
  
  .card:hover {
    border-color: rgba(59, 130, 246, 0.3);
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.2),
      0 0 40px rgba(59, 130, 246, 0.1);
  }
  
  .mb-6 {
    margin-bottom: 30px;
  }
  
  .mb-8 {
    margin-bottom: 50px;
  }
  
  .mb-12 {
    margin-bottom: 70px;
  }
  
  .flex {
    display: flex;
  }
  
  .items-center {
    align-items: center;
  }
  
  .gap-2 {
    gap: 8px;
  }
  
  .gap-4 {
    gap: 16px;
  }
  
  .gap-6 {
    gap: 24px;
  }
  
  .w-16 {
    width: 64px;
  }
  
  .h-16 {
    height: 64px;
  }
  
  .rounded-full {
    border-radius: 50%;
  }
  
  .bg-gradient-to-r {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  }
  
  .from-blue-500 {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  }
  
  .to-purple-500 {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  }
  
  .text-2xl {
    font-size: 1.5rem;
    font-weight: 700;
  }
  
  .font-bold {
    font-weight: 700;
  }
  
  .text-gray-300 {
    color: #cbd5e1;
  }
  
  .text-gray-400 {
    color: #94a3b8;
  }
  
  .text-blue-400 {
    color: #60a5fa;
  }
  
  .mt-2 {
    margin-top: 8px;
  }
  
  .leading-relaxed {
    line-height: 1.7;
  }
  
  .grid-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
  
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 40px;
  }
  
  .space-y-4 > * + * {
    margin-top: 16px;
  }
  
  .space-y-2 > * + * {
    margin-top: 8px;
  }
  
  .section-title {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 30px;
    color: #f1f5f9;
  }
  
  .text-sm {
    font-size: 0.875rem;
  }
  
  .text-lg {
    font-size: 1.25rem;
  }
  
  .font-semibold {
    font-weight: 600;
  }
  
  .w-2 {
    width: 8px;
  }
  
  .h-2 {
    height: 8px;
  }
  
  .bg-blue-500 {
    background-color: #3b82f6;
  }
  
  .bg-purple-500 {
    background-color: #8b5cf6;
  }
  
  .bg-green-500 {
    background-color: #10b981;
  }
  
  /* Responsive Design */
  @media (max-width: 1024px) {
    .page-container {
      padding: 30px 15px;
    }
    
    .page-title {
      font-size: 3rem;
    }
    
    .page-subtitle {
      font-size: 1.25rem;
    }
    
    .grid-2,
    .grid-3 {
      gap: 30px;
    }
    
    .card {
      padding: 35px;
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
    
    .grid-2 {
      grid-template-columns: 1fr;
    }
    
    .grid-3 {
      grid-template-columns: repeat(2, 1fr);
    }
    
    .section-title {
      font-size: 1.75rem;
    }
    
    .card {
      padding: 30px;
    }
    
    .text-center {
      margin-bottom: 50px;
    }
  }
  
  @media (max-width: 640px) {
    .grid-3 {
      grid-template-columns: 1fr;
    }
    
    .page-title {
      font-size: 2.25rem;
    }
    
    .flex.gap-6 {
      flex-direction: column;
      gap: 10px;
      align-items: flex-start;
    }
    
    .w-16 {
      width: 56px;
      height: 56px;
    }
    
    .text-2xl {
      font-size: 1.25rem;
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
    
    .card {
      padding: 25px 20px;
    }
    
    .section-title {
      font-size: 1.5rem;
    }
    
    .grid-2,
    .grid-3 {
      gap: 20px;
    }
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
`}</style>
    </div>
  );
}

export default About;