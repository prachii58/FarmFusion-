// Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") 
    ? "☀ Light Mode" : "🌙 Dark Mode";
});

// Crop Selection
function selectCrop(crop) {
    document.getElementById("selected-crop").innerText = `Selected Crop: ${crop}`;
}

// Submit Query
async function submitQuery() {
  let query = document.getElementById("query-input").value;
  let crop = document.getElementById("selected-crop").innerText.replace("Selected Crop: ", "");
  let lang = document.getElementById("language").value;

  if (!query) return;

  let chatBox = document.getElementById("chat-box");
  chatBox.innerHTML += `<p>👨‍🌾 You: ${query}</p>`;

  // Send query to backend
  let res = await fetch("http://127.0.0.1:5000/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, crop, language: lang })
  });

  let data = await res.json();
  chatBox.innerHTML += `<p>🤖 AI: ${data.reply}</p>`;
  document.getElementById("query-input").value = "";
}


// Voice Input (Speech to Text)
function startVoiceInput() {
  if (!('webkitSpeechRecognition' in window)) {
    alert("Sorry, your browser doesn't support speech recognition.");
    return;
  }

  const recognition = new webkitSpeechRecognition();
  recognition.lang = document.getElementById("language").value === "hi" ? "hi-IN" : "en-US";
  recognition.start();

  recognition.onresult = function(event) {
    document.getElementById("query-input").value = event.results[0][0].transcript;
  };
}