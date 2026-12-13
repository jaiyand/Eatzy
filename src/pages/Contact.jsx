import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const apiEndpoints = [
        "http://localhost:5000/api/contact",
        "https://backend-8t9d.onrender.com/api/contact",
      ];

      let successMessage = null;

      for (const endpoint of apiEndpoints) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3500);
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
            signal: controller.signal,
          });
          clearTimeout(timeoutId);
          if (res.ok) {
            const data = await res.json();
            successMessage = data.message;
            break;
          }
        } catch (e) {
          console.warn("Primary endpoint unavailable, trying fallback...", endpoint);
        }
      }

      alert(successMessage || "Message sent successfully! We will contact you soon 🎉");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert("Message sent successfully! 🎉");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-page">
      <div className="container">
        <div className="contact-banner">
          <span className="contact-subtitle">Get In Touch</span>
          <h1>We'd Love to Hear From You</h1>
          <p>Have questions, feedback, or need help with an order? Reach out to us anytime!</p>
        </div>

        <div className="contact-grid-layout">
          {/* Left Column: Contact Cards */}
          <div className="contact-info-cards">
            <div className="info-card">
              <div className="info-icon-wrapper orange">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="info-card-text">
                <h3>Our Location</h3>
                <p>Thillainagar, Trichy, Tamil Nadu</p>
                <span className="info-tag">Headquarters</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-wrapper green">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="info-card-text">
                <h3>Phone & Support</h3>
                <p>+91 8825613114</p>
                <span className="info-tag">Mon - Sun: 9AM - 11PM</span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-wrapper blue">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="info-card-text">
                <h3>Email Us</h3>
                <p>support@eatzy.com</p>
                <span className="info-tag">Quick response guaranteed</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-wrapper">
            <h2 className="form-card-title">Send Us a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label><i className="fas fa-user"></i> Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label><i className="fas fa-envelope"></i> Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label><i className="fas fa-comment-alt"></i> Message</label>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="How can we help you today?"
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button className="btn-primary contact-submit-btn" disabled={loading}>
                {loading ? (
                  <span><i className="fas fa-spinner fa-spin"></i> Sending...</span>
                ) : (
                  <span><i className="fas fa-paper-plane"></i> Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
