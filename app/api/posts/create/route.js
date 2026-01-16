import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import cloudinary from "@/lib/cloudinary";

export const dynamic = "force-dynamic"; // required for formData

export async function POST(req) {
  try {
    await connectDB();

    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    
    const formData = await req.formData();
    const title = formData.get("title");
    const content = formData.get("content");
    const file = formData.get("image");

   
    if (!title || title.length < 3) {
      return NextResponse.json(
        { message: "Title must be at least 3 characters" },
        { status: 400 }
      );
    }

    if (!content || content.length < 10) {
      return NextResponse.json(
        { message: "Content must be at least 10 characters" },
        { status: 400 }
      );
    }

    let imageUrl = "";

    // ☁ Upload to Cloudinary if file exists
    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const upload = await new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { folder: "blog-posts" },
          (err, result) => {
            if (err) reject(err);
            else resolve(result);
          }
        ).end(buffer);
      });

      imageUrl = upload.secure_url;
    }

   
    const post = await Post.create({
      title,
      content,
      image: imageUrl,
      authorId: user._id,
      authorName: user.name || user.email,
    });

    return NextResponse.json({ post }, { status: 201 });

  } catch (err) {
    console.error("Create post error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
