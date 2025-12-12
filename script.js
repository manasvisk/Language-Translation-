document.getElementById("translateBtn").addEventListener("click", async () => {
  const inputText = document.getElementById("inputText").value.trim();
  const sourceLang = document.getElementById("sourceLang").value;
  const targetLang = document.getElementById("targetLang").value;
  const output = document.getElementById("translatedText");

  if (!inputText) {
    output.textContent = "⚠️ Please enter text to translate.";
    return;
  }

  output.textContent = "⏳ Translating...";

  try {
    // ✅ Using the free MyMemory API (no key needed)
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      inputText
    )}&langpair=${sourceLang}|${targetLang}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data && data.responseData && data.responseData.translatedText) {
      output.textContent = data.responseData.translatedText;
    } else {
      output.textContent = "❌ Could not translate (empty response).";
      console.log("API data:", data);
    }
  } catch (error) {
    output.textContent = "❌ Error: Could not translate text.";
    console.error("Error details:", error);
  }
});

// Copy button
document.getElementById("copyBtn").addEventListener("click", () => {
  const text = document.getElementById("translatedText").textContent;
  if (text) {
    navigator.clipboard.writeText(text);
    alert("✅ Copied to clipboard!");
  }
});

// Speak button
document.getElementById("speakBtn").addEventListener("click", () => {
  const text = document.getElementById("translatedText").textContent;
  if (text) {
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
  }
});