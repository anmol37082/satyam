import { reviews } from "../review-data";

export default function ReviewsPage() {
  return (
    <section className="section reviews-page">
      <div className="container">
        <div className="reviews-page-heading">
          <h1>Trusted Partnerships. Meaningful Experiences.</h1>
          <p>We value every perspective and believe that genuine feedback helps us build stronger relationships and deliver better experiences.</p>
        </div>
        <div className="testimonials-grid">
          {reviews.map((review, index) => (
            <article className="testimonial-card" key={review.organization}>
              <span className="testimonial-mark" aria-hidden="true">&ldquo;</span>
              <span className="testimonial-label">{review.service}</span>
              <p>{review.quote}</p>
              <div className="testimonial-author">
                <span className="testimonial-avatar" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <strong>{review.organization}</strong>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
