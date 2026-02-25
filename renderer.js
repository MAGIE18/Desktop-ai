const chat = document.getElementById("chat");

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.classList.add("message", type);
  msg.innerText = text;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("input");
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  addMessage("Thinking...", "bot");

  const response = await window.api.sendMessage(text);

  chat.lastChild.remove();
  addMessage(response, "bot");
}

document.getElementById("input")
  .addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
  });