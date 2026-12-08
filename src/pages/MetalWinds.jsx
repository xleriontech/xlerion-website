import React, { useEffect, useRef, useState } from 'react';

export default function MetalWinds() {
  const [phase, setPhase] = useState('loading');
  const canvasRef = useRef(null);

  useEffect(() => {
    const embedded = typeof window !== 'undefined' && window.self !== window.top;
    const t = setTimeout(() => setPhase('title'), embedded ? 200 : 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (phase !== 'play') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize(); window.addEventListener('resize', resize);

    const keys = {};
    const kd = (e) => { const k=e.key.toLowerCase(); keys[k]=true; if([' ','arrowup','arrowdown','arrowleft','arrowright','z'].includes(k)) e.preventDefault(); };
    const ku = (e) => { keys[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);

    const W=()=>canvas.width, H=()=>canvas.height;
    const g = {
      t:0, score:0, hp:100, over:false, win:false,
      px:0, py:0, cd:0,
      shots:[], enemies:[], eShots:[], parts:[], obstacles:[],
      spawn:0, boss:null, bossSpawned:false, scroll:0,
    };
    g.px = 0; g.py = 0.2;

    const proj = (x,y,z) => {
      const w=W(), h=H();
      const hor = h*0.42;
      const fov = Math.min(w,h)*0.9;
      const zz = Math.max(0.2, z);
      const s = fov / zz;
      return { x: w/2 + x*s, y: hor - y*s, s, hor, w, h };
    };

    const spawnEnemy = () => {
      const x = (Math.random()-0.5)*2.2;
      const y = (Math.random()*0.6)-0.1;
      g.enemies.push({ x,y,z:22+Math.random()*6, vz:-0.12-Math.random()*0.05, hp:2, r:0.22, type: Math.random()<0.25?'zig':'basic', t:0 });
    };
    const spawnObstacle = () => {
      g.obstacles.push({ x:(Math.random()-0.5)*2.8, y:-0.45, z:24, vz:-0.16, w:0.35, h:0.55, hp:3 });
    };
    const spawnBoss = () => { g.boss = { x:0,y:0.2,z:18,vz:-0.02,hp:140,max:140,t:0,dir:1,r:0.8 }; g.bossSpawned=true; };
    const boom = (x,y,z,color,n=12,spd=0.04) => { for(let i=0;i<n;i++){ g.parts.push({x,y,z,vx:(Math.random()-.5)*spd,vy:(Math.random()-.5)*spd,vz:(Math.random()-.5)*spd,life:30+Math.random()*20,color}); } };

    let raf;
    const loop = () => {
      g.t++;
      const w=W(), h=H(), hor=h*0.42;
      // input
      const sp=0.045;
      if(keys['arrowleft']||keys['a']) g.px -= sp;
      if(keys['arrowright']||keys['d']) g.px += sp;
      if(keys['arrowup']||keys['w']) g.py += sp*0.8;
      if(keys['arrowdown']||keys['s']) g.py -= sp*0.8;
      g.px = Math.max(-1.4, Math.min(1.4, g.px));
      g.py = Math.max(-0.35, Math.min(0.9, g.py));
      if(g.cd>0) g.cd--;
      if((keys[' ']||keys['z']||keys['enter']) && g.cd<=0 && !g.over){
        g.cd=7;
        g.shots.push({x:g.px-0.08,y:g.py,z:2.2,vz:0.7});
        g.shots.push({x:g.px+0.08,y:g.py,z:2.2,vz:0.7});
      }

      // spawn
      g.spawn++;
      if(!g.bossSpawned && g.spawn%32===0) spawnEnemy();
      if(!g.bossSpawned && g.spawn%90===0) spawnObstacle();
      if(!g.bossSpawned && g.score>=180) spawnBoss();

      // update
      for(const s of g.shots) s.z += s.vz;
      for(const e of g.enemies){ e.t++; e.z += e.vz; e.x += (e.type==='zig'?Math.sin(e.t*0.06)*0.03:0); if(e.z<6 && Math.random()<0.01) g.eShots.push({x:e.x,y:e.y,z:e.z,vz:-0.35,vx:(g.px-e.x)*0.01,vy:(g.py-e.y)*0.01}); }
      for(const o of g.obstacles) o.z += o.vz;
      for(const s of g.eShots){ s.z += s.vz; s.x += (s.vx||0); s.y += (s.vy||0); }
      for(const p of g.parts){ p.x+=p.vx; p.y+=p.vy; p.z+=p.vz; p.life--; }
      if(g.boss){
        const b=g.boss; b.t++; if(b.z>8) b.z+=b.vz; b.x += b.dir*0.025; if(Math.abs(b.x)>1.1) b.dir*=-1;
        if(b.t%35===0){ for(let i=-2;i<=2;i++) g.eShots.push({x:b.x+i*0.18,y:b.y+(Math.random()-0.5)*0.2,z:b.z-0.5,vz:-0.28,vx:i*0.01,vy:(g.py-b.y)*0.008}); }
      }

      // collisions
      for(const s of g.shots){
        for(const e of g.enemies){ if(Math.abs(s.x-e.x)<e.r && Math.abs(s.y-e.y)<e.r && Math.abs(s.z-e.z)<0.8){ e.hp--; s.z=999; boom(e.x,e.y,e.z,'#d8b4fe',10); if(e.hp<=0){ g.score+=20; boom(e.x,e.y,e.z,'#ffcc66',16); } } }
        for(const o of g.obstacles){ if(Math.abs(s.x-o.x)<o.w && Math.abs(s.y-o.y)<o.h && Math.abs(s.z-o.z)<0.8){ o.hp--; s.z=999; boom(o.x,o.y,o.z,'#9ca3af',6); if(o.hp<=0){ g.score+=10; } } }
        if(g.boss && Math.abs(s.x-g.boss.x)<g.boss.r && Math.abs(s.y-g.boss.y)<0.45 && Math.abs(s.z-g.boss.z)<1.0){ g.boss.hp--; s.z=999; boom(s.x,s.y,g.boss.z,'#fff',3); if(g.boss.hp<=0){ g.score+=500; boom(g.boss.x,g.boss.y,g.boss.z,'#ffd36a',40,0.08); g.boss=null; g.win=true; g.over=true; } }
      }
      for(const s of g.eShots){ if(Math.abs(s.x-g.px)<0.18 && Math.abs(s.y-g.py)<0.18 && s.z<1.2 && s.z>-0.5){ s.z=-999; g.hp-=10; boom(g.px,g.py,1.5,'#ff8a4c',10); } }
      for(const e of g.enemies){ if(Math.abs(e.x-g.px)<0.35 && Math.abs(e.y-g.py)<0.35 && e.z<1.8 && e.z>0.2){ e.hp=0; g.hp-=15; boom(g.px,g.py,1.5,'#ff8a4c',14); } }
      for(const o of g.obstacles){ if(Math.abs(o.x-g.px)<o.w+0.18 && Math.abs(o.y-g.py)<o.h+0.12 && o.z<1.8 && o.z>0.2){ o.hp=0; g.hp-=12; boom(g.px,g.py,1.5,'#ff8a4c',10); } }

      g.shots = g.shots.filter(s=>s.z<40);
      g.enemies = g.enemies.filter(e=>e.z>-2 && e.hp>0);
      g.obstacles = g.obstacles.filter(o=>o.z>-2 && o.hp>0);
      g.eShots = g.eShots.filter(s=>s.z>-2 && s.z<30);
      g.parts = g.parts.filter(p=>p.life>0);
      if(g.hp<=0 && !g.over){ g.over=true; g.win=false; boom(g.px,g.py,1.5,'#ff6b6b',30,0.06); }

      // draw
      ctx.clearRect(0,0,w,h);
      const sky = ctx.createLinearGradient(0,0,0,hor);
      sky.addColorStop(0,'#120a2a'); sky.addColorStop(0.5,'#3a245f'); sky.addColorStop(1,'#a06050');
      ctx.fillStyle=sky; ctx.fillRect(0,0,w,hor);
      // stars/planet
      for(let i=0;i<60;i++){ const sx=(i*97)%w; const sy=(i*53)%(hor*0.8); ctx.fillStyle='rgba(255,255,255,0.6)'; ctx.fillRect(sx,sy,2,2); }
      ctx.fillStyle='#d6a06a'; ctx.beginPath(); ctx.arc(w*0.78,hor*0.45, Math.min(w,h)*0.08,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(0,0,0,0.15)'; ctx.beginPath(); ctx.arc(w*0.8,hor*0.43, Math.min(w,h)*0.075,0,Math.PI*2); ctx.fill();

      // ground (Star Fox style checkerboard)
      const ground = ctx.createLinearGradient(0,hor,0,h);
      ground.addColorStop(0,'#5f7a56'); ground.addColorStop(1,'#9aa86d');
      ctx.fillStyle=ground; ctx.fillRect(0,hor,w,h-hor);
      g.scroll = (g.scroll + 0.22) % 2;
      for(let z=22; z>=1; z-=1){
        const z0 = z - (g.scroll%1);
        const z1 = z0 + 1;
        const pA = proj(-4,-0.45,z0), pB = proj(4,-0.45,z0), pC = proj(4,-0.45,z1), pD = proj(-4,-0.45,z1);
        const shade = Math.floor(z0)%2===0 ? 'rgba(40,70,35,0.22)' : 'rgba(120,150,90,0.10)';
        ctx.fillStyle = shade;
        ctx.beginPath(); ctx.moveTo(pA.x,pA.y); ctx.lineTo(pB.x,pB.y); ctx.lineTo(pC.x,pC.y); ctx.lineTo(pD.x,pD.y); ctx.closePath(); ctx.fill();
        ctx.strokeStyle='rgba(20,40,20,0.25)'; ctx.lineWidth=1;
        ctx.beginPath(); ctx.moveTo(pA.x,pA.y); ctx.lineTo(pB.x,pB.y); ctx.stroke();
      }
      // vertical grid lines
      for(let x=-4;x<=4;x+=1){
        const p1 = proj(x,-0.45,1), p2 = proj(x,-0.45,24);
        ctx.strokeStyle='rgba(20,40,20,0.2)'; ctx.beginPath(); ctx.moveTo(p1.x,p1.y); ctx.lineTo(p2.x,p2.y); ctx.stroke();
      }
      // far mountains
      ctx.fillStyle='#4d5f46';
      ctx.beginPath(); ctx.moveTo(0,hor);
      for(let i=0;i<=14;i++){ const xx=i*w/14; const yy=hor - (20+Math.abs(Math.sin(i*0.7+0.4))*45); ctx.lineTo(xx,yy); }
      ctx.lineTo(w,hor); ctx.closePath(); ctx.fill();

      // draw helpers
      const drawPoly = (pts, fill, stroke) => { ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y); for(let i=1;i<pts.length;i++) ctx.lineTo(pts[i].x,pts[i].y); ctx.closePath(); if(fill){ctx.fillStyle=fill; ctx.fill();} if(stroke){ctx.strokeStyle=stroke; ctx.stroke();} };

      // obstacles
      for(const o of g.obstacles){
        const p = proj(o.x,o.y,o.z);
        const s = p.s*0.35;
        drawPoly([{x:p.x-s,y:p.y+s*1.2},{x:p.x-s*0.8,y:p.y-s},{x:p.x+s*0.8,y:p.y-s},{x:p.x+s,y:p.y+s*1.2}], '#8b8f7a', '#3f3f36');
        ctx.fillStyle='rgba(0,0,0,0.18)'; ctx.fillRect(p.x-s*0.4, p.y-s*0.1, s*0.8, s*0.9);
      }

      // enemies
      for(const e of g.enemies){
        const p=proj(e.x,e.y,e.z); const s=p.s*0.22;
        drawPoly([{x:p.x,y:p.y-s},{x:p.x+s,y:p.y},{x:p.x,y:p.y+s},{x:p.x-s,y:p.y}], e.type==='zig'?'#ff7a6a':'#9f7aea', '#1a1020');
        drawPoly([{x:p.x,y:p.y-s*0.4},{x:p.x+s*0.4,y:p.y},{x:p.x,y:p.y+s*0.4},{x:p.x-s*0.4,y:p.y}], '#e9d5ff');
      }

      // boss
      if(g.boss){
        const b=g.boss; const p=proj(b.x,b.y,b.z); const s=p.s*0.55;
        drawPoly([{x:p.x-s*1.4,y:p.y},{x:p.x-s*0.7,y:p.y-s*0.5},{x:p.x+s*0.7,y:p.y-s*0.5},{x:p.x+s*1.4,y:p.y},{x:p.x+s*0.7,y:p.y+s*0.5},{x:p.x-s*0.7,y:p.y+s*0.5}], '#b91c1c', '#3f0a0a');
        drawPoly([{x:p.x-s*0.3,y:p.y-s*0.2},{x:p.x+s*0.3,y:p.y-s*0.2},{x:p.x+s*0.3,y:p.y+s*0.2},{x:p.x-s*0.3,y:p.y+s*0.2}], '#fecaca');
        ctx.fillStyle='#111'; for(let i=-2;i<=2;i++) ctx.fillRect(p.x+i*s*0.25-s*0.06, p.y-s*0.62, s*0.12, s*0.2);
      }

      // shots
      for(const sShot of g.shots){ const p=proj(sShot.x,sShot.y,sShot.z); ctx.strokeStyle='#8fffff'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(p.x,p.y-p.s*0.08); ctx.stroke(); }
      for(const sShot of g.eShots){ const p=proj(sShot.x,sShot.y,sShot.z); ctx.fillStyle='#ffbf7a'; ctx.beginPath(); ctx.arc(p.x,p.y,Math.max(2,p.s*0.02),0,Math.PI*2); ctx.fill(); }

      // particles
      for(const p of g.parts){ const pr=proj(p.x,p.y,p.z); ctx.globalAlpha=Math.max(0,p.life/40); ctx.fillStyle=p.color; ctx.fillRect(pr.x,pr.y,3,3); ctx.globalAlpha=1; }

      // player ship (behind view, Star Fox-ish)
      const pp = proj(g.px,g.py,1.2);
      const ss = Math.min(w,h)*0.06;
      ctx.save(); ctx.translate(pp.x, pp.y);
      // wings
      drawPoly([{x:-ss*1.8,y:ss*0.2},{x:-ss*0.5,y:-ss*0.1},{x:-ss*0.2,y:ss*0.5}], '#7fb6d8', '#24455f');
      drawPoly([{x:ss*1.8,y:ss*0.2},{x:ss*0.5,y:-ss*0.1},{x:ss*0.2,y:ss*0.5}], '#7fb6d8', '#24455f');
      // body
      drawPoly([{x:0,y:-ss*0.9},{x:ss*0.45,y:ss*0.1},{x:ss*0.2,y:ss*0.8},{x:-ss*0.2,y:ss*0.8},{x:-ss*0.45,y:ss*0.1}], '#b7d9ee', '#2a4e66');
      // cockpit
      drawPoly([{x:0,y:-ss*0.45},{x:ss*0.18,y:ss*0.05},{x:0,y:ss*0.25},{x:-ss*0.18,y:ss*0.05}], '#7ef0ff', '#1d6b7a');
      // engines
      ctx.fillStyle='#ff8a4c'; ctx.fillRect(-ss*0.55, ss*0.25, ss*0.25, ss*0.25); ctx.fillRect(ss*0.3, ss*0.25, ss*0.25, ss*0.25);
      ctx.restore();

      // reticle
      const aim = proj(g.px,g.py,7);
      ctx.strokeStyle='rgba(0,233,250,0.9)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(aim.x,aim.y,18,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(aim.x-28,aim.y); ctx.lineTo(aim.x-10,aim.y); ctx.moveTo(aim.x+10,aim.y); ctx.lineTo(aim.x+28,aim.y);
      ctx.moveTo(aim.x,aim.y-28); ctx.lineTo(aim.x,aim.y-10); ctx.moveTo(aim.x,aim.y+10); ctx.lineTo(aim.x,aim.y+28); ctx.stroke();

      // HUD
      ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.fillRect(16,16,280,84);
      ctx.strokeStyle='rgba(0,233,250,0.35)'; ctx.strokeRect(16,16,280,84);
      ctx.fillStyle='#dff7ff'; ctx.font='14px monospace';
      ctx.fillText('METAL WINDS // CORNERIA DEMO', 28, 38);
      ctx.fillText(`SCORE ${g.score}`, 28, 60);
      ctx.fillText(`SHIELD ${Math.max(0,Math.ceil(g.hp))}%`, 150, 60);
      ctx.fillStyle='#9fd6ff'; ctx.fillText('ARWING-LIKE DEMO / 1 STAGE', 28, 82);
      if(g.boss){
        const bw=Math.min(420,w-40), bx=w/2-bw/2;
        ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.fillRect(bx,18,bw,16);
        ctx.fillStyle='#ef4444'; ctx.fillRect(bx,18,bw*(g.boss.hp/g.boss.max),16);
        ctx.strokeStyle='rgba(255,255,255,0.5)'; ctx.strokeRect(bx,18,bw,16);
        ctx.fillStyle='#fff'; ctx.fillText('BOSS', w/2-16, 31);
      } else if(!g.bossSpawned) {
        ctx.fillStyle='rgba(255,255,255,0.7)'; ctx.font='12px monospace';
        ctx.fillText('Llega a 180 puntos para enfrentar al jefe', 16, h-18);
      }

      if(g.over){
        ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.fillRect(0,0,w,h);
        ctx.textAlign='center';
        ctx.fillStyle=g.win?'#86efac':'#fca5a5'; ctx.font='bold 44px Segoe UI, sans-serif';
        ctx.fillText(g.win?'MISSION COMPLETE':'MISSION FAILED', w/2, h/2-10);
        ctx.fillStyle='#fff'; ctx.font='18px Segoe UI, sans-serif';
        ctx.fillText(`Score ${g.score}  ·  Enter para reiniciar`, w/2, h/2+30);
        ctx.textAlign='start';
        if(keys['enter']){
          g.t=0; g.score=0; g.hp=100; g.over=false; g.win=false; g.shots=[]; g.enemies=[]; g.eShots=[]; g.parts=[]; g.obstacles=[]; g.spawn=0; g.boss=null; g.bossSpawned=false; g.px=0; g.py=0.2;
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  }, [phase]);

  return (
    <div style={{minHeight:'100vh', background:'#050814', color:'#fff', fontFamily:'Segoe UI, sans-serif', overflow:'hidden'}}>
      {phase === 'loading' && (
        <div style={{minHeight:'100vh', display:'grid', placeItems:'center', background:'radial-gradient(circle at 50% 40%, #122033, #050814 70%)'}}>
          <div style={{textAlign:'center'}}>
            <img src="/xlerion-logo-transparent.png" alt="Xlerion" style={{width:140, height:140, objectFit:'contain', filter:'drop-shadow(0 0 24px rgba(0,233,250,.35))', animation:'mwPulse 1.4s ease-in-out infinite'}} />
            <p style={{marginTop:18, letterSpacing:'.35em', fontSize:12, color:'#8fefff', fontFamily:'monospace'}}>CARGANDO METAL WINDS...</p>
            <div style={{width:220, height:4, background:'rgba(255,255,255,.1)', borderRadius:999, margin:'14px auto 0', overflow:'hidden'}}>
              <div style={{width:'60%', height:'100%', background:'linear-gradient(90deg,#00e9fa,#7c3aed)', animation:'mwLoad 1.6s ease forwards'}} />
            </div>
          </div>
          <style>{`@keyframes mwPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.06);opacity:1}} @keyframes mwLoad{from{width:5%}to{width:100%}}`}</style>
        </div>
      )}

      {phase === 'title' && (
        <div style={{minHeight:'100vh', display:'grid', placeItems:'center', background:'radial-gradient(circle at 50% 30%, #2a2458, #050814 72%)', position:'relative'}}>
          <div style={{position:'absolute', inset:0, background:'linear-gradient(transparent 55%, rgba(90,130,70,.25))'}} />
          <div style={{textAlign:'center', padding:24, position:'relative'}}>
            <p style={{fontFamily:'monospace', color:'#8fefff', letterSpacing:'.4em', fontSize:12, marginBottom:10}}>XLERION GAME DEMO · RAIL SHOOTER</p>
            <h1 style={{fontSize:'clamp(42px,8vw,96px)', margin:0, lineHeight:0.95, fontWeight:900, letterSpacing:'.04em', textShadow:'0 8px 30px rgba(0,0,0,.6), 0 0 40px rgba(0,233,250,.18)'}}>
              <span style={{color:'#e8f7ff'}}>METAL</span><br/><span style={{color:'#7dd3fc'}}>WINDS</span>
            </h1>
            <p style={{marginTop:18, color:'rgba(255,255,255,.72)', maxWidth:560}}>Demo inspirado en shooters rail 16-bit (vista detrás de la nave, piso en perspectiva, retícula y jefe final). Un escenario.</p>
            <div style={{display:'flex', gap:12, justifyContent:'center', marginTop:28, flexWrap:'wrap'}}>
              <button onClick={() => setPhase('play')} style={{padding:'14px 26px', borderRadius:10, border:'1px solid #00e9fa', background:'#00e9fa', color:'#041018', fontWeight:800, cursor:'pointer', fontSize:15}}>START MISSION</button>
              <a href="/" style={{padding:'14px 26px', borderRadius:10, border:'1px solid rgba(255,255,255,.25)', color:'#fff', textDecoration:'none', fontWeight:600}}>Volver a Xlerion</a>
            </div>
            <p style={{marginTop:22, fontSize:12, color:'rgba(255,255,255,.45)', fontFamily:'monospace'}}>Flechas/WASD mover · Espacio/Z disparar · Enter reiniciar</p>
          </div>
        </div>
      )}

      {phase === 'play' && (
        <div style={{position:'fixed', inset:0, background:'#000'}}>
          <canvas ref={canvasRef} style={{display:'block', width:'100%', height:'100%'}} />
          <button onClick={() => setPhase('title')} style={{position:'fixed', top:16, right:16, zIndex:5, padding:'8px 12px', background:'rgba(0,0,0,.45)', color:'#fff', border:'1px solid rgba(255,255,255,.2)', borderRadius:8, cursor:'pointer'}}>Salir</button>
        </div>
      )}
    </div>
  );
}
