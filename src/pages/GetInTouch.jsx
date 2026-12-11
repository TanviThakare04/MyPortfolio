
function GetInTouch() {
  return (
    <section className="page-section contact-section">
      <h1>Get In Touch</h1>

      <p className="section-description">
        Have a project or opportunity in mind?
        Let's connect!
      </p>

      <div className="contact-card">
        <h2>Let's Work Together</h2>

        <p>
          I am open to internship opportunities,
          collaborations and learning experiences.
        </p>

        <a href="mailto:your-email@example.com"
          className="primary-btn">
          Send Me an Email
        </a>

        <div className="social-links">
          <a href="https://github.com/TanviThakare04"
            target="_blank" rel="noreferrer">
            GitHub
          </a>

          <a href="https://www.linkedin.com/"
            target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default GetInTouch;
