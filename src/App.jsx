import React, { useReducer } from "react";
import Post from "./components/Post";

const initialPosts = [
  { id: 1, content: "React is awesome!", likes: 0, dislikes: 0 },
  { id: 2, content: "Tailwind makes styling easy.", likes: 0, dislikes: 0 },
  { id: 3, content: "Frontend development is fun!", likes: 0, dislikes: 0 },
];

const reducer = (state, action) => {
  switch (action.type) {
    case "like":
      return state.map(post =>
        post.id === action.payload ? { ...post, likes: post.likes + 1 } : post
      );
    case "dislike":
      return state.map(post =>
        post.id === action.payload ? { ...post, dislikes: post.dislikes + 1 } : post
      );
    default:
      return state;
  }
};

export default function App() {
  const [posts, dispatch] = useReducer(reducer, initialPosts);

  return (
    <div className="min-h-screen p-6 bg-white text-black flex flex-col items-center space-y-6">
      <h1 className="text-3xl font-bold">Mini Project 4: Like/Dislike System</h1>
      
      <div className="w-full max-w-xl space-y-4">
        {posts.map(post => (
          <Post key={post.id} post={post} dispatch={dispatch} />
        ))}
      </div>
    </div>
  );
}
