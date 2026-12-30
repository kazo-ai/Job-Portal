import { useEffect, useRef, useState } from 'react';
import { Search, ArrowUpRight, ArrowRight, ChevronDown, ScanLine, Pause, Play, Crosshair } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate, Link } from 'react-router-dom';
import { mountFilm } from './filmScene';

const quickSearches=['Frontend','Data Science','Remote','Internship'];
export default function HeroSection(){
  const [query,setQuery]=useState(''),[paused,setPaused]=useState(false);
  const dispatch=useDispatch(),navigate=useNavigate(),stage=useRef(null),track=useRef(null),canvas=useRef(null);
  useEffect(()=>{
    if(stage.current&&track.current&&canvas.current)return mountFilm(stage.current,track.current,canvas.current,paused);
  },[paused]);
  function search(value){dispatch(setSearchedQuery(value.trim()));navigate('/browse')}
  function submit(e){e.preventDefault();search(query)}
  return <section className="film-track" ref={track} aria-labelledby="job-hero-heading">
    <div className="cyber-stage" ref={stage} data-paused={paused}>
      <div className="film-art" aria-hidden="true">
        <img className="film-image" src={import.meta.env.BASE_URL+'career-scarlet.jpg'} alt="" fetchPriority="high" decoding="async"/>
        <div className="film-grade"/><div className="film-noise"/>
      </div>
      <canvas className="film-fx" ref={canvas} aria-hidden="true"/>
      <div className="film-vignette" aria-hidden="true"/>
      <div className="film-frame" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="shell cyber-layout">
        <div className="cyber-copy">
          <div className="terminal-line"><ScanLine size={15}/> <span>CAREER SEARCH / RECRUITMENT</span></div>
          <h1 id="job-hero-heading" className="cyber-title"><span className="kinetic-line"><span>LEVEL UP</span></span><span className="kinetic-line"><span className="cyber-acid">YOUR CAREER<span className="title-period">.</span></span></span></h1>
          <p className="hero-lead">Find roles that match your skills. Connect with companies and manage your applications in one place.</p>
          <form onSubmit={submit} className="hero-search cyber-search"><Search size={19} aria-hidden="true"/><input aria-label="Job title or keyword" type="search" placeholder="Job title, skill or company" value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit" className="jp-primary">Search jobs <ArrowRight size={17}/></button></form>
          <div className="quick-searches" aria-label="Quick searches"><span>QUICK SEARCH</span>{quickSearches.map(q=><button key={q} type="button" onClick={()=>search(q)}>{q}<ArrowUpRight size={11}/></button>)}</div>
          <div className="cyber-actions"><Link className="cyber-outline" to="/jobs">Browse all roles <ArrowUpRight size={15}/></Link><Link className="cyber-outline" to="/signup">Create account <ArrowUpRight size={15}/></Link></div>
        </div>
        <div className="film-hud" aria-hidden="true">
          <div className="hud-crosshair"><Crosshair size={27} strokeWidth={1}/></div><i className="hud-line"/><i className="hud-line second"/><span className="hud-barcode"/>
        </div>
        <div className="film-controls"><a href="#career-fields"><ChevronDown size={16}/> Explore specialties</a><div className="motion-progress" aria-hidden="true"><span/></div><button type="button" aria-pressed={paused} onClick={()=>setPaused(v=>!v)} aria-label={paused?'Resume visual motion':'Pause visual motion'}>{paused?<Play size={14}/>:<Pause size={14}/>} <span>{paused?'Motion paused':'Pause motion'}</span></button></div>
      </div>
    </div>
  </section>
}
