
import { useState } from "react";
import "../contact.css";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [sending, setSending] = useState(false);

  const showError = (text) => {
    setStatus(text);
    setStatusType("error");
  };

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (cleanName.length < 2) {
      showError("Please enter your name.");
      return;
    }

    if (!looksLikeEmail) {
      showError("Please enter a valid email address.");
      return;
    }

    if (cleanMessage.length < 10) {
      showError("Please write a message of at least 10 characters.");
      return;
    }

    const formUrl = "https://formspree.io/f/mqpbbjba";

    if (formUrl.includes("YOUR_FORM_ID")) {
      showError("The form is not connected yet. Add your real Formspree form address.");
      return;
    }

    setSending(true);
    setStatus("Sending...");
    setStatusType("success");

    try {
      const response = await fetch(formUrl, {
        method: "POST",
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        setStatus("Thank you! Your message was sent. I will reply soon.");
        setStatusType("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        showError("Something went wrong. Please try again later.");
      }
    } catch {
      showError("No connection. Check your internet and try again.");
    } finally {
      setSending(false);
    }
  }

  const contacts = [
    { name: "Email", image: "/Pasted image (2).png", url: "mailto:Adiljara88@gmail.com" },
    { name: "WhatsApp", image: "/Pasted image (7).png", url: "https://wa.me/250784334741" },
    { name: "Telegram", image: "/Pasted image.png", url: "https://t.me/adiljara" },
    { name: "Facebook", image: "/Pasted image (2).png", url: "https://facebook.com/adiljara" },
    { name: "LinkedIn", image: "/Pasted image (3).png", url: "https://linkedin.com/in/adiljara" },
    { name: "Messenger", image: "/Pasted image (4).png", url: "https://m.me/adiljara" },
    { name: "Instagram", image: "/Pasted image (5).png", url: "https://instagram.com/adiljara" },
    { name: "GitHub", image: "/Pasted image (6).png", url: "https://github.com/adiljara/adilabdalrhmanmohammed" },
  ];

  return (
    <section className="contact-page">
      <div className="contact-head">
        <h1 className="page-title" data-text="Contact Me">Contact Me</h1>

        <a className="message-me" href="mailto:Adiljara88@gmail.com">
          <img src="/Pasted image (8).png" alt="" className="c-icon" />
          Message me
        </a>
      </div>

      <ul className="contact-grid">
        {contacts.map((contact) => (
          <li key={contact.name}>
            <a
              className="contact-item"
              href={contact.url}
              target={contact.name === "Email" ? undefined : "_blank"}
              rel="noreferrer"
            >
              <img src={contact.image} alt="" className="c-icon" />
              <span className="c-name">{contact.name}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="signoff">
        <p className="with-line">
          With <a href="mailto:Adiljara88@gmail.com">Adiljara88@gmail.com</a>
        </p>
        <p className="full-name">ADILABDALRHMAN MOHAMMEDIBRAHIM</p>
      </div>

      <div className="contact-form-section">
        <h2>Send Me a Message</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>

          <label>
            Your email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label>
            Your message
            <textarea
              value={message}
              maxLength={1000}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>

          <p>{message.length} / 1000</p>

          {status && (
            <p className={`m-status ${statusType}`} role="status">
              {status}
            </p>
          )}

          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send message"}
          </button>

          <p>I only use your details to reply to you.</p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
