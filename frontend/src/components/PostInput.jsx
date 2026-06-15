import { useState } from "react";
import { Card, CardContent, TextField, Button, Box, Avatar } from "@mui/material";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

function PostInput({ onAddPost }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);

  const handlePost = async () => {
    if (!text.trim() || posting) return;

    setPosting(true);
    try {
      const res = await api.post("/posts", { text });
      onAddPost(res.data);
      setText("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create post");
    } finally {
      setPosting(false);
    }
  };

  return (
    <Card sx={{ mb: 3, backgroundColor: "#0f172a", color: "white" }}>
      <CardContent>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 2 }}>
          <Avatar>{user?.name?.charAt(0) || "U"}</Avatar>

          <TextField
            fullWidth
            placeholder="What's on your mind?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            variant="outlined"
            InputProps={{ style: { color: "white" } }}
            onKeyDown={(e) => e.key === "Enter" && handlePost()}
          />
        </Box>

        <Button
          variant="contained"
          onClick={handlePost}
          disabled={posting}
          sx={{ backgroundColor: "#6366f1" }}
        >
          {posting ? "Posting..." : "Post"}
        </Button>

      </CardContent>
    </Card>
  );
}

export default PostInput;
