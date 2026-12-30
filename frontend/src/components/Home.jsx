import { useEffect, useRef } from 'react';
import Navbar from './shared/Navbar';
import HeroSection from './HeroSection';
import CategoryCarousel from './CategoryCarousel';
import LatestJobs from './LatestJobs';
import Footer from './shared/Footer';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
export default function Home(){
  const { user }=useSelector(s=>s.auth);const navigate=useNavigate();const main=useRef(null);
  useEffect(()=>{if(user?.role==='recruiter')navigate('/admin/companies',{replace:true});},[user?.role,navigate]);
  useEffect(()=>{if(!main.current||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const nodes=[...main.current.querySelectorAll('.cyber-section,.latest-section')];const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.13});nodes.forEach(n=>{n.classList.add('revealable');observer.observe(n)});return()=>{observer.disconnect();nodes.forEach(n=>n.classList.remove('revealable','in-view'))}},[]);
  return <><Navbar/><main ref={main} className="cyber-home"><HeroSection/><CategoryCarousel/><LatestJobs/></main><Footer/></>
}
