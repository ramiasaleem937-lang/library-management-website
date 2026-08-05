import Swal from "sweetalert2";
import contact from "../assets/contact.jpg";


function Contact() {
  return (
    <section className="contact-section">

      <div className="contact-image">

        <img
          src={contact}
          alt="Library Contact"
        />

      </div>

      <div className="contact-form">

        <span>CONTACT US</span>

        <h2>Get In Touch</h2>

        <p>
          Have questions about our library or need help finding a book?
          Send us a message and we'll get back to you as soon as possible.
        </p>

        <form
  onSubmit={(e) => {
    e.preventDefault();

    Swal.fire({
      icon: "success",
      title: "Request Submitted!",
      text: "Your borrow request has been received successfully.",
      confirmButtonText: "Awesome!",
      confirmButtonColor: "#4CAF50",
    }).then(() => {
      e.target.reset();
    });
  }}
>

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <textarea
            rows="6"
            placeholder="Write your message..."
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;