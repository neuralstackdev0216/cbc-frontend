
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { FiShoppingCart, FiShoppingBag } from "react-icons/fi";
import ImageSlider from "../../components/imageSlider";
import Loading from "../../components/loading";
import { addToCart } from "../../utils/cart";
import ProductReviews from "../../components/productReviews.jsx";

export default function ProductOverview() {

    const params = useParams();
    const productId = params.id;

    const [status, setStatus] = useState("loading");
    const [product, setProduct] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {

        const controller = new AbortController();

        setStatus("loading");

        axios.get(
            import.meta.env.VITE_BACKEND_URL +
            "/api/products/" + productId,
            {
                signal: controller.signal
            }
        ).then((response) => {

            setProduct(response.data);
            setStatus("success");

        }).catch((error) => {

            if (error.code === "ERR_CANCELED") {
                return;
            }

            console.error(error);
            setStatus("error");
            toast.error("Fetching product failed");

        });

        return () => controller.abort();

    }, [productId]);


    function formatPrice(price) {

        return Number(price).toLocaleString("en-LK", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    }


    function handleBuyNow() {

        navigate("/checkout", {
            state: {
                cart: [
                    {
                        productId: product.productId,
                        name: product.name,
                        image: product.images[0],
                        price: product.price,
                        labeledPrice: product.labeledPrice,
                        qty: 1
                    }
                ]
            }
        });

    }


    if (status === "loading") {
        return <Loading />;
    }


    if (status === "error") {

        return (

            <div className="min-h-screen bg-primary text-secondary flex flex-col items-center justify-center gap-4 px-4">

                <h1 className="text-2xl font-bold">
                    Unable to load product
                </h1>

                <p className="text-slate-400">
                    Something went wrong. Please try again.
                </p>

                <button
                    onClick={() => navigate("/products")}
                    className="bg-accent text-primary px-6 py-3 rounded-lg font-semibold"
                >
                    Browse Products
                </button>

            </div>

        );

    }


    const hasDiscount =
        product.labeledPrice > product.price;

    const discountPercentage = hasDiscount
        ? Math.round(
            ((product.labeledPrice - product.price) /
                product.labeledPrice) * 100
        )
        : 0;


    return (

        <div className="w-full min-h-screen bg-primary text-secondary px-4 md:px-8 py-8">

            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb */}

                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400 mb-8">

                    <button
                        onClick={() => navigate("/")}
                        className="hover:text-accent transition-colors"
                    >
                        Home
                    </button>

                    <span>/</span>

                    <button
                        onClick={() => navigate("/products")}
                        className="hover:text-accent transition-colors"
                    >
                        Products
                    </button>

                    <span>/</span>

                    <span className="text-accent">
                        {product.name}
                    </span>

                </div>


                {/* Main Product Section */}

                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-10">


                    {/* Product Images */}

                    <div className="w-full min-w-0 flex justify-center">

                        <ImageSlider images={product.images} />

                    </div>


                    {/* Product Information */}

                    <div className="w-full min-w-0 bg-[#1b2638] border border-slate-700 rounded-2xl p-6 md:p-8">


                        {/* Brand and Category */}

                        <div className="flex flex-wrap items-center gap-2 mb-4">

                            {product.brand && (

                                <span className="bg-sky-500/10 text-sky-400 px-3 py-1 rounded-full text-sm font-semibold">

                                    {product.brand}

                                </span>

                            )}

                            {product.category && (

                                <span className="bg-slate-700 text-slate-300 px-3 py-1 rounded-full text-sm">

                                    {product.category}

                                </span>

                            )}

                        </div>


                        {/* Product Name */}

                        <h1 className="text-3xl md:text-4xl font-bold text-slate-100 leading-tight mb-3">

                            {product.name}

                        </h1>


                        {/* Product ID */}

                        <p className="text-sm text-slate-400 mb-6">

                            Product ID: {product.productId}

                        </p>


                        {/* Product Price */}

                        <div className="flex flex-wrap items-center gap-3 mb-4">

                            <span className="text-3xl md:text-4xl font-bold text-accent">

                                Rs. {formatPrice(product.price)}

                            </span>

                            {hasDiscount && (

                                <>

                                    <span className="text-lg text-slate-400 line-through">

                                        Rs. {formatPrice(product.labeledPrice)}

                                    </span>

                                    <span className="bg-green-500/10 text-green-400 text-sm font-semibold px-3 py-1 rounded-full">

                                        {discountPercentage}% OFF

                                    </span>

                                </>

                            )}

                        </div>


                        {/* Discount Amount */}

                        {hasDiscount && (

                            <p className="text-green-400 text-sm mb-5">

                                You save Rs. {formatPrice(
                                    product.labeledPrice - product.price
                                )}

                            </p>

                        )}


                        {/* Purchase Buttons */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">

                            <button
                                onClick={() => addToCart(product, 1)}
                                className="flex items-center justify-center gap-2 bg-accent text-primary font-semibold py-4 px-5 rounded-xl hover:bg-sky-300 transition-colors cursor-pointer"
                            >

                                <FiShoppingCart className="text-xl" />

                                Add to Cart

                            </button>

                            <button
                                onClick={handleBuyNow}
                                className="flex items-center justify-center gap-2 border border-accent text-accent font-semibold py-4 px-5 rounded-xl hover:bg-accent hover:text-primary transition-colors cursor-pointer"
                            >

                                <FiShoppingBag className="text-xl" />

                                Buy Now

                            </button>

                        </div>


                        {/* Product Description */}

                        <div className="border-t border-slate-700 pt-6 mt-6">

                            <h2 className="text-xl font-bold text-slate-100 mb-4">

                                Product Overview

                            </h2>

                            <p className="text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line break-words">

                                {product.description}

                            </p>

                        </div>


                    </div>

                </section>


                {/* Technical Specifications */}

                {product.specs?.length > 0 && (

                    <section className="bg-[#1b2638] border border-slate-700 rounded-2xl p-5 md:p-8 mb-10">

                        <h2 className="text-2xl font-bold text-slate-100 mb-2">

                            Technical Specifications

                        </h2>

                        <p className="text-slate-400 text-sm mb-6">

                            Detailed specifications of {product.name}

                        </p>

                        <div className="overflow-hidden rounded-xl border border-slate-700">

                            <table className="w-full text-sm md:text-base table-fixed">

                                <tbody>

                                    {product.specs.map((spec, index) => (

                                        <tr
                                            key={index}
                                            className="border-b border-slate-700 last:border-b-0 odd:bg-[#0d1428] even:bg-[#1b2638]"
                                        >

                                            <td className="w-[35%] p-4 md:px-6 font-semibold text-slate-300 align-top break-words">

                                                {spec.label}

                                            </td>

                                            <td className="p-4 md:px-6 text-slate-100 break-words">

                                                {spec.value}

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </section>

                )}


                {/* Customer Reviews */}

                <ProductReviews
                    key={product.productId}
                    productId={product.productId}
                />


            </div>

        </div>

    );

}
