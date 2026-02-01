import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

const Signup = () => {
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      
      {/* Page Title */}
      <h1 className="text-3xl font-semibold mb-8 w-[1100px]">
        Sign Up
      </h1>

      {/* Card */}
      <div className="bg-gray-100 rounded-2xl px-12 py-10 w-[1100px]">
        <form onSubmit={handleSubmit} className="space-y-8">

          {error && (
            <p className="text-red-500 text-center">{error}</p>
          )}

          {/* Row 1 */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-medium mb-3">
                First Name
              </label>
              <input
                className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Last Name
              </label>
              <input
                className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
                onChange={(e) =>
                  setForm({ ...form, lastName: e.target.value })
                }
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-medium mb-3">
                Email Id
              </label>
              <input
                type="email"
                className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Contact Number
              </label>
              <div className="flex gap-4">
                <div className="w-24 h-14 bg-white rounded-xl flex items-center justify-center font-medium">
                  +91
                </div>
                <input
                  className="flex-1 h-14 rounded-xl px-4 bg-white focus:outline-none"
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-medium mb-3">
                Password
              </label>
              <input
                type="password"
                className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Confirm Password
              </label>
              <input
                type="password"
                className="w-full h-14 rounded-xl px-4 bg-white focus:outline-none"
              />
            </div>
          </div>
        </form>
      </div>

      {/* Login link */}
      <p className="mt-8 text-gray-500">
        Already have an Account?{" "}
        <Link to="/login" className="font-medium text-gray-700">
          Login
        </Link>
      </p>

      {/* Sign Up Button */}
      <button
        onClick={handleSubmit}
        className="mt-6 w-[420px] h-12 bg-[#6B437A] text-white rounded-md font-medium"
      >
        Sign Up
      </button>
    </div>
  );
};

export default Signup;
