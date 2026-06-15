import { useEffect, useState } from "react";
import { Card, CardContent, TextField, Button, Box, Typography } from "@mui/material";
import GroupCard from "../components/GroupCard";
import api from "../api/axios";

function Groups() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const loadGroups = async () => {
      try {
        const res = await api.get("/groups");
        setGroups(res.data);
      } catch {
        setError("Failed to load groups. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };

    loadGroups();
  }, []);

  const handleCreate = async () => {
    if (!name.trim() || creating) return;

    setCreating(true);
    try {
      const res = await api.post("/groups", { name, description });
      setGroups((prev) => [res.data, ...prev]);
      setName("");
      setDescription("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create group");
    } finally {
      setCreating(false);
    }
  };

  const updateGroup = (id, updates) =>
    setGroups((prev) => prev.map((g) => (g._id === id ? { ...g, ...updates } : g)));

  return (
    <div className="ml-[240px] pt-[80px] p-8 bg-[#0b1220] min-h-screen">

      <h1 className="text-4xl font-bold mb-6 text-white">
        Study Groups
      </h1>

      <Card sx={{ mb: 3, backgroundColor: "#0f172a", color: "white" }}>
        <CardContent>
          <Typography fontWeight="bold" sx={{ mb: 2 }}>
            Create a Group
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              placeholder="Group name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputProps={{ style: { color: "white" } }}
            />

            <TextField
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              InputProps={{ style: { color: "white" } }}
            />

            <Button
              variant="contained"
              onClick={handleCreate}
              disabled={creating}
              sx={{ backgroundColor: "#6366f1", alignSelf: "flex-start" }}
            >
              {creating ? "Creating..." : "Create Group"}
            </Button>
          </Box>
        </CardContent>
      </Card>

      {loading && <Typography sx={{ color: "#94a3b8" }}>Loading groups...</Typography>}
      {error && <Typography sx={{ color: "#f87171" }}>{error}</Typography>}
      {!loading && !error && groups.length === 0 && (
        <Typography sx={{ color: "#94a3b8" }}>No groups yet. Create the first one!</Typography>
      )}

      {groups.map((group) => (
        <GroupCard key={group._id} group={group} onUpdate={updateGroup} />
      ))}

    </div>
  );
}

export default Groups;
