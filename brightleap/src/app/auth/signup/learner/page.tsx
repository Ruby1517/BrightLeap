"use client";

import { useState } from "react";

export default function LearnerSignupPage() {
  const [dob, setDob] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const calculateAge = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const age = dob ? calculateAge(dob) : null;


  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  setError("");

  try {
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email: age && age < 12 ? parentEmail : email,
        password,
        role: "CHILD",
        dob,
        parentEmail: age && age < 12 ? parentEmail : null,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      return;
    }

    console.log("Signup success:", data);
    // Optionally redirect user after signup
    // router.push("/dashboard");
  } catch (err) {
    console.error("Signup failed:", err);
    setError("Failed to signup. Please try again.");
  }
};


  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
      <h1 className="text-2xl font-bold mb-6">Learner Signup</h1>

      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
        className="border p-2 mb-4 rounded w-full max-w-xs"
        placeholder="Enter your date of birth"
      />

      {age !== null && (
        <>
          {age < 12 ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col w-full max-w-xs"
            >
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 mb-3 rounded"
                required
              />
              <input
                type="email"
                placeholder="Parent’s Email"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                className="border p-2 mb-3 rounded"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 mb-3 rounded"
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="border p-2 mb-3 rounded"
                required
              />
              {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
              <button className="bg-blue-600 text-white p-2 rounded">
                Sign Up
              </button>
            </form>
          ) : (
            <>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col w-full max-w-xs mb-4"
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border p-2 mb-3 rounded"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border p-2 mb-3 rounded"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border p-2 mb-3 rounded"
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border p-2 mb-3 rounded"
                  required
                />
                {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
                <button className="bg-blue-600 text-white p-2 rounded">
                  Sign Up
                </button>
              </form>

              <button className="w-full max-w-xs bg-red-500 text-white p-2 rounded">
                Continue with Google
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}
