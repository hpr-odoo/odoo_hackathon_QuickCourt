import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/auth/Login";
import Signup from "../components/auth/Signup";
import OTPVerification from "../components/auth/OTPVerification";

const AuthPage = () => {
  const [currentView, setCurrentView] = useState("login");
  const [signupEmail, setSignupEmail] = useState("");
  const navigate = useNavigate();

  const handleSwitchToSignup = () => {
    setCurrentView("signup");
  };

  const handleSwitchToLogin = () => {
    setCurrentView("login");
  };

  const handleSignupSuccess = () => {
    const signupData = JSON.parse(
      localStorage.getItem("quickcourt_signup_temp") || "{}"
    );
    setSignupEmail(signupData.email);
    setCurrentView("otp");
  };

  const handleVerificationSuccess = () => {
    // Redirect to homepage after successful OTP verification
    navigate("/");
  };

  const handleBackToSignup = () => {
    setCurrentView("signup");
  };

  const handleForgotPassword = () => {
    console.log("Forgot password clicked");
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "signup":
        return (
          <Signup
            onSwitchToLogin={handleSwitchToLogin}
            onSignupSuccess={handleSignupSuccess}
          />
        );
      case "otp":
        return (
          <OTPVerification
            email={signupEmail}
            onVerificationSuccess={handleVerificationSuccess}
            onBack={handleBackToSignup}
          />
        );
      default:
        return (
          <Login
            onSwitchToSignup={handleSwitchToSignup}
            onForgotPassword={handleForgotPassword}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="hidden md:flex h-screen">
        {currentView === "login" || currentView === "otp" ? (
          <>
            <div className="w-1/2 flex items-center justify-center p-12 bg-white transition-all duration-500 ease-in-out">
              {renderCurrentView()}
            </div>
            <div className="w-1/2 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center border-l border-gray-200 transition-all duration-500 ease-in-out relative overflow-hidden">
              <video
                src="/assets/auth_vid.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </>
        ) : (
          <>
            <div className="w-1/2 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center border-r border-gray-200 transition-all duration-500 ease-in-out relative overflow-hidden">
              <video
                src="/assets/auth_vid.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover transform scale-110"
              />
            </div>
            <div className="w-1/2 flex items-center justify-center p-12 bg-white transition-all duration-500 ease-in-out">
              {renderCurrentView()}
            </div>
          </>
        )}
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden min-h-screen flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          {renderCurrentView()}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
