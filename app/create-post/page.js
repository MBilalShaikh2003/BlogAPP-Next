"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreatePost() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    content: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (form.title.trim().length < 3) {
      setError("Title must be at least 3 characters");
      setLoading(false);
      return;
    }

    if (form.content.trim().length < 10) {
      setError("Content must be at least 10 characters");
      setLoading(false);
      return;
    }

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("content", form.content);
    fd.append("image", form.image); // File object

    const res = await fetch("/api/posts/create", {
      method: "POST",
      credentials: "include",
      body: fd,
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message);
      setLoading(false);
      return;
    }

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block mb-4">
            <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
              ✍️ New Post
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
              Create Your Story
            </span>
          </h1>
          <p className="text-gray-600 text-lg">Share your thoughts with the world</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-purple-100">
          {error && (
            <div className="mb-6 bg-red-50 border-2 border-red-200 text-red-700 px-5 py-4 rounded-xl flex items-start gap-3">
              <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Post Title
              </label>
              <input
                placeholder="Enter an engaging title..."
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full p-4 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all text-lg"
                required
              />
            </div>

            {/* Content Textarea */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Content
              </label>
              <textarea
                placeholder="Write your story here..."
                rows="10"
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full p-4 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all resize-none"
                required
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Cover Image (Optional)
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setForm({ ...form, image: e.target.files[0] })
                  }
                  className="w-full p-4 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-purple-100 file:text-purple-700 file:font-semibold hover:file:bg-purple-200 file:cursor-pointer"
                />
              </div>
              {form.image && (
                <p className="mt-2 text-sm text-gray-600 flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-green-700">{form.image.name}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="flex-1 bg-white border-2 border-purple-200 text-purple-600 px-6 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 hover:border-purple-300 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Publishing...
                  </span>
                ) : (
                  "Publish Post"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}


// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function CreatePost() {
//   const router = useRouter();
//   const [form, setForm] = useState({
//     title: "",
//     content: "",
//     image: null,
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   setError("");

//   if (form.title.trim().length < 3) {
//     setError("Title must be at least 3 characters");
//     setLoading(false);
//     return;
//   }

//   if (form.content.trim().length < 10) {
//     setError("Content must be at least 10 characters");
//     setLoading(false);
//     return;
//   }

//   const fd = new FormData();
//   fd.append("title", form.title);
//   fd.append("content", form.content);
//   fd.append("image", form.image); // File object

//   const res = await fetch("/api/posts/create", {
//     method: "POST",
//     credentials: "include",
//     body: fd,
//   });

//   const data = await res.json();

//   if (!res.ok) {
//     setError(data.message);
//     setLoading(false);
//     return;
//   }

//   router.push("/");
// };

//   return (
//     <div className="max-w-2xl mx-auto px-4 py-10">
//       <h1 className="text-3xl font-bold mb-6">Create Post</h1>

//       {error && <p className="text-red-500 mb-4">{error}</p>}

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <input
//           placeholder="Post title"
//           value={form.title}
//           onChange={(e) => setForm({ ...form, title: e.target.value })}
//           className="w-full p-3 border rounded"
//           required
//         />

//         <textarea
//           placeholder="Write your post..."
//           rows="8"
//           value={form.content}
//           onChange={(e) => setForm({ ...form, content: e.target.value })}
//           className="w-full p-3 border rounded"
//           required
//         />

//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) =>
//             setForm({ ...form, image: e.target.files[0] })
//           }
//           className="w-full p-3 border rounded"
//         />

//         <button
//           disabled={loading}
//           className="bg-indigo-600 text-white px-6 py-2 rounded"
//         >
//           {loading ? "Publishing..." : "Publish"}
//         </button>
//       </form>
//     </div>
//   );
// }
