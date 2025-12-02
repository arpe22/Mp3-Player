interface Props {
  volume: number;
  onVolumeChange: (value: number) => void;
}

export default function VolumeControl({ volume, onVolumeChange }: Props) {
  return (
    <div className="volume-control">
      <span>🔊</span>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={(e) => onVolumeChange(Number(e.target.value))}
        className="volume-slider"
      />
    </div>
  );
}
