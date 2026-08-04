import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">
        Contact <span>Me</span>
      </h2>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Connect 👋</h3>

          <p>
            I'm currently looking for Internship and Full-Time MERN Developer
            opportunities. Feel free to reach out!
          </p>

          <div className="info-box">
            <strong>Email</strong>
            <p>natakshapatyal@gmail.com</p>
          </div>

          <div className="info-box">
            <strong>Phone</strong>
            <p>+91 9596331838</p>
          </div>

          <div className="info-box">
            <strong>Location</strong>
            <p>Jammu & Kashmir, India</p>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Nataksha"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/nataksha-patyal-09b040316"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <input type="text" placeholder="Subject" />

          <textarea rows="6" placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
