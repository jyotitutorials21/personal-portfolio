import emailjs from "@emailjs/browser";
import './App.css'
import { useState } from "react";

function App() {
const [status, setStatus] = useState("");
const [isSending, setIsSending] = useState(false);
const sendEmail = (e) => {
  e.preventDefault();
  const form = e.currentTarget;

  setIsSending(true);
  setStatus("Sending message...");

  emailjs.sendForm(
    "service_h2cdxyr",
    "template_2blvqpm",
    form,
    "aw99SX_IOyWOgSvPj"
  )
    .then(() => {
      setStatus("Message sent successfully! 🎉");
      form.reset();
    })
    .catch((error) => {
      setStatus("Failed to send message. Please try again.");
      console.log(error);
    })
    .finally(() => {
      setIsSending(false);
    });
};
  
  
  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">JK.</a>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#internship">Internship</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="/resume.pdf" download className="resume-btn">
          ↓ Download Resume
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">

        <div className="hero-content">
          <p className="hero-intro">Hello, I'm</p>

          <h1>
            Jyoti <span>Kumari</span>
          </h1>

          <h2>
            <span className="code-icon">&lt;/&gt;</span>
            Frontend Developer
          </h2>

          <p className="hero-description">
            Computer Science student passionate about web development.
            I enjoy building modern, responsive and user-friendly websites.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects →
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="tech-circle"></div>

          <div className="tech-label html-label">HTML5</div>
          <div className="tech-label css-label">CSS3</div>
          <div className="tech-label js-label">JS</div>

          <div className="laptop">
            <div className="laptop-screen">
              <span>⚛</span>
              <h3>React</h3>
              <p>Build. Create. Innovate.</p>
            </div>
            <div className="laptop-base"></div>
          </div>
        </div>

      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About <span>Me</span></h2>

        <p>
          Computer Science student with strong knowledge of Python,
          C, C++, Data Structures and Algorithms. Developed a Liver
          Disease Prediction project using Python, data analysis and
          machine learning techniques. Experienced in data
          preprocessing, analysis and basic model development
          through project and internship work. Strong problem-solving
          and programming skills with a willingness to learn new
          technologies and apply technical knowledge to real-world
          projects.
        </p>
      </section>

      {/* Education Section */}
      <section className="education-section" id="education">
        <h2>My <span>Education</span></h2>

        <div className="education-card">
          <h3>B.Tech – Computer Science & Engineering</h3>
          <p>B.P. Mandal College of Engineering, Madhepura</p>
          <p>CGPA: 8.43</p>
          <p>Graduation Year: 2027</p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <h2>My <span>Skills</span></h2>

        <div className="skills-container">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Python</span>
          <span>C</span>
          <span>C++</span>
          <span>Java</span>
          <span>SQL</span>
          <span>Data Structures & Algorithms</span>
        </div>
      </section>

      {/* Internship Section */}
      <section className="internship-section" id="internship">
        <h2>Internship <span>Experience</span></h2>

        <div className="internship-container">

          <div className="internship-card">
            <h3>South Bihar Power Distribution Company Ltd.</h3>
            <p className="internship-role">Training Experience</p>
            <p>Oct 2026 – Nov 2026</p>
            <p>
              Gained practical exposure to data management,
              documentation and operational workflows.
            </p>
          </div>

          <div className="internship-card">
            <h3>EzyIntern SDP Technology Pvt. Ltd.</h3>
            <p className="internship-role">Artificial Intelligence Intern</p>
            <p>Mar 2026 – May 2026</p>
            <p>
              Worked on AI/ML projects using Python and learned
              data preprocessing, analysis and model development.
            </p>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <h2>My <span>Projects</span></h2>

        <div className="project-card">
          <div className="project-icon">💻</div>

          <h3>Liver Disease Prediction</h3>

          <p>
            Developed a machine learning project to predict liver
            disease using data preprocessing, analysis and model
            development techniques.
          </p>

          <p className="project-tech">
            Python | Pandas | NumPy | Scikit-learn | Matplotlib
          </p>
        </div>
      </section>

{/* Contact Section */}
<section className="contact-section" id="contact">

  <div className="contact-heading">
    <h2>Contact <span>Me</span></h2>
    <p>
      Feel free to connect with me for opportunities and collaboration.
    </p>
  </div>

  <div className="contact-container">

    {/* Left Side - Contact Details */}
    <div className="contact-info">

      <h3>Let's <span>Connect</span></h3>

      <p className="contact-intro">
        I'm always open to discussing new opportunities,
        projects and collaborations.
      </p>

      <div className="contact-details">

        <a href="mailto:jyotikumaribgs417@gmail.com">
          <span className="contact-icon">✉</span>
          jyotikumaribgs417@gmail.com
        </a>

        <a
          href="https://www.linkedin.com/in/jyoti-kumari-73795a378/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">in</span>
          LinkedIn Profile ↗
        </a>

        <a
          href="https://github.com/jyotitutorials21"
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">⌘</span>
          GitHub Profile ↗
        </a>

      </div>

      <p className="contact-slogan">
        Let's Build Something Great Together!
      </p>

    </div>

    {/* Right Side - Contact Form */}
    <div className="contact-form-box">

      <h3>Send Me a <span>Message</span></h3>

     
<form onSubmit={sendEmail}>

  <label>Your Name</label>
  <input
    type="text"
    name="name"
    placeholder="Enter your name"
    required
  />

  <label>Email Address</label>
  <input
    type="email"
    name="email"
    placeholder="Enter your email"
    required
  />

  <label>Subject</label>
  <input
    type="text"
    name="subject"
    placeholder="Collaboration request"
    required
  />

  <label>Message</label>
  <textarea
    name="message"
    placeholder="Write your message..."
    rows="5"
    required
  ></textarea>

  <button type="submit" disabled={isSending}>
  {isSending ? "Sending..." : "Send Message →"}
</button>

{status && (
  <p className="form-status">{status}</p>
)}

</form>


    </div>

  </div>
</section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Jyoti Kumari. All Rights Reserved.</p>
        <p>Designed & Developed with React.js</p>
      </footer>

    </div>
  )
}

export default App
