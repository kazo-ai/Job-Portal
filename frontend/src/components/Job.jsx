import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, MapPin, BriefcaseBusiness } from 'lucide-react';
export function readSaved(){try{const ids=JSON.parse(localStorage.getItem('jp-saved-ids')||'[]');return Array.isArray(ids)?ids:[]}catch{return []}}
export default function Job({job,onSavedChange}){
  const [saved,setSaved]=useState(()=>readSaved().includes(job?._id));
  const title=job?.title||'Job opening',company=job?.company?.name||'Company';
  const days=Math.floor((Date.now()-new Date(job?.createdAt).getTime())/86400000);
  function toggle(){const list=readSaved().filter(id=>id!==job._id);if(!saved)list.push(job._id);try{localStorage.setItem('jp-saved-ids',JSON.stringify(list))}catch{/* storage unavailable */}setSaved(!saved);onSavedChange?.(list)}
  return <article className="job-card"><div className="job-card-top"><span className="company-monogram">{job?.company?.logo?<img src={job.company.logo} alt="" loading="lazy"/>:company.slice(0,2).toUpperCase()}</span><div><b>{company}</b><span>{Number.isFinite(days)?days<=0?'Today':days+' days ago':'Posted role'}</span></div><button type="button" className={'bookmark '+(saved?'saved':'')} onClick={toggle} aria-pressed={saved} aria-label={saved?'Remove saved job':'Save job'}><Bookmark size={19} fill={saved?'currentColor':'none'}/></button></div>
  <h3><Link to={`/description/${job._id}`}>{title}</Link></h3><div className="job-location"><MapPin size={15}/>{job?.location||'Location not specified'}</div><p className="job-description">{job?.description||'View the job details to learn more.'}</p><div className="job-tags">{job?.jobType&&<span><BriefcaseBusiness size={14}/>{job.jobType}</span>}{job?.position!=null&&<span>{job.position} {job.position===1?'position':'positions'}</span>}</div><div className="job-card-bottom"><strong>{job?.salary!=null?`₹${job.salary} LPA`:'Salary not listed'}</strong><Link to={`/description/${job._id}`}>View role <ArrowUpRight size={15}/></Link></div></article>
}
