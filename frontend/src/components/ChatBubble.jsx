import { Box, Typography } from "@mui/material";

function ChatBubble({ message, sender, senderName }) {
  const isUser = sender === "me";

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        mb: 1,
      }}
    >
      <Box
        sx={{
          maxWidth: "60%",
          padding: 2,
          borderRadius: 3,
          backgroundColor: isUser ? "#6366f1" : "#1e293b",
          color: "white",
        }}
      >
        {!isUser && senderName && (
          <Typography variant="caption" sx={{ color: "#94a3b8", display: "block", mb: 0.5 }}>
            {senderName}
          </Typography>
        )}
        <Typography>{message}</Typography>
      </Box>
    </Box>
  );
}

export default ChatBubble;
