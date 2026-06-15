import { useState } from "react";
import { Card, CardContent, TextField, Button, Box } from "@mui/material";
import api from "../api/axios";

function NotesUpload({ onAddNote }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!title || !subject || !semester || !file || uploading) return;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("semester", semester);
    formData.append("file", file);

    setUploading(true);
    try {
      const res = await api.post("/notes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      onAddNote(res.data);

      setTitle("");
      setSubject("");
      setSemester("");
      setFile(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to upload note");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card sx={{ mb: 3, backgroundColor: "#0f172a", color: "white" }}>
      <CardContent>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

          <TextField
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            InputProps={{ style: { color: "white" } }}
          />

          <TextField
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            InputProps={{ style: { color: "white" } }}
          />

          <TextField
            placeholder="Semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            InputProps={{ style: { color: "white" } }}
          />

          <Button
            component="label"
            variant="outlined"
            sx={{ color: "white", borderColor: "#334155", justifyContent: "flex-start" }}
          >
            {file ? file.name : "Choose File"}
            <input
              type="file"
              hidden
              onChange={(e) => setFile(e.target.files[0])}
            />
          </Button>

          <Button
            variant="contained"
            onClick={handleUpload}
            disabled={uploading}
            sx={{ backgroundColor: "#6366f1" }}
          >
            {uploading ? "Uploading..." : "Upload Note"}
          </Button>

        </Box>

      </CardContent>
    </Card>
  );
}

export default NotesUpload;
