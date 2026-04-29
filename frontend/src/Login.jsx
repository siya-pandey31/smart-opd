import { useState } from "react";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin" && password === "1234") {
      setUser({ role: "admin" });
    } else {
      setUser({ role: "user" });
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-blue-600 to-blue-900">

      {/* Glass Card */}
      <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-80 text-white">

        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-800 flex items-center justify-center text-2xl">
            👤
          </div>
        </div>

        <h2 className="text-center text-lg tracking-widest mb-8">
          CUSTOMER LOGIN
        </h2>

        {/* Email */}
        <input
          type="text"
          placeholder="Email ID"
          className="w-full mb-5 bg-transparent border-b border-white/50 p-2 outline-none placeholder-white/70 focus:border-white"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-5 bg-transparent border-b border-white/50 p-2 outline-none placeholder-white/70 focus:border-white"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Options */}
        <div className="flex justify-between text-sm mb-6">
          <label className="flex items-center gap-1">
            <input type="checkbox" />
            Remember me
          </label>
          <span className="cursor-pointer hover:underline">
            Forgot Password?
          </span>
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-700 py-2 rounded-lg hover:bg-blue-800 transition duration-300"
        >
          LOGIN
        </button>

      </div>
    </div>
  );
}

export default Login;