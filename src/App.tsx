import AudioPlayer from "./components/audio-player/AudioPlayer";

function App() {
  return (
    <div>
      <AudioPlayer
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
        title="Sonido de prueba"
      />
    </div>
  );
}

export default App;
