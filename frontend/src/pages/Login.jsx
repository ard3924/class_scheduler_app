import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await API.post("/auth/login", { email, password });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("userId", res.data.userId);

    const slots = await API.get("/slots");
    navigate(slots.data.length > 0 ? "/scheduled" : "/calendar");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      
      {/* Page Title */}
      <h1 className="text-3xl font-semibold mb-10">Login</h1>

      {/* Card */}
      <div className="bg-gray-100 rounded-2xl px-14 py-12 w-[520px]">
        <form onSubmit={handleLogin} className="space-y-8">
          
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Email Id
            </label>
            <input
              type="email"
              className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Password
            </label>
            <input
              type="password"
              className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </form>
      </div>

      {/* Create account text */}
      <p className="mt-10 text-gray-500">
        <Link to="/signup" className="underline hover:text-gray-700">
          Create a new account
        </Link>
      </p>

      {/* Login Button */}
      <button
        onClick={handleLogin}
        className="mt-6 w-[420px] h-12 bg-[#6B437A] text-white rounded-md font-medium"
      >
        Login
      </button>
    </div>
  );
};

export default Login;
