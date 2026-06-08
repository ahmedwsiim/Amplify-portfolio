import React from 'react';
import './index.css';

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1 className="name">AHMAD WASIM</h1>
        <h2 className="title">Cloud & DevOps Engineer</h2>
        <div className="contact-info">
          <span>📍 Lahore/Multan</span>
          <span>📞 +92 333 6736178</span>
          <span>✉️ mo.ahmedwasiim@gmail.com</span>
          <span>🔗 github.com/ahmedwsiim</span>
        </div>
      </header>

      <section className="section">
        <h3 className="section-title">Professional Summary</h3>
        <p className="summary-text">
          AWS-focused Cloud & DevOps Engineer with hands-on experience deploying and managing production infrastructure for enterprise clients. Skilled in building highly available environments, automating CI/CD pipelines, and driving digital transformation through modern web architectures. Experienced in full-stack deployments (Next.js, Python, Node.js) and committed to optimizing system performance, streamlining system architecture, and reducing technical debt.
        </p>
      </section>

      <div className="grid-container">
        <div className="main-column">
          <section className="section">
            <h3 className="section-title">Experience</h3>
            
            <div className="item">
              <div className="item-header">
                <h4>GoCloud <span className="location">Multan</span></h4>
                <span className="date">Jun 2026 – Present</span>
              </div>
              <div className="item-role">Associate DevOps Engineer</div>
              <p className="summary-text" style={{fontSize: '1rem', marginBottom: '1rem'}}>
                I specialize in provisioning multi-cloud environments, automating application deployment lifecycles, and managing high-availability web infrastructure. I actively collaborate with cross-functional teams to engineer resilient CI/CD workflows, optimize multi-tier web stacks, and harden edge network security to support scalable production workloads.
              </p>
              <ul className="item-details">
                <li>Provisioned, configured, and managed scalable cloud infrastructure across AWS.</li>
                <li>Designed and implemented automated GitHub Actions CI/CD pipelines to streamline application delivery, eliminate manual deployment friction, and enforce deterministic release cycles.</li>
                <li>Built and optimized multi-tier web hosting environments on AWS EC2 leveraging NGINX and Apache2 reverse proxies, effectively routing decoupled React frontends, Node.js backends, Python services, and multi-virtual-host PHP workloads.</li>
                <li>Engineered secure multi-tier networking and database topologies, managing private subnet isolation and data-tier peering between compute layers and managed AWS RDS relational instances.</li>
                <li>Implemented robust Linux system administration practices, writing systemd init daemons to handle background process management, automated crash recovery, and continuous service availability.</li>
                <li>Executed complex Content Management System (CMS) migrations and environment synchronization strategies within AWS Lightsail, establishing manual data/database extraction pipelines and snapshot backups.</li>
                <li>Hardened edge network security and domain routing across enterprise applications by configuring Route 53 DNS mappings, Cloudflare DDoS mitigation, and automated Let's Encrypt SSL/TLS encryption.</li>
              </ul>
            </div>

            <div className="item">
              <div className="item-header">
                <h4>HashTurn <span className="location">Multan</span></h4>
                <span className="date">Oct 2025 – May 2026</span>
              </div>
              <div className="item-role">DevOps and Automation Engineer</div>
              <ul className="item-details">
                <li>Architected highly available, fault-tolerant cloud infrastructure, provisioning hardened RDP / VPS environments to accelerate team development cycles and ensure secure remote operations.</li>
                <li>Deployed and managed scalable cross-stack applications (MERN, Python Flask) on EC2 / VPS utilizing NGINX reverse proxies, strict SSL termination, and systemd service management.</li>
              </ul>
            </div>

            <div className="item">
              <div className="item-header">
                <h4>Systems Limited <span className="location">Lahore</span></h4>
                <span className="date">Jul 2025 – Sep 2025</span>
              </div>
              <div className="item-role">DevOps Intern</div>
              <ul className="item-details">
                <li>Engineered an immutable, globally distributed portfolio via AWS S3, CloudFront, and GitHub Actions, successfully reducing latency by 50% through automated edge invalidation.</li>
                <li>Provisioned multi-cloud infrastructure (AWS and Azure) utilizing Terraform and secured CI/CD pipelines enforcing least-privilege IAM roles.</li>
                <li>Orchestrated Dockerized MERN and Flask applications with NGINX reverse proxies and SSL termination for zero-downtime production releases.</li>
              </ul>
            </div>

            <div className="item">
              <div className="item-header">
                <h4>Intl. Cricket Masters <span className="location">Remote</span></h4>
                <span className="date">Dec 2024 – Feb 2025</span>
              </div>
              <div className="item-role">Website & Digital Outreach Coordinator</div>
              <ul className="item-details">
                <li>Managed cloud platforms and optimized global web infrastructure, directly contributing to a 15-20% increase in digital reach and cross-browser delivery.</li>
              </ul>
            </div>

            <div className="item">
              <div className="item-header">
                <h4>Faysal Bank Limited <span className="location">Multan</span></h4>
                <span className="date">Jul 2024 – Aug 2024</span>
              </div>
              <div className="item-role">Networking & Infrastructure Intern</div>
              <ul className="item-details">
                <li>Resolved 150+ network and software tickets, achieving and maintaining a 95% first-call resolution rate.</li>
                <li>Configured enterprise routers and switches, directly improving overarching system uptime by 30%.</li>
              </ul>
            </div>
          </section>

          <section className="section">
            <h3 className="section-title">Technical Projects</h3>
            
            <div className="project-grid">
              <div className="project-card">
                <h4>KPRY - Local Fashion Discovery Engine</h4>
                <div className="tech-stack">Next.js, AI, Web Scraping</div>
                <p>Developing an AI-powered aggregator for Pakistan’s streetwear ecosystem utilizing a high-performance Next.js frontend, advanced deduplication scraping logic, and real-time cross-brand search algorithms.</p>
              </div>

              <div className="project-card">
                <h4>Secure Full-Stack Data Aggregator</h4>
                <div className="tech-stack">Django, PostgreSQL, NGINX</div>
                <p>Architected a containerized stack on a Linux VM. Secured edge routing via NGINX, Cloudflare DDoS mitigation, and Certbot Strict SSL. Managed as a persistent systemd service.</p>
              </div>

              <div className="project-card">
                <h4>HashDash - HR & Live Monitoring</h4>
                <div className="tech-stack">Electron, Vite, WebRTC</div>
                <p>Built a cross-platform desktop HR system with real-time screen monitoring. Deployed backend on a Linux VPS, configured NGINX reverse proxy with SSL.</p>
              </div>

              <div className="project-card">
                <h4>RAG-Based Intelligent Query Bot</h4>
                <div className="tech-stack">LangChain, FAISS, OpenAI GPT</div>
                <p>Built an integration with a Streamlit UI for high-accuracy semantic search and document retrieval.</p>
              </div>

              <div className="project-card">
                <h4>Cloud-Native Flask S3 Uploader</h4>
                <div className="tech-stack">Flask, Gunicorn, AWS EC2</div>
                <p>Application orchestrated with Gunicorn and NGINX for secure, systemd-managed S3 uploads.</p>
              </div>

              <div className="project-card">
                <h4>Immutable Web Orchestration</h4>
                <div className="tech-stack">AWS S3, CloudFront, GitHub Actions</div>
                <p>Integrated distributions with CI/CD for automated, ephemeral web deployments.</p>
              </div>

              <div className="project-card">
                <h4>3-Tier MERN Stack Platform</h4>
                <div className="tech-stack">MERN, Docker Compose</div>
                <p>Isolated frontend, backend, and DB environments via Docker Compose with NGINX proxying.</p>
              </div>
            </div>
          </section>
        </div>

        <div className="sidebar-column">
          <section className="section">
            <h3 className="section-title">Education</h3>
            <div className="item">
              <div className="item-header">
                <h4>Bachelor of Computer Science</h4>
                <span className="date">2022 – June 2026</span>
              </div>
              <div className="item-role">Bahauddin Zakariya University</div>
              <div className="gpa">CGPA: 3.82/4.00</div>
            </div>
            <div className="item mt-4">
              <div className="item-header">
                <h4>FSc Pre-Engineering</h4>
                <span className="date">2020 – 2022</span>
              </div>
              <div className="item-role">Punjab College</div>
              <div className="gpa">Grade: A</div>
            </div>
          </section>

          <section className="section">
            <h3 className="section-title">Tech Skills</h3>
            <div className="skills-category">
              <h5>Operating Systems</h5>
              <p>Ubuntu, Kali and distros</p>
            </div>
            <div className="skills-category">
              <h5>Cloud & Containerization</h5>
              <p>AWS (EC2, S3, RDS, Lambda, CloudFront, ECS Fargate), Azure, GCP, Docker, Terraform</p>
            </div>
            <div className="skills-category">
              <h5>Web Servers</h5>
              <p>NGINX, Gunicorn, Caddy, WordPress</p>
            </div>
            <div className="skills-category">
              <h5>Scripting & Languages</h5>
              <p>Bash / Shell, Python, JavaScript, Next.js, PHP, C++</p>
            </div>
            <div className="skills-category">
              <h5>Databases</h5>
              <p>PostgreSQL, MySQL, MongoDB</p>
            </div>
            <div className="skills-category">
              <h5>Observability & Tools</h5>
              <p>WebRTC, Systemd, Git, GitHub Actions</p>
            </div>
          </section>

          <section className="section">
            <h3 className="section-title">Certifications</h3>
            <ul className="certs-list">
              <li>IBM: Containers, K8s & OpenShift</li>
              <li>Oracle: Cloud Infra Foundations</li>
              <li>Postman: API Fundamentals Expert</li>
              <li>Google Cloud: Security Principles</li>
              <li>Google Cloud: Risk Management</li>
              <li>Google Cloud: Core Infrastructure</li>
              <li>US-DHS: IT & ICS Cybersecurity</li>
              <li>US-DHS: Vulnerabilities Analysis</li>
              <li>Coursera: Starting with Docker</li>
              <li>Atlassian: Version Control with Git</li>
            </ul>
          </section>

          <section className="section">
            <h3 className="section-title">Leadership & Societies</h3>
            <div className="item">
              <div className="item-role">Co-Founder</div>
              <div>Taj Foundation (2021 – Present)</div>
            </div>
            <div className="item mt-2">
              <div className="item-role">DevOps Lead</div>
              <div>MLSA Multan (2024 – 2025)</div>
            </div>
            <div className="item mt-2">
              <div className="item-role">Member</div>
              <div>GDSC-BZU (2024 – 2025)</div>
            </div>
          </section>

          <section className="section">
            <h3 className="section-title">Soft Skills & Languages</h3>
            <div className="skills-category">
              <h5>Soft Skills</h5>
              <p>Communication, Strategic Problem Solving, Attention to Detail, Cross-functional Collaboration, Self-Motivation</p>
            </div>
            <div className="skills-category">
              <h5>Languages</h5>
              <p>English (Full Professional), Urdu (Native)</p>
            </div>
          </section>
        </div>
      </div>
      
      <footer className="footer">
        <div className="marquee">
          <span>AHMAD WASIM // CLOUD & DEVOPS ENGINEER // AVAILABLE FOR OPPORTUNITIES // </span>
          <span>AHMAD WASIM // CLOUD & DEVOPS ENGINEER // AVAILABLE FOR OPPORTUNITIES // </span>
          <span>AHMAD WASIM // CLOUD & DEVOPS ENGINEER // AVAILABLE FOR OPPORTUNITIES // </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
