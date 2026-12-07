import { useState } from 'react'
import PlayfulBackground from './PlayfulBackground.jsx'
import ChatRoom from './ChatRoom.jsx'
import './App.css'
import './PlayfulBackground.css'
import './Theme.css'

export default function App() {
  const [room, setRoom] = useState('red')

  const [night, setNight] = useState(() => {
    try { return localStorage.getItem('roomline-theme') === 'night' }
    catch { return false }
  })

  function toggleTheme() {
    setNight(!night)
    try { localStorage.setItem('roomline-theme', night ? 'day' : 'night') }
    catch { /* The toggle still works when storage is unavailable. */ }
  }

  function joinRoom(event) {
    event.preventDefault()
    const form = event.currentTarget
    const name = form.elements.roomName.value.trim()
    if (!name) return
    setRoom(name)
    form.reset()
  }

  return (
    <main data-theme={night ? 'night' : 'day'}>
      <div className="night-scenery" aria-hidden="true"><i className="pixel-moon" /></div>
      <header className="masthead">
        <div className="title-frame"><h1>Roomline Chat</h1></div>
        <span className="stars" aria-hidden="true">★ ★ ★</span>
      </header>
      <div className="workspace">
        <aside className="rooms" aria-label="Room navigation">
          <form className="join" onSubmit={joinRoom}>
            <label htmlFor="room-name">Join a room</label>
            <input id="room-name" name="roomName" placeholder="Room name" required />
            <button>Join room</button>
          </form>
          <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Night theme" aria-pressed={night}>
            <span aria-hidden="true">{night ? '☀' : '☾'}</span> {night ? 'Day mode' : 'Night mode'}
          </button>
        </aside>
        <ChatRoom key={room} room={room} />
      </div>
      <PlayfulBackground />
    </main>
  )
}
