import { Card, CardContent, Typography, Button, Box, Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function GroupCard({ group, onUpdate }) {
  const { _id, name, description, membersCount, isMember } = group;
  const navigate = useNavigate();

  const toggleMembership = async () => {
    try {
      const endpoint = isMember ? "leave" : "join";
      const res = await api.post(`/groups/${_id}/${endpoint}`);
      onUpdate(_id, { membersCount: res.data.membersCount, isMember: res.data.isMember });
    } catch {
      alert("Failed to update group membership");
    }
  };

  return (
    <Card sx={{ mb: 2, backgroundColor: "#0f172a", color: "white" }}>
      <CardContent>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ backgroundColor: "#6366f1" }}>
            {name?.charAt(0)}
          </Avatar>

          <Typography fontWeight="bold">
            {name}
          </Typography>
        </Box>

        <Typography sx={{ color: "#94a3b8", mt: 1 }}>
          {description}
        </Typography>

        <Typography sx={{ color: "#94a3b8", mt: 1 }}>
          Members: {membersCount}
        </Typography>

        <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
          <Button
            variant="contained"
            onClick={toggleMembership}
            sx={{ backgroundColor: isMember ? "#334155" : "#6366f1" }}
          >
            {isMember ? "Leave Group" : "Join Group"}
          </Button>

          {isMember && (
            <Button
              variant="outlined"
              onClick={() => navigate(`/chat?room=${_id}`)}
              sx={{ color: "white", borderColor: "#334155" }}
            >
              Open Chat
            </Button>
          )}
        </Box>

      </CardContent>
    </Card>
  );
}

export default GroupCard;
