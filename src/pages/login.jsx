
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

import {
    FiMail,
    FiLock,
    FiUser
} from "react-icons/fi";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import AuthButton from "../components/auth/AuthButton";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    // Email and password login

    async function handleLogin(event) {

        event.preventDefault();

        if (loading) return;

        if (!email.trim() || !password) {
            toast.error("Please enter your email and password");
            return;
        }

        setLoading(true);

        try {

            const response = await axios.post(
                import.meta.env.VITE_BACKEND_URL +
                "/api/users/login",
                {
                    email: email.trim(),
                    password: password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            toast.success("Login successful");

            if (response.data.role === "admin") {

                navigate("/admin/", { replace: true });

            } else {

                navigate("/", { replace: true });

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Unable to sign in. Please try again."
            );

        } finally {

            setLoading(false);

        }

    }


    // Google login

    async function handleGoogleLogin(credentialResponse) {

        if (loading) return;

        if (!credentialResponse.credential) {
            toast.error("Google credential is missing");
            return;
        }

        setLoading(true);

        try {

            const response = await axios.post(
                import.meta.env.VITE_BACKEND_URL +
                "/api/users/google",
                {
                    credential: credentialResponse.credential
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            toast.success("Google login successful");

            navigate("/", { replace: true });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Google login failed"
            );

        } finally {

            setLoading(false);

        }

    }


    return (

        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to your NovaMobiles account"
            icon={FiUser}
        >

            {/* Email and Password Login Form */}

            <form
                onSubmit={handleLogin}
                className="flex flex-col gap-5"
            >

                <AuthInput
                    label="Email address"
                    icon={FiMail}
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                    disabled={loading}
                />

                <AuthInput
                    label="Password"
                    icon={FiLock}
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    disabled={loading}
                />


                {/* Forgot Password */}

                <div className="flex justify-end -mt-2">

                    <Link
                        to="/forget"
                        className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
                    >

                        Forgot password?

                    </Link>

                </div>


                {/* Sign In Button */}

                <AuthButton
                    loading={loading}
                    loadingText="Signing in..."
                >

                    Sign In

                </AuthButton>

            </form>


            {/* Login Separator */}

            <div className="flex items-center gap-4 my-5">

                <div className="flex-1 h-px bg-slate-600" />

                <span className="text-xs font-medium text-slate-400">

                    OR

                </span>

                <div className="flex-1 h-px bg-slate-600" />

            </div>


            {/* Google Login */}

            <div
                className={`w-full flex justify-center items-center ${
                    loading
                        ? "opacity-50 pointer-events-none"
                        : ""
                }`}
                inert={loading}
            >

                <GoogleLogin
                    onSuccess={handleGoogleLogin}
                    onError={() =>
                        toast.error("Google login failed")
                    }
                    theme="filled_black"
                    size="large"
                    shape="rectangular"
                    text="continue_with"
                    logo_alignment="left"
                    width="340"
                    type="standard"
                    useOneTap={false}
                />

            </div>


            {/* Registration Link */}

            <div className="mt-5">

                <p className="text-center text-sm text-slate-400">

                    Don't have an account?

                    <Link
                        to="/signup"
                        className="ml-2 font-semibold text-sky-400 hover:text-sky-300 transition-colors"
                    >

                        Create Account

                    </Link>

                </p>

            </div>

        </AuthLayout>

    );

}
