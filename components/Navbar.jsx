"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        console.log("login?:", data.authenticated);
        setIsLoggedIn(data.authenticated);
      } catch (error) {
        console.error("Auth check failed:", error);
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [pathname]); // Re-check on route change

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <nav className="w-full bg-gradient-to-r from-purple-900 via-purple-800 to-pink-900 text-white px-8 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <button 
          onClick={() => router.push("/")}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-300 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-md">
            <span className="text-purple-900 font-bold text-xl">L</span>
          </div>
          <span className="text-2xl font-bold hover:text-pink-300 transition-colors">
            LetsPost
          </span>
        </button>

        <div className="flex gap-6 items-center">
          <button 
            onClick={() => router.push("/")}
            className="text-white/90 hover:text-white font-medium transition-colors hover:scale-105 transform"
          >
            Home
          </button>
          <button 
            onClick={() => router.push("/about")}
            className="text-white/90 hover:text-white font-medium transition-colors hover:scale-105 transform"
          >
            About
          </button>

          {!isLoading && isLoggedIn && (
            <button
              onClick={() => router.push("/create-post")}
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              Create Post
            </button>
          )}

          {!isLoading && (
            !isLoggedIn ? (
              <button
                onClick={() => router.push("/login")}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 px-6 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Login
              </button>
            ) : (
              <button
                onClick={logout}
                className="bg-white/10 hover:bg-white/20 border-2 border-white/30 hover:border-white/50 px-6 py-2.5 rounded-full font-semibold backdrop-blur-sm transition-all hover:scale-105"
              >
                Logout
              </button>
            )
          )}
        </div>
      </div>
    </nav>
  );
}