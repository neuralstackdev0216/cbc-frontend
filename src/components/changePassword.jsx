
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";

export default function ChangePassword({
    isGoogleAccount = false,
    hasPassword = true
}) {

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [saving, setSaving] = useState(false);

    async function handleChangePassword(e) {

        e.preventDefault();

        if (newPassword.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        if (new TextEncoder().encode(newPassword).length > 72) {
            toast.error("Password must not exceed 72 UTF-8 bytes");
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (currentPassword === newPassword) {
            toast.error("New password must be different");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            toast.error("Please log in");
            return;
        }

        setSaving(true);

        try {

            await axios.patch(
                import.meta.env.VITE_BACKEND_URL +
                "/api/users/change-password",
                {
                    currentPassword,
                    newPassword
                },
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            toast.success("Password changed successfully");

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setShowPassword(false);

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to change password"
            );

        } finally {

            setSaving(false);

        }
    }

    const inputStyle =
        "w-full bg-[#0d1428] border border-slate-600 rounded-lg px-4 py-3 outline-none focus:border-sky-400";


    // Google-only account without a password
    if (isGoogleAccount && !hasPassword) {

        return (

            <div className="max-w-2xl mx-auto mt-6 bg-[#1b2638] border border-slate-700 rounded-2xl p-6 md:p-8">

                <div className="flex items-center gap-4 mb-6">

                    <div className="w-14 h-14 rounded-full bg-sky-500/10 flex items-center justify-center">

                        <FiLock className="text-2xl text-sky-400" />

                    </div>

                    <div>

                        <h2 className="text-2xl font-bold">
                            Set a Password
                        </h2>

                        <p className="text-slate-400 text-sm">
                            Manage your account security
                        </p>

                    </div>

                </div>

                <div className="bg-[#0d1428] border border-slate-700 rounded-xl p-4 mb-6">

                    <p className="text-sky-400 font-semibold mb-2">
                        Connected with Google
                    </p>

                    <p className="text-sm text-slate-400 leading-relaxed">

                        Your account was created using Google.
                        You can set a password through email
                        verification to sign in using your
                        email and password as well.

                    </p>

                </div>

                <Link
                    to="/forget"
                    className="block w-full text-center bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                    Set Password via Email
                </Link>

            </div>

        );

    }


    // Normal account or Google account with a password
    return (

        <div className="max-w-2xl mx-auto mt-6 bg-[#1b2638] border border-slate-700 rounded-2xl p-6 md:p-8">

            <div className="flex items-center gap-4 mb-8">

                <div className="w-14 h-14 rounded-full bg-sky-500/10 flex items-center justify-center">

                    <FiLock className="text-2xl text-sky-400" />

                </div>

                <div>
                    <h2 className="text-2xl font-bold">
                        Change Password
                    </h2>

                    <p className="text-slate-400 text-sm">
                        Keep your account secure
                    </p>
                </div>

            </div>

            {isGoogleAccount && (

                <div className="bg-[#0d1428] border border-slate-700 rounded-xl p-4 mb-6">

                    <p className="text-sky-400 font-semibold mb-2">
                        Connected with Google
                    </p>

                    <p className="text-sm text-slate-400">
                        You can sign in using either Google
                        or your email and password.
                    </p>

                </div>

            )}

            <form
                onSubmit={handleChangePassword}
                className="space-y-5"
            >

                <div>
                    <label className="block mb-2">
                        Current Password
                    </label>

                    <input
                        type={showPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) =>
                            setCurrentPassword(e.target.value)
                        }
                        autoComplete="current-password"
                        required
                        className={inputStyle}
                    />
                </div>

                <div>
                    <label className="block mb-2">
                        New Password
                    </label>

                    <input
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) =>
                            setNewPassword(e.target.value)
                        }
                        autoComplete="new-password"
                        minLength={8}
                        required
                        className={inputStyle}
                    />

                    <p className="text-xs text-slate-400 mt-2">
                        Must contain at least 8 characters
                        and must not exceed 72 UTF-8 bytes.
                    </p>
                </div>

                <div>
                    <label className="block mb-2">
                        Confirm New Password
                    </label>

                    <input
                        type={showPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) =>
                            setConfirmPassword(e.target.value)
                        }
                        autoComplete="new-password"
                        required
                        className={inputStyle}
                    />
                </div>

                <button
                    type="button"
                    onClick={() =>
                        setShowPassword(!showPassword)
                    }
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-sky-400"
                >
                    {showPassword ? <FiEyeOff /> : <FiEye />}

                    {showPassword
                        ? "Hide passwords"
                        : "Show passwords"}
                </button>

                <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
                >
                    {saving
                        ? "Changing Password..."
                        : "Change Password"}
                </button>

            </form>

        </div>
    );
}
