import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left Side */}
        <div className="footer-left">
          <h2>📚 Online Library</h2>

          <p>
            Discover thousands of books, explore inspiring authors,
            and enjoy reading anytime through our modern online library.
          </p>
        </div>

        {/* Center */}
        <div className="footer-center">
          <h3>Contact</h3>

          <p>📍 Lahore, Pakistan</p>
          <p>📧 hello@library.com</p>
          <p>📞 +92 300 1234567</p>
        </div>

        {/* Right */}
        <div className="footer-right">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <FaFacebook className="facebook" />
            <FaInstagram className="instagram" />
            <FaLinkedin className="linkedin" />
            <FaTwitter className="twitter" />
          </div>
        </div>

      </div>

      <p className="copyright">
        © 2026 Online Library. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;