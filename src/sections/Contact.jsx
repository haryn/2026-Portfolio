import { useRef, useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

import TitleHeader from "../components/TitleHeader";
import ContactExperience from "../components/models/contact/ContactExperience";

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); // Add success state
  const [submitError, setSubmitError] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  // CAPTCHA state
  const [captcha, setCaptcha] = useState({ n1: 0, n2: 0, result: 0 });
  const [userAnswer, setUserAnswer] = useState("");
  const [captchaError, setCaptchaError] = useState(false);

  const generateCaptcha = () => {
    const n1 = Math.floor(Math.random() * 10) + 1;
    const n2 = Math.floor(Math.random() * 10) + 1;
    setCaptcha({ n1, n2, result: n1 + n2 });
    setUserAnswer("");
    setCaptchaError(false);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCaptchaChange = (e) => {
    setUserAnswer(e.target.value);
    setCaptchaError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(false);

    // Validate CAPTCHA
    if (parseInt(userAnswer, 10) !== captcha.result) {
      setCaptchaError(true);
      const n1 = Math.floor(Math.random() * 10) + 1;
      const n2 = Math.floor(Math.random() * 10) + 1;
      setCaptcha({ n1, n2, result: n1 + n2 });
      setUserAnswer("");
      return;
    }

    setLoading(true);
    setSuccess(false); // Reset success state

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );

      setForm({ name: "", email: "", message: "" });
      setSuccess(true); // Show success message
      setSubmitError(false);
      generateCaptcha();

      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Let's Create Your Next Breakthrough"
          sub="Have a vision? An idea that needs branding, development, or AI Automation? Let's talk."
        />
        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="w-full flex flex-col gap-7"
              >
                <div>
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email">Contact Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email Address"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message">Project Vision</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Project Details"
                    rows="5"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="captcha">Security Check: What is {captcha.n1} + {captcha.n2}?</label>
                  <input
                    type="number"
                    id="captcha"
                    name="captcha"
                    value={userAnswer}
                    onChange={handleCaptchaChange}
                    placeholder="Enter sum"
                    required
                  />
                  {captchaError && (
                    <p className="text-red-500 text-sm mt-1 font-semibold">
                      Incorrect answer. Please try again.
                    </p>
                  )}
                </div>

                <button type="submit" disabled={loading}>
                  <div className="cta-button group">
                    <div className="bg-circle" />
                    <p className="text">
                      {loading ? "⚡ Transmitting..." : "Send Inquiry"}
                    </p>
                    <div className="arrow-wrapper">
                      <img src="/images/arrow-right.svg" alt="arrow" />
                    </div>
                  </div>
                </button>

                {success && (
                  <p className="text-green-400 text-center font-semibold mt-2">
                    Message Sent! Thank you.
                  </p>
                )}

                {submitError && (
                  <p className="text-red-500 text-center font-semibold mt-2">
                    Something went wrong sending your message. Please try again.
                  </p>
                )}

                <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-center items-center gap-6 text-white/70">
                  <a href="tel:+12149973944" className="flex items-center gap-2 hover:text-white transition-colors">
                    <span className="text-blue-500">📞</span> +1 (214) 997-3944
                  </a>
                  <a href="mailto:haryn@yahoo.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <span className="text-blue-500">✉️</span> haryn@yahoo.com
                  </a>
                </div>

                <p className="text-white-50 text-sm mt-6 text-center">
                  🔒 Your data is never shared  • 🌐 Spanish support available
                </p>
              </form>
            </div>
          </div>
          <div className="xl:col-span-7 min-h-96">
            <div className="bg-black w-full h-full hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
