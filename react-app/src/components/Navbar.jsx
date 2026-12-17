
function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="brand">Adil Jara</a>

      <nav className="nav-links">
        <a href="/" className="active">Home</a>
        <a href="#about">About</a>
        <a href="#blog">Blog</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Project</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-actions">
        <a href="#login" className="btn btn-outline">Log In</a>
        <a href="#signup" className="btn btn-outline">Sign Up</a>
      </div>
    </header>
  );
}

export default Navbar;
