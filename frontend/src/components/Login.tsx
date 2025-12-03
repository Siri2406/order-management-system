import React, { useState } from "react";
import Navbar from "./Navbar";

interface LoginPageProps {
  setIsAuth: (auth: boolean) => void;
  setUserRole: (role: "admin" | "user") => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ setIsAuth, setUserRole }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (email === "admin" && password === "admin") {
      setIsAuth(true);
      setUserRole("admin");
    } else if (email === "user" && password === "user") {
      setIsAuth(true);
      setUserRole("user");
    } else {
      alert("Invalid credentials. Please try again.");
    }
  };

  return (
    <>
      
      <Navbar />

      <div className="h-[calc(100vh-69px)] flex items-center justify-center  bg-gray-100">
        <div className="w-full max-w-md p-8 bg-white shadow-md rounded-md">
          <h2 className="text-2xl font-semibold mb-4">Sign-In</h2>
          <form onSubmit={handleSignIn} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-4 rounded mt-2"
            >
              Sign In
            </button>
          </form>

          <div className="my-6 border-t border-gray-300"></div>

          <div className="text-center">
            <p className="text-sm mb-2">New to Amazon?</p>
            <button className="w-full bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 px-4 rounded">
              Create your Amazon account
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
