document.addEventListener("DOMContentLoaded", function () {
  const http1 = document.getElementById("http1-btn");
  const http2 = document.getElementById("http2-btn");


  http1.addEventListener("click", () => {
    window.location.href = "http://localhost/http1.html";
  });

  http2.addEventListener("click", () => {
    window.location.href = "https://localhost/http2.html";
  });
  
});

const container = document.querySelector(".json-div");

const FILES = 30;


async function loadOneJson(path) {
  const res = await fetch(path);
  const data = await res.json();

  const card = document.createElement("div");
  card.className = "json-card";

  const p = document.createElement("p");
  const textSpan = document.createElement("span");
  textSpan.className = "json-text";
  textSpan.textContent = data.text;

  p.appendChild(textSpan);
  card.appendChild(p);

  if (data.color) {
    card.style.backgroundColor = data.color;
  }

  container.appendChild(card);
}

async function loadAllJson() {
  container.innerHTML = "";

  for (let i = 1; i <= FILES; i++) {
    const path = i < 10 ? `json_files/file_0${i}.json` : `json_files/file_${i}.json`;
    await loadOneJson(path);
  }
  }

document.addEventListener("DOMContentLoaded", loadAllJson);