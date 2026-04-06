import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/register", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json",
//   },
//    body: JSON.stringify({
//   name: formData.name,
//   email: formData.email,
//   password: formData.password,
// }),
// });
//   const data = await res.json(); // ✅ YE ADD KAR

//       if (res.ok) {
//         setMessage("✅ Registration successful!");
//         setFormData({ name: "", email: "", password: "" });
//       } else {
//         setMessage(`❌ ${data.message || "Something went wrong"}`);
//       }
//     } catch (error) {
//         console.error("ERROR:", error); // 👈 ye laga

//       setMessage("⚠️ Network error. Please try again.");
//     }

//     setLoading(false);
//   };
const handleSubmit = async (e) => {
    e.preventDefault(); // 🔥 MOST IMPORTANT

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:7000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // 🔥 JSON use kar rahe hain
        },
body: JSON.stringify({
  name: formData.name,
  email: formData.email,
  password: formData.password
})      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registration successful!");
        setFormData({ name: "", email: "", password: "" });
      } else {
        setMessage(`❌ ${data.msg || "Something went wrong"}`);
      }
    } catch (error) {
      console.log(error)
      setMessage("⚠️ Network error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden text-white">
      {/* Subtle blur background overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* Floating circles for design */}
      <div className="absolute w-72 h-72 bg-gradient-to-r from-gray-700 to-gray-900 rounded-full top-10 left-10 opacity-20 blur-3xl"></div>
      <div className="absolute w-96 h-96 bg-gradient-to-r from-gray-600 to-gray-800 rounded-full bottom-10 right-10 opacity-20 blur-3xl"></div>

      {/* Card */}
      <div
        data-aos="zoom-in"
        className="relative z-10 w-11/12 max-w-md bg-gray-900/70 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-2xl mt-20 pb-8 px-8 pt-5"
      >
        <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-gray-100 to-gray-400 bg-clip-text text-transparent">
          Welcome Back
        </h2>
        <p className="text-center text-gray-400 mb-8">
          Sign in or create an account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-gray-400" />
            <input
              name="name"
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 bg-gray-800/60 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400 transition-all"
              required
            />
          </div>

          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 bg-gray-800/60 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400 transition-all"
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-400" />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2 bg-gray-800/60 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 placeholder-gray-400 transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 rounded-lg font-semibold text-white transition-transform transform hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Sign Up"}
          </button>
        </form>

        {message && (
          <p
            className={`text-center mt-4 text-sm ${
              message.startsWith("✅") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <div className="text-center mt-6 text-gray-400 text-sm">
          <p>
            Already have an account?{" "}
            <a href="/login" className="text-gray-200 hover:text-white underline">
              Login here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
