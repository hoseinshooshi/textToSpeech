let speech = new SpeechSynthesisUtterance();
let voices = []; 
let voiceSelect = document.getElementById("voice-select");

window.speechSynthesis.onvoiceschanged = function() {
  voices = window.speechSynthesis.getVoices();
  voiceSelect.innerHTML = "";
  speech.voice = voices[0];
  voices.forEach((voice, index) => {
    let option = document.createElement("option");
    option.value = index;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
} 
function updateVoice() {
    const selectedIndex = voiceSelect.value;
    if (selectedIndex !== "") {
        speech.voice = voices[selectedIndex];
    }
}
function speakText() {
  const text = document.getElementById("text-input").value;
  speech.text = text;
  window.speechSynthesis.speak(speech);
}