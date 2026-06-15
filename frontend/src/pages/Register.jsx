import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, TextField, Button, Typography, Box } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async () => {
  setError("");
  setLoading(true);

  try {
    const res = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    console.log("REGISTER SUCCESS:", res.data);

    // optional: save token
    localStorage.setItem("token", res.data.token);

    navigate("/");
  } catch (err) {
    console.log(err);
    setError(err.response?.data?.message || "Registration failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex justify-center items-center h-screen bg-[#0b1220]">

      <Card sx={{ width: 350, backgroundColor: "#0f172a" }}>
        <CardContent>

          <Typography variant="h5" sx={{ color: "white", mb: 2 }}>
            Register
          </Typography>

          {error && (
            <Typography sx={{ color: "#f87171", mb: 2 }}>
              {error}
            </Typography>
          )}

          <TextField fullWidth placeholder="Name" sx={{ mb: 2 }}
            InputProps={{ style: { color: "white" } }}
            value={name} onChange={(e) => setName(e.target.value)} />

          <TextField fullWidth placeholder="Email" sx={{ mb: 2 }}
            InputProps={{ style: { color: "white" } }}
            value={email} onChange={(e) => setEmail(e.target.value)} />

          <TextField fullWidth type="password" placeholder="Password" sx={{ mb: 2 }}
            InputProps={{ style: { color: "white" } }}
            value={password} onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRegister()} />

          <Button
            fullWidth
            variant="contained"
            onClick={handleRegister}
            disabled={loading}
            sx={{ backgroundColor: "#6366f1" }}
          >
            {loading ? "Creating account..." : "Create Account"}
          </Button>

          <Box textAlign="center" mt={2}>
            <Link to="/login" style={{ color: "#6366f1", textDecoration: "none" }}>
              Already have an account? Login
            </Link>
          </Box>

        </CardContent>
      </Card>

    </div>
  );
}

export default Register;
