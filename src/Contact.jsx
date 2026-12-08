
import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock
} from "react-icons/fa";

function Contact() {

  return (
    <>
    <div style={{ backgroundColor: "#1F2937", color: "white" }}> 
      <div
        className="container-fluid py-5"
        style={{
          // backgroundImage: "url('/img/gym6.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          minHeight: "100vh"
        }}
      >

        <h1 className="text-center fw-bold text-warning mb-3">
          Contact Us
        </h1>

        <p className="text-center text-white mb-5">
          Get in touch with FitZone Gym. We are here to help you!
        </p>

        <div className="row">

          {/* Contact Information */}
          <div className="col-md-5 mb-4">
            <div className="bg-dark text-white p-4 rounded h-100">

              <h3 className="text-warning mb-4">Get In Touch</h3>

              <h5><FaMapMarkerAlt className="text-warning me-2" /> Address</h5>
              <p>Pune</p>

              <h5><FaPhone className="text-warning me-2" /> Phone</h5>
              <p>+91 ********210</p>

              <h5><FaEnvelope className="text-warning me-2" /> Email</h5>
              <p>fitzone@gmail.com</p>

              <h5><FaClock className="text-warning me-2" /> Timing</h5>
              <p>Monday - Saturday: 6 AM - 10 PM</p>

            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <div className="card shadow p-4">

              <h3 className="mb-4">Send Us a Message</h3>

              <form>
                <div className="mb-3">
                  <label className="form-label">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Write your message"
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-warning w-100">
                  Send Message
                </button>
              </form>

            </div>
          </div>

        </div>

        {/* Follow Us on Social Media */}
        <div className="bg-dark text-white text-center p-5 rounded mt-5">

          <h2 className="fw-bold text-warning mb-2">
            Follow Us on Social Media
          </h2>

          <p className="mb-4">
            Stay connected for workout tips, offers and updates
          </p>

          <div className="d-flex justify-content-center gap-5 flex-wrap">

            <FaInstagram size={55} />
            <FaFacebook size={55} />
            <FaYoutube size={55} />
            <FaWhatsapp size={55} />

          </div>
        </div>

      </div>
      </div>
    </>
  );
}

export default Contact;
