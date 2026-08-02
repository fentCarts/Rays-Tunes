import React, { useEffect, useState } from 'react'

export default function BackgroundLayer({ imageUrl }){
  const [current, setCurrent] = useState(imageUrl)
  const [next, setNext] = useState(null)

  useEffect(()=>{
    if(imageUrl === current) return
    setNext(imageUrl)
    const t = setTimeout(()=>{ setCurrent(imageUrl); setNext(null) }, 700)
    return ()=> clearTimeout(t)
  },[imageUrl])

  return (
    <div aria-hidden style={{position:'fixed',inset:0,zIndex:0,pointerEvents:'none',overflow:'hidden'}}>
      <div style={{position:'absolute',inset:0,transition:'opacity 800ms',backgroundImage: current ? `url(${current})` : "linear-gradient(180deg,#050509,#0f1115)",backgroundSize:'cover',backgroundPosition:'center',filter:'blur(64px) saturate(1.05)',transform:'scale(1.08)',opacity: current ? 1 : 0}} />
      {next && <div style={{position:'absolute',inset:0,backgroundImage:`url(${next})`,backgroundSize:'cover',backgroundPosition:'center',filter:'blur(64px) saturate(1.05)',transform:'scale(1.08)',opacity:1}} />}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.46))',mixBlendMode:'multiply'}} />
      <div style={{position:'absolute',left:'10%',top:'6%',width:'60vw',height:'60vh',background:'radial-gradient(closest-side, rgba(125,255,255,0.12), transparent)',opacity:0.14,filter:'blur(28px)'}} />
    </div>
  )
}
