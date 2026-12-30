import { ArrowUpRight, Code2, Braces, ChartNoAxesCombined, Palette, Layers3 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
const cats=[['Frontend Developer',Code2,'Interfaces & experiences'],['Backend Developer',Braces,'APIs & infrastructure'],['Data Science',ChartNoAxesCombined,'Data, ML & analytics'],['Graphic Designer',Palette,'Visual design & creativity'],['FullStack Developer',Layers3,'End-to-end development']];
export default function CategoryCarousel(){
  const dispatch=useDispatch(),navigate=useNavigate();
  return <section id="career-fields" className="shell category-section cyber-section"><div className="section-heading"><div><p className="overline">SPECIALTIES / 5 FIELDS</p><h2>Choose your <span>track.</span></h2></div><p>Search by the type of work you want to do.</p></div>
  <div className="category-grid">{cats.map(([name,Icon,description],i)=><button className="category-item" style={{'--order':i}} key={name} onClick={()=>{dispatch(setSearchedQuery(name));navigate('/browse')}}><span className="category-icon"><Icon size={26}/></span><ArrowUpRight className="category-arrow" size={19}/><strong>{name}</strong><small>{description}</small><span className="tile-bottom" aria-hidden="true"><i/><i/><i/></span></button>)}</div></section>
}
