export default function socketHandler(socket) {
  console.log("User connected:", socket.id);

  // When user sends a message
  socket.on("chatMessage", (msg) => {
    console.log("User:", msg);

    // Simple bot logic
    const reply = generateBotReply(msg);

    // Send back reply to user
    socket.emit("botReply", reply);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
}

function generateBotReply(message) {
  const text = message.toLowerCase().trim();

  // GREETINGS
  const greetings = ["hi", "hello", "hey", "yo", "sup"];
  if (greetings.some((g) => text.startsWith(g))) {
    const replies = [
      "👋 Hey there! How can I assist you?",
      "Hi! 😊 What would you like to talk about?",
      "Hello! I'm here to help.",
    ];
    return random(replies);
  }

  // ASKING BOT'S NAME
  if (text.includes("your name") || text.includes("who are you") || text.includes("what are you")) {
    return "🤖 I'm your real-time chatbot built using Socket.io!";
  }

  // HOW ARE YOU?
  if (text.includes("how are you")) {
    const replies = [
      "I'm doing great! Thanks for asking 😄",
      "Running smoothly as always!",
      "All systems operational! ⚡",
    ];
    return random(replies);
  }

  // THANK YOU
  if (text.includes("thank")) {
    return "You're welcome! 😊";
  }

  // GOODBYE
  if (
    text.includes("bye") ||
    text.includes("good night") ||
    text.includes("goodbye")
  ) {
    return "👋 See you soon! Take care!";
  }

  // GENERAL SMALL TALK
  if (text.includes("help")) {
    return "Sure! I can chat, answer simple questions, tell time, and keep you company 😊";
  }

  if (text.includes("joke")) {
    const jokes = [
      "Why don’t programmers like nature? It has too many bugs 🐛😂",
      "I told my computer I needed a break… and it said 'No problem, I’ll go to sleep.' 😴",
      "Why do Java developers wear glasses? Because they don't C#. 🤓",
    ];
    return random(jokes);
  }

  // DEFAULT SMART RESPONSE
  return smartFallback(text);
}

// Helper to choose random response
function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Smarter fallback
function smartFallback(input) {
  const responses = [
    `Interesting! Tell me more about "${input}".`,
    `Hmm… "${input}" — that's something! What else do you think?`,
    `I’m listening 👀. Want to explain "${input}" a bit more?`,
    `Oh, "${input}" — that's cool!`,
  ];
  return random(responses);
}
