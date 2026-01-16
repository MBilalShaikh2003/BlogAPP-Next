// import { NextResponse } from "next/server";

// export async function POST() {
//   const res = NextResponse.json({ message: "Logged out" });

//   res.cookies.set({
//     name: "token",
//     value: "",
//     expires: new Date(0),
//     path: "/",
//   });

//   return res;
// }


// app/api/auth/logout/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  const res = NextResponse.json(
    { message: "Logged out successfully" },
    { status: 200 }
  );

  res.cookies.set({
    name: "token",
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0, // This deletes the cookie
  });

  return res;
}