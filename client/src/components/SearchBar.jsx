import React, { useState } from 'react'

export default function SearchBar({ onResults }){
  const [q,setQ] = useState('')
  async function doSearch(e){
    e.preventDefault()
    if(!q.trim()) return
    const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&type=track`)
    const data = await res.json()
    window.__lastSearch = data
    const ev = new Event('search:update'); window.dispatchEvent(ev)
    if(onResults) onResults(data)
  }
  return (
    <form onSubmit={doSearch}>
      <input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search songs, albums, artists" />
      <button type="submit" style={{marginLeft:12}}>Search</button>
    </form>
  )
}
