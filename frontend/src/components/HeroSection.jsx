import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, Code2, Database, ChartNoAxesCombined, Layers3 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { setSearchedQuery } from '@/redux/jobSlice';

const fields = [
  { label: 'Engineering', query: 'Developer', icon: Code2, caption: 'Software, frontend & backend' },
  { label: 'Data & AI', query: 'Data Science', icon: ChartNoAxesCombined, caption: 'Machine learning & analytics' },
  { label: 'Infrastructure', query: 'Backend', icon: Database, caption: 'APIs, systems & platforms' },
  { label: 'Internships', query: 'Internship', icon: Layers3, caption: 'Early-career opportunities' },
];

export default function HeroSection() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const field = fields[active];
  const Icon = field.icon;

  function search(term) {
    dispatch(setSearchedQuery(term.trim()));
    navigate('/browse');
  }

  return (
    <section className="wl-hero shell" aria-labelledby="role-finder-title">
      <motion.div className="wl-hero-copy" initial={reduce ? false : {opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:[.23,1,.32,1]}}>
        <div className="wl-kicker"><span className="wl-signal" /> Careers & recruitment</div>
        <h1 id="role-finder-title">Find work<br/>worth doing<span>.</span></h1>
        <p>Discover roles that suit your skills. Keep your applications and career in one place.</p>
        <form role="search" className="wl-search" onSubmit={event => {event.preventDefault(); search(query);}}>
          <Search size={21} aria-hidden="true" />
          <input type="search" aria-label="Job title, skill or company" placeholder="Job title, skill or company" value={query} onChange={event => setQuery(event.target.value)} />
          <Button type="submit">Search <ArrowRight size={17}/></Button>
        </form>
        <div className="wl-quick" aria-label="Suggested searches">
          <span>Try</span>
          {['Frontend','Data science','Internship'].map(term => <button type="button" key={term} onClick={() => search(term)}>{term}<ArrowUpRight size={12}/></button>)}
        </div>
        <Link to="/jobs" className="wl-all-link">Explore the job directory <ArrowRight size={15}/></Link>
      </motion.div>
      <div className="wl-hero-stage">
        <div className="wl-image-frame">
          <img className="wl-hero-art" alt="" src={import.meta.env.BASE_URL + 'workline-index.jpg'} fetchPriority="high"/>
          <div className="wl-stage-caption" aria-hidden="true"><span>ROLE INDEX</span></div>
          <div className="wl-scan" aria-hidden="true"/>
        </div>
        <div className="wl-index">
          <div className="wl-index-tabs" role="group" aria-label="Choose a career field">
            {fields.map((item,index) => <button type="button" key={item.label} aria-pressed={index===active} onClick={()=>setActive(index)}>{item.label}</button>)}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div className="wl-index-result" key={field.label} initial={reduce?false:{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={reduce?{opacity:0}:{opacity:0,y:-5}} transition={{duration:.18}}>
              <div className="wl-index-icon"><Icon size={25} strokeWidth={1.6}/></div>
              <div><strong>{field.label}</strong><small>{field.caption}</small></div>
              <Button className="wl-index-button" variant="ghost" aria-label={'Search '+field.label} onClick={()=>search(field.query)}><ArrowUpRight size={22}/></Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
