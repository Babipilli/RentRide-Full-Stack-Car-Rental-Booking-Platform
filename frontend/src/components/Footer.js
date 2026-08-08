import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-custom text-center">
      <div className="container">
        <p className="mb-1 text-light fw-semibold">DriveElite Car Rental Management System</p>
        <p className="mb-0 small text-muted">
          &copy; {new Date().getFullYear()} Enterprise Rental Portal. Built with Spring Boot 3.2.3 & React.js.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
