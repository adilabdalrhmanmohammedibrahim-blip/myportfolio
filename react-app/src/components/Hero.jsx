
function Hero() {
  return (
    <main>
      <section className="hero">
        <div className="hero-text">
          <p className="welcome">
            <span>👋</span> Hello, I'm
          </p>

          <h1>Adil Jara</h1>

          <h1>
            Share Ideas,
            <br />
            <span className="blue">
              I'm Web Developer
            </span>
          </h1>

          <p className="hero-sub">
            Read, learn and grow with our Community
            Creators, Thinkers and innovators, explore
            tech, design, Business and more, all in one place.
          </p>

          <div className="hero-buttons">
            <a
              href="/files/cv.pdf"
              download
              className="btn btn-primary"
            >
              Download CV
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact me
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/1.png" alt="Adil Jara" />
        </div>
      </section>
    </main>
  );
}

export default Hero;
