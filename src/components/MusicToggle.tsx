import { Volume2, VolumeX } from 'lucide-react'
import './MusicToggle.css'

type Props = {
  muted: boolean
  visible: boolean
  onToggle: () => void
}

export function MusicToggle({ muted, visible, onToggle }: Props) {
  if (!visible) return null

  return (
    <button
      type="button"
      className={`music-toggle${muted ? ' is-muted' : ''}`}
      onClick={onToggle}
      aria-label={muted ? 'Unmute wedding music' : 'Mute wedding music'}
      title={muted ? 'Play music' : 'Mute music'}
    >
      {muted ? <VolumeX size={18} strokeWidth={1.75} /> : <Volume2 size={18} strokeWidth={1.75} />}
    </button>
  )
}
