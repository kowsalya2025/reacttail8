import React from "react";

export default function Post({ post, dispatch }) {
  return (
    <div className="p-4 border rounded shadow hover:bg-gray-50 flex justify-between items-center">
      <span className="font-medium">{post.content}</span>
      <div className="flex gap-2 items-center">
        <button
          onClick={() => dispatch({ type: "like", payload: post.id })}
          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
        >
          👍 {post.likes}
        </button>
        <button
          onClick={() => dispatch({ type: "dislike", payload: post.id })}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          👎 {post.dislikes}
        </button>
      </div>
    </div>
  );
}
