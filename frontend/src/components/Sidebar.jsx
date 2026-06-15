import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Feed" },
  { to: "/notes", label: "Notes" },
  { to: "/groups", label: "Groups" },
  { to: "/chat", label: "Chat" },
  { to: "/profile", label: "Profile" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 240,
        backgroundColor: "#0f172a",
        color: "white",
        height: "100vh",
        paddingTop: 10,
      }}
    >
      <List>
        {links.map((link) => (
          <ListItemButton
            key={link.to}
            component={Link}
            to={link.to}
            selected={location.pathname === link.to}
            sx={{
              color: "white",
              "&.Mui-selected": {
                backgroundColor: "#1e293b",
                borderRight: "3px solid #6366f1",
              },
              "&.Mui-selected:hover": { backgroundColor: "#1e293b" },
              "&:hover": { backgroundColor: "#1e293b" },
            }}
          >
            <ListItemText primary={link.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default Sidebar;
