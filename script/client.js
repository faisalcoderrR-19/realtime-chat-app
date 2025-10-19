const socket = io("localhost:8000");
const first = document.querySelector(".first");
const input = document.querySelector("#input");

const name = prompt("Enter  your name to join the chat :");
socket.emit("new-user-joined", name);

var audio = new Audio("../Audiofile/iphone.mp3");
var audioj = new Audio("../Audiofile/Phone.mp3");
var audioc = new Audio("../Audiofile/cut.mp3");

document.body.addEventListener(
  "click",
  () => {
    audio.play();
    audio.pause();
    audioj.play();
    audioj.pause();
    audioc.play();
    audioc.pause();
  },
  { once: true }
);

function generateMessage(message, side) {
  let div = document.createElement("div");
  div.classList.add("alert");
  const time = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (side === "center") {
    div.classList.add("alert-info");
    div.classList.add("center");
  } else if (side === "left") {
    div.classList.add("alert-primary");
    div.classList.add("left");
    audio.play();
  } else {
    div.classList.add("alert-secondary");
    div.classList.add("right");
  }
  div.innerHTML = `${message} <span class="time">${time}</span>`;
  first.appendChild(div);
  first.scrollTop = first.scrollHeight;
}

function sendMessage() {
  if (input.value !== "") {
    let message = input.value;
    generateMessage(`${message} : you`, "right");
    input.value = "";
    socket.emit("send", message);
  }
}

socket.on("user-joined", (name) => {
  if (name) {
    generateMessage(`${name} joined the chat`, "center");
    audioj.play();
  }
});

socket.on("user-left", (name) => {
  if (name) {
    generateMessage(`${name}   left the chat`, "center");
    audioc.play();
  }
});

socket.on("receive", ({ message, name }) => {
  generateMessage(`${name} : ${message} `, "left");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const btn = document.getElementById("theme-toggle");
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "☀️";
  } else {
    btn.textContent = "🌙";
  }
});
