interface Props {
  isPlaying: boolean;
  onPlayPause: () => void;
}

export default function Controls({ isPlaying, onPlayPause }: Props) {
  return (
    <div className="controls">
      <button className="btn small">⏮</button>

      <button className="btn play" onClick={onPlayPause}>
        {isPlaying ? "⏸" : "▶️"}
      </button>

      <button className="btn small">⏭</button>
    </div>
  );
}
