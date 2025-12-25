import { useState } from "react";
import Chatbot from "../components/Chatbot";
import { Link } from "react-router-dom";
import { services } from "../data/services";

const Home = () => {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState("");

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm)
      });

      const data = await res.json();
      if (data.success) {
        setContactStatus("Message sent!");
        setContactForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setContactStatus(data.message || "Something went wrong");
      }
    } catch (err) {
      setContactStatus("Server error");
    }
  };

  return (
    <main className="page">
      {/* Home / Hero section */}
      <section id="home" className="hero">
        <video
          src="/homevideo.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: "100%",
            maxWidth: "100%",
            borderRadius: "16px",
            display: "block",
            margin: "0 auto"
          }}
        />
      </section>

      {/* About section */}
      <section id="about" className="section-block">
        <h2 className="section-title">About Us</h2>
        <div className="about-layout">
          <div>
            <h2>Empowering Your Growth with GrowthCrafter</h2>
            <p>
              At GrowthCrafter, we don&apos;t just run campaigns – we craft
              digital strategies that help brands stand out, connect with the
              right audience and grow consistently in a fast-changing online
              world.
            </p>
            <p>
              Many small and medium businesses struggle with limited resources,
              complex tools and shifting trends. GrowthCrafter was created to
              solve this problem by offering smart, affordable and
              result-focused digital marketing solutions.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card">
              <h3>Digital Growth Solutions</h3>
              <p>
                Data-driven SEO, content and performance strategies designed to
                boost your visibility and bring qualified traffic to your
                business.
              </p>
            </div>

            <div className="about-card">
              <h3>Social Media Mastery</h3>
              <p>
                Creative social campaigns that build your brand voice, engage
                your community and turn followers into loyal customers.
              </p>
            </div>

            <div className="about-card">
              <h3>Visual Impact Studio</h3>
              <p>
                Compelling creatives and visuals that make your brand memorable
                across ads, websites and social platforms.
              </p>
            </div>

            <div className="about-card">
              <h3>Always-On Support</h3>
              <p>
                With our integrated chatbot and responsive team, your prospects
                get quick answers while you focus on growing your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section id="services" className="section-block">
        <h2 className="section-title">Our Services</h2>

        <div className="service-grid">
          {services.map((service) => (
            <div key={service.id} className="card">
              <h3>{service.name}</h3>
              <p>{service.short}</p>

              <Link to={`/services/${service.id}`} className="btn-outline">
                View details
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Contact section on Home */}
      <section id="contact" className="section-block contact-layout">
        {/* Left: cards */}
        <div className="contact-info">
          {/* Address – full width top */}
          <div className="contact-card contact-card-full">
            <h3>Our Address</h3>
            <p>
              Mahaveer nagar 
            </p>
            <p>Indore</p>
            <p>Madhya pardesh</p>
          </div>

          {/* Email + Call – 2 columns */}
          <div className="contact-info-row">
            <div className="contact-card">
              <h3>Email Us</h3>
              <p>support@growthcrafter.com</p>
            </div>

            <div className="contact-card">
              <h3>Call Us</h3>
              <p>+91-XXXXXXXXXX
</p>
            </div>
          </div>
        </div>

        {/* Right: form */}
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <div className="form-row">
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={handleContactChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={contactForm.email}
              onChange={handleContactChange}
              required
            />
          </div>

          <input
            name="subject"
            type="text"
            placeholder="Subject"
            value={contactForm.subject}
            onChange={handleContactChange}
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Message"
            value={contactForm.message}
            onChange={handleContactChange}
            required
          />

          <button type="submit" className="btn-primary">
            Send Message
          </button>

          {contactStatus && (
            <p style={{ marginTop: "8px", fontSize: "14px" }}>
              {contactStatus}
            </p>
          )}
        </form>
      </section>

      <Chatbot />
    </main>
  );
};

export default Home;
