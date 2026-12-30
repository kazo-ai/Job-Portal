import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Search, SlidersHorizontal } from 'lucide-react';
import Navbar from './shared/Navbar';
import Job from './Job';
import JobFeedState from './JobFeedState';
import useGetAllJobs from '@/hooks/useGetAllJobs';
export function JobDirectory({browse=false}){
  const {allJobs,searchedQuery}=useSelector(s=>s.job);
  const {status,retry}=useGetAllJobs();
  const [query,setQuery]=useState(browse?searchedQuery:'');
  const [location,setLocation]=useState(''),[type,setType]=useState('');
  const locations=useMemo(()=>[...new Set(allJobs.map(j=>j.location).filter(Boolean))].sort(),[allJobs]);
  const types=useMemo(()=>[...new Set(allJobs.map(j=>j.jobType).filter(Boolean))].sort(),[allJobs]);
  const filtered=useMemo(()=>allJobs.filter(j=>[j.title,j.description,j.location,j.company?.name,j.jobType,(j.requirements||[]).join?.(' ')].some(v=>String(v||'').toLowerCase().includes(query.trim().toLowerCase()))&&(!location||j.location===location)&&(!type||j.jobType===type)),[allJobs,query,location,type]);
  return <><Navbar/><main className="shell directory"><div className="directory-heading"><p className="overline">JOB DIRECTORY</p><h1>{browse?'Search opportunities.':'Explore open roles.'}</h1><p>Search by title, skills, company or location.</p></div>
    <div className="directory-toolbar"><div className="directory-search"><Search size={20}/><input type="search" aria-label="Search jobs" placeholder="Search jobs" value={query} onChange={e=>setQuery(e.target.value)}/></div><label><SlidersHorizontal size={16}/><select aria-label="Location" value={location} onChange={e=>setLocation(e.target.value)}><option value="">All locations</option>{locations.map(l=><option key={l}>{l}</option>)}</select></label><label><select aria-label="Job type" value={type} onChange={e=>setType(e.target.value)}><option value="">All job types</option>{types.map(t=><option key={t}>{t}</option>)}</select></label><button className="text-link" onClick={()=>{setQuery('');setLocation('');setType('')}}>Clear filters</button></div>
    {status==='ready'&&<p className="result-count">{filtered.length} {filtered.length===1?'opportunity':'opportunities'}{query&&` for “${query}”`}</p>}
    {status==='ready'&&filtered.length?<div className="job-grid">{filtered.map(job=><Job key={job._id} job={job}/>)}</div>:<JobFeedState status={status} retry={retry} filtered={!!(query||location||type)}/>}
  </main></>
}
export default function Jobs(){return <JobDirectory/>}
