import React from "react";
import "./Contact.css";

const Contact = () => {
  const [result, setResult] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending your request...");

    const formData = new FormData(event.target);
    formData.append("access_key", "b9fc07b6-2eac-4028-a732-cb307b3b9d60");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully! ✅ Our team will contact you shortly.");
        event.target.reset();
      } else {
        console.error("Error", data);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setResult("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container container">
        {/* Left Side */}
        <div className="contact-left">
          <span className="contact-subtitle">Get in Touch</span>
          <h2 className="contact-title">Let's Create Something <span className="gradient-text">Exceptional</span> Together</h2>
          <p className="contact-description">
            Need customized academic projects, expert training workshops, or documentation support? 
            Fill out the form and our engineering team will get in touch shortly.
          </p>

          <div className="contact-info-list">
            <div className="info-card">
              <div className="info-icon-bg">
                <span className="info-icon">📧</span>
              </div>
              <div className="info-text">
                <h4>Email Address</h4>
                <p><a href="mailto:projectnila33@gmail.com">projectnila33@gmail.com</a></p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-bg">
                <span className="info-icon">📞</span>
              </div>
              <div className="info-text">
                <h4>Call / Support</h4>
                <p><a href="tel:+916374930315">+91 63749 30315</a></p>
              </div>
            </div>

            <div className="info-card social-card whatsapp-card">
              <div className="info-icon-bg whatsapp-bg">
                <span className="info-icon">💬</span>
              </div>
              <div className="info-text">
                <h4>WhatsApp Group</h4>
                <p><a href="https://chat.whatsapp.com/ENRaRi1L2DyGn9JsanUOjT" target="_blank" rel="noopener noreferrer">Join Chat Community →</a></p>
              </div>
            </div>

            <div className="info-card social-card youtube-card">
              <div className="info-icon-bg youtube-bg">
                <span className="info-icon">📺</span>
              </div>
              <div className="info-text">
                <h4>YouTube Channel</h4>
                <p><a href="https://www.youtube.com/@NilaTechz" target="_blank" rel="noopener noreferrer">Watch Our Channel →</a></p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon-bg">
                <span className="info-icon">📍</span>
              </div>
              <div className="info-text">
                <h4>Our Location</h4>
                <p>Thoothukudi, Tamil Nadu, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="contact-right">
          <div className="contact-form-card">
            <form onSubmit={onSubmit}>
              <div className="form-grid-2">
                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="input-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="input-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    required
                  />
                </div>

                <div className="input-group">
                  <input
                    type="text"
                    name="college"
                    placeholder="College Name"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="input-group">
                  <select name="department" required>
                    <option value="">Select Department</option>
                    <option>ECE</option>
                    <option>EEE</option>
                    <option>CSE</option>
                    <option>IT</option>
                    <option>Others</option>
                  </select>
                </div>

                <div className="input-group">
                  <select name="domain" required>
                    <option value="">Select Project Domain</option>
                    <option>AI</option>
                    <option>Machine Learning</option>
                    <option>Gen AI</option>
                    <option>IoT</option>
                    <option>Embedded Systems</option>
                    <option>Robotics</option>
                    <option>Web Development</option>
                    <option>Game Development</option>
                    <option>AR</option>
                    <option>Digital Twin</option>
                    <option>Others</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <select name="service" required>
                  <option value="">Select Service Needed</option>
                  <option>Final Year Project</option>
                  <option>Mini Project</option>
                  <option>Seminar</option>
                  <option>Workshop</option>
                  <option>Training Course</option>
                  <option>Hackathon</option>
                  <option>Technical Event</option>
                  <option>Others</option>
                </select>
              </div>

              <div className="input-group">
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Tell us about your requirements..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn submit-btn" disabled={isSubmitting}>
                {isSubmitting ? "Sending Request..." : "Send Message →"}
              </button>
            </form>

            {result && (
              <div className={`form-feedback ${result.includes("Successfully") ? "success" : "loading"}`}>
                {result}
              </div>
            )}

            <div className="form-notes">
              <p>📌 <strong>Projects List:</strong> Sent directly to your WhatsApp with price details.</p>
              <p>📌 <strong>Own Project?</strong> Simply write the project name in the description above.</p>
              <p>⚡ <strong>Quick Contact:</strong> We will reach out on WhatsApp within 1 hour!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;