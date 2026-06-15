import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  IconButton,
} from "@mui/material";

import DescriptionIcon from "@mui/icons-material/Description";
import DeleteIcon from "@mui/icons-material/Delete";
import api, { fileBaseURL } from "../api/axios";

function NoteCard({ note, onDelete }) {
  const {
    _id,
    title,
    subject,
    semester,
    uploadedBy,
    fileUrl,
    isOwner,
  } = note;

  const handleDelete = async () => {
    if (!window.confirm("Delete this note?")) return;

    try {
      await api.delete(`/notes/${_id}`);
      onDelete(_id);
    } catch {
      alert("Failed to delete note");
    }
  };

  // ✅ FIXED DOWNLOAD (works for PDF, DOCX, etc.)
  const handleDownload = async () => {
    try {
      const url = `${fileBaseURL}${fileUrl}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Download failed");

      const blob = await res.blob();

      // extract file name properly
      const fileName =
        title?.replace(/\s+/g, "_") ||
        fileUrl.split("/").pop() ||
        "download";

      const downloadUrl = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      console.error("Download error:", err);
      alert("Download failed. File may not exist.");
    }
  };

  return (
    <Card sx={{ mb: 2, backgroundColor: "#0f172a", color: "white" }}>
      <CardContent>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box sx={{ display: "flex", gap: 1 }}>
            <DescriptionIcon />
            <Typography fontWeight="bold">
              {title}
            </Typography>
          </Box>

          {isOwner && (
            <IconButton sx={{ color: "#94a3b8" }} onClick={handleDelete}>
              <DeleteIcon />
            </IconButton>
          )}
        </Box>

        <Typography sx={{ color: "#94a3b8", mt: 1 }}>
          Subject: {subject}
        </Typography>

        <Typography sx={{ color: "#94a3b8" }}>
          Semester: {semester}
        </Typography>

        <Typography sx={{ color: "#94a3b8" }}>
          Uploaded by: {uploadedBy?.name}
        </Typography>

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          onClick={handleDownload}
        >
          Download
        </Button>

      </CardContent>
    </Card>
  );
}

export default NoteCard;