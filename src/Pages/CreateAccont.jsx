import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { User, Mail, Lock, Eye, EyeOff, ArrowRight, Zap } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/Auth";


export default function CreateAccount() {
  const { registerUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data) => {
    const result = registerUser(data);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success("Account created successfully");
    navigate("/home");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B0B] px-4 py-10 sm:px-6">
      <div className="w-full max-w-md animate-scale-in">
        <div className="flex justify-center items-center gap-2 mb-8">
          <div className="bg-lime-400 w-11 h-11 rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-black fill-black" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Sky<span className="text-lime-400">Mart</span>
          </h1>
        </div>

        <div className="relative w-full max-w-md rounded-2xl border border-[#2A2A2A] bg-[#121212] p-5 shadow-2xl sm:p-6">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Create account</h2>

          <p className="text-gray-500 mt-2 mb-8">
            Join SkyMart and start shopping
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {/* Name */}

            <div>
              <div className="flex items-center rounded-xl border border-[#2E2E2E] bg-[#1C1C1C] px-4">
                <User className="text-gray-500 w-5 h-5" />

                <input
                  {...register("name", {
                    required: "Name is required",
                  })}
                  placeholder="Full name"
                  className="w-full bg-transparent p-4 text-white outline-none"
                />
              </div>

              {errors.name && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}

            <div>
              <div className="flex items-center rounded-xl border border-[#2E2E2E] bg-[#1C1C1C] px-4">
                <Mail className="text-gray-500 w-5 h-5" />

                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                  })}
                  placeholder="Email address"
                  className="w-full bg-transparent p-4 text-white outline-none"
                />
              </div>

              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}

            <div>
              <div className="flex items-center rounded-xl border border-[#2E2E2E] bg-[#1C1C1C] px-4">
                <Lock className="text-gray-500 w-5 h-5" />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password (min 6 chars)"
                  className="w-full bg-transparent p-4 text-white outline-none"
                  {...register("password", {
                    required: true,
                    minLength: 6,
                  })}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="text-gray-500 w-5 h-5" />
                  ) : (
                    <Eye className="text-gray-500 w-5 h-5" />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  Password must contain at least 6 characters.
                </p>
              )}
            </div>

            {/* Confirm Password */}

            <div>
              <div className="flex items-center rounded-xl border border-[#2E2E2E] bg-[#1C1C1C] px-4">
                <Lock className="text-gray-500 w-5 h-5" />

                <input
                  type="password"
                  placeholder="Confirm password"
                  className="w-full bg-transparent p-4 text-white outline-none"
                  {...register("confirmPassword", {
                    validate: (value) =>
                      value === watch("password") || "Passwords do not match",
                  })}
                />
              </div>

              {errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Button */}

            <button className="w-full bg-lime-400 hover:bg-lime-300 transition rounded-xl py-4 text-black font-semibold text-lg flex items-center justify-center gap-2">
              Create Account
              <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-center text-gray-500 mt-8">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-lime-400 font-semibold cursor-pointer"
            >
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
