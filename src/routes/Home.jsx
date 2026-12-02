import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { reviews, gallery } from '../data';

const locations = [
  'Manjeri',
  'Malappuram',
  'Kondotty',
  'Perinthalmanna',
  'Pandikkad',
  'Wandoor',
  'Kalikavu',
  'Nilambur',
  'Edakkara',
  'Edavanna',
  'Areekode',
];

const services = [
  {
    id: 'ac',
    title: 'AC Repair & Service',
    intro: 'Split and window ACs of all major brands, repaired and serviced at your home.',
    problems: ['AC not cooling / gas refill', 'Water leakage', 'Deep cleaning (jet wash)', 'Noise or bad smell', 'Installation & uninstallation'],
    wa: 'Hi OneService, I need AC service.',
  },
  {
    id: 'fridge',
    title: 'Refrigerator Repair',
    intro: 'Single door, double door and inverter fridges diagnosed and fixed on the spot.',
    problems: ['Not cooling / freezer issues', 'Gas charging', 'Water leakage or ice buildup', 'Compressor & thermostat', 'Strange noise'],
    wa: 'Hi OneService, I need refrigerator repair.',
  },
  {
    id: 'washing',
    title: 'Washing Machine Repair',
    intro: 'Front load, top load and semi-automatic machines repaired with careful handling.',
    problems: ['Not spinning or draining', 'Water not filling', 'Error codes & PCB faults', 'Drum noise & vibration', 'Door or lock problems'],
    wa: 'Hi OneService, I need washing machine repair.',
  },
];

const whyUs = [
  { title: 'Transparent pricing', text: 'You know the charge before any work begins. No surprise bills.' },
  { title: 'Doorstep service', text: 'Technicians come to your home or workplace across Malappuram district.' },
  { title: 'Careful & clean', text: 'We handle your home and appliances with care, and clean up after the job.' },
];

function Home() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const webhookURL = 'https://connect.pabbly.com/webhook-listener/webhook/IjU3NjcwNTZmMDYzMTA0MzE1MjY0NTUzMSI_3D_pc/IjU3NjcwNTZlMDYzZTA0M2M1MjZlNTUzYzUxMzAi_pc';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('Sending your request...');

    try {
      const response = await fetch(webhookURL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'OneService Contact Form',
          ...form,
        }),
      });

      if (!response.ok) {
        throw new Error('Webhook request failed');
      }

      setStatus('Thanks! Your message was sent successfully.');
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      setStatus('Unable to send right now. Please call or WhatsApp us directly.');
      console.error(error);
    }
  };

  return (
    <div className="page-shell">
      <section id="home" className="hero-section">
        <div className="hero-copy">
          <motion.p initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="eyebrow">
            OneService | Trusted Appliance Experts
          </motion.p>
          <motion.h1 initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.55 }}>
            AC, Refrigerator &amp; Washing Machine Repair in Malappuram
          </motion.h1>
          <motion.p initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65 }} className="hero-text">
            OneService brings friendly technicians to your doorstep for AC, refrigerator and washing machine repair, maintenance, cleaning and installation in Wandoor, Manjeri, Nilambur and across Malappuram district.
          </motion.p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="tel:+919645791990">
              Call +91 96457 91990
            </a>
            <a className="btn btn-secondary btn-lg" href="https://wa.me/919645791990" target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <motion.div className="hero-preview" initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
          <div className="hero-card">
            <p className="hero-card-label">Ready in 30 minutes</p>
            <h2>Fast AC servicing</h2>
            <p>Same-day support for urgent cooling needs.</p>
          </div>
          <div className="hero-stats">
            <div>
              <strong>11</strong>
              <span>Service towns</span>
            </div>
            <div>
              <strong>98%</strong>
              <span>Customer satisfaction</span>
            </div>
            <div>
              <strong>500+</strong>
              <span>Units serviced</span>
            </div>
          </div>
        </motion.div>
      </section>

      <motion.section
        id="services"
        className="section-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading">
          <p className="eyebrow">Our Services</p>
          <h2>Home appliance repair you can book in one call.</h2>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <h3>{service.title}</h3>
              <p>{service.intro}</p>
              <ul>
                {service.problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
              <a
                className="btn btn-secondary service-cta"
                href={`https://wa.me/919645791990?text=${encodeURIComponent(service.wa)}`}
                target="_blank"
                rel="noreferrer"
              >
                Book on WhatsApp
              </a>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="about"
        className="section-panel about-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading">
          <p className="eyebrow">About Us</p>
          <h2>OneService delivers appliance peace of mind.</h2>
          <p>
            We are a professional appliance service business dedicated to quality, reliability and clean home comfort. Our technicians are trained for AC, refrigerator and washing machine repair, deep cleaning, gas top-up, installation, and preventive maintenance.
          </p>
        </div>
        <div className="why-grid">
          {whyUs.map((item) => (
            <div key={item.title} className="why-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="reviews"
        className="section-panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading">
          <p className="eyebrow">Customer Reviews</p>
          <h2>Trusted by homeowners across Malappuram.</h2>
        </div>
        <div className="home-reviews">
          {reviews.map((review) => (
            <div key={review.name} className="review-card">
              <div className="review-header">
                <strong>{review.name}</strong>
                <span aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}</span>
              </div>
              <p>{review.feedback}</p>
            </div>
          ))}
        </div>
        <div className="home-gallery">
          {gallery.map((src, index) => (
            <img key={src} src={src} loading="lazy" alt={`OneService appliance repair work in Malappuram, photo ${index + 1}`} />
          ))}
        </div>
        <div className="section-more">
          <Link to="/reviews" className="btn btn-secondary">
            See all reviews & work
          </Link>
        </div>
      </motion.section>

      <motion.section
        className="section-panel locations-panel"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading">
          <p className="eyebrow">Service Area</p>
          <h2>AC, fridge & washing machine repair across Malappuram district.</h2>
        </div>
        <div className="locations-grid">
          {locations.map((location) => (
            <div key={location} className="location-pill">
              {location}
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        id="contact"
        className="section-panel contact-panel"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading">
          <p className="eyebrow">Contact Us</p>
          <h2>Book appliance service with a click.</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-copy">
            <p>
              Send your details and our team will reach out soon. If you need urgent support, call or WhatsApp us directly at <strong>+91 96457 91990</strong>. We service ACs, refrigerators and washing machines.
            </p>
            <div className="contact-card">
              <p>Operational Hours</p>
              <strong>Mon - Sun • 8AM - 8PM</strong>
            </div>
            <div className="contact-card">
              <p>Quick Response</p>
              <strong>Same-day service in nearby towns</strong>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 9xxxxxxxxx" />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" value={form.message} onChange={handleChange} rows="5" placeholder="Tell us about your Appliance issue" />
            </label>
            <button className="btn btn-primary" type="submit">
              Send Request
            </button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;
