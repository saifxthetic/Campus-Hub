import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0b1220, #0f172a)",
      }}
    >
      <Card
        sx={{
          width: 380,
          padding: 2,
          backgroundColor: "#0f172a",
          color: "white",
          borderRadius: 3,
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
      >
        <CardContent>

          {/* Header */}
          <Typography variant="h4" fontWeight="bold" textAlign="center">
            CampusHub
          </Typography>

          <Typography
            textAlign="center"
            sx={{ color: "#94a3b8", mb: 3 }}
          >
            Welcome back 👋 Login to continue
          </Typography>

          {error && (
            <Typography textAlign="center" sx={{ color: "#f87171", mb: 2 }}>
              {error}
            </Typography>
          )}

          {/* Inputs */}
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            sx={{ mb: 2 }}
            InputProps={{ style: { color: "white" } }}
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            sx={{ mb: 2 }}
            InputProps={{ style: { color: "white" } }}
            InputLabelProps={{ style: { color: "#94a3b8" } }}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />

          {/* Button */}
          <Button
            fullWidth
            variant="contained"
            onClick={handleLogin}
            disabled={loading}
            sx={{
              backgroundColor: "#6366f1",
              padding: 1.2,
              fontWeight: "bold",
              mb: 2,
              ":hover": {
                backgroundColor: "#4f46e5",
              },
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <Divider sx={{ backgroundColor: "#1e293b", mb: 2 }} />

          {/* Footer */}
          <Typography textAlign="center" sx={{ color: "#94a3b8" }}>
            Don't have an account?
          </Typography>

          <Box textAlign="center" mt={1}>
            <Link
              to="/register"
              style={{ color: "#6366f1", textDecoration: "none" }}
            >
              Create one here
            </Link>
          </Box>

        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
