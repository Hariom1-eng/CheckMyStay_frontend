import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";
import AuthButton from "./AuthButton";
import SocialLoginButtons from "./SocialLoginButtons";
import AuthFooter from "./AuthFooter";
import { loginUser } from "../../api/authApi";
import { useUser } from "../../contexts/UserContext";

export default function LoginForm({ onSwitch }) {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response));
      setUser(response);

      // Redirect will happen automatically via App.jsx routing
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">

      <div className="space-y-2 text-center sm:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-600">
          Welcome Back
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
          Sign in to CheckMyStay
        </h2>

        <p className="text-sm leading-6 text-slate-600">
          Continue exploring trusted hotel reviews and premium stays.
        </p>
      </div>

      <div className="space-y-4">

        <AuthInput
          label="Email Address"
          type="email"
          icon={Mail}
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <PasswordInput
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

      </div>

      <div className="flex items-center justify-between text-sm">

        <label className="flex items-center gap-2 text-slate-600">

          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />

          Remember me

        </label>

        <button
          type="button"
          className="font-medium text-blue-600"
        >
          Forgot Password?
        </button>

      </div>

      <AuthButton type="submit">
        {loading ? "Signing In..." : "Sign In"}
      </AuthButton>

      <div className="flex items-center gap-3 text-center text-xs uppercase tracking-[0.3em] text-slate-400">
        <div className="h-px flex-1 bg-slate-200"></div>
        Or continue with
        <div className="h-px flex-1 bg-slate-200"></div>
      </div>

      <SocialLoginButtons />

      <AuthFooter
        prompt="Don't have an account?"
        actionLabel="Create Account"
        onAction={onSwitch}
      />

    </form>
  );
}