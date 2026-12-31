import { useState } from 'react';
import { ArrowRight, Code2, Braces, ChartNoAxesCombined, Palette, Layers3 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

const cats=[
  {name:'Frontend development',query:'Frontend',icon:Code2,description:'Build interfaces and experiences for the web.',skills:['React','TypeScript','UI engineering'],color:'#e6b984'},
  {name:'Backend development',query:'Backend',icon:Braces,description:'Build reliable APIs, services and infrastructure.',skills:['Node.js','Python','Databases'],color:'#b4cbb6'},
  {name:'Data science',query:'Data Science',icon:ChartNoAxesCombined,description:'Extract useful insights from data and build predictive models.',skills:['Machine learning','Python','Analytics'],color:'#aec8e1'},
  {name:'Visual design',query:'Design',icon:Palette,description:'Design clear, expressive and useful digital products.',skills:['Product design','UX','Graphic design'],color:'#e1b0a5'},
  {name:'Full-stack development',query:'Full Stack',icon:Layers3,description:'Develop products across the frontend and backend.',skills:['React','APIs','Databases'],color:'#c2b9e4'},
];

export default function CategoryCarousel(){
  const dispatch=useDispatch(),navigate=useNavigate();
  const [selected,setSelected]=useState(0);
  const reduce=useReducedMotion();
  const cat=cats[selected],Icon=cat.icon;
  function search(q){dispatch(setSearchedQuery(q));navigate('/browse')}
  return <section id="career-fields" className="shell wl-fields">
    <div className="wl-section-title"><h2>Explore your discipline.</h2><p>Find the work that matches your interests and experience.</p></div>
    <div className="wl-fields-layout">
      <div className="wl-field-list" role="group" aria-label="Career disciplines">
        {cats.map((item,i)=><button key={item.name} type="button" className={i===selected?'active':''} aria-pressed={i===selected} onClick={()=>setSelected(i)}><item.icon size={19} strokeWidth={1.6}/><span>{item.name}</span><ArrowRight size={17}/></button>)}
      </div>
      <div className="wl-field-stage" style={{'--field-color':cat.color}}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={cat.name} className="wl-field-content" initial={reduce?false:{opacity:0,x:12}} animate={{opacity:1,x:0}} exit={reduce?{opacity:0}:{opacity:0,x:-10}} transition={{duration:.22}}>
            <div className="wl-field-illustration" aria-hidden="true">
              <div className="wl-diagram-rings"><i/><i/><i/><i/></div><div className="wl-diagram-node"><Icon size={51} strokeWidth={1.25}/></div><span className="wl-diagram-point point-one"/><span className="wl-diagram-point point-two"/><span className="wl-diagram-point point-three"/>
            </div>
            <div className="wl-field-copy"><h3>{cat.name}</h3><p>{cat.description}</p><div className="wl-skill-list">{cat.skills.map(skill=><button key={skill} onClick={()=>search(skill)}>{skill} <ArrowRight size={12}/></button>)}</div><button className="jp-primary" onClick={()=>search(cat.query)}>Explore roles <ArrowRight size={16}/></button></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </section>;
}
