import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-row">
        {/* Left: Logo */}
        <div className="footer-left">
          <img src="/icon.jpeg"  className="footer-logo" />
        </div>

        {/* Center: text */}
        <div className="footer-center">
          <p>© {year} GrowthCrafter. All rights reserved.</p>
          <p>Designed &amp; Developed as an MCA Minor Project.</p>
        </div>

        {/* Right: social icons */}
        <div className="footer-right">
          <span className="footer-follow-label">Follow us</span>
          <div className="footer-social">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook-f" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
