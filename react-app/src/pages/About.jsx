
import "../about.css";

function About() {
  return (
    <main>
      <section className="about-head">
        <h1 className="page-title" data-text="About Me">
          About Me
        </h1>
      </section>

      <section className="details">
        <dl className="detail-list">
          <div className="detail-row">
            <dt>I have been coding for about one year</dt>
            <dd>
              I'm still studying, and I have learned skills in
              HTML, CSS, and JavaScript.
            </dd>
          </div>
        </dl>
      </section>

      <section className="cv-area">
        <div className="cv-inner">
          <a href="/projects" className="project-line">
            Project Complete
          </a>

          <a
            href="/files/cv.pdf"
            className="cv-btn"
            download="CV.pdf"
          >
            Download CV
          </a>
        </div>
      </section>
    </main>
  );
}

export default About;
