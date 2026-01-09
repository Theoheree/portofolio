// pages/contact.jsx
import { Mail, Phone, MapPin, Github, Linkedin, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <div className="page fade">
      <section className="contact-wrapper">
        <div className="contact-container">
          {/* HEADER */}
          <header className="contact-header">
            <h1 className="page-title">Get In Touch</h1>
            <p className="page-subtitle">
              Have a project in mind or want to collaborate?  
              Let's build something meaningful together.
            </p>
          </header>

          {/* CONTENT */}
          <div className="contact-grid">
            {/* LEFT */}
            <div className="contact-card">
              <h2 className="section-title">Contact Information</h2>

              <ContactItem
                icon={<Mail size={22} />}
                title="Email"
                value="theochrisxto@gmail.com"
                color="blue"
              />

              <ContactItem
                icon={<Phone size={22} />}
                title="Phone"
                value="+62 899 4171 765"
                color="green"
              />

              <ContactItem
                icon={<MapPin size={22} />}
                title="Location"
                value="Sleman, Yogyakarta, Indonesia"
                color="red"
              />
            </div>

            {/* RIGHT */}
            <div className="contact-card">
              <h2 className="section-title">Connect With Me</h2>

              <div className="social-grid">
                <SocialLink
                  icon={<Github />}
                  label="GitHub"
                  href="https://github.com/Theoheree"
                />
                <SocialLink
                  icon={<Linkedin />}
                  label="LinkedIn"
                  href="https://www.linkedin.com/in/theo-christo-629072384/"
                />
                <SocialLink
                  icon={<Instagram />}
                  label="Instagram"
                  href="https://www.instagram.com/thee.ow/"
                />
              </div>

              <div className="availability">
                <span className="dot" />
                <p>Available for new opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* ===== LAYOUT ===== */
        .page {
          width: 100%;
        }

        .contact-wrapper {
          min-height: 100vh;
          background: rgba(15, 23, 42, 0.3);
          padding: 80px 5vw;
        }

        .contact-container {
          max-width: none;
          padding-left: 5vw;
          padding-right: 10vw;
        }

        /* ===== HEADER ===== */
        .contact-header {
          text-align: center;
          margin-bottom: 70px;
        }

        .page-title {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .page-subtitle {
          margin-top: 20px;
          font-size: 1.25rem;
          color: #94a3b8;
        }

        /* ===== GRID ===== */
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        }

        /* ===== CARD ===== */
        .contact-card {
          background: rgba(30, 41, 59, 0.8);
          border-radius: 20px;
          padding: 40px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        }

        .section-title {
          font-size: 1.8rem;
          margin-bottom: 30px;
          color: #f1f5f9;
        }

        /* ===== CONTACT ITEM ===== */
        .contact-item {
          display: flex;
          gap: 20px;
          padding: 20px;
          border-radius: 15px;
          background: rgba(255, 255, 255, 0.05);
          margin-bottom: 20px;
          transition: 0.3s;
        }

        .contact-item:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .contact-item h4 {
          margin: 0 0 8px 0;
          font-size: 1rem;
          color: #94a3b8;
          font-weight: 500;
        }

        .contact-item p {
          margin: 0;
          color: #f1f5f9;
          font-size: 1.1rem;
          font-weight: 500;
        }

        .icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .icon.blue { color: #3b82f6; background: rgba(59,130,246,.2); }
        .icon.green { color: #10b981; background: rgba(16,185,129,.2); }
        .icon.red { color: #ef4444; background: rgba(239,68,68,.2); }

        /* ===== SOCIAL ===== */
        .social-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .social-link {
          padding: 20px;
          border-radius: 15px;
          text-align: center;
          background: rgba(255,255,255,0.05);
          transition: 0.3s;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
        }

        .social-link:hover {
          transform: translateY(-6px);
          background: rgba(59,130,246,0.15);
        }

        .social-link svg {
          width: 30px;
          height: 30px;
          margin-bottom: 10px;
          color: #cbd5e1;
        }

        .social-link p {
          margin: 0;
          color: #f1f5f9;
          font-weight: 500;
        }

        /* ===== AVAILABILITY ===== */
        .availability {
          margin-top: 40px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 20px;
          border-radius: 12px;
          border: 1px solid rgba(16,185,129,.4);
          background: rgba(16,185,129,.05);
        }

        .availability p {
          margin: 0;
          color: #10b981;
          font-weight: 500;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #10b981;
          animation: pulse 1.8s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .page-title {
            font-size: 2.4rem;
          }
          
          .social-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

/* ===== COMPONENT ===== */
function ContactItem({ icon, title, value, color }) {
  return (
    <div className="contact-item">
      <div className={`icon ${color}`}>{icon}</div>
      <div>
        <h4>{title}</h4>
        <p>{value}</p>
      </div>
    </div>
  );
}

function SocialLink({ icon, label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-link"
    >
      {icon}
      <p>{label}</p>
    </a>
  );
}