
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import {
    FiStar,
    FiSearch,
    FiTrash2,
    FiMessageSquare,
    FiAlertCircle,
    FiRefreshCw
} from "react-icons/fi";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function AdminReviewsPage({ onSessionExpired }) {

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    const [search, setSearch] = useState("");
    const [ratingFilter, setRatingFilter] = useState("all");
    const [deletingId, setDeletingId] = useState(null);

    // Handle API errors
    function handleApiError(error, message) {

        if (
            error.response?.status === 401 ||
            error.response?.status === 403
        ) {
            onSessionExpired();
            return;
        }

        toast.error(
            error.response?.data?.message || message
        );

    }

    // Load all customer reviews
    async function loadReviews() {

        setLoading(true);
        setLoadError(false);

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                onSessionExpired();
                return;
            }

            const response = await axios.get(
                `${API_URL}/api/reviews/all`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReviews(response.data);

        } catch (error) {

            setLoadError(true);
            handleApiError(error, "Failed to load reviews");

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {
        loadReviews();
    }, []);

    // Delete a customer review
    async function deleteReview(id) {

        if (deletingId) return;

        if (!window.confirm(
            "Are you sure you want to delete this review?"
        )) {
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            onSessionExpired();
            return;
        }

        setDeletingId(id);

        try {

            await axios.delete(
                `${API_URL}/api/reviews/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setReviews(previous =>
                previous.filter(review => review._id !== id)
            );

            toast.success("Review deleted successfully");

        } catch (error) {

            handleApiError(error, "Failed to delete review");

        } finally {

            setDeletingId(null);

        }

    }

    // Calculate review statistics
    const totalReviews = reviews.length;

    const averageRating = totalReviews > 0
        ? (
            reviews.reduce(
                (total, review) => total + review.rating,
                0
            ) / totalReviews
        ).toFixed(1)
        : "0.0";

    const lowRatings = reviews.filter(
        review => review.rating <= 2
    ).length;

    // Search and filter reviews
    const filteredReviews = reviews.filter(review => {

        const keyword = search.trim().toLowerCase();

        const matchesSearch =
            review.customerName.toLowerCase().includes(keyword) ||
            review.email.toLowerCase().includes(keyword) ||
            review.productId.toLowerCase().includes(keyword) ||
            review.comment.toLowerCase().includes(keyword);

        const matchesRating =
            ratingFilter === "all" ||
            review.rating === Number(ratingFilter);

        return matchesSearch && matchesRating;

    });

    return (

        <div className="w-full min-h-full bg-primary p-4 md:p-8 text-white">

            {/* Page header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

                <div>

                    <h1 className="text-3xl font-bold">
                        Customer Reviews
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Manage product ratings and customer feedback.
                    </p>

                </div>

                <button
                    onClick={loadReviews}
                    disabled={loading || deletingId !== null}
                    className="flex items-center gap-2 bg-sky-500 hover:bg-sky-400 px-5 py-3 rounded-xl font-semibold disabled:opacity-50"
                >
                    <FiRefreshCw />
                    Refresh
                </button>

            </div>

            {/* Review statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

                    <FiMessageSquare className="text-2xl text-sky-400 mb-3" />

                    <p className="text-slate-400">
                        Total Reviews
                    </p>

                    <h2 className="text-3xl font-bold mt-2">
                        {totalReviews}
                    </h2>

                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

                    <FiStar className="text-2xl text-yellow-400 mb-3" />

                    <p className="text-slate-400">
                        Average Rating
                    </p>

                    <h2 className="text-3xl font-bold text-yellow-400 mt-2">
                        {averageRating} ★
                    </h2>

                </div>

                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5">

                    <FiAlertCircle className="text-2xl text-red-400 mb-3" />

                    <p className="text-slate-400">
                        Low Ratings (1–2 Stars)
                    </p>

                    <h2 className="text-3xl font-bold text-red-400 mt-2">
                        {lowRatings}
                    </h2>

                </div>

            </div>

            {/* Search and filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">

                <div className="relative flex-1">

                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search customer, product or feedback..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-sky-500"
                    />

                </div>

                <select
                    value={ratingFilter}
                    onChange={e => setRatingFilter(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none"
                >
                    <option value="all">All Ratings</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                </select>

            </div>

            {/* Review table */}
            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">

                {loading ? (

                    <p className="p-10 text-center text-slate-400">
                        Loading reviews...
                    </p>

                ) : loadError ? (

                    <p className="p-10 text-center text-red-400">
                        Unable to load reviews. Please try again.
                    </p>

                ) : filteredReviews.length === 0 ? (

                    <p className="p-10 text-center text-slate-400">
                        No reviews found.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left text-sm">

                            <thead className="bg-slate-900 text-slate-300">

                                <tr>
                                    <th className="p-4">Customer</th>
                                    <th className="p-4">Product ID</th>
                                    <th className="p-4">Rating</th>
                                    <th className="p-4">Feedback</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4">Action</th>
                                </tr>

                            </thead>

                            <tbody>

                                {filteredReviews.map(review => (

                                    <tr
                                        key={review._id}
                                        className="border-t border-slate-700 hover:bg-slate-700/40"
                                    >

                                        <td className="p-4">

                                            <p className="font-semibold">
                                                {review.customerName}
                                            </p>

                                            <p className="text-xs text-slate-400 mt-1 break-all">
                                                {review.email}
                                            </p>

                                        </td>

                                        <td className="p-4 whitespace-nowrap">
                                            {review.productId}
                                        </td>

                                        <td className="p-4 whitespace-nowrap">

                                            <span className="text-yellow-400 text-lg">
                                                {"★".repeat(review.rating)}
                                                {"☆".repeat(5 - review.rating)}
                                            </span>

                                            <p className="text-xs text-slate-400">
                                                {review.rating}/5
                                            </p>

                                        </td>

                                        <td className="p-4 min-w-[220px] max-w-[350px] whitespace-pre-wrap break-words text-slate-300">
                                            {review.comment}
                                        </td>

                                        <td className="p-4 whitespace-nowrap text-slate-400">
                                            {new Date(review.createdAt).toLocaleDateString()}
                                        </td>

                                        <td className="p-4">

                                            <button
                                                type="button"
                                                title="Delete review"
                                                aria-label="Delete review"
                                                disabled={deletingId !== null}
                                                onClick={() => deleteReview(review._id)}
                                                className="p-3 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-50"
                                            >

                                                <FiTrash2 />

                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

            {!loading && !loadError && (

                <p className="text-sm text-slate-400 mt-4">
                    Showing {filteredReviews.length} of {totalReviews} reviews
                </p>

            )}

        </div>

    );

}
