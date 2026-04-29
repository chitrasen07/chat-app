const socket = new WebSocket("ws://" + window.location.host);

const messagesDiv = document.getElementById("messages");

socket.onmessage = (event) => {
    const msg = document.createElement("div");
    msg.textContent = event.data;
    messagesDiv.appendChild(msg);
};

function sendMessage() {
    const input = document.getElementById("msgInput");
    socket.send(input.value);
    input.value = "";
}