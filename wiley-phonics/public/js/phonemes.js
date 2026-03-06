// Simple phoneme playback + TTS helper

function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 0.85;
  msg.pitch = 1;
  window.speechSynthesis.speak(msg);
}

function playPhoneme(code) {
  const audio = new Audio(`audio/phonemes/${code}.mp3`);
  audio.play();
}

async function playSegmented(phonemeCodes, delayMs = 400) {
  for (const code of phonemeCodes) {
    await new Promise(resolve => {
      const audio = new Audio(`audio/phonemes/${code}.mp3`);
      audio.onended = resolve;
      audio.play();
    });
    await new Promise(r => setTimeout(r, delayMs));
  }
}

function playBlendedWord(word) {
  speak(word);
}
