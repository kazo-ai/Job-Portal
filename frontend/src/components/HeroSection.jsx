import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { setSearchedQuery } from '@/redux/jobSlice';
import './searchLanding.css';

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function search(term) {
    dispatch(setSearchedQuery(term.trim()));
    navigate('/browse');
  }

  return (
    <section className="shell role-finder" aria-labelledby="role-finder-title">
      <div className="finder-copy">
        <h1 id="role-finder-title">Find your <br/>next role<span>.</span></h1>
        <form role="search" onSubmit={event => { event.preventDefault(); search(query); }}>
          <Search size={19} aria-hidden="true"/>
          <input type="search" aria-label="Job title, skill or company" placeholder="Job title, skill or company" value={query} onChange={event => setQuery(event.target.value)}/>
          <Button type="submit">Search <ArrowRight size={16}/></Button>
        </form>
        <div className="finder-examples" aria-label="Suggested searches">
          {['Frontend', 'Data science', 'Internship'].map(term => (
            <Button variant="ghost" key={term} onClick={() => search(term)}>{term}</Button>
          ))}
        </div>
      </div>
      <img className="finder-art" alt="" src={import.meta.env.BASE_URL + 'career-scarlet.jpg'} fetchPriority="high"/>
    </section>
  );
}
