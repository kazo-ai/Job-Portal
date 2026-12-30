import { useEffect, useRef, useState } from 'react';
import { Search, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function HeroSection(){
  const [query,setQuery]=useState('');
  const dispatch=useDispatch(),navigate=useNavigate(),host=useRef(null);
  useEffect(()=>{
    let disposed=false,cleanup;
    import('./journeyScene').then(({mountScene})=>{if(!disposed&&host.current)cleanup=mountScene(host.current)}).catch(()=>{if(host.current)host.current.dataset.renderer='fallback'});
    return()=>{disposed=true;cleanup?.()};
  },[]);
  const search=(e)=>{e.preventDefault();dispatch(setSearchedQuery(query.trim()));navigate('/browse')};
  return <section className="job-hero" aria-labelledby="job-hero-heading">
    <div className="hero-haze" aria-hidden="true"/>
    <div className="shell hero-layout">
      <div className="job-hero-copy">
        <p className="overline hero-kicker"><span className="dot"/> THE NEXT GENERATION OF WORK</p>
        <h1 id="job-hero-heading"><span>Find work.</span><span className="hero-gradient">Make moves.</span></h1>
        <p className="hero-lead">Your next big opportunity starts here. Discover roles, connect with companies, and build a career on your terms.</p>
        <form onSubmit={search} className="hero-search"><Search size={21} aria-hidden="true"/><input aria-label="Job title or keyword" type="search" placeholder="Job title, skill or keyword" value={query} onChange={e=>setQuery(e.target.value)}/><button type="submit" className="jp-primary">Find jobs <ArrowRight size={18}/></button></form>
        <div className="hero-actions"><Link className="hero-all" to="/jobs">Explore all jobs <ArrowUpRight size={17}/></Link><Link to="/signup">Create an account <ArrowUpRight size={17}/></Link></div>
      </div>
      <div className="career-visual">
        <div className="career-orbit" aria-hidden="true"/>
        <div ref={host} className="career-canvas" role="img" aria-label="An animated, interactive metallic knot with luminous violet and mint orbits."/>
        <div className="career-fallback" aria-hidden="true"><i/><i/><i/></div>
      </div>
    </div>
  </section>
}
