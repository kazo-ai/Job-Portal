import { useEffect } from 'react';
import Navbar from './shared/Navbar';
import HeroSection from './HeroSection';
import CategoryCarousel from './CategoryCarousel';
import LatestJobs from './LatestJobs';
import Footer from './shared/Footer';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Bookmark, BriefcaseBusiness, ClipboardCheck, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const workflow = [
  { title:'Discover', text:'Search for roles using keywords, skills and locations.', icon:Search, link:'/jobs', action:'Find jobs' },
  { title:'Shortlist', text:'Bookmark promising roles and return to them in your saved list.', icon:Bookmark, link:'/jobs?saved=1', action:'Saved roles' },
  { title:'Apply', text:'Apply to roles and view your application history.', icon:ClipboardCheck, link:'/profile', action:'My applications' },
];

function Journey(){
  const reduce=useReducedMotion();
  const user=useSelector(s=>s.auth.user);
  return <section className="shell wl-workflow">
    <div className="wl-section-title"><h2>From search to application.</h2><p>Follow your opportunities from discovery through to applying.</p></div>
    <div className="wl-workflow-grid">
      {workflow.map(({title,text,icon:Icon,link,action},index)=><motion.article key={title} className="wl-workflow-card" initial={reduce?false:{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.45,delay:index*.08}}>
        <div className="wl-step-icon"><Icon size={30} strokeWidth={1.4}/></div>
        <div><h3>{title}</h3><p>{text}</p></div>
        <Link to={link==='/profile'&&!user?'/login':link}>{action} <ArrowRight size={14}/></Link>
      </motion.article>)}
    </div>
    <div className="wl-hiring">
      <BriefcaseBusiness size={29} strokeWidth={1.4}/><div><h3>Hiring for your team?</h3><p>Create a recruiter account to publish roles and manage applicants.</p></div>
      <Link to="/signup?role=recruiter" className="jp-primary">Recruiter signup <ArrowRight size={17}/></Link>
    </div>
  </section>;
}

export default function Home(){
  const {user}=useSelector(s=>s.auth);
  const navigate=useNavigate();
  useEffect(()=>{if(user?.role==='recruiter') navigate('/admin/companies',{replace:true});},[user?.role,navigate]);
  return <><Navbar/><main className="wl-home"><HeroSection/><div className="wl-home-divider"/><LatestJobs/><CategoryCarousel/><Journey/></main><Footer/></>;
}
