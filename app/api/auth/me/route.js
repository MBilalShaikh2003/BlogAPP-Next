import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(req) {
  const token = req.cookies.get("token")?.value;

  console.log("---- /api/auth/me ----");
  console.log("Token:", token);

  if (!token) {
    console.log(" No token in /me");
    return NextResponse.json({ authenticated: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Token valid in /me:", decoded);
    return NextResponse.json({ authenticated: true });
  } catch (err) {
    console.log("Token invalid in /me");
    return NextResponse.json({ authenticated: false });
  }
}
