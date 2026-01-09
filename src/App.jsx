import { useState } from "react";
import { 
  Home, User, Briefcase, Mail, 
  Github, Linkedin, Instagram, FileText 
} from "lucide-react";
import HomePage from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/projects";
import Contact from "./pages/contact";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "contact":
        return <Contact />;
      default:
        return <HomePage />;
    }
  };

  const navItems = [
    { id: "home", label: "Home", icon: <Home size={20} /> },
    { id: "about", label: "About", icon: <User size={20} /> },
    { id: "projects", label: "Projects", icon: <Briefcase size={20} /> },
    { id: "contact", label: "Contact", icon: <Mail size={20} /> },
  ];

  return (
    <div className="app">
      {/* Mobile Menu Button */}
      <button 
        className="mobile-menu-btn"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <div className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      {/* SIDEBAR - KONSISTEN */}
      <nav className={`sidebar ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">JC</div>
          <div className="header-text">
            <h2>Jawara Theo</h2>
            <p>Beginner Web Developer</p>
          </div>
        </div>

        <div className="nav-items">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setPage(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`nav-btn ${page === item.id ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Social Links */}
        <div className="social-section">
          <p className="social-title">Connect with me</p>
          <div className="social-links">
            <a href="https://github.com/Theoheree" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/theo-christo-629072384/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/thee.ow/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="sidebar-footer">
          <p>© 2026 Jawara Theo Christo</p>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="content">{renderPage()}</main>
    </div>
  );
}

export default App;