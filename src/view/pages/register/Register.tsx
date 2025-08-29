import image from "../../../assets/img/signin Img.png";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useState } from "react";
import type { AppDispatch } from "../../../store/store.ts";
import type { UserData } from "../../../model/UserData.ts";
import { createUser } from "../../../slices/UserSlice.ts";

export function Register() {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const { register, handleSubmit, formState: { errors } } = useForm<UserData>();
    const [loading] = useState(false);

    const onSubmit = async (data: UserData) => {
        dispatch(createUser(data));
        window.alert("User registered successfully!");
        window.location.reload();
        navigate("/login");
    };

    // const password = watch("password");

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-300 to-green-700 relative">
            <div className="bg-white p-8 rounded-xl shadow-lg flex max-w-6xl w-full">

                {/* Left Section - Image */}
                <div className="w-1/2 object-cover flex items-center rounded-l-xl bg-green-300">
                    <img
                        src={image}
                        alt="Farm Management"
                        className="object-cover h-full w-full rounded-l-xl"
                    />
                </div>


                {/* Right Section - Form */}
                <div className="w-1/2 p-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Sign up for an account</h2>
                    <p className="text-gray-500 mb-6">"Join to start managing your factory today!"</p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Username</label>
                            <input
                                type="username"
                                {...register("username", { required: "Username is required" })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            />
                            {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Email</label>
                            <input
                                type="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Enter a valid email address"
                                    }
                                })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        </div>


                        <div>
                            <label className="block text-gray-700 font-semibold mb-1">Password</label>
                            <input
                                type="password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: { value: 6, message: "Password must be at least 6 characters" }
                                })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        </div>

                       {/* <div>
                            <label className="block text-gray-700 font-semibold mb-1">Confirm Password</label>
                            <input
                                type="password"
                                {...register("confirmPass", {
                                    required: "Please confirm your password",
                                    validate: value => value === password || "Passwords do not match"
                                })}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            />
                            {errors.confirmPass && <p className="text-red-500 text-sm">{errors.confirmPass.message}</p>}
                        </div>*/}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition"
                        >
                            {loading ? "Registering..." : "Sign Up"}
                        </button>
                    </form>

                    <p className="text-gray-600 mt-4 text-center">
                        Already have an account?{" "}
                        <span
                            onClick={() => navigate("/login")}
                            className="text-green-600 font-medium cursor-pointer"
                        >
                            Login
                        </span>{" "}
                        here.
                    </p>
                </div>
            </div>
        </div>
    );
}
