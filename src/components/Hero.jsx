
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">HELLO, I'M</p>

        <h1>Tanvi Thakare</h1>

        <h2>Full Stack Developer</h2>

        <p>
          I am a Computer Science student passionate about
          building modern, responsive and user-friendly
          web applications.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="primary-btn">
            View My Work
          </Link>

          <Link to="/get-in-touch" className="secondary-btn">
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
