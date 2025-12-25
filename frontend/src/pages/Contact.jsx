import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (data.success) {
        setStatus("Message sent!");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus(data.message || "Something went wrong");
      }
    } catch (err) {
      setStatus("Server error");
    }
  };

  return (
    <main className="page">
      {/* Top heading */}
      <section className="section-block" style={{ textAlign: "center" }}>
        <h1 className="section-title">Contact</h1>
        <p style={{ maxWidth: "700px", margin: "0 auto" }}>
          We&apos;d love to hear from you. Reach out to us and let&apos;s start a
          conversation about how we can help meet your needs.
        </p>
      </section>

      {/* Main two-column layout */}
      <section className="section-block contact-layout">
        {/* Left: cards */}
        <div className="contact-info">
          <div className="contact-card">
            <h3>Our Address</h3>
            <p>
              B-415-416, 4th Floor, Tower B, ITHUM A-40, Sector-62
              <br />
              Noida, Uttar Pradesh 201301
            </p>
            <p style={{ marginTop: "12px" }}>
              Unit 138 Aylesford Storage, The Coach Works
              <br />
              Old Mill Lane
              <br />
              Aylesford, United Kingdom, ME20 7DT
            </p>
          </div>

          <div className="contact-card">
            <h3>Email Us</h3>
            <p>hello@growthcrafter.com</p>
          </div>

          <div className="contact-card">
            <h3>Call Us</h3>
            <p>+91-98765-43210</p>
          </div>
        </div>

        {/* Right: form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              name="name"
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <input
            name="subject"
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-primary">
            Send Message
          </button>

          {status && (
            <p style={{ marginTop: "8px", fontSize: "14px" }}>{status}</p>
          )}
        </form>
      </section>
    </main>
  );
};

export default Contact;
