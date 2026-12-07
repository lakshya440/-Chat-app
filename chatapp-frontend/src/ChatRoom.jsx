import { useEffect, useRef, useState } from "react"

import EmojiPicker, { MessageContent } from './EmojiPicker.jsx'

export default function ChatRoom({ room }) {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState('Connecting')
  const [attempt, setAttempt] = useState(0)
  const socketRef = useRef(null)
  const feed = useRef(null)

  useEffect(() => {
    const socket = new WebSocket('ws://' + window.location.hostname + ':8080')
    socketRef.current = socket
    socket.onopen = () => {
      // The backend reads the room name from "rommId".
      socket.send(JSON.stringify({ type: 'join', payload: { rommId: room } }))
      setStatus('Connected')
    }
    socket.onmessage = event => setMessages(previous => [...previous, event.data])
    socket.onclose = () => setStatus('Disconnected')
    return () => {
      socket.onopen = null
      socket.onmessage = null
      socket.onclose = null
      socket.close()
    }
  }, [room, attempt])

  useEffect(() => {
    if (feed.current) feed.current.scrollTop = feed.current.scrollHeight
  }, [messages])

  function sendToRoom(message) {
    const socket = socketRef.current
    if (!message || socket?.readyState !== WebSocket.OPEN) return false
    socket.send(JSON.stringify({ type: 'chat', payload: { message } }))
    return true
  }

  function sendMessage(event) {
    event.preventDefault()
    if (sendToRoom(draft.trim())) setDraft('')
  }

  function reconnect() {
    setStatus('Connecting')
    setAttempt(previous => previous + 1)
  }

  return (
    <section className="chat" aria-label="Room chat">
      <header className="room-header">
        <div><small>Current room</small><h2># {room}</h2></div>
        <div className="connection"><span className={status === 'Connected' ? 'online' : ''} role="status">{status}</span>
          {status === 'Disconnected' && <button onClick={reconnect}>Reconnect</button>}
        </div>
      </header>
      <div className="feed" ref={feed} role="log" aria-label="Messages">
        {messages.length === 0 && <div className="empty">
          <span className="spark" aria-hidden="true">★</span>
          <h2>Start the conversation</h2>
          <p>Invite someone to join <strong>#{room}</strong> to chat here.</p>
        </div>}
        {messages.map((message, index) => <p className="message" key={index}><MessageContent message={message} /></p>)}
      </div>
      <form className="composer" onSubmit={sendMessage}>
        <input aria-label="Message" placeholder="Write a message…" value={draft} onChange={e => setDraft(e.target.value)} />
        <EmojiPicker connected={status === 'Connected'} onSend={sendToRoom} />
        <button disabled={!draft.trim() || status !== 'Connected'}>Send <span aria-hidden="true">↑</span></button>
      </form>
    </section>
  )
}
