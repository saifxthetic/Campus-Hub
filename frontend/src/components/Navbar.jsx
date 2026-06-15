import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#0f172a" }}>
      <Toolbar>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          🎓 CampusHub
        </Typography>

        {user && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography sx={{ color: "#94a3b8" }}>
              Hi, {user.name}
            </Typography>

            <Button
              onClick={handleLogout}
              variant="outlined"
              sx={{ color: "white", borderColor: "#334155" }}
            >
              Logout
            </Button>
          </Box>
        )}

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
