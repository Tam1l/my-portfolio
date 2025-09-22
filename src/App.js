import { motion } from "framer-motion";
import './App.css';

// Import the image
import profilePic from './IMG_0115.JPG';

export default function App() {
  const projects = [
    {
      title: "Real-Time Stock Fetcher",
      link: "https://tharun2629.neocities.org/fullstack/help",
      desc: "A frontend app that fetches live stock market data using APIs (HTML, CSS, JavaScript).",
    },
    {
      title: "Exam Stress Buster App",
      link: "https://tharun2629.neocities.org/PortFolio%20Main/",
      desc: "A full-stack student support system for task scheduling, progress tracking, and motivation (React, Node.js, MongoDB).",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h1>Tamil Selvan P</h1>
        <div>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="about">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi, I'm Tamil Selvan 👋
        </motion.h2>
        <img src={profilePic} alt="Tamil Selvan" className="profile-pic" />
        <p>
          A passionate web developer currently pursuing Integrated M.Tech Software
          Engineering. I enjoy building responsive, user-friendly apps and exploring
          full-stack development.
        </p>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="project-card"
            >
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Contact Me</h2>
        <p>📧 selvantamil2629@gmail.com</p>
        <p>📞 +91 90420 34341</p>
        <a href="https://github.com/Tam1l" target="_blank" rel="noreferrer">
          GitHub Profile →
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Tamil Selvan. All rights reserved.</p>
      </footer>
    </div>
  );
}
