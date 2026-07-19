import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, UserRound } from "lucide-react";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";
import AuthButton from "./AuthButton";
import AuthFooter from "./AuthFooter";
import { verifyOtp, sendOtp } from "../../api/authApi";
import { useUser } from "../../contexts/UserContext";

export default function SignupForm({ onSwitch }) {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

 const handleSignup = async (e) => {
    e.preventDefault();

    // First step: request OTP
    if (!otpRequested) {
      if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      if (!agree) {
        alert("Please accept Terms & Privacy Policy");
        return;
      }

      try {
        setLoading(true);
        await sendOtp({ email });
        setOtpRequested(true);
        alert("OTP sent to your email. Please enter it to complete registration.");
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Failed to send OTP. Please try again.");
      } finally {
        setLoading(false);
      }

      return;
    }

    // Second step: verify OTP and create account
if (!otp.trim()) {
  alert("Please enter the OTP.");
  return;
}

try {
  setLoading(true);

  await verifyOtp({
    email: email,
    otp: otp
  });

  alert("Registration Successful!");

  onSwitch();

} catch (error) {
  console.error(error);

  alert(
    error.response?.data?.message ||
    error.response?.data ||
    "Registration Failed"
  );

} finally {
  setLoading(false);
}
  };

  return (

    <form onSubmit={handleSignup} className="space-y-6">

      <div className="space-y-2 text-center sm:text-left">

        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-600">
          Create Account
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
          Join CheckMyStay
        </h2>

        <p className="text-sm leading-6 text-slate-600">
          Reserve your next stay with curated reviews and luxurious recommendations.
        </p>

      </div>

      <div className="space-y-4">

        <AuthInput
          label="Full Name"
          icon={UserRound}
          placeholder="Hariom Patidar"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <PasswordInput
          label="Confirm Password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {otpRequested && (
          <div className="space-y-2">
            <AuthInput
              label="OTP Verification"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>OTP sent to {email}</span>
              <button
                type="button"
                onClick={async () => {
                  try {
                    setLoading(true);
                    await sendOtp({
                          name,
                          email,
                          password
                          });
                    alert('OTP resent to your email.');
                  } catch (err) {
                    console.error(err);
                    alert(err.response?.data?.message || 'Failed to resend OTP');
                  } finally {
                    setLoading(false);
                  }
                }}
                className="text-blue-600 hover:underline"
              >
                Resend OTP
              </button>
            </div>
          </div>
        )}

      </div>

      <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">

        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
        />

        I agree to the Terms & Privacy Policy

      </label>

      <AuthButton type="submit">
        {!otpRequested ? (loading ? "Sending OTP..." : "Create Account") : (loading ? "Verifying..." : "Verify & Register")}
      </AuthButton>

      <AuthFooter
        prompt="Already have an account?"
        actionLabel="Sign In"
        onAction={onSwitch}
      />

    </form>

  );
}