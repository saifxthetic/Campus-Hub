import { useEffect, useState } from "react";
import { Typography, Button } from "@mui/material";
import NoteCard from "../components/NoteCard";
import NotesUpload from "../components/NotesUpload";
import api from "../api/axios";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const res = await api.get("/notes");
        setNotes(res.data);
      } catch {
        setError("Failed to load notes. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    loadNotes();
  }, []);

  const addNote = (note) => setNotes((prev) => [note, ...prev]);
  const removeNote = (id) =>
    setNotes((prev) => prev.filter((n) => n._id !== id));

  // ✅ Download all notes as JSON
  const downloadAllNotes = () => {
    const blob = new Blob([JSON.stringify(notes, null, 2)], {
      type: "application/json",
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "notes.json";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="ml-[240px] pt-[80px] p-8 bg-[#0b1220] min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-white">
        Notes Repository
      </h1>

      {/* ✅ Download button */}
      <Button
        variant="contained"
        color="primary"
        onClick={downloadAllNotes}
        sx={{ mb: 3 }}
      >
        Download All Notes
      </Button>

      <NotesUpload onAddNote={addNote} />

      {loading && (
        <Typography sx={{ color: "#94a3b8" }}>
          Loading notes...
        </Typography>
      )}

      {error && (
        <Typography sx={{ color: "#f87171" }}>
          {error}
        </Typography>
      )}

      {!loading && !error && notes.length === 0 && (
        <Typography sx={{ color: "#94a3b8" }}>
          No notes uploaded yet.
        </Typography>
      )}

      {notes.map((note) => (
        <NoteCard
          key={note._id}
          note={note}
          onDelete={removeNote}
        />
      ))}
    </div>
  );
}

export default Notes;