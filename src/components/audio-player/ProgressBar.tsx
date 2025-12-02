interface Props {
  currentTime: number;
  duration: number;
  onSeek: (value: number) => void;
}

export default function ProgressBar({ currentTime, duration, onSeek }: Props) {
  return (
    <input
      type="range"
      min={0}
      max={duration}
      value={currentTime}
      onChange={(e) => onSeek(Number(e.target.value))}
      className="progress-bar"
    />
  );
}
