import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, TextField, Button, MenuItem, Select, Typography } from "@mui/material";
import ChatBubble from "../components/ChatBubble";
import api from "../api/axios";

function Chat() {
  const [searchParams, setSearchParams] = useSearchParams();
  const room = searchParams.get("room") || "general";

  const [messages, setMessages] = useState([]);
  const [groups, setGroups] = useState([]);
  const [text, setText] = useState("");
  const bottomRef = useRef(null);

  // Load the groups the user has joined, for the room selector
  useEffect(() => {
    api
      .get("/groups/mine")
      .then((res) => setGroups(res.data))
      .catch(() => {});
  }, []);

  // Load + poll messages for the current room
  useEffect(() => {
    const loadMessages = async () => {
      try {
        const res = await api.get(`/messages/${room}`);
        setMessages(res.data);
      } catch {
        // ignore polling errors
      }
    };

    loadMessages();
    const interval = setInterval(loadMessages, 3000);
    return () => clearInterval(interval);
  }, [room]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!text.trim()) return;

    try {
      const res = await api.post(`/messages/${room}`, { text });
      setMessages((prev) => [...prev, res.data]);
      setText("");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to send message");
    }
  };

  return (
    <div className="ml-[240px] pt-[80px] p-8 bg-[#0b1220] min-h-screen">

      <h1 className="text-4xl font-bold mb-4 text-white">
        Chat Room
      </h1>

      <Select
        value={room}
        onChange={(e) => setSearchParams({ room: e.target.value })}
        sx={{
          color: "white",
          mb: 3,
          minWidth: 240,
          backgroundColor: "#0f172a",
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#334155" },
          "& .MuiSvgIcon-root": { color: "white" },
        }}
      >
        <MenuItem value="general">General (Campus-wide)</MenuItem>
        {groups.map((g) => (
          <MenuItem key={g._id} value={g._id}>
            {g.name}
          </MenuItem>
        ))}
      </Select>

      {/* Messages */}
      <Box sx={{ mb: 3, maxHeight: "55vh", overflowY: "auto" }}>
        {messages.length === 0 && (
          <Typography sx={{ color: "#94a3b8" }}>No messages yet. Say hi!</Typography>
        )}

        {messages.map((msg) => (
          <ChatBubble
            key={msg._id}
            message={msg.text}
            sender={msg.isMine ? "me" : "other"}
            senderName={msg.sender?.name}
          />
        ))}

        <div ref={bottomRef} />
      </Box>

      {/* Input Box */}
      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField
          fullWidth
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          InputProps={{ style: { color: "white" } }}
        />

        <Button
          variant="contained"
          onClick={sendMessage}
          sx={{ backgroundColor: "#6366f1" }}
        >
          Send
        </Button>
      </Box>

    </div>
  );
}

export default Chat;
