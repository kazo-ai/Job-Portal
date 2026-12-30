import { Link } from 'react-router-dom';
import { BriefcaseBusiness, RefreshCw, Search } from 'lucide-react';
export default function JobFeedState({status,retry,filtered=false}){
  const copy=status==='auth'?['Sign in to see live opportunities','Your account lets you browse actual roles and submit applications.']:status==='loading'?['Loading opportunities','Fetching the latest listings from the job server.']:status==='error'?['Could not load the listings','The job server may be starting up. Please try again.']:filtered?['No matching roles','Try another keyword, location or job type.']:['No roles available yet','New job listings will appear here when recruiters publish them.'];
  return <div className="job-empty" role="status"><span className="category-icon">{status==='loading'?<RefreshCw className="loading-icon"/>:filtered?<Search/>:<BriefcaseBusiness/>}</span><h3>{copy[0]}</h3><p>{copy[1]}</p>{status==='auth'&&<Link className="jp-primary" to="/login">Log in to continue</Link>}{status==='error'&&<button className="jp-primary" onClick={retry}>Retry connection</button>}</div>;
}
