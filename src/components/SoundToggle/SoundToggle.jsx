// Opt-in control that enables or disables interface click sounds.
import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

import useClickSound from '../../hooks/useClickSound';

// Sound is opt-in
export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  useClickSound(enabled);
  return <button className="sound-toggle" type="button" aria-pressed={enabled} aria-label={enabled ? 'Mute interface sounds' : 'Enable interface sounds'} onClick={() => setEnabled(value => !value)}>{enabled ? <Volume2 size={16}/> : <VolumeX size={16}/>}<span>{enabled ? 'Sound on' : 'Sound off'}</span></button>;
}
