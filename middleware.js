import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(req) {
  const token = req.cookies.get("token")?.value;

  console.log("---- MIDDLEWARE ----");
  console.log("Path:", req.nextUrl.pathname);
  console.log("Token exists?", !!token);

  if (!token) {
    console.log(" No token → redirecting to /login");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    // Convert secret to Uint8Array for jose
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    
    // Verify token using jose
    const { payload } = await jwtVerify(token, secret);
    
    console.log(" Token valid:", payload);
    return NextResponse.next();
  } catch (err) {
    console.log("Invalid token:", err.message);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/create-post/:path*", "/dashboard/:path*"],
};