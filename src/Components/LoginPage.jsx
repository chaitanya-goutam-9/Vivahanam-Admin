import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login API call
    console.log("Login attempt with:", formData.name, formData.password);
    // After successful login, send OTP
    setShowOTP(true);
    alert("OTP sent to registered mobile number!");
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Simulate signup API call
    console.log("Signup with:", formData);
    alert("Signup successful! Please login.");
    setIsLogin(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  // const handleForgotPassword = (e) => {
  //   e.preventDefault();
  //   // Simulate forgot password - send reset link or OTP
  //   console.log('Forgot password for:', formData.email || formData.phone);
  //   alert('Password reset link sent to your email/phone!');
  //   setIsForgotPassword(false);
  // };

  const handleOTPSubmit = (otp) => {
    console.log("OTP submitted:", otp);
    alert("Login successful! Redirecting to dashboard...");

    // Set login flag in localStorage
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-hidden bg-[#E9DDCF]">
      <div className="flex flex-col md:flex-row items-center justify-center p-5 md:gap-30 max-w-6xl mx-auto flex-1">
        <div className="flex-1 text-center text-white">
          <div className="text-6xl font-bold mb-2.5 text-red-700">
            वसुधैव कुटुंबकम्
          </div>{" "}
          <br /> <br />
          <div className="text-lg md:text-xl mb-4 text-red-800 leading-relaxed">
            Vedic Indian Vivah - Authentic Holy Alliances of
            <br />
            <span className="text-red-900">North American Matrimony</span>
          </div>
        </div>

        <div className="flex-1 bg-white/95 backdrop-blur-xl rounded-3xl p-5 md:p-10 shadow-xl max-w-none md:max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-pink-600 text-3xl mb-2.5 text-red-700 font-bold">
              WELCOME BACK!
            </h1>
            <p className="text-gray-600 ">
              {isLogin ? " वसुधैव कुटुंबकम्" : "Create your account to get started"}
            </p>
          </div>

          {!showOTP ? (
            <form
              onSubmit={isLogin ? handleLogin : handleSignup}
              className="flex flex-col gap-4"
            >
              {!isForgotPassword && (
                <>
                  {!isLogin ? (
                    <>
                      <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Phone No"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                      <input
                        type="password"
                        name="password"
                        placeholder="Create Password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                    </>
                  ) : (
                    <>
                      <input
                        type="text"
                        name="name"
                        placeholder="Username"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                      />
                    </>
                  )}
                  <div className="flex justify-between items-center text-sm">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input type="checkbox" />
                      Keep me logged in
                    </label>
                    {isLogin && (
                      <button
                        type="button"
                        className="bg-none border-none text-pink-600 cursor-pointer underline text-sm"
                        onClick={() => setIsForgotPassword(true)}
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                </>
              )}
              {isForgotPassword && isLogin && (
                <>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email or Phone"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none"
                  />
                  <p className="text-sm text-gray-400 text-center mt-2.5 mb-2.5">
                    We'll send a reset link to your email/phone.
                  </p>
                </>
              )}
              <button
                type="submit"
                className="bg-gradient-to-r from-pink-600 to-red-400 text-white border-none p-4 rounded-xl text-lg font-bold cursor-pointer hover:-translate-y-0.5 transition-transform"
              >
                {isForgotPassword
                  ? "Reset Password"
                  : isLogin
                  ? "LOGIN"
                  : "SIGN UP"}
              </button>
              <div className="text-center mt-2.5">
                {isLogin ? (
                  <p className="text-gray-600">
                    Don't have an account?{" "}
                    <button
                      type="button"
                      className="text-pink-600 font-bold"
                      onClick={() => setIsLogin(false)}
                    >
                      Sign Up
                    </button>
                  </p>
                ) : (
                  <p className="text-gray-600">
                    Already have an account?{" "}
                    <button
                      type="button"
                      className="text-pink-600 font-bold"
                      onClick={() => setIsLogin(true)}
                    >
                      Login
                    </button>
                  </p>
                )}
              </div>
              {isForgotPassword && (
                <button
                  type="button"
                  className="bg-none border-none text-pink-600 cursor-pointer underline text-sm text-center"
                  onClick={() => setIsForgotPassword(false)}
                >
                  Back to Login
                </button>
              )}
            </form>
          ) : (
            <div className="text-center flex flex-col gap-4">
              <h2 className="text-pink-600 mb-2.5">Enter OTP</h2>
              <p className="text-gray-600 mb-5">OTP sent to {formData.phone}</p>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleOTPSubmit(e.target.value);
                  }
                }}
                className="p-4 border-2 border-gray-200 rounded-xl text-base transition-colors focus:border-pink-600 focus:outline-none text-center"
              />
              <button
                className="bg-gradient-to-r from-pink-600 to-red-400 text-white border-none p-4 rounded-xl text-lg font-bold cursor-pointer hover:-translate-y-0.5 transition-transform"
                onClick={(e) => {
                  const otpInput = e.target.previousElementSibling;
                  handleOTPSubmit(otpInput.value);
                }}
              >
                VERIFY OTP
              </button>
              <button
                type="button"
                className="bg-none border-none text-pink-600 cursor-pointer underline text-sm"
                onClick={() => setShowOTP(false)}
              >
                Back to Login
              </button>
            </div>
          )}

          <div className="mt-8 pt-5 border-t border-gray-200 text-center text-xs text-gray-400 leading-relaxed">
            <p>
              By signing up you accept Terms & Conditions, Privacy Policy and
              Cookie Policy. However we do not use any third party vendor to
              share your data and its safe with us.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
