import { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus("Logging in...");
    setTimeout(() => {
      setStatus(email && password ? "Logged in! (mock demo)" : "Please provide both fields.");
    }, 1100);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
      <h2 className="text-2xl font-extrabold text-blue-800 mb-7 text-center">Sign In</h2>
      <div className="mb-4 flex items-center">
        <FaUser className="text-blue-500 mr-2" />
        <input
          className="border rounded p-2 w-full"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required />
      </div>
      <div className="mb-6 flex items-center">
        <FaLock className="text-blue-500 mr-2" />
        <input
          className="border rounded p-2 w-full"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required />
      </div>
      <button className="w-full py-2 bg-blue-700 text-white rounded font-bold hover:bg-blue-900 transition" type="submit">
        Login
      </button>
      {status && <div className="mt-4 text-center text-blue-700">{status}</div>}
      <div className="mt-4 text-center text-sm text-blue-500 cursor-pointer hover:underline">Forgot password?</div>
    </form>
  );
}
