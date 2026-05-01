"use client";
import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await authClient.signIn.email(
      {
        email: formData.email,
        password: formData.password,
      },
      {
        onRequest: () => setLoading(true),
        onSuccess: () => {
          setLoading(false);
          router.push("/");
          router.refresh();
        },
        onError: (ctx) => {
          setLoading(false);
          alert(ctx.error.message || "Login failed!");
        },
      },
    );
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="card w-full max-w-md shadow-xl bg-white p-8 rounded-xl border border-gray-200">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-semibold text-gray-700">
                Email Address
              </span>
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              className="input input-bordered w-full focus:input-primary"
              required
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-semibold text-gray-700">
                Password
              </span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="input input-bordered w-full focus:input-primary"
              required
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          <div className="form-control mt-8">
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full text-white font-bold text-lg"
            >
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Login"
              )}
            </button>
          </div>

          <p className="text-center text-gray-600 mt-4">
            Do not have an account?{" "}
            <Link
              href="/register"
              className="text-primary hover:underline font-bold"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
