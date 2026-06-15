import {
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Typography,
  IconButton,
  Box,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import DeleteIcon from "@mui/icons-material/Delete";
import api from "../api/axios";

function timeAgo(dateString) {
  const diffMs = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diffMs / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function PostCard({ post, onUpdate, onDelete }) {
  const { _id, user, text, createdAt, likesCount, likedByMe, isOwner } = post;

  const toggleLike = async () => {
    try {
      const res = await api.post(`/posts/${_id}/like`);
      onUpdate(_id, { likesCount: res.data.likesCount, likedByMe: res.data.likedByMe });
    } catch {
      // silently ignore like failures
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;

    try {
      await api.delete(`/posts/${_id}`);
      onDelete(_id);
    } catch {
      alert("Failed to delete post");
    }
  };

  return (
    <Card sx={{ mb: 2, backgroundColor: "#0f172a", color: "white" }}>
      <CardHeader
        avatar={<Avatar>{user?.name?.charAt(0)}</Avatar>}
        title={<Typography fontWeight="bold">{user?.name}</Typography>}
        subheader={<Typography color="#94a3b8">{timeAgo(createdAt)}</Typography>}
        action={
          isOwner && (
            <IconButton sx={{ color: "#94a3b8" }} onClick={handleDelete}>
              <DeleteIcon />
            </IconButton>
          )
        }
      />

      <CardContent>
        <Typography>{text}</Typography>

        <Box sx={{ display: "flex", gap: 1, mt: 2, alignItems: "center" }}>
          <IconButton sx={{ color: likedByMe ? "#ef4444" : "white" }} onClick={toggleLike}>
            {likedByMe ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <Typography sx={{ color: "#94a3b8" }}>{likesCount}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default PostCard;
