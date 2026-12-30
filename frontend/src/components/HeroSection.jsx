import { useEffect, useRef, useState } from 'react';
import { Search, ArrowUpRight, ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate, Link } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const host = useRef(null);
    useEffect(()=>{let disposed=false,cleanup;import('./journeyScene').then(({mountScene})=>{if(!disposed&&host.current)cleanup=mountScene(host.current,'job')}).catch(()=>{if(host.current)host.current.dataset.renderer='fallback'});return()=>{disposed=true;cleanup?.()}},[]);
    const searchJobHandler = (e) => { e.preventDefault(); dispatch(setSearchedQuery(query.trim())); navigate('/browse'); };
    return (
        <section className="job-hero shell" aria-labelledby="job-hero-heading">
            <div className="job-hero-copy">
                <p className="overline"><span className="dot"/> CAREERS & OPPORTUNITIES</p>
                <h1 id="job-hero-heading">Move your<br/>career <em>forward.</em></h1>
                <p className="hero-lead">Explore opportunities, find roles that fit your skills, and manage your applications in one place.</p>
                <form onSubmit={searchJobHandler} className="hero-search">
                    <Search size={20} aria-hidden="true"/><input aria-label="Job title or keyword" type="search" placeholder="Job title, skill or keyword" value={query} onChange={e=>setQuery(e.target.value)}/>
                    <button type="submit" className="jp-primary">Find jobs <ArrowRight size={17}/></button>
                </form>
                <div className="hero-actions"><Link to="/jobs">Explore all jobs <ArrowUpRight size={16}/></Link><Link to="/signup">Create an account <ArrowUpRight size={16}/></Link></div>
            </div>
            <div className="career-visual">
                <div className="career-orbit" aria-hidden="true"/>
                <div ref={host} className="career-canvas" role="img" aria-label="Interactive 3D career path sculpture: ascending steps and an orbiting sphere."/>
                <div className="career-fallback" aria-hidden="true"><i/><i/><i/><i/><span>↗</span></div>
                <div className="visual-label"><span>YOUR NEXT STEP</span><span>Explore · Apply · Grow</span></div>
            </div>
        </section>
    );
};
export default HeroSection;
