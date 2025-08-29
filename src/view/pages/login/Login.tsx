import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import image from "../../../assets/img/signin Img.png";
import logo from "../../../assets/logo2.png";
import type { UserData } from "../../../model/UserData.ts";
import { backendApi } from "../../../api.ts";
import { getUserFromToken } from "../../../auth/auth.ts";

export function Login() {
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm<UserData>();

    const authenticateUser = async (data: UserData) => {
        try {
            const response = await backendApi.post("/auth/login", data);
            const accessToken = response.data.accessToken;
            const refreshToken = response.data.refreshToken;

            localStorage.setItem("token", accessToken);
            localStorage.setItem("refreshToken", refreshToken);

            const user: UserData = getUserFromToken(accessToken);
            localStorage.setItem("username", user.username as string);
            localStorage.setItem("role", user.role as string);

            alert("Successfully logged in!");

            if (user.role === "ADMIN") {
                navigate("/admin-home");
            } else {
                navigate("/home");
            }
        } catch (error) {
            console.error("Login failed:", error);
            alert("Login failed. Please check your credentials.");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-300 to-green-700 relative">
            <div className="bg-white p-8 rounded-xl shadow-lg flex max-w-5xl w-full">

                {/* Left Section - Image */}
                <div className="w-1/2 object-cover flex items-center rounded-l-xl bg-green-300">
                    <img
                        src={image}
                        alt="Farm Management"
                        className="object-cover h-full w-full rounded-l-xl"
                    />
                </div>

                {/* Top-right logo */}
                <div className="absolute top-6 right-6 z-10">
                    <img
                        src={logo}
                        alt="Logo"
                        className="w-16 h-16 object-contain"
                    />
                </div>

                {/* Right Section - Login Form */}
                <div className="w-1/2 p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
                    <p className="text-gray-500 mb-6">Login to manage your factory dashboard</p>

                    <form onSubmit={handleSubmit(authenticateUser)} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Username</label>
                            <input
                                type="username"
                                {...register("username", { required: true })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Password</label>
                            <input
                                type="password"
                                {...register("password", { required: true })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
                        >
                            Login
                        </button>
                    </form>

                    <p className="text-gray-600 mt-4 text-center">
                        Don't have an account?{" "}
                        <span
                            onClick={() => navigate("/register")}
                            className="text-green-600 font-medium cursor-pointer"
                        >
                            Sign up
                        </span>{" "}
                        now.
                    </p>
                </div>
            </div>
        </div>
    );
}
