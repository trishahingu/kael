import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { registerUser } from "../../services/authService";

const registerSchema = z
  .object({
    full_name: z.string().min(3, "Full name must be at least 3 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function RegisterForm() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError("");

      await registerUser({
        full_name: data.full_name,
        email: data.email,
        password: data.password,
      });

      setSuccess("Account created successfully!");

      reset();

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      setError(
        err.response?.data?.detail || "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8 shadow-xl border border-slate-800">

      <h2 className="text-3xl font-bold text-white text-center mb-2">
        Create Account
      </h2>

      <p className="text-gray-400 text-center mb-8">
        Join KAEL AI
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >

        <div>
          <label className="block text-gray-300 mb-2">
            Full Name
          </label>

          <input
            {...register("full_name")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <p className="text-red-400 text-sm mt-1">
            {errors.full_name?.message}
          </p>
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            Email
          </label>

          <input
            type="email"
            {...register("email")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <p className="text-red-400 text-sm mt-1">
            {errors.email?.message}
          </p>
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            Password
          </label>

          <input
            type="password"
            {...register("password")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <p className="text-red-400 text-sm mt-1">
            {errors.password?.message}
          </p>
        </div>

        <div>
          <label className="block text-gray-300 mb-2">
            Confirm Password
          </label>

          <input
            type="password"
            {...register("confirmPassword")}
            className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <p className="text-red-400 text-sm mt-1">
            {errors.confirmPassword?.message}
          </p>
        </div>

        {success && (
          <div className="rounded-lg bg-green-500/20 border border-green-500 p-3 text-green-300">
            {success}
          </div>
        )}

        {error && (
          <div className="rounded-lg bg-red-500/20 border border-red-500 p-3 text-red-300">
            {error}
          </div>
        )}

        <button
          disabled={loading}
          className="w-full rounded-lg bg-cyan-500 py-3 font-semibold text-white hover:bg-cyan-600"
        >
          {loading ? "Creating..." : "Create Account"}
        </button>

      </form>

      <p className="mt-6 text-center text-gray-400">
        Already have an account?{" "}
        <Link
          to="/"
          className="text-cyan-400"
        >
          Login
        </Link>
      </p>

    </div>
  );
}