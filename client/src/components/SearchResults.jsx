import React, { useEffect, useState } from 'react'

export default function SearchResults({ onPlay }){
  const [results,setResults] = useState(null)

  useEffect(()=>{
    const onSearch = ()=> setResults(window.__lastSearch)
    window.addEventListener('search:update', onSearch)
    setResults(window.__lastSearch)
    return ()=> window.removeEventListener('search:update', onSearch)
  },[])

  if(!results) return <div style={{padding:20,color:'rgba(255,255,255,0.7)'}}>Search for songs to start</div>

  const tracks = results.tracks?.items || []
  return (
    <div className="results-grid">
      {tracks.map(t => (
        <div key={t.id} className="card" onClick={()=>onPlay({ id: t.id, name: t.name, artists: t.artists.map(a=>({id:a.id,name:a.name})), album: t.album })}>
          <img src={t.album.images[0]?.url} alt={t.name} />
          <div style={{marginTop:8,fontWeight:600}}>{t.name}</div>
          <div style={{color:'rgba(255,255,255,0.7)'}}>{t.artists.map(a=>a.name).join(', ')}</div>
        </div>
      ))}
    </div>
  )
}
