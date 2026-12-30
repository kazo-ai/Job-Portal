import { useEffect } from 'react';
import Navbar from './shared/Navbar';
import HeroSection from './HeroSection';
import CategoryCarousel from './CategoryCarousel';
import LatestJobs from './LatestJobs';
import Footer from './shared/Footer';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
export default function Home(){
  const { user }=useSelector(s=>s.auth);const navigate=useNavigate();
  useEffect(()=>{if(user?.role==='recruiter')navigate('/admin/companies',{replace:true});},[user?.role,navigate]);
  return <><Navbar/><main><HeroSection/><CategoryCarousel/><LatestJobs/></main><Footer/></>
}
