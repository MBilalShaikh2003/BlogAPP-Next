"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import SignupForm from "../../components/signup";

export default function Signup() {
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSignup = async (formData) => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        router.push("/login"); // Redirect to login after successful signup
      } else {
        const data = await res.json();
        setError(data.message || "Signup failed");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <SignupForm onSubmit={handleSignup} error={error} />
    </div>
  );
}
