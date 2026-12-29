interface Props {
  playing: boolean;
  onToggle: () => void;
}

export function MusicButton({ playing, onToggle }: Props) {
  return (
    <button type="button" className="music" onClick={onToggle} aria-label={playing ? 'සංගීතය නවත්වන්න' : 'සංගීතය වාදනය කරන්න'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18V6l11-2.5V15.5" />
        <circle cx="6.2" cy="18" r="2.8" />
        <circle cx="17.2" cy="15.5" r="2.8" />
        {!playing && <path className="music-off" d="M3.5 3.5l17 17" />}
      </svg>
    </button>
  );
}
