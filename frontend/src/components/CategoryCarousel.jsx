import { ArrowUpRight, Code2, Braces, ChartNoAxesCombined, Palette, Layers3 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
const cats=[['Frontend Developer',Code2],['Backend Developer',Braces],['Data Science',ChartNoAxesCombined],['Graphic Designer',Palette],['FullStack Developer',Layers3]];
export default function CategoryCarousel(){
  const dispatch=useDispatch(),navigate=useNavigate();
  return <section className="shell category-section"><div className="section-heading"><div><p className="overline">EXPLORE ROLES</p><h2>What interests you?</h2></div><p>Start with a field you know, or discover something new.</p></div>
  <div className="category-grid">{cats.map(([name,Icon])=><button className="category-item" key={name} onClick={()=>{dispatch(setSearchedQuery(name));navigate('/browse')}}><span className="category-icon"><Icon size={23}/></span><span>{name}</span><ArrowUpRight className="category-arrow" size={16}/></button>)}</div></section>
}
