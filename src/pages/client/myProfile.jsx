
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FiUser } from "react-icons/fi";
import ChangePassword from "../../components/changePassword.jsx";

export default function MyProfilePage() {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    const [isGoogleAccount, setIsGoogleAccount] = useState(false);
    const [hasPassword, setHasPassword] = useState(true);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loadError, setLoadError] = useState(false);

    const token = localStorage.getItem("token");
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    useEffect(() => {

        if (!token) {
            navigate("/login");
            return;
        }

        axios.get(backendUrl + "/api/users", {
            headers: {
                Authorization: "Bearer " + token
            }
        }).then((response) => {

            setFirstName(response.data.firstName);
            setLastName(response.data.lastName);
            setEmail(response.data.email);

            setIsGoogleAccount(
                response.data.isGoogleAccount === true
            );

            setHasPassword(
                response.data.hasPassword !== false
            );

        }).catch(() => {

            setLoadError(true);
            toast.error("Failed to load profile");

        }).finally(() => {

            setLoading(false);

        });

    }, [token, navigate, backendUrl]);

    async function handleUpdate(e) {

        e.preventDefault();

        if (!firstName.trim() || !lastName.trim()) {
            toast.error("Please enter your name");
            return;
        }

        setSaving(true);

        try {

            await axios.patch(
                backendUrl + "/api/users/profile",
                {
                    firstName: firstName.trim(),
                    lastName: lastName.trim()
                },
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            toast.success("Profile updated successfully");

            window.dispatchEvent(
                new Event("profileUpdated")
            );

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update profile"
            );

        } finally {

            setSaving(false);

        }
    }

    if (loading) {
        return (
            <div className="p-10 text-center text-white">
                Loading profile...
            </div>
        );
    }

    if (loadError) {
        return (
            <div className="p-10 text-center text-red-400">
                Unable to load your profile. Please try again.
            </div>
        );
    }

    return (

        <div className="min-h-screen bg-[#0d1428] px-4 py-12 text-white">

            <div className="max-w-2xl mx-auto bg-[#1b2638] border border-slate-700 rounded-2xl p-6 md:p-8">

                <div className="flex items-center gap-4 mb-8">

                    <div className="w-14 h-14 rounded-full bg-sky-500/10 flex items-center justify-center">

                        <FiUser className="text-2xl text-sky-400" />

                    </div>

                    <div>
                        <h1 className="text-2xl font-bold">
                            My Profile
                        </h1>

                        <p className="text-slate-400 text-sm">
                            Manage your personal information
                        </p>
                    </div>

                </div>

                <form onSubmit={handleUpdate} className="space-y-5">

                    <div>
                        <label className="block mb-2">
                            First Name
                        </label>

                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                            maxLength={50}
                            className="w-full bg-[#0d1428] border border-slate-600 rounded-lg px-4 py-3 outline-none focus:border-sky-400"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">
                            Last Name
                        </label>

                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                            maxLength={50}
                            className="w-full bg-[#0d1428] border border-slate-600 rounded-lg px-4 py-3 outline-none focus:border-sky-400"
                        />
                    </div>

                    <div>
                        <label className="block mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={email}
                            readOnly
                            className="w-full bg-[#0d1428] border border-slate-700 rounded-lg px-4 py-3 text-slate-400 cursor-not-allowed"
                        />

                        <p className="text-xs text-slate-400 mt-2">
                            Your email address cannot be changed.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </form>

            </div>

            <ChangePassword
                isGoogleAccount={isGoogleAccount}
                hasPassword={hasPassword}
            />

        </div>
    );
}
