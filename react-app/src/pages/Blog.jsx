
import { useState } from "react";
import "../blog.css";

const articles = [
  {
    category: "technology",
    tag: "Technology",
    tagClass: "tag-tech",
    image: "/Screenshot from 2026-10-01 09-43-12.png",
    title: "Top 10 Web Development Trends in 2026",
    description:
      "Discover the latest trends shaping the future of web development and how to stay ahead in your career.",
  },
  {
    category: "design",
    tag: "Design",
    tagClass: "tag-design",
    image: "/Screenshot from 2026-10-01 09-43-30.png",
    title: "The Power of UI/UX Design in Modern Apps",
    description:
      "Good design isn't just about looks. It's about creating experiences for your users.",
  },
  {
    category: "personal growth",
    tag: "Personal Growth",
    tagClass: "tag-growth",
    image: "/Screenshot from 2026-10-01 09-58-33.png",
    title: "5 Habits for a More Productive Life",
    description:
      "Simple daily habits that can help you focus, stay motivated and achieve your goals.",
  },
];

const categories = [
  { name: "Technology", value: "technology", count: 8 },
  { name: "Design", value: "design", count: 5 },
  { name: "Business", value: "business", count: 4 },
  { name: "Personal Growth", value: "personal growth", count: 6 },
  { name: "Programming", value: "programming", count: 7 },
];

function Blog() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      `${article.title} ${article.description} ${article.tag}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesCategory =
      activeCategory === "all" || article.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  function handleCategoryClick(category) {
    setActiveCategory((current) =>
      current === category ? "all" : category
    );
  }

  function handleSubscribe(event) {
    event.preventDefault();

    const cleanEmail = email.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (!cleanEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    if (!looksLikeEmail) {
      setMessage("That email does not look right. Check it and try again.");
      setMessageType("error");
      return;
    }

    setMessage("Thank you for subscribing!");
    setMessageType("success");
    setEmail("");
  }

  return (
    <main className="blog-page">
      <section className="blog-banner">
        <img
          src="/Screenshot from 2026-10-02 09-27-46.png"
          alt="Blog banner"
        />
      </section>

      <section className="blog-layout">
        <div className="articles">
          <div className="articles-head">
            <div>
              <h2>Latest Articles</h2>
              <p>
                Discover fresh articles, expert tips and inspiration to help
                you grow.
              </p>
            </div>
            <a href="#articles" className="view-all">
              View All Blogs →
            </a>
          </div>

          <div className="article-list" id="articles">
            {filteredArticles.map((article) => (
              <article className="card" key={article.title}>
                <img className="thumb" src={article.image} alt={article.title} />
                <span className={`tag ${article.tagClass}`}>
                  {article.tag}
                </span>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <p className="no-results">
              No articles match your search.
            </p>
          )}
        </div>

        <aside className="sidebar">
          <div className="widget">
            <label htmlFor="blogSearch" className="widget-title">
              Search Blog
            </label>
            <div className="search-box">
              <span aria-hidden="true">🔍</span>
              <input
                type="search"
                id="blogSearch"
                placeholder="Search Articles"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <div className="widget">
            <h3 className="widget-title">Categories</h3>
            <ul className="categories">
              {categories.map((category) => (
                <li key={category.value}>
                  <button
                    type="button"
                    className={`cat ${
                      activeCategory === category.value ? "active" : ""
                    }`}
                    onClick={() => handleCategoryClick(category.value)}
                  >
                    {category.name}
                    <span className="count">{category.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <form
            className="newsletter"
            onSubmit={handleSubscribe}
            noValidate
          >
            <h3>Subscribe our Newsletter</h3>
            <p>Get the latest articles and tips delivered to your inbox.</p>

            <div className="newsletter-row">
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </div>

            <p className={`newsletter-message ${messageType}`} role="alert">
              {message}
            </p>
          </form>
        </aside>
      </section>
    </main>
  );
}

export default Blog;
