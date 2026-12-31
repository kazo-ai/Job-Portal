import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight, Layers3, Menu, X, LogOut, UserRound, Bookmark } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { setSearchedQuery, setAllJobs } from '@/redux/jobSlice';
import { toast } from 'sonner';

export default function Navbar(){
  const {user}=useSelector(s=>s.auth);
  const dispatch=useDispatch(),navigate=useNavigate();
  const [open,setOpen]=useState(false);
  const recruiter=user?.role==='recruiter';
  const links=recruiter?[['/admin/companies','Companies'],['/admin/jobs','Job postings']]:[['/','Home'],['/jobs','Explore jobs'],['/profile','Applications']];
  async function logoutHandler(){
    try{
      const res=await axios.get(`${USER_API_END_POINT}/logout`,{withCredentials:true});
      if(res.data.success){dispatch(setUser(null));dispatch(setAllJobs([]));dispatch(setSearchedQuery(''));setOpen(false);navigate('/');toast.success(res.data.message);}
    }catch(error){toast.error(error.response?.data?.message||'Unable to sign out. Please try again.');}
  }
  function brand(){return <Link to={recruiter?'/admin/companies':'/'} className="jp-brand" onClick={()=>setOpen(false)}><span className="jp-logo"><Layers3 size={20} strokeWidth={1.8}/></span>JobPortal<span className="brand-point">.</span></Link>}
  return <header className="jp-nav"><div className="shell nav-inner">
    {brand()}<nav className="jp-navlinks" aria-label="Primary navigation">{links.map(([to,label])=><NavLink key={to} end={to==='/'} to={to}>{label}</NavLink>)}</nav>
    <div className="nav-actions">
      {!recruiter&&<Link className="wl-nav-bookmark" to="/jobs?saved=1" aria-label="Saved roles" title="Saved roles"><Bookmark size={19}/></Link>}
      {!user?<><Link className="jp-login" to="/login">Sign in</Link><Link className="jp-primary" to="/signup">Get started <ArrowUpRight size={15}/></Link></>:<Popover><PopoverTrigger asChild><button className="profile-trigger" aria-label="Account menu"><Avatar><AvatarImage src={user?.profile?.profilePhoto} alt=""/><AvatarFallback>{user?.fullname?.slice(0,1)||'U'}</AvatarFallback></Avatar><span>{user?.fullname?.split(' ')[0]||'Account'}</span></button></PopoverTrigger><PopoverContent align="end" className="w-64"><strong>{user?.fullname}</strong><div className="text-sm text-muted-foreground capitalize">{user?.role}</div><div className="flex flex-col mt-3 gap-2">{!recruiter&&<Link to="/profile" className="menu-item"><UserRound size={16}/> My profile</Link>}<button className="menu-item" onClick={logoutHandler}><LogOut size={16}/> Sign out</button></div></PopoverContent></Popover>}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild><button className="mobile-menu" aria-label="Open menu"><Menu size={23}/></button></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="wl-drawer-overlay"/>
          <Dialog.Content className="wl-drawer">
            <div className="wl-drawer-head">{brand()}<Dialog.Close asChild><button aria-label="Close menu"><X size={23}/></button></Dialog.Close></div>
            <Dialog.Title className="sr-only">Navigation</Dialog.Title><Dialog.Description className="sr-only">Navigate to your job search or account.</Dialog.Description>
            <nav aria-label="Mobile navigation">{links.map(([to,label])=><NavLink key={to} end={to==='/'} to={to} onClick={()=>setOpen(false)}>{label}<ArrowUpRight size={17}/></NavLink>)}{!recruiter&&<NavLink to="/jobs?saved=1" onClick={()=>setOpen(false)}>Saved roles<Bookmark size={17}/></NavLink>}</nav>
            <div className="wl-drawer-actions">{!user?<><Link className="wl-secondary-btn" to="/login" onClick={()=>setOpen(false)}>Sign in</Link><Link className="jp-primary" to="/signup" onClick={()=>setOpen(false)}>Get started <ArrowUpRight size={15}/></Link></>:<button className="jp-primary" onClick={logoutHandler}>Sign out <LogOut size={17}/></button>}</div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  </div></header>;
}
