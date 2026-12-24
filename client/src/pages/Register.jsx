import { useState } from "react";
import {
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";
import { ArrowRight } from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../utils/getErrorMessage";

import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Loader from "../components/ui/Loader";

export default function Register() {
  const { register, isAuthenticated, loading } = useAuth();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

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

    if (form.name.trim().length < 2) {
      return setError("Please enter a valid name.");
    }

    if (form.password.length < 8) {
      return setError(
        "Password must contain at least 8 characters."
      );
    }

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    setSubmitting(true);

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      toast.success("Your workspace is ready!");
      navigate("/dashboard", { replace: true });

    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        Create your workspace.
      </h1>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        A better way to organize your development work.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 flex flex-col gap-4"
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
          label="Full name"
          name="name"
          placeholder="Your name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          required
        />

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
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          placeholder="Repeat your password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />

        <Button
          type="submit"
          loading={submitting}
          className="mt-2 w-full"
        >
          {submitting
            ? "Creating account..."
            : "Create account"}

          {!submitting && <ArrowRight size={16} />}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}

        <Link
          to="/login"
          className="font-medium text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}