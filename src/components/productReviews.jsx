
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function ProductReviews({ productId }) {

    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [myReview, setMyReview] = useState(null);

    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    const token = localStorage.getItem("token");

    const backendUrl =
        import.meta.env.VITE_BACKEND_URL + "/api/reviews";

    const headers = {
        Authorization: "Bearer " + token
    };

    // Load public product reviews
    async function loadReviews() {

        const response = await axios.get(
            backendUrl + "/product/" + productId
        );

        setReviews(response.data.reviews);
        setAverageRating(response.data.averageRating);
        setTotalReviews(response.data.totalReviews);

    }

    // Load customer's existing review
    async function loadMyReview() {

        if (!token) return;

        const response = await axios.get(
            backendUrl + "/my/" + productId,
            { headers }
        );

        setMyReview(response.data);
        setRating(response.data?.rating || 0);
        setComment(response.data?.comment || "");

    }

    useEffect(() => {

        setLoading(true);
        setLoadError(false);

        Promise.all([
            loadReviews(),
            loadMyReview()
        ]).catch(() => {

            setLoadError(true);
            toast.error("Failed to load reviews");

        }).finally(() => {

            setLoading(false);

        });

    }, [productId, token]);

    // Submit or update review
    async function handleSubmit(e) {

        e.preventDefault();

        if (saving) return;

        if (rating < 1 || rating > 5) {
            toast.error("Please select a rating");
            return;
        }

        if (!comment.trim()) {
            toast.error("Please enter your feedback");
            return;
        }

        setSaving(true);

        try {

            const response = await axios.put(
                backendUrl + "/product/" + productId,
                {
                    rating,
                    comment: comment.trim()
                },
                { headers }
            );

            setMyReview(response.data.review);

            toast.success("Review saved successfully");

            await loadReviews();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to save or refresh review"
            );

        } finally {

            setSaving(false);

        }

    }

    // Delete customer's review
    async function handleDelete() {

        if (!myReview || saving) return;

        if (!window.confirm("Delete your review?")) {
            return;
        }

        setSaving(true);

        try {

            await axios.delete(
                backendUrl + "/" + myReview._id,
                { headers }
            );

            setMyReview(null);
            setRating(0);
            setComment("");

            toast.success("Review deleted successfully");

            await loadReviews();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to delete or refresh review"
            );

        } finally {

            setSaving(false);

        }

    }

    return (

        <section className="max-w-6xl mx-auto px-4 py-10 text-white">

            <div className="bg-[#1b2638] border border-slate-700 rounded-2xl p-6 md:p-8">

                <h2 className="text-2xl font-bold mb-5">
                    Customer Reviews
                </h2>

                {loading ? (

                    <p className="text-slate-400">
                        Loading reviews...
                    </p>

                ) : loadError ? (

                    <p className="text-red-400">
                        Unable to load reviews. Please refresh.
                    </p>

                ) : (

                    <>

                        {/* Average rating */}

                        <div className="flex flex-wrap items-center gap-4 mb-8">

                            <span className="text-4xl font-bold">
                                {averageRating.toFixed(1)}
                            </span>

                            <div>

                                <div className="text-2xl text-yellow-400">

                                    {"★".repeat(Math.round(averageRating))}
                                    {"☆".repeat(5 - Math.round(averageRating))}

                                </div>

                                <p className="text-sm text-slate-400">
                                    {totalReviews} customer reviews
                                </p>

                            </div>

                        </div>

                        {/* Existing reviews */}

                        {reviews.length === 0 && (

                            <p className="text-slate-400 mb-6">
                                No reviews yet.
                            </p>

                        )}

                        {reviews.map((review) => (

                            <div
                                key={review._id}
                                className="border-t border-slate-700 py-5"
                            >

                                <div className="flex flex-wrap justify-between gap-2">

                                    <h3 className="font-semibold">
                                        {review.customerName}
                                    </h3>

                                    <span className="text-xs text-slate-400">
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </span>

                                </div>

                                <div className="text-yellow-400 text-lg mt-1">
                                    {"★".repeat(review.rating)}
                                    {"☆".repeat(5 - review.rating)}
                                </div>

                                <p className="text-green-400 text-xs mt-1">
                                    ✓ Verified purchase
                                </p>

                                <p className="text-slate-300 mt-3 whitespace-pre-wrap break-words">
                                    {review.comment}
                                </p>

                            </div>

                        ))}

                        {/* Review form */}

                        <div className="border-t border-slate-700 pt-6 mt-4">

                            {token ? (

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                >

                                    <h3 className="text-xl font-semibold">

                                        {myReview
                                            ? "Edit Your Review"
                                            : "Write a Review"}

                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        Only customers who have received
                                        this product can submit a review.
                                    </p>

                                    <div className="flex items-center gap-2">

                                        {[1, 2, 3, 4, 5].map((star) => (

                                            <button
                                                key={star}
                                                type="button"
                                                aria-label={`Rate ${star} out of 5`}
                                                aria-pressed={rating === star}
                                                disabled={saving}
                                                onClick={() => setRating(star)}
                                                className={`text-4xl cursor-pointer ${
                                                    star <= rating
                                                        ? "text-yellow-400"
                                                        : "text-slate-500"
                                                }`}
                                            >
                                                {star <= rating ? "★" : "☆"}
                                            </button>

                                        ))}

                                        <span className="text-slate-400 ml-2">
                                            {rating}/5
                                        </span>

                                    </div>

                                    <textarea
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder="Share your experience with this product..."
                                        maxLength={500}
                                        rows={4}
                                        required
                                        disabled={saving}
                                        className="w-full bg-[#0d1428] border border-slate-600 rounded-lg p-4 outline-none focus:border-sky-400 resize-none"
                                    />

                                    <p className="text-right text-xs text-slate-400">
                                        {comment.length}/500
                                    </p>

                                    <div className="flex flex-wrap gap-3">

                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="bg-sky-500 hover:bg-sky-600 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
                                        >

                                            {saving
                                                ? "Please wait..."
                                                : myReview
                                                    ? "Update Review"
                                                    : "Submit Review"}

                                        </button>

                                        {myReview && (

                                            <button
                                                type="button"
                                                onClick={handleDelete}
                                                disabled={saving}
                                                className="border border-red-500 text-red-400 hover:bg-red-500/10 px-6 py-3 rounded-lg"
                                            >
                                                Delete Review
                                            </button>

                                        )}

                                    </div>

                                </form>

                            ) : (

                                <p className="text-slate-400">

                                    Please{" "}

                                    <Link
                                        to="/login"
                                        className="text-sky-400 font-semibold"
                                    >
                                        sign in
                                    </Link>

                                    {" "}to review this product.

                                </p>

                            )}

                        </div>

                    </>

                )}

            </div>

        </section>

    );

}
