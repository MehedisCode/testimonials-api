import { useState } from "react";

const App = () => {
  const [review, setReview] = useState();
  const [rating, setRating] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const reviewData = {
      review: review,
      rating: parseInt(rating),
    };

    try {
      const response = await fetch("http://localhost:5000/testimonials/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reviewData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Review submitted successfully");
        setReview("");
        setRating("");
      } else {
        alert(`Error submitting review. Error Messages : ${data.message}`);
      }
    } catch (err) {
      console.log(`Error on client side. Error: ${err.message}`);
    }
  };

  return (
    <div className="container m-4 flex flex-col items-center">
      <div>
        <h1 className="text-3xl">Submit your review</h1>
        <br />
        <div>
          <label htmlFor="review">Review:</label> <br />
          <textarea
            className="border w-full px-1"
            name=""
            id="review"
            onChange={(e) => setReview(e.target.value)}
          ></textarea>
        </div>
        <div>
          <label htmlFor="rating">Rating</label> <br />
          <input
            className="border w-full px-1"
            type="number"
            id="rating"
            onChange={(e) => setRating(e.target.value)}
          />
        </div>{" "}
        <br />
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white rounded p-2 flex mx-auto"
        >
          Submit Review
        </button>
      </div>
    </div>
  );
};

export default App;
