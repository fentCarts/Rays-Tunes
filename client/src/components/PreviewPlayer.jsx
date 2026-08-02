import React, { useEffect, useRef, useState } from 'react'

export default function PreviewPlayer({ track, onClose }){
  const audioRef = useRef(null)
  const [meta, setMeta] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)

  useEffect(()=>{
    if(!track){ setMeta(null); setPlaying(false); return }
    fetch(`/api/track/${track.id}`).then(r=>r.json()).then(data => setMeta(data))
  },[track])

  useEffect(()=>{
    if(!meta || !meta.preview_url) return
    const audio = audioRef.current
    audio.src = meta.preview_url
    audio.load()
    const onTime = ()=> setPosition(Math.floor(audio.currentTime * 1000))
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', ()=> setPlaying(false))
    return ()=> audio.removeEventListener('timeupdate', onTime)
  },[meta])

  function togglePlay(){
    const audio = audioRef.current
    if(!audio) return
    if(playing){ audio.pause(); setPlaying(false) }
    else { audio.play().catch(()=>{}); setPlaying(true) }
  }

  if(!track) return null
  return (
    <div style={{position:'fixed',left:24,right:24,bottom:24,zIndex:60}}>
      <div className="preview-bar">
        <img src={track.album.images[0]?.url} alt="" style={{width:64,height:64,borderRadius:8,objectFit:'cover'}} />
        <div style={{flex:1}}>
          <div style={{fontWeight:700}}>{track.name}</div>
          <div style={{color:'rgba(255,255,255,0.7)'}}>{track.artists.map(a=>a.name).join(', ')}</div>
          <div style={{height:8,marginTop:8,background:'rgba(255,255,255,0.03)',borderRadius:99,overflow:'hidden'}}>
            <div style={{width: meta && meta.duration_ms ? `${(position / meta.duration_ms)*100}%` : '0%',height:'100%',background:'linear-gradient(90deg,var(--accent), #8bf)'}} />
          </div>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <button onClick={togglePlay} aria-label="play/pause" style={{width:56,height:56,borderRadius:12}}>{playing ? '▮▮' : '▶'}</button>
          <button onClick={onClose} aria-label="close">✕</button>
        </div>
        <audio ref={audioRef} />
      </div>
    </div>
  )
}
