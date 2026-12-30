import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight, Zap, Menu, X, LogOut, UserRound } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { setSearchedQuery, setAllJobs } from '@/redux/jobSlice';
import { toast } from 'sonner';
const Navbar = () => {
  const { user }=useSelector(s=>s.auth);
  const dispatch=useDispatch(),navigate=useNavigate();
  const [open,setOpen]=useState(false);
  const recruiter=user?.role==='recruiter';
  const links=recruiter?[['/admin/companies','Companies'],['/admin/jobs','Jobs']]:[['/','Home'],['/jobs','Find jobs'],['/browse','Browse']];
  async function logoutHandler(){
    try{const res=await axios.get(`${USER_API_END_POINT}/logout`,{withCredentials:true});
      if(res.data.success){dispatch(setUser(null));dispatch(setAllJobs([]));dispatch(setSearchedQuery(''));navigate('/');toast.success(res.data.message);}
    }catch(error){toast.error(error.response?.data?.message||'Unable to sign out. Please try again.');}
  }
  return <header className="jp-nav"><div className="shell nav-inner">
    <Link to={recruiter?'/admin/companies':'/'} className="jp-brand"><span className="jp-logo"><Zap size={22} fill="currentColor" strokeWidth={1.4}/></span>JOB<span>PORTAL<span className="brand-slash">//</span></span></Link>
    <nav className={'jp-navlinks '+(open?'is-open':'')} aria-label="Primary navigation">{links.map(([to,label])=><NavLink key={to} end={to==='/'} to={to} onClick={()=>setOpen(false)}>{label}</NavLink>)}</nav>
    <div className="nav-actions">
      {!user?<><Link className="jp-login" to="/login">Log in</Link><Link className="jp-primary" to="/signup">Sign up <ArrowUpRight size={15}/></Link></>:<Popover><PopoverTrigger asChild><button className="profile-trigger" aria-label="Account menu"><Avatar><AvatarImage src={user?.profile?.profilePhoto} alt=""/><AvatarFallback>{user?.fullname?.slice(0,1)||'U'}</AvatarFallback></Avatar><span>{user?.fullname?.split(' ')[0]||'Account'}</span></button></PopoverTrigger><PopoverContent align="end" className="w-64"><strong>{user?.fullname}</strong><div className="text-sm text-muted-foreground capitalize">{user?.role}</div><div className="flex flex-col mt-3 gap-2">{!recruiter&&<Link to="/profile" className="menu-item"><UserRound size={16}/> My profile</Link>}<button className="menu-item" onClick={logoutHandler}><LogOut size={16}/> Sign out</button></div></PopoverContent></Popover>}
      <button className="mobile-menu" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </div></header>
}
export default Navbar;
