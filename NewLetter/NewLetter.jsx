import React from "react";
import "../NewLetter/NewLetter.css";
import { useState } from "react";

function NewLetter() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.name) return;

    setLoading(true);

    // simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <h3 className=" ti contact-info-title">
                <i class="fas fa-paper-plane "></i>تواصل معي :
              </h3>

              <form className="contact-form my-5" onSubmit={handleSubmit}>
                <label className="contact-field-label" for="contactName">
                  <i className="fas fa-user"></i> الاسم الكامل:
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="اسمك"
                  value={form.name}
                  onChange={handleChange}
                />

                <label class="contact-field-label" for="contactEmail">
                  <i class="fas fa-envelope"></i> البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="بريدك الإلكتروني"
                  value={form.email}
                  onChange={handleChange}
                />

                <label class="contact-field-label" for="contactMessage">
                  <i class="fas fa-pen"></i> الرسالة
                </label>
                <textarea
                  name="message"
                  placeholder="رسالتك"
                  value={form.message}
                  onChange={handleChange}
                />

                <button type="submit" disabled={loading}>
                  <i class="fas fa-paper-plane mx-2"></i>
                  {loading ? "جاري الإرسال..." : "إرسال"}
                </button>

                {success && (
                  <p className="success-msg">تم إرسال الرسالة بنجاح </p>
                )}
              </form>
            </div>

            <div class="col-lg-5">
              <h3 class="contact-info-title">
                    <i class="fas fa-address-card"></i> معلومات التواصل :
                  </h3>
              <div class="contact-sidebar">
                <div class=" glass-panel contact-info-card animate-on-scroll animated">
                  

                  <a
                    href="mailto:esraa.alshalabi@gmail.com"
                    class="contact-info-tile"
                  >
                    <span class="contact-info-tile-icon">
                      <i class="fas fa-envelope"></i>
                    </span>
                    <span class="contact-info-tile-content">
                      <strong>البريد الإلكتروني</strong>
                      <span>esraa.alshalabi@gmail.com</span>
                    </span>
                  </a>

                  <a href="tel:+963949741301" class="contact-info-tile">
                    <span class="contact-info-tile-icon">
                      <i class="fas fa-phone-alt"></i>
                    </span>
                    <span class="contact-info-tile-content">
                      <strong>رقم الهاتف</strong>
                      <span dir="ltr">+963949741301</span>
                    </span>
                  </a>

                  <a
                    href="https://wa.me/963949741301"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="contact-info-tile contact-info-tile--whatsapp"
                  >
                    <span class="contact-info-tile-icon">
                      <i class="fab fa-whatsapp"></i>
                    </span>
                    <span class="contact-info-tile-content">
                      <strong>واتساب</strong>
                      <span dir="ltr">+963949741301</span>
                    </span>
                  </a>

                  <div class="contact-info-tile contact-info-tile--static">
                    <span class="contact-info-tile-icon">
                      <i class="fas fa-map-marker-alt"></i>
                    </span>
                    <span class="contact-info-tile-content">
                      <strong>الموقع</strong>
                      <span>سوريا - دمشق</span>
                    </span>
                  </div>

                  <div class="contact-info-tile contact-info-tile--static">
                    <span class="contact-info-tile-icon">
                      <i class="fas fa-clock"></i>
                    </span>
                    <span class="contact-info-tile-content">
                      <strong>ساعات العمل</strong>
                      <span>الأحد - الخميس: 10:00 ص - 6:00 م</span>
                    </span>
                  </div>
                </div>

                {/* <div class="glass-panel contact-promise-card animate-on-scroll">
                  <span class="contact-promise-icon">
                    <i class="fas fa-bolt"></i>
                  </span>
                  <div>
                    <h4>نرد خلال 24 ساعة</h4>
                    <p>
                      نهتم بكل رسالة ونسعى للرد بأسرع وقت ممكن خلال ساعات العمل
                    </p>
                  </div>
                </div>

                <div class="glass-panel contact-social-card animate-on-scroll">
                  <h4 class="contact-social-title">تابعنا على</h4>
                  <div class="contact-social-links">
                    <a
                      href="https://www.facebook.com/yassin.jokhadar.77"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="فيسبوك"
                      aria-label="فيسبوك"
                    >
                      <i class="fab fa-facebook-f"></i>
                    </a>
                    <a
                      href="https://www.youtube.com/watch?v=WBghN-DOrGI"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="يوتيوب"
                      aria-label="يوتيوب"
                    >
                      <i class="fab fa-youtube"></i>
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="انستغرام"
                      aria-label="انستغرام"
                    >
                      <i class="fab fa-instagram"></i>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/yassinjokhadar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="لينكد إن"
                      aria-label="لينكد إن"
                    >
                      <i class="fab fa-linkedin-in"></i>
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="جيت هاب"
                      aria-label="جيت هاب"
                    >
                      <i class="fab fa-github"></i>
                    </a>
                    <a
                      href="https://t.me"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="تليجرام"
                      aria-label="تليجرام"
                    >
                      <i class="fab fa-telegram-plane"></i>
                    </a>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default NewLetter;
