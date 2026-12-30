import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, MapPin, BriefcaseBusiness } from 'lucide-react';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { setSingleJob } from '@/redux/jobSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import Navbar from './shared/Navbar';
import JobFeedState from './JobFeedState';
export default function JobDescription(){
  const {id}=useParams(),dispatch=useDispatch();
  const user=useSelector(s=>s.auth.user);
  const [job,setJob]=useState(null),[status,setStatus]=useState('loading'),[retry,setRetry]=useState(0),[applying,setApplying]=useState(false);
  const applied=job?.applications?.some(a=>(a.applicant?._id||a.applicant)===user?._id);
  useEffect(()=>{
    if(!user?._id){setStatus('auth');return}
    let active=true;const controller=new AbortController();setJob(null);setStatus('loading');
    axios.get(`${JOB_API_END_POINT}/get/${encodeURIComponent(id)}`,{withCredentials:true,signal:controller.signal,timeout:30000})
      .then(res=>{if(!active)return;if(res.data.success&&res.data.job){setJob(res.data.job);dispatch(setSingleJob(res.data.job));setStatus('ready')}else setStatus('error')})
      .catch(err=>{if(active)setStatus(err.response?.status===401?'auth':'error')});
    return()=>{active=false;controller.abort()};
  },[id,user?._id,retry,dispatch]);
  async function apply(){if(!user||applied||applying||user.role!=='student')return;setApplying(true);try{const res=await axios.get(`${APPLICATION_API_END_POINT}/apply/${encodeURIComponent(id)}`,{withCredentials:true});if(res.data.success){const updated={...job,applications:[...(job.applications||[]),{applicant:user._id}]};setJob(updated);dispatch(setSingleJob(updated));toast.success(res.data.message||'Application submitted')}}catch(e){toast.error(e.response?.data?.message||'Could not submit your application. Try again.')}finally{setApplying(false)}}
  return <><Navbar/><main className="shell directory"><Link to="/jobs" className="text-link"><ArrowLeft size={16}/> All jobs</Link>
    {status==='ready'&&job?<div className="detail-layout"><section className="detail-main"><p className="overline">JOB DETAILS</p><h1>{job.title}</h1><div className="job-location"><MapPin size={16}/>{job.location||'Not specified'}</div><div className="job-tags"><span><BriefcaseBusiness size={14}/>{job.jobType||'Job'}</span>{job.position!=null&&<span>{job.position} positions</span>}</div><h2>About the role</h2><p className="detail-description">{job.description}</p><h2>Requirements</h2>{Array.isArray(job.requirements)?<ul>{job.requirements.map((r,i)=><li key={i}>{r}</li>)}</ul>:<p>{job.requirements||'Not specified'}</p>}</section><aside className="detail-aside"><h2>Role overview</h2><dl><dt>Salary</dt><dd>{job.salary!=null?`₹${job.salary} LPA`:'Not listed'}</dd><dt>Experience</dt><dd>{job.experienceLevel??'Not listed'}</dd><dt>Applicants</dt><dd>{job.applications?.length??0}</dd><dt>Posted</dt><dd>{job.createdAt?new Date(job.createdAt).toLocaleDateString():'Not listed'}</dd></dl>{user?.role==='student'?<button className="jp-primary" disabled={applied||applying} onClick={apply}>{applied?'Already applied':applying?'Submitting…':'Apply now'} <ArrowUpRight size={16}/></button>:<p className="job-location">Applications are available to student accounts.</p>}</aside></div>:<div className="mt-6"><JobFeedState status={status} retry={()=>setRetry(v=>v+1)}/></div>}
  </main></>;
}
