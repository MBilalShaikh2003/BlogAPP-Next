import Link from "next/link";

export default function BlogCard({ post }) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-purple-100">
      {/* Image (optional) */}
      {post.image ? (
        <img
          src={post.image}
          alt={post.title}
          className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="h-48 w-full bg-gradient-to-br from-purple-400 via-pink-400 to-indigo-500 group-hover:scale-105 transition-transform duration-300"></div>
      )}

      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
          {post.title}
        </h2>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {post.content}
        </p>

        <div className="flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-xs">
                {(post.authorName || "Anonymous").charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="text-gray-600 font-medium">
              {post.authorName || "Anonymous"}
            </span>
          </div>

          <Link
            href={`/posts/${post._id}`}
            className="text-purple-600 hover:text-pink-600 font-semibold flex items-center gap-1 group/link transition-colors"
          >
            Read More
            <span className="group-hover/link:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}


// import Link from "next/link";

// export default function BlogCard({ post }) {
//   return (
//     <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
//       {/* Image (optional) */}
//       {post.image && (
//         <img
//           src={post.image}
//           alt={post.title}
//           className="h-48 w-full object-cover"
//         />
//       )}

//       <div className="p-5">
//         <h2 className="text-xl font-semibold mb-2 line-clamp-2">
//           {post.title}
//         </h2>

//         <p className="text-gray-600 text-sm mb-4 line-clamp-3">
//           {post.content}
//         </p>

//         <div className="flex justify-between items-center text-sm text-gray-500">
//           <span>By {post.authorName || "Anonymous"}</span>



//           <Link
//             href={`/posts/${post._id}`}
//             className="text-indigo-600 hover:underline"
//           >
//             Read More →
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }
