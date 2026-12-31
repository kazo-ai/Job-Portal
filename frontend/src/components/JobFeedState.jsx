import { Link, useLocation } from 'react-router-dom';
import { BriefcaseBusiness, RefreshCw, Search, ArrowRight, Bookmark } from 'lucide-react';
export default function JobFeedState({status,retry,filtered=false,saved=false}){
  const location=useLocation();
  if(status==='loading') return <div className="wl-loading" role="status" aria-label="Loading job listings"><div className="wl-skeleton"/><div className="wl-skeleton"/><div className="wl-skeleton"/></div>;
  const copy=status==='auth'?['Sign in to browse live job listings','Explore openings and apply directly with your student account.']:status==='error'?['Could not load the listings','The job server may be starting up. Please try again.']:saved?['No saved roles to display','Bookmark a role to find it here later.']:filtered?['No matching roles','Try another keyword, location or job type.']:['No roles available yet','New listings will appear when recruiters publish them.'];
  const Icon=status==='auth'?BriefcaseBusiness:status==='error'?RefreshCw:saved?Bookmark:Search;
  return <div className="job-empty" role="status"><div className="wl-empty-icon"><Icon size={25} strokeWidth={1.6}/></div><div><h3>{copy[0]}</h3><p>{copy[1]}</p></div>{status==='auth'&&<Link className="jp-primary" to="/login" state={{returnTo:location.pathname+location.search}}>Sign in <ArrowRight size={17}/></Link>}{status==='error'&&<button className="jp-primary" onClick={retry}>Retry connection <RefreshCw size={15}/></button>}</div>;
}
