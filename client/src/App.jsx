import React, { useState } from 'react'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import PreviewPlayer from './components/PreviewPlayer'
import BackgroundLayer from './components/BackgroundLayer'

export default function App(){
  const [playingTrack, setPlayingTrack] = useState(null)
  const [bgImage, setBgImage] = useState(null)

  return (
    <div className="app-root">
      <BackgroundLayer imageUrl={bgImage} />
      <div className="container">
        <header className="header">
          <h1>Black Bean — Spotify Preview</h1>
        </header>
        <SearchBar onResults={() => {}} />
        <SearchResults onPlay={(track)=>{ setPlayingTrack(track); setBgImage(track.album.images[0]?.url || null) }} />
      </div>
      <PreviewPlayer track={playingTrack} onClose={()=>setPlayingTrack(null)} />
    </div>
  )
}
