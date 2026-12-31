import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Job from './Job';
import JobFeedState from './JobFeedState';
import useGetAllJobs from '@/hooks/useGetAllJobs';
export default function LatestJobs(){
  const {allJobs}=useSelector(s=>s.job);
  const {status,retry}=useGetAllJobs();
  return <section className="shell latest-section" id="latest-jobs">
    <div className="wl-section-title"><h2>Latest opportunities.</h2><Link className="text-link" to="/jobs">View all jobs <ArrowRight size={17}/></Link></div>
    {status==='ready'&&allJobs.length>0?<div className="job-grid">{allJobs.slice(0,6).map(job=><Job key={job._id} job={job}/>)}</div>:<JobFeedState status={status} retry={retry}/>}
  </section>;
}
