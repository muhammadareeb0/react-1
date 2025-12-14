import { useState } from "react";
function SignUp() {
  const [Username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();


     if (!Username || !email || !password || !confirmPassword) {
      setMessage("All fields are required.");
      return;
    }

    const hasUppercase = /[A-Z]/.test(password);
    
     if (password.length < 7 || !hasUppercase) {
      setMessage("Password must be at least 7 characters and contain at least ONE uppercase letter.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    
    const userExists = existingUsers.some((user) => user.email === email);
    if (userExists) {
      setMessage("User already exists with this email. Please log in.");
      return;
    }
 
    const newUser = {  Username,  email,  password, confirmPassword, };

     
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    setMessage("Sign Up Successful! You can now log in.");

    
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  }
  return (
    <><div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600
 p-4">
  <form
    onSubmit={handleSubmit}
    className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-5"
  >
    <div className="text-center space-y-1">
      <h2 className="text-3xl font-bold text-gray-800">
        Create Account
      </h2>
      <p className="text-sm text-gray-500">
        Join us and start your journey
      </p>
    </div>

    <input
      type="text"
      name="username"
      value={Username}
      placeholder="Username"
      onChange={(e) => setUsername(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    <input
      type="email"
      name="email"
      value={email}
      placeholder="Email address"
      onChange={(e) => setEmail(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    <input
      type="password"
      name="password"
      value={password}
      placeholder="Password"
      onChange={(e) => setPassword(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    <input
      type="password"
      name="confirmPassword"
      value={confirmPassword}
      placeholder="Confirm password"
      onChange={(e) => setConfirmPassword(e.target.value)}
      className="w-full px-4 py-3 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400"
    />

    {message && (
      <p className="text-sm text-red-500 text-center">
        {message}
      </p>
    )}

    <button
      type="submit"
      className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg transition duration-200 active:scale-95"
    >
      Sign Up
    </button>
  </form>
</div>

    </>
  );
}

export default SignUp;