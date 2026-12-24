import { useState } from "react";
import {
  Link,
  useNavigate,
  useLocation,
  Navigate,
} from "react-router-dom";

import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";

export default function Login() {
  const { login, isAuthenticated, loading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const destination =
    location.state?.from?.pathname || "/dashboard";

  const handleChange = (event) => {
    setError("");

    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Welcome back!");
      navigate(destination, { replace: true });

    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  if (isAuthenticated) {
    return <Navigate to={destination} replace />;
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        Welcome back.
      </h1>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        Sign in to your development workspace.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col gap-5"
      >
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-danger/20 bg-danger/5 p-3 text-sm text-danger"
          >
            {error}
          </div>
        )}

        <Input
          label="Email address"
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <Button
          type="submit"
          loading={submitting}
          className="mt-1 w-full"
        >
          {submitting ? "Signing in..." : "Sign in"}

          {!submitting && <ArrowRight size={16} />}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-medium text-primary hover:underline"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}