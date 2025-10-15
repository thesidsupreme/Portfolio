import React from "react";
import "./Contact.css";
import mail_icon from "../../assets/mail_icon.svg";
import location_icon from "../../assets/location_icon.svg";
import call_icon from "../../assets/call_icon.svg";
import linkdin_icon from "../../assets/linkdin.svg";
import github_icon from "../../assets/github.svg";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "fd7997df-4f8e-4a91-9e13-4d4d7318d7cd");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: json,
    }).then((res) => res.json());

    if (res.success) {
      alert("Message sent successfully!");
      event.target.reset();
    } else {
      alert("Failed to send message. Please try again.");
      console.log(res);
    }
  };

  return (
    <div className="contact">
      <div className="contact-title">
        <h1>Get In Touch</h1>
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's Talk</h1>
          <p>
            Let&rsquo;s connect! Whether it&rsquo;s a freelance project, an internship
            opportunity, or just a friendly chat about tech and design
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" /> <p>siddharthnaudiyall@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" /> <p>+91 89232 71161</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" /> <p>Dehradun, Uttarakhand</p>
            </div>
            <div className="contact-detail">
              <a
                href="https://www.linkedin.com/in/siddharth-naudiyal/"
                target="_blank"
              >
                <img src={linkdin_icon} alt="" />{" "}
                <p>linkedin.com/in/siddharth-naudiyal/</p>
              </a>
            </div>
            <div className="contact-detail">
              <a href="https://github.com/thesidsupreme" target="_blank">
                <img src={github_icon} alt="" /> <p>github.com/thesidsupreme</p>
              </a>
            </div>
          </div>
        </div>

        {/* <form onSubmit={onSubmit} noValidate className="contact-right">
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter Your Name" required />

          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter Your Email" required />

          <label>Write your Message Here</label>
          <textarea name="message" rows="8" placeholder="Enter Your Message" required></textarea>

          <button type="submit" className="contact-submit">Submit Now</button>
        </form> */}
        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="contact-right"
        >
          <input
            type="hidden"
            name="access_key"
            value="fd7997df-4f8e-4a91-9e13-4d4d7318d7cd"
          />

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            required
          />

          <label>Your Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            required
          />

          <label>Write your Message Here</label>
          <textarea
            name="message"
            rows="8"
            placeholder="Enter Your Message"
            required
          ></textarea>

          <button type="submit" className="contact-submit">
            Submit Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
