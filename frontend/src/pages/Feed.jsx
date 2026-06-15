import { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import PostCard from "../components/PostCard";
import PostInput from "../components/PostInput";
import api from "../api/axios";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await api.get("/posts");
        setPosts(res.data);
      } catch {
        setError("Failed to load posts. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const addPost = (post) => setPosts((prev) => [post, ...prev]);

  const updatePost = (id, updates) =>
    setPosts((prev) => prev.map((p) => (p._id === id ? { ...p, ...updates } : p)));

  const removePost = (id) => setPosts((prev) => prev.filter((p) => p._id !== id));

  return (
    <div className="ml-[240px] pt-[80px] p-8 bg-[#0b1220] min-h-screen">

      <h1 className="text-4xl font-bold mb-6 text-white">
        Campus Feed
      </h1>

      <PostInput onAddPost={addPost} />

      {loading && <Typography sx={{ color: "#94a3b8" }}>Loading posts...</Typography>}
      {error && <Typography sx={{ color: "#f87171" }}>{error}</Typography>}
      {!loading && !error && posts.length === 0 && (
        <Typography sx={{ color: "#94a3b8" }}>
          No posts yet. Be the first to share something!
        </Typography>
      )}

      {posts.map((post) => (
        <PostCard key={post._id} post={post} onUpdate={updatePost} onDelete={removePost} />
      ))}

    </div>
  );
}

export default Feed;
