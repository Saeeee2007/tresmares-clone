import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { teamMembers } from "./TeamData";
import "./TeamAndFooter.scss";

const positions = [[13.4, 50], [37.1, 50], [60.9, 50], [84.6, 50]];
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const TeamAndFooter = () => {
  const stageRef = useRef(null);
  const cursorRef = useRef(null);
  const memberRefs = useRef([]);
  const progressRef = useRef(0);
  const gestureRef = useRef({ active: false, startX: 0, startProgress: 0, moved: false });
  const renderComposition = useCallback((progress) => {
    progressRef.current = progress;
    memberRefs.current.forEach((node, index) => {
      if (!node) return;
      const group = Math.floor(index / 4);
      const [baseX, baseY] = positions[index % 4];
      const x = baseX + group * 95 - progress * 95;
      gsap.set(node, { left: `${x}%`, top: `${baseY}%`, xPercent: -50, yPercent: -50, opacity: x > -14 && x < 100 ? 1 : 0 });
    });
  }, []);
  useEffect(() => { const resize = () => renderComposition(progressRef.current); renderComposition(0); window.addEventListener("resize", resize); return () => window.removeEventListener("resize", resize); }, [renderComposition]);
  const moveCursor = (event) => { const bounds = stageRef.current?.getBoundingClientRect(); if (!bounds || !cursorRef.current || event.pointerType === "touch") return; gsap.to(cursorRef.current, { x: event.clientX - bounds.left, y: event.clientY - bounds.top, duration: .22, ease: "power3.out", overwrite: true }); };
  const startDrag = (event) => { moveCursor(event); gestureRef.current = { active: true, startX: event.clientX, startProgress: progressRef.current, moved: false }; stageRef.current?.setPointerCapture?.(event.pointerId); gsap.to(cursorRef.current, { scale: .92, duration: .15, overwrite: true }); };
  const drag = (event) => { moveCursor(event); const gesture = gestureRef.current; if (!gesture.active) return; const distance = event.clientX - gesture.startX; if (Math.abs(distance) > 6) gesture.moved = true; renderComposition(clamp(gesture.startProgress - distance / window.innerWidth)); };
  const stopDrag = () => { gestureRef.current.active = false; gsap.to(cursorRef.current, { scale: 1, duration: .2, overwrite: true }); };
  const preventDraggedClick = (event) => { if (!gestureRef.current.moved) return; event.preventDefault(); gestureRef.current.moved = false; };
  return <section className="team-and-footer" id="team" aria-labelledby="team-title"><i className="team-and-footer__dot" aria-hidden="true" /><h2 id="team-title">We are a team of more than 60<br />professionals with extensive experience<br />in private equity and investment in<br />SMEs.</h2><div className="team-and-footer__people" ref={stageRef} onPointerEnter={moveCursor} onPointerMove={drag} onPointerDown={startDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} onPointerLeave={stopDrag}>{teamMembers.map((member, index) => <article className="team-and-footer__person" ref={(node) => { memberRefs.current[index] = node; }} key={member.name}>{member.linkedin ? <a href={member.linkedin} target="_blank" rel="noopener noreferrer" onClick={preventDraggedClick}><img src={member.image} alt={member.name} /></a> : <img src={member.image} alt={member.name} />}<div className="team-and-footer__member-copy"><h3>{member.name}</h3><p>{member.position}</p></div></article>)}<div className="team-and-footer__drag" ref={cursorRef} aria-hidden="true">DRAG</div></div></section>;
};

export default TeamAndFooter;
