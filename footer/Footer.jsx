import React from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaBehance } from "react-icons/fa";
import "../footer/Footer.css";

function Footer() {
  return (
    <>
      <footer className="main-footer">
        <div className="footer-top-accent" aria-hidden="true"></div>
        <div className="footer-glow footer-glow-left" aria-hidden="true"></div>
        <div className="footer-glow footer-glow-right" aria-hidden="true"></div>

        <div className="container position-relative">
          <div className="row g-4 footer-main">
            <div className="col-lg-4 col-md-6">
              <div className="footer-brand">
                <img
                  src="logo.png"
                  alt=""
                  className="footer-brand-logo"
                  width="80"
                  height="80"
                />
                <span className="footer-brand-name">إسراء الشلبي</span>
              </div>
              <p className="footer-about">
                مطورة Full Stack ومصممة جرافيك، أمتلك شغفًا بتحويل الأفكار إلى
                حلول رقمية متكاملة تجمع بين الأداء المتميز والتصميم الإبداعي. .
              </p>
              <div className="footer-social">
                <a
                  href=""
                  target="_blank"
                  rel="noopener noreferrer"
                  title="فيسبوك"
                  aria-label="فيسبوك"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>{" "}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="انستغرام"
                  aria-label="انستغرام"
                >
                  <i className="fab fa-instagram"></i>
                </a>{" "}
                <a
                  href="https://www.linkedin.com/in/yassinjokhadar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="لينكد إن"
                  aria-label="لينكد إن"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>{" "}
                <a
                  href=""
                  target="_blank"
                  rel="noopener noreferrer"
                  title="تويتر"
                  aria-label="تويتر"
                >
                  <i className="fab fa-twitter"></i>
                </a>{" "}
                <a
                  href=""
                  target="_blank"
                  rel="noopener noreferrer"
                  title="واتساب"
                  aria-label="واتساب"
                >
                  <i className="fab fa-whatsapp"></i>
                </a>{" "}
              </div>
            </div>

            <div className="col-lg-2 col-md-6 footer-column ">
              <h5 className="footer-heading">روابط سريعة</h5>
              <ul className="footer-links">
                <li>
                  <a href="#">
                    <i className="fas fa-chevron-left"></i> الرئيسية
                  </a>
                </li>
                <li>
                  <a href="#hero">
                    <i className="fas fa-chevron-left"></i> من أنا
                  </a>
                </li>
                <li>
                  <a href="#skills">
                    <i className="fas fa-chevron-left"></i> المهارات
                  </a>
                </li>
                <li>
                  <a href="#projects">
                    <i className="fas fa-chevron-left"></i> المشاريع
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 footer-column px-5">
              <h5 className="footer-heading">المهارات</h5>
              <ul className="footer-links">
                <li>
                  <a href="https://yasinjokhadar.net/courses/Javascript-course">
                    <i className="fas fa-chevron-left"></i> Front End
                    
                  </a>
                </li>
                <li>
                  <a href="https://yasinjokhadar.net/courses/flutter-course">
                    <i className="fas fa-chevron-left"></i> Back End
                    
                  </a>
                </li>
                <li>
                  <a href="https://yasinjokhadar.net/courses/React%20js-next%20Js-course">
                    <i className="fas fa-chevron-left"></i> Graphic Design 
                    
                  </a>
                </li>
                <li>
                  <a href="https://yasinjokhadar.net/courses/front-end-lavel1">
                    <i className="fas fa-chevron-left"></i> Ux / Ui
                    
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6 footer-column">
              <h5 className="footer-heading">تواصل معي</h5>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <span className="footer-contact-icon">
                    <i className="fas fa-envelope"></i>
                  </span>
                  <a href="mailto:esraa.alshalabi217@gmail.com">
                    esraa.alshalabi217@gmail.com
                  </a>
                </li>
                <li className="footer-contact-item">
                  <span className="footer-contact-icon">
                    <i className="fas fa-phone"></i>
                  </span>
                  <a href="tel:+963949741301">+963949741301</a>
                </li>
                
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">
              جميع الحقوق محفوظة © 2026 <span>إسراء الشلبي</span>{" "}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
