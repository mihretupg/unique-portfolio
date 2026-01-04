function Contact() {
  return (
    <section id="contact" className="container py-5">
      <h2 className="text-center fw-bold mb-4 text-primary">
        Get In Touch
      </h2>

      <div className="row justify-content-center">
        <div className="col-sm-10 col-md-6">
          <form className="bg-white p-4 rounded shadow-sm">
            <div className="mb-3">
              <input className="form-control" placeholder="Your Name" />
            </div>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Your Email"
              />
            </div>

            <div className="mb-3">
              <textarea
                className="form-control"
                rows="4"
                placeholder="Your Message"
              ></textarea>
            </div>

            <button className="btn btn-primary w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
import React from 'react'