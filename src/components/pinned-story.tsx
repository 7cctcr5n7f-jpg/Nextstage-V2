"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const scenes = [
  { n:"01", title:"Too many people to coordinate.", copy:"Websites. Email. Branding. Business tools. Different suppliers, different conversations, no single owner.", label:"THE PROBLEM" },
  { n:"02", title:"The pieces should work together.", copy:"A clear plan connects your brand, digital presence and essential systems, without making you manage every moving part.", label:"THE NEXTSTAGE APPROACH" },
  { n:"03", title:"One partner. Room to grow.", copy:"Start with what you need today. Add the right expertise as your business evolves.", label:"WHAT COMES NEXT" },
];

export function PinnedStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const op0 = useTransform(scrollYProgress,[0,.12,.29,.38],[1,1,0,0]);
  const op1 = useTransform(scrollYProgress,[.27,.39,.61,.72],[0,0,1,0]);
  const op2 = useTransform(scrollYProgress,[.61,.73,.9,1],[0,0,1,1]);
  const y0 = useTransform(scrollYProgress,[0,.3],[0,-65]);
  const y1 = useTransform(scrollYProgress,[.28,.72],[70,0]);
  const y2 = useTransform(scrollYProgress,[.62,1],[70,0]);
  const opacity = [op0,op1,op2];
  const y = [y0,y1,y2];
  return <section ref={ref} className="pinned-story" aria-label="The NextStage difference">
    <div className="pinned-story-stage">
      <div className="container pinned-story-inner">
        <div className="pinned-story-heading">
          <div className="eyebrow">A simpler way forward</div>
          <h2>Starting a business shouldn't feel like starting ten different projects.</h2>
          <div className="pinned-progress"><motion.i style={{scaleX:scrollYProgress,transformOrigin:"left"}}/></div>
          <span className="pinned-hint">SCROLL TO EXPLORE <b>↓</b></span>
        </div>
        <div className="pinned-story-panels">
          {scenes.map((scene,i)=><motion.article key={scene.n} className={"pinned-scene pinned-scene-"+i} style={reduce?{opacity:1}:{opacity:opacity[i],y:y[i]}}>
            <span className="pinned-scene-number">{scene.n}</span>
            <small>{scene.label}</small>
            <h3>{scene.title}</h3>
            <p>{scene.copy}</p>
            {i===0?<div className="scene-orbit"><i/><i/><i/></div>:i===1?<div className="scene-connection"><span>BRAND</span><b>+</b><span>WEBSITE</span><b>+</b><span>SYSTEMS</span></div>:<div className="scene-growth"><i/><i/><i/><i/><i/><b>GROWTH</b></div>}
          </motion.article>)}
        </div>
      </div>
    </div>
  </section>;
}
