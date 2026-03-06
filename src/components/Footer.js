import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
      <footer className="bg-dark text-light pt-4 mt-5">
        <div className="container">
          <div className="row">

            {/* About Section */}
            <div className="col-md-4 mb-3">
              <h5 className="fw-bold">iNotebook</h5>
              <p>
                iNotebook is a simple and secure note-taking app built with
                React and Context API. Organize your ideas efficiently.
              </p>
            </div>

            {/* Quick Links */}
            <div className="col-md-4 mb-3">
              <h5 className="fw-bold">Quick Links</h5>
              <ul className="list-unstyled">
                <li>
                  <Link className="text-light text-decoration-none" to="/">
                    Home
                  </Link>
                </li>
                <li>
                  <Link className="text-light text-decoration-none" to="/about">
                    About
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact / Social */}
            <div className="col-md-4 mb-3">
              <h5 className="fw-bold">Connect With Us</h5>
              <div>
                <a href="https://www.facebook.com/harmit.gundaniya.90" className="text-light me-3">
                  <i className="bi bi-facebook"></i> Facebook
                </a>
              </div>
              <div>
                <a href="https://github.com/GundaniyaHarmit" className="text-light">
                  <i className="bi bi-github"></i> GitHub
                </a>
              </div>
            </div>

          </div>

          <hr className="border-light" />

          {/* Bottom Copyright */}
          <div className="text-center pb-3">
            © {new Date().getFullYear()} iNotebook. All Rights Reserved.
          </div>
        </div>
      </footer>
  );
};

export default Footer;