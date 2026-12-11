
const projects = [
  {
    title: "Subscription Management Portal",
    description:
      "A MERN stack application to manage subscriptions and user plans.",
    tech: "React, Node.js, Express, MongoDB"
  },
  {
    title: "Course Registration System",
    description:
      "A web application for managing student course registrations.",
    tech: "React, Node.js, MySQL"
  },
  {
    title: "TextUtils",
    description:
      "A React application for text transformation and manipulation.",
    tech: "React, JavaScript, CSS"
  },
  {
    title: "Solara",
    description:
      "A solar enquiry management application for collecting customer enquiries.",
    tech: "React, Node.js, Express, MongoDB"
  }
];

function Projects() {
  return (
    <section className="page-section">
      <h1>My Projects</h1>

      <p className="section-description">
        Here are some projects I have worked on.
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <span>{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
