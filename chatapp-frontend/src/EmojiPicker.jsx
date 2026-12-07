const reactions = {
  dance: 'Dance',
  joy: 'Pure joy',
  oops: 'Oops!',
  overwhelmed: 'Too much',
  tired: 'Worn out',
  jump: 'Jump',
  reset: 'Reset',
  music: 'Music time',
  angry: 'Angry',
  blue: 'Feeling blue',
  dizzy: 'Dizzy',
  cry: 'Crying',
  sigh: 'Sigh',
  smile: 'Smile',
  hearts: 'Heart eyes',
  halo: 'Angel',
  kiss: 'Kiss',
  laugh: 'Laugh',
}

function AnimatedEmoji({ name }) {
  const path = import.meta.env.BASE_URL + 'emoji/' + name
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={path + '-still.webp'} />
      <img className="boy-emoji" src={path + '.webp'} alt={reactions[name]} width="180" height="180" />
    </picture>
  )
}

export function MessageContent({ message }) {
  const name = message.match(/^:roomline-boy-([a-z]+):$/)?.[1]
  return Object.hasOwn(reactions, name) ? <AnimatedEmoji name={name} /> : message
}

export default function EmojiPicker({ connected, onSend }) {
  function choose(name, event) {
    if (onSend(':roomline-boy-' + name + ':')) {
      event.currentTarget.closest('[popover]').hidePopover()
      const sound = new Audio(import.meta.env.BASE_URL + 'emoji/sounds/' + name + '.wav')
      sound.volume = 0.6
      // Muted or restricted audio must never interrupt sending.
      sound.play().catch(() => {})
    }
  }

  return (
    <>
      <button className="emoji-toggle" type="button" popoverTarget="emoji-collection" aria-label="Open animated emoji">☺</button>
      <div className="emoji-collection" id="emoji-collection" popover="auto" role="dialog" aria-label="Animated emoji">
        <header><strong>Animated emoji</strong>
          <button type="button" popoverTarget="emoji-collection" popoverTargetAction="hide" aria-label="Close emoji collection">×</button>
        </header>
        <div className="emoji-grid">
          {Object.entries(reactions).map(([name, label]) => (
            <button key={name} type="button" disabled={!connected} aria-label={'Send ' + label} onClick={event => choose(name, event)}>
              <AnimatedEmoji name={name} /><span>{label}</span>
            </button>
          ))}
        </div>
        {!connected && <p>Connect to the room to send an emoji.</p>}
      </div>
    </>
  )
}
