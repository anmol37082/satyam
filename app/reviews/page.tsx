import { reviews } from "../review-data";

export default function ReviewsPage() {
  return (
    <section className="section reviews-page">
      <div className="container">
        <div className="reviews-page-heading">
          <h1>What Our Clients Say About Us.</h1>
          <p>We value the people and businesses we work with. Their feedback helps us understand what we are doing well and where we can improve.</p>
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
