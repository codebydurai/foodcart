import React from "react";
import "./Contact.css";

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="contact-container">
                <h1>Contact Us</h1>
                <p>
                    Have a question or feedback?
                    We’d love to hear from you.
                </p>

                <form className="contact-form">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Enter your name" required />
                    </div>

                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="Enter your email" required />
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea placeholder="Write your message..." rows="4" required />
                    </div>

                    <button type="submit">Send Message</button>
                </form>
            </div>
            <footer className="footer">
                © {new Date().getFullYear()} codebydurai. All rights reserved.
            </footer>

        </div>
    );
};

export default Contact;
