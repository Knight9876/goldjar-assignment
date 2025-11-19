const socket = io("http://localhost:5000");

const chatBox = document.getElementById("chat-box");
const input = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, "user-msg");

  socket.emit("chatMessage", msg);

  input.value = "";
}

function addMessage(text, className) {
  const wrapper = document.createElement("div");

  wrapper.className = className;

  // Main message text
  const msg = document.createElement("div");
  msg.className = "msg-text";
  msg.textContent = text;

  // Timestamp
  const time = document.createElement("div");
  time.className = "msg-time";
  time.textContent = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  wrapper.appendChild(msg);
  wrapper.appendChild(time);
  chatBox.appendChild(wrapper);

  chatBox.scrollTop = chatBox.scrollHeight;
}

socket.on("botReply", (msg) => {
  addMessage(msg, "bot-msg");
});
