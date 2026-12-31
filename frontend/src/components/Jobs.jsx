import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Bookmark, Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import Navbar from './shared/Navbar';
import Footer from './shared/Footer';
import Job, { readSaved } from './Job';
import JobFeedState from './JobFeedState';
import useGetAllJobs from '@/hooks/useGetAllJobs';

export function JobDirectory({browse=false}){
  const {allJobs,searchedQuery}=useSelector(s=>s.job);
  const {status,retry}=useGetAllJobs();
  const [params,setParams]=useSearchParams();
  const savedOnly=params.get('saved')==='1';
  const [savedIds,setSavedIds]=useState(readSaved);
  const [query,setQuery]=useState(browse?searchedQuery||'':'');
  const [location,setLocation]=useState(''),[type,setType]=useState(''),[sort,setSort]=useState('latest');
  const [filtersOpen,setFiltersOpen]=useState(false);
  const locations=useMemo(()=>[...new Set(allJobs.map(j=>j.location).filter(Boolean))].sort(),[allJobs]);
  const types=useMemo(()=>[...new Set(allJobs.map(j=>j.jobType).filter(Boolean))].sort(),[allJobs]);
  useEffect(()=>{const update=()=>setSavedIds(readSaved());window.addEventListener('storage',update);return()=>window.removeEventListener('storage',update)},[]);
  function selectSaved(value){
    const next=new URLSearchParams(params);
    if(value)next.set('saved','1');else next.delete('saved');
    setParams(next,{replace:true});
  }
  const filtered=useMemo(()=>{
    const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const matches=allJobs.filter(j=>{
      const haystack=[j.title,j.description,j.location,j.company?.name,j.jobType,Array.isArray(j.requirements)?j.requirements.join(' '):j.requirements].join(' ').toLowerCase();
      return terms.every(term=>haystack.includes(term))&&(!location||j.location===location)&&(!type||j.jobType===type)&&(!savedOnly||savedIds.includes(j._id));
    });
    return matches.sort((a,b)=>{
      if(sort==='salary')return (Number(b.salary)||0)-(Number(a.salary)||0);
      const diff=(new Date(b.createdAt||0)-new Date(a.createdAt||0));
      return sort==='oldest'?-diff:diff;
    });
  },[allJobs,query,location,type,savedOnly,savedIds,sort]);
  function clear(){setQuery('');setLocation('');setType('');setSort('latest')}
  const hasFilters=!!(query||location||type);
  return <><Navbar/><main className="shell directory wl-directory">
    <div className="directory-heading"><h1>{savedOnly?'Saved roles.':'Find your next role.'}</h1><p>Search by job title, company, skill or location.</p></div>
    <div className="wl-directory-search">
      <Search size={21}/><input type="search" aria-label="Search jobs" placeholder="Search jobs, companies or skills" value={query} onChange={e=>setQuery(e.target.value)}/>
      {query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={18}/></button>}
    </div>
    <div className="wl-directory-nav">
      <div className="wl-directory-tabs" role="group" aria-label="Job collection">
        <button className={!savedOnly?'active':''} aria-pressed={!savedOnly} onClick={()=>selectSaved(false)}>All roles</button>
        <button className={savedOnly?'active':''} aria-pressed={savedOnly} onClick={()=>selectSaved(true)}><Bookmark size={15}/> Saved <span>{savedIds.length}</span></button>
      </div>
      <button className="wl-mobile-filter" aria-expanded={filtersOpen} onClick={()=>setFiltersOpen(v=>!v)}><SlidersHorizontal size={16}/> Filters</button>
    </div>
    <div className="wl-directory-layout">
      <aside className={'wl-filters '+(filtersOpen?'is-open':'')}>
        <div className="wl-filter-heading"><h2>Filters</h2><button onClick={clear}>Reset</button></div>
        <label>Location<select aria-label="Location" value={location} onChange={e=>setLocation(e.target.value)}><option value="">All locations</option>{locations.map(l=><option key={l}>{l}</option>)}</select></label>
        <label>Job type<select aria-label="Job type" value={type} onChange={e=>setType(e.target.value)}><option value="">All types</option>{types.map(t=><option key={t}>{t}</option>)}</select></label>
      </aside>
      <section className="wl-results" aria-label="Job results">
        <div className="wl-results-heading"><p>{status==='ready'?filtered.length+' '+(filtered.length===1?'role':'roles'):savedOnly?'Your shortlist':'Open positions'}</p>
          <label>Sort <select aria-label="Sort jobs" value={sort} onChange={e=>setSort(e.target.value)}><option value="latest">Newest first</option><option value="oldest">Oldest first</option><option value="salary">Highest salary</option></select></label>
        </div>
        {status==='ready'&&filtered.length?<div className="job-grid">{filtered.map(job=><Job key={job._id} job={job} onSavedChange={setSavedIds}/>)}</div>:<JobFeedState status={status} retry={retry} filtered={hasFilters} saved={savedOnly}/>}
      </section>
    </div>
  </main><Footer/></>;
}
export default function Jobs(){return <JobDirectory/>}
