import { motion } from 'framer-motion';
import { reviews, gallery } from '../data';

function Reviews() {
  return (
    <div className="page-shell reviews-page">
      <motion.section
        className="section-panel reviews-hero"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading2 section-heading">
          <p className="eyebrow">Customer Reviews</p>
          <h2>Trusted by homeowners across Malappuram.</h2>
          <p>Read what our customers say about our appliance service, repair and maintenance.</p>
        </div>
      </motion.section>

      <motion.section
        className="section-panel reviews-grid"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        {reviews.map((review, index) => (
          <motion.div
            key={review.name}
            className="review-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <div className="review-header">
              <strong>{review.name}</strong>
              <span>{'★'.repeat(review.rating)}</span>
            </div>
            <p>{review.feedback}</p>
          </motion.div>
        ))}
      </motion.section>

      <motion.section
        className="section-panel gallery-panel"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div className="section-heading">
          <p className="eyebrow">Work Gallery</p>
          <h2>Real appliance work captured from customer visits.</h2>
          <p>Quality service, professional repairs, and clean finishing on every job.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((src, index) => (
            <motion.div key={index} className="gallery-item" whileHover={{ scale: 1.02 }}>
              <img src={src} alt={`OneService appliance repair work in Malappuram, photo ${index + 1}`} loading="lazy" />
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

export default Reviews;
