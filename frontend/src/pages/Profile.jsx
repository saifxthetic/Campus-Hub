import { useEffect, useState } from "react";
import { Box, Avatar, Typography, Card, CardContent, TextField, Button } from "@mui/material";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, updateUser } = useAuth();

  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setDepartment(user.department || "");
      setSemester(user.semester || "");
      setBio(user.bio || "");
    }
  }, [user]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put("/users/me", { department, semester, bio });
      updateUser(res.data);
    } catch {
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return null;

  return (
    <div className="ml-[240px] pt-[80px] p-8 bg-[#0b1220] min-h-screen text-white">

      <h1 className="text-4xl font-bold mb-6">
        Profile
      </h1>

      <Card sx={{ backgroundColor: "#0f172a", color: "white", mb: 3 }}>
        <CardContent>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar sx={{ width: 80, height: 80, backgroundColor: "#6366f1" }}>
              {user.name?.charAt(0)}
            </Avatar>

            <Box>
              <Typography variant="h5">{user.name}</Typography>
              <Typography sx={{ color: "#94a3b8" }}>{user.email}</Typography>
            </Box>
          </Box>

        </CardContent>
      </Card>

      <Card sx={{ backgroundColor: "#0f172a", color: "white" }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>About</Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#94a3b8" } }}
            />

            <TextField
              label="Semester"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#94a3b8" } }}
            />

            <TextField
              label="Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              multiline
              rows={3}
              InputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "#94a3b8" } }}
            />

            <Button
              variant="contained"
              onClick={handleSave}
              disabled={saving}
              sx={{ backgroundColor: "#6366f1", alignSelf: "flex-start" }}
            >
              {saving ? "Saving..." : "Save Changes"}
            </Button>
          </Box>

        </CardContent>
      </Card>

    </div>
  );
}

export default Profile;
