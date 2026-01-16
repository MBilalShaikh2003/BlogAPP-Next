import { headers } from "next/headers";

async function getPost(id) {
  const h = await headers();               // FIX
  const host = h.get("host");

  const protocol = process.env.NODE_ENV === "development"
    ? "http"
    : "https";

  const url = `${protocol}://${host}/api/posts/${id}`;

  console.log("Fetching:", url);

  const res = await fetch(url, { cache: "no-store" });

  if (!res.ok) {
    const text = await res.text();
    console.error("API failed:", res.status, text);
    throw new Error("Failed to load post");
  }

  return res.json();
}

export default async function PostPage({ params }) {
  const p = await params;          // FIX
  console.log("Post ID:", p.id);

  const post = await getPost(p.id);

  return (
    <article className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-3">{post.title}</h1>

      <p className="text-sm text-gray-500 mb-6">
        By {post.authorName}
      </p>

      {post.image && (
        <img
          src={post.image}
          className="w-full rounded mb-6"
          alt=""
        />
      )}

      <div className="prose">{post.content}</div>
    </article>
  );
}
