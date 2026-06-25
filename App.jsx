import profile from "./assets/profile.jpg";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function App() {
  const skills = [
    "React",
    "React Native",
    "JavaScript",
    "TypeScript",
    "Redux",
    "Node.js",
    "NestJS",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Tailwind CSS",
    "Git",
    "GitHub",
  ];

  const projects = [
    {
      title: "Library Management System",
      desc: "Built using NestJS Microservices, MongoDB, API Gateway, gRPC and Docker.",
    },
    {
      title: "Institute Management App",
      desc: "React Native application with Redux, API integration and dynamic data rendering.",
    },
    {
      title: "Service Management System",
      desc: "Full stack platform for inventory, job cards, payments and notifications.",
    },
  ];

  return (
    <>
      <style>{`
      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
        font-family:Poppins,sans-serif;
        scroll-behavior:smooth;
      }

      body{
        background:#050816;
        color:white;
      }

      .navbar{
        position:fixed;
        top:20px;
        left:50%;
        transform:translateX(-50%);
        width:90%;
        max-width:1200px;
        backdrop-filter:blur(15px);
        background:rgba(255,255,255,.05);
        border:1px solid rgba(255,255,255,.1);
        border-radius:20px;
        padding:18px 30px;
        display:flex;
        justify-content:space-between;
        align-items:center;
        z-index:1000;
      }

      .logo{
        font-size:24px;
        font-weight:700;
        color:#00e5ff;
      }

      .nav-links{
        display:flex;
        gap:25px;
      }

      .nav-links a{
        color:white;
        text-decoration:none;
      }

      .hero{
        min-height:100vh;
        display:grid;
        grid-template-columns:1fr 1fr;
        align-items:center;
        padding:100px 8%;
        gap:50px;
      }

      .hero img{
        width:400px;
        height:400px;
        border-radius:30px;
        object-fit:cover;
        border:4px solid #00e5ff;
        box-shadow:0 0 40px rgba(0,229,255,.4);
      }

      .tag{
        color:#00e5ff;
        margin-bottom:20px;
      }

      h1{
        font-size:70px;
      }

      h1 span{
        color:#00e5ff;
      }

      .hero p{
        margin-top:20px;
        line-height:1.8;
        color:#d1d5db;
      }

      .buttons{
        display:flex;
        gap:20px;
        margin-top:30px;
      }

      .btn{
        padding:14px 30px;
        border-radius:10px;
        text-decoration:none;
      }

      .primary{
        background:#00e5ff;
        color:black;
        font-weight:bold;
      }

      .secondary{
        border:1px solid #00e5ff;
        color:white;
      }

      .socials{
        display:flex;
        gap:20px;
        margin-top:25px;
        font-size:28px;
      }

      .socials a{
        color:white;
      }

      section{
        padding:100px 8%;
      }

      .title{
        text-align:center;
        font-size:45px;
        margin-bottom:50px;
      }

      .about{
        max-width:900px;
        margin:auto;
        text-align:center;
        line-height:1.8;
      }

      .skills-grid,
      .project-grid{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
        gap:20px;
      }

      .card{
        background:rgba(255,255,255,.05);
        border:1px solid rgba(255,255,255,.1);
        backdrop-filter:blur(20px);
        padding:25px;
        border-radius:20px;
        transition:.3s;
      }

      .card:hover{
        transform:translateY(-8px);
      }

      .card h3{
        margin-bottom:15px;
        color:#00e5ff;
      }

      .experience-card{
        max-width:900px;
        margin:auto;
      }

      .contact-box{
        max-width:700px;
        margin:auto;
        text-align:center;
      }

      .contact-item{
        margin:20px 0;
        font-size:18px;
        display:flex;
        justify-content:center;
        gap:12px;
        align-items:center;
      }

      footer{
        text-align:center;
        padding:30px;
        border-top:1px solid rgba(255,255,255,.1);
      }

      @media(max-width:900px){

        .hero{
          grid-template-columns:1fr;
          text-align:center;
        }

        .hero img{
          width:280px;
          height:280px;
        }

        h1{
          font-size:45px;
        }

        .buttons,
        .socials{
          justify-content:center;
        }

        .nav-links{
          display:none;
        }
      }
      `}</style>

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Prakash.</div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div>
          <p className="tag">SOFTWARE DEVELOPER</p>

          <h1>
            Prakash <span>Krishnan</span>
          </h1>

          <h2>React & React Native Developer</h2>

          <p>
            Results-driven Software Developer with 2+
            years of experience building scalable web
            and mobile applications using React,
            React Native, Node.js, NestJS, MongoDB,
            Redux and AWS.
          </p>

          <div className="buttons">
            <a
              href="mailto:manojprakash992@gmail.com"
              className="btn primary"
            >
              Hire Me
            </a>

            <a
              href="https://github.com/Manojprakash006"
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              GitHub
            </a>
          </div>

          <div className="socials">
            <a
              href="https://github.com/Manojprakash006"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/prakash-krishnan-366453296/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:manojprakash992@gmail.com">
              <FaEnvelope />
            </a>
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <img src={profile} alt="Prakash" />
        </div>
      </section>

      {/* About */}
      <section id="about">
        <h2 className="title">About Me</h2>

        <p className="about">
          Software Developer specializing in React,
          React Native, Node.js and modern web
          technologies. Passionate about creating
          scalable applications and delivering
          excellent user experiences.
        </p>
      </section>

      {/* Skills */}
      <section id="skills">
        <h2 className="title">Tech Stack</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <h2 className="title">Projects</h2>

        <div className="project-grid">
          {projects.map((project) => (
            <div className="card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience">
        <h2 className="title">Experience</h2>

        <div className="card experience-card">
          <h3>Junior Software Engineer</h3>

          <p>Yoho Technologies Pvt Ltd</p>

          <br />

          <p>
            March 2024 – Present
          </p>

          <br />

          <p>
            Developed React and React Native
            applications, integrated REST APIs,
            implemented Redux state management
            and optimized application performance.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2 className="title">Contact Me</h2>

        <div className="contact-box">

          <div className="contact-item">
            <FaEnvelope />
            manojprakash992@gmail.com
          </div>

          <div className="contact-item">
            <FaPhone />
            6385339898
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt />
            Chennai, India
          </div>

        </div>
      </section>

      <footer>
        © 2026 Prakash Krishnan • Portfolio
      </footer>
    </>
  );
}

export default App;