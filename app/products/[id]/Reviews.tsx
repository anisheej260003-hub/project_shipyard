
interface ReviewsProps {
  productId: string;
}

const reviewData = [
  {
    name: "Alex",
    rating: 5,
    comment: "Great product and excellent quality!",
  },
  {
    name: "Jordan",
    rating: 4,
    comment: "Really good experience. Worth buying.",
  },
  {
    name: "Taylor",
    rating: 5,
    comment: "Amazing quality and design.",
  },
];

export default function Reviews({ productId }: ReviewsProps) {
  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>

      <p>Reviews for product: {productId}</p>

      {reviewData.map((review, index) => (
        <div className="review-card" key={index}>
          <h3>{review.name}</h3>
          <p>{"⭐".repeat(review.rating)}</p>
          <p>{review.comment}</p>
        </div>
      ))}
    </section>
  );
}
