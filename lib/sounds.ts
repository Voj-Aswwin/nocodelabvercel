// Simple sound effects using Web Audio API
export function playSound(type: "click" | "correct" | "incorrect" | "flip") {
  if (typeof window === "undefined") return;
  
  // Check if sound is enabled
  const soundEnabled = localStorage.getItem("bytelearn-sound");
  if (soundEnabled === "false") return;
  
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  let frequency = 440;
  let duration = 0.1;
  
  switch (type) {
    case "click":
      frequency = 800;
      duration = 0.05;
      break;
    case "correct":
      frequency = 600;
      duration = 0.2;
      break;
    case "incorrect":
      frequency = 300;
      duration = 0.15;
      break;
    case "flip":
      frequency = 500;
      duration = 0.1;
      break;
  }
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = frequency;
  oscillator.type = type === "incorrect" ? "sawtooth" : "sine";
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}
