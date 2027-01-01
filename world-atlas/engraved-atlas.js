/* Original expedition-map ink system. No game assets or source artwork used. */
(() => {
  'use strict';
  const ink='#534b43', sea='#b9ccca', landColor='#e9dfc6', deep='#786b59', rust='#9f4f3d', cream='#f7efdc';
  const TAU=Math.PI*2;
  const rand=(n)=>{const a=Math.sin(n*127.1+311.7)*43758.5453;return a-Math.floor(a)};
  function path(g,points,close=false){g.beginPath();points.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));if(close)g.closePath()}
  function line(g,points,color=ink,width=.7){path(g,points);g.strokeStyle=color;g.lineWidth=width;g.stroke()}
  function shape(g,points,color,stroke=ink,width=.7){path(g,points,true);g.fillStyle=color;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
  function oval(g,x,y,rx,ry,fill=null,stroke=ink,width=.7){g.beginPath();g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}}
  // Engraving motifs deliberately differ by material: grooves, stone joints, window grids, contour strokes.
  function bands(g,x,y,w,h,style='diamond',col=deep){
    g.save();g.strokeStyle=col;g.lineWidth=.55;
    line(g,[[x,y],[x+w,y]],col,.7);line(g,[[x,y+h],[x+w,y+h]],col,.7);
    const step=h*1.35;
    for(let i=0;i<Math.floor(w/step);i++){
      const a=x+i*step;
      if(style==='diamond'){path(g,[[a,y+h*.5],[a+step*.5,y+1],[a+step,y+h*.5],[a+step*.5,y+h-1]],true);g.stroke();oval(g,a+step*.5,y+h*.5,.8,.8,col,null)}
      else if(style==='step'){line(g,[[a,y+h],[a,y+h*.53],[a+step*.3,y+h*.53],[a+step*.3,y+1],[a+step*.7,y+1],[a+step*.7,y+h*.53],[a+step,y+h*.53]],col,.55)}
      else{line(g,[[a,y],[a+step*.5,y+h],[a+step,y]],col,.55)}
    }g.restore();
  }
  function hatch(g,poly,spacing=5,col='#594b423e',width=.55,slant=.55){
    g.save();path(g,poly,true);g.clip();const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);g.strokeStyle=col;g.lineWidth=width;g.beginPath();for(let x=x0-(y1-y0)*Math.abs(slant)-spacing;x<x1+(y1-y0)*Math.abs(slant);x+=spacing){g.moveTo(x,y0);g.lineTo(x+(y1-y0)*slant,y1)}g.stroke();g.restore();
  }
  function mountain(g,x,y,r,h,fill='#c9beab',shadow='#a6a4a0',snow=false){
    const outline=[[x-r,y],[x-r*.66,y-h*.28],[x-r*.37,y-h*.40],[x-r*.05,y-h],[x+r*.23,y-h*.60],[x+r*.35,y-h*.55],[x+r,y]];
    shape(g,outline,fill,ink,.75);const flank=[[x-r*.05,y-h],[x+r*.23,y-h*.60],[x+r*.35,y-h*.55],[x+r,y],[x+r*.12,y],[x+r*.14,y-h*.25],[x-r*.09,y-h*.51]];
    shape(g,flank,shadow,null);hatch(g,flank,3.8,'#685c4d69',.48,.65);
    line(g,[[x-r*.05,y-h],[x-r*.09,y-h*.51],[x+r*.14,y-h*.25],[x+r*.12,y]],ink,.78);
    for(let i=0;i<7;i++){const f=i/7,xx=x-r*.12-f*r*.63,yy=y-h*(.53-f*.45);line(g,[[xx,yy],[xx-r*.11,yy+h*.12],[xx-r*.14,yy+h*.14],[xx-r*.20,Math.min(y,yy+h*.25)]],deep,.48)}g.save();path(g,outline,true);g.clip();for(let i=0;i<8;i++){const f=i/8,xx=x-r*.8+f*r*1.7,yy=y-h*.06-rand(i+Math.round(x))*h*.15;line(g,[[xx,yy],[xx+2.6,yy-1.6],[xx+4.4,yy-1.2]],'#675e517c',.48)}g.restore()
    if(snow)shape(g,[[x-r*.05,y-h],[x+r*.23,y-h*.6],[x+r*.35,y-h*.55],[x+r*.11,y-h*.57],[x+r*.03,y-h*.43],[x-r*.13,y-h*.65],[x-r*.32,y-h*.47]],'#f6eedb',ink,.55);
  }
  function pine(g,x,y,h){line(g,[[x,y],[x,y-h]],ink,.65);for(let i=0;i<4;i++){let yy=y-h+i*h*.21,r=h*(.12+i*.048);shape(g,[[x,yy],[x-r,yy+h*.35],[x,yy+h*.27],[x+r,yy+h*.35]],i%2?'#8f9b87':'#a6ab8e',ink,.48);line(g,[[x-r*.65,yy+h*.27],[x,yy+h*.15]],deep,.4);line(g,[[x,yy+h*.15],[x+r*.65,yy+h*.28]],deep,.4);for(let n=0;n<3;n++){const q=(n+1)/4;line(g,[[x-r*q,yy+h*.23+q*h*.04],[x-r*q+r*.16,yy+h*.20+q*h*.03]],'#5a62517d',.38)}}}
  const relief=[[-151,62,-134,55,5],[-129,53,-112,36,8],[-76,-8,-69,-49,12],[-8,31,9,35,3],[4,44,15,47,5],[6,61,24,69,6],[20,42,29,44,3],[44,41,50,43,3],[68,33,96,29,9],[96,50,109,55,5],[141,-18,151,-33,6],[166,-44,174,-39,4],[33,-13,36,-4,4],[135,36,142,42,3]];
  function map(g,{w,h,s,center,land,lakes,borders,highlights,visaPaths,visa,visaColor,selected,proj,screen,zoom}){
    const ox=w/2-center[0]*s,oy=h/2-center[1]*s;
    g.fillStyle=sea;g.fillRect(0,0,w,h);
    // Fine engraved water ripples sit in geographic map space, outside all land.
    g.save();g.translate(ox,oy);g.scale(s,s);const water=new Path2D();water.rect((-ox-2)/s,(-oy-2)/s,(w+4)/s,(h+4)/s);water.addPath(land);g.clip(water,'evenodd');g.setTransform(g.getTransform().a/s,0,0,g.getTransform().d/s,0,0);
    g.strokeStyle='#657e7c56';g.lineWidth=.58;g.beginPath();
    const step=22;for(let j=-1;j<Math.ceil(h/step)+1;j++)for(let i=-1;i<Math.ceil(w/step)+1;i++){const hash=i*21+j*79,xx=i*step+((j&1)*10)+rand(hash)*5,yy=j*step+rand(hash+3)*11,ww=4+rand(hash+9)*9;if(rand(hash+11)<.17)continue;g.moveTo(xx,yy);g.quadraticCurveTo(xx+ww*.45,yy-2,xx+ww,yy);if(rand(hash+5)>.84){g.moveTo(xx+2,yy+3);g.quadraticCurveTo(xx+ww*.5,yy+1.5,xx+ww-1,yy+3)}}g.stroke();g.restore();
    // Actual coastlines and political boundaries retain the source projection. Double contours evoke copperplate maps.
    g.save();g.translate(ox,oy);g.scale(s,s);g.lineJoin='round';g.lineCap='round';
    g.strokeStyle='#6b85836b';g.lineWidth=10/s;g.stroke(land);
    g.strokeStyle='#d5dfd4';g.lineWidth=6.2/s;g.stroke(land);
    g.strokeStyle='#6d8584b2';g.lineWidth=3.0/s;g.stroke(land);
    g.fillStyle=landColor;g.fill(land,'evenodd');
    if(visa){for(const[id,p]of Object.entries(visaPaths)){const c=visaColor(id);if(c){g.fillStyle=c;g.fill(p,'evenodd')}}}
    else{for(const[id,p]of Object.entries(highlights)){g.fillStyle=id==='gb'?'#9ca98b':id===selected?'#c98664':'#d7b17c';g.fill(p,'evenodd')}if(visaPaths.cn){g.fillStyle='#a7b49c';g.fill(visaPaths.cn,'evenodd')}}
    g.strokeStyle='#655c4f';g.lineWidth=.85/s;g.stroke(land);g.strokeStyle='#8c7c623b';g.lineWidth=.66/s;g.stroke(borders);
    g.fillStyle=sea;g.fill(lakes,'evenodd');g.strokeStyle='#7386808c';g.lineWidth=.48/s;g.stroke(lakes);g.restore();
    // Stipple/hill symbols are artistic marks, not a measured elevation layer. Clip to actual land.
    g.save();g.translate(ox,oy);g.scale(s,s);g.clip(land,'evenodd');g.setTransform(g.getTransform().a/s,0,0,g.getTransform().d/s,0,0);
    g.strokeStyle='#78694e38';g.lineWidth=.58;g.beginPath();
    for(let j=0;j<h/17;j++)for(let i=0;i<w/19;i++){const q=i*37+j*143,x=i*19+rand(q)*16,y=j*17+rand(q+4)*14;if(rand(q+13)>.55){g.moveTo(x,y);g.lineTo(x+2+rand(q+7)*2,y-1)}else if(rand(q+13)>.36){g.moveTo(x,y);g.lineTo(x+.7,y+.3)}}g.stroke();
    if(!visa)for(const [a,b,c,d,n] of relief){for(let i=0;i<n;i++){const f=i/(n-1||1),p=screen(a+(c-a)*f,b+(d-b)*f);if(p.x< -24||p.y< -24||p.x>w+24||p.y>h+24)continue;const r=Math.min(11,5.4+zoom*1.1);mountain(g,p.x,p.y,r,Math.min(14,7+zoom*1.5),'#d0c4ae','#b9ac9d',false)}}
    g.restore();
    // Geographic graticule: light dashed latitude/longitude arcs, never a competing data layer.
    g.save();g.strokeStyle='#516a6622';g.lineWidth=.63;g.setLineDash([2,4]);const gridStep=zoom>6?10:zoom>2.7?20:30;
    for(let lng=-150;lng<=150;lng+=gridStep){g.beginPath();for(let lat=-80;lat<=80;lat+=4){const p=screen(lng,lat);lat===-80?g.moveTo(p.x,p.y):g.lineTo(p.x,p.y)}g.stroke()}
    for(let lat=-60;lat<=60;lat+=gridStep){g.beginPath();for(let lng=-180;lng<=180;lng+=5){const p=screen(lng,lat);lng===-180?g.moveTo(p.x,p.y):g.lineTo(p.x,p.y)}g.stroke()}g.restore();
    if(zoom<1.6&&!visa){g.save();g.font=`${Math.max(9,Math.min(12,w/118))}px Georgia, serif`;g.textAlign='center';g.fillStyle='#4b686783';for(const [txt,lo,la] of [['PACIFIC OCEAN',-137,0],['ATLANTIC OCEAN',-38,10],['INDIAN OCEAN',77,-28],['PACIFIC OCEAN',157,12]]){const p=screen(lo,la);g.fillText(txt,p.x,p.y)}g.restore()}
  }
  function plate(canvas,kind){
    const g=canvas.getContext('2d');g.save();g.setTransform(canvas.width/240,0,0,canvas.height/160,0,0);g.clearRect(0,0,240,160);g.fillStyle='#e7d9bb';g.fillRect(0,0,240,160);g.lineJoin='round';g.lineCap='round';
    const cold=kind==='snow'||kind==='nature',coast=kind==='globe'||kind==='europe',artifact=kind==='camera'||kind==='passport';
    const ground=cold?'#c4c6b7':coast?'#bdc9bc':'#d4b28e';
    g.fillStyle=cold?'#cbd4ce':coast?'#c8d6ca':'#e9d8bd';g.fillRect(0,0,240,91);
    oval(g,174,31,15,15,'#f5e8c9','#ad8a62',.55);
    for(let i=0;i<3;i++){const r=19+i*4;g.beginPath();g.arc(174,31,r,.25,2.4);g.strokeStyle='#ae966f80';g.lineWidth=.5;g.stroke()}
    for(let i=0;i<5;i++){const y=11+i*8,x=10+(i*29)%80;line(g,[[x,y],[x+23,y],[x+28,y-1],[x+39,y-1]],'#9c8b7066',.55)}
    shape(g,[[0,88],[30,70],[58,79],[89,62],[122,77],[152,60],[178,75],[210,63],[240,79],[240,160],[0,160]],ground,null);
    for(let i=0;i<9;i++){let y=106+i*6;line(g,[[0,y],[19,y-2],[35,y-5],[48,y-4],[68,y-2],[88,y-5],[108,y-7],[129,y-7],[160,y-5],[198,y-10],[217,y-9],[240,y-8]],'#7d6e514f',.55)}for(let i=0;i<70;i++){const x=rand(i*3+.4)*234,y=91+rand(i*7+61)*65;line(g,[[x,y],[x+1.6+rand(i)*2.5,y-.9]],'#635b4b42',.46)}
    if(cold){
      mountain(g,36,101,46,74,'#bfc4ba','#99a8a4',true);mountain(g,122,107,74,96,'#bcbdaf','#91a19e',true);mountain(g,205,101,60,74,'#babdb7','#9ba4a3',true);
      if(kind==='snow'){shape(g,[[0,124],[70,111],[138,114],[240,97],[240,160],[0,160]],'#e5e9db',ink,.6);for(let i=0;i<6;i++)line(g,[[i*30,152],[80+i*21,130],[145+i*13,120]],'#798b8877',.6);line(g,[[4,22],[232,70]],ink,.85);for(let i=0;i<3;i++){let xx=42+i*65,yy=30+i*14;line(g,[[xx,yy],[xx,yy+10]],ink,1);shape(g,[[xx-7,yy+10],[xx+8,yy+10],[xx+7,yy+22],[xx-6,yy+22]],'#ad6b58',ink,.7);line(g,[[xx-4,yy+13],[xx+5,yy+13]],cream,.8)}}
      else{shape(g,[[0,128],[54,115],[100,121],[159,110],[240,119],[240,160],[0,160]],'#819c96',ink,.65);for(let i=0;i<22;i++){let y=121+(i*13)%37,x=(i*41)%221;line(g,[[x,y],[x+13,y-1],[x+19,y-1]],'#d9dfc4',.65)}}
      for(let i=0;i<7;i++)pine(g,8+i*12,154-(i*7)%14,18+(i*8)%25);for(let i=0;i<5;i++)pine(g,236-i*12,154-(i*7)%14,24+(i*7)%27);
    }else if(artifact){
      // Desk objects, drawn as original engraved specimens.
      g.fillStyle='#d8c6a9';g.fillRect(0,0,240,160);for(let i=0;i<17;i++)line(g,[[0,9*i],[240,9*i-2]],'#88775c32',.55);
      if(kind==='camera'){
        shape(g,[[42,47],[190,47],[205,63],[205,125],[42,125]],'#5e6462',ink,1.3);shape(g,[[42,47],[60,33],[187,33],[205,47],[205,65],[42,65]],'#c5c6b8',ink,1.2);hatch(g,[[47,71],[198,71],[198,121],[47,121]],3.2,'#242f2c5e',.7,1);
        shape(g,[[66,34],[66,22],[100,22],[110,33]],'#c6c5b5',ink,1);for(let i=0;i<6;i++){oval(g,121,90,42-i*5.2,38-i*4.7,i%2?'#909d99':'#414b4d',ink,.8)}oval(g,121,90,14,13,'#6d9090',ink);oval(g,116,85,4,3,'#e1e9d7',null);bands(g,46,56,35,6,'step',deep);bands(g,164,56,34,6,'step',deep);for(let i=0;i<20;i++){const a=i*TAU/20;line(g,[[121+Math.cos(a)*39,90+Math.sin(a)*35],[121+Math.cos(a)*35,90+Math.sin(a)*31]],cream,.6)}
      }else{
        shape(g,[[70,17],[175,30],[189,134],[85,147],[53,128],[45,31]],'#c3b38f',ink,.9);shape(g,[[49,21],[151,10],[180,132],[78,145]],'#9a5c50',ink,1.2);const p=[[56,27],[146,17],[171,126],[83,138]];path(g,p,true);g.strokeStyle='#ead7ac';g.lineWidth=1;g.stroke();g.save();path(g,p,true);g.clip();bands(g,55,35,100,10,'diamond','#e5cda0');bands(g,69,119,100,9,'step','#e5cda0');oval(g,112,77,27,25,null,'#ead7ac',.9);for(let i=0;i<4;i++)oval(g,112,77,6+i*5,25,null,'#ead7ac',.55);line(g,[[86,77],[139,77]],'#ead7ac',.65);line(g,[[90,66],[136,66]],'#ead7ac',.65);line(g,[[90,88],[136,88]],'#ead7ac',.65);g.restore();
      }
    }else if(coast){
      shape(g,[[0,100],[240,80],[240,160],[0,160]],'#a6bcb5',ink,.6);for(let i=0;i<40;i++){const x=rand(i+8)*226,y=94+rand(i+200)*65;line(g,[[x,y],[x+8,y-1],[x+13,y]],'#647c797b',.5)}
      shape(g,[[0,96],[26,77],[60,70],[94,85],[130,119],[104,132],[45,132],[0,118]],'#d2b988',ink,.8);bands(g,6,104,72,8,'step',deep);
      if(kind==='globe'){shape(g,[[46,99],[49,44],[75,44],[78,99]],'#e7dec1',ink,1.1);shape(g,[[44,44],[61,22],[79,44]],'#ad705a',ink,1);for(let i=0;i<7;i++){let yy=48+i*7;line(g,[[49,yy],[75,yy]],deep,.52);for(let j=0;j<3;j++){const xx=52+j*8+(i%2?3:0);line(g,[[xx,yy],[xx,yy+5]],'#82715586',.45)}}for(let i=0;i<4;i++){let yy=49+i*11;if(i%2===0)shape(g,[[58,yy],[58,yy+5],[64,yy+5],[64,yy]],'#79766b',ink,.55)}bands(g,48,69,29,7,'diamond',deep);bands(g,49,89,29,5,'step',deep);line(g,[[43,99],[81,99]],deep,.9);shape(g,[[55,45],[55,36],[69,36],[69,45]],'#5b706c',ink,.7);shape(g,[[153,123],[206,123],[197,131],[161,131]],'#b77e61',ink,1);line(g,[[180,70],[180,123]],ink,1);shape(g,[[177,74],[177,119],[151,119]],cream,ink,.7);shape(g,[[184,82],[184,119],[206,119]],'#dbbd88',ink,.7);for(let i=0;i<6;i++)line(g,[[175,82+i*6],[155+i*3,118]],deep,.45)}
      else{for(let i=0;i<7;i++)building(g,9+i*29,96,25,25+(i*11)%34,'#e1c49b',i%3?'#a56d57':'#9b9686',true);shape(g,[[120,132],[192,132],[185,138],[131,138]],'#615f55',ink,.8)}
    }else{
      // Architecture: facade articulation, window mullions, cornices and original decorative stonework.
      if(kind==='dessau'){building(g,17,121,83,56,'#e9e3cb','#b4a58c',false,true);building(g,127,121,65,68,'#e8dfc7','#c8b69b',false,true);shape(g,[[96,68],[145,68],[145,88],[96,88]],'#eadfc8',ink,1);for(let i=0;i<8;i++){line(g,[[101+i*5,70],[101+i*5,86]],deep,.65)}shape(g,[[19,64],[19,121],[15,121],[15,64]],'#a65b48',ink,.7)}
      else if(kind==='museum'){
        // Gallery campus: glazed volume set between two rhythmically articulated stone wings.
        building(g,8,113,87,54,'#d7c09b','#a6957f',true);building(g,151,113,79,59,'#d7c09b','#a6957f',true);
        shape(g,[[55,118],[117,35],[187,118]],'#a4b9b2',ink,1.15);shape(g,[[117,35],[187,118],[132,128]],'#829e9d',ink,.9);
        for(let i=1;i<10;i++){let f=i/10;line(g,[[55+62*f,118-83*f],[187-70*f,118-83*f]],'#526a68',.62);line(g,[[55+132*f,118],[117,35]],'#596c68',.6);line(g,[[117+70*f,35+83*f],[132+55*f,128-10*f]],'#576c68',.55)}
        for(let i=0;i<4;i++)line(g,[[43-i*6,120+i*5],[193+i*6,120+i*5]],deep,.75);for(let i=0;i<9;i++){let x=i*25+8;line(g,[[x,143],[121+(x-121)*.55,123]],'#8b785d90',.54)}
      }else if(kind==='temple'){
        const y=117;for(let i=0;i<4;i++)shape(g,[[24-i*4,y+i*4],[215+i*4,y+i*4],[215+i*4,y+3+i*4],[24-i*4,y+3+i*4]],'#d6c3a0',ink,.75);
        shape(g,[[34,52],[204,52],[204,117],[34,117]],'#bca78a',ink,.9);for(let i=0;i<8;i++){let x=40+i*22;shape(g,[[x,58],[x+12,58],[x+10,115],[x+2,115]],'#eadcc0',ink,.8);for(let j=0;j<4;j++)line(g,[[x+2+j*2.5,62],[x+3+j*2,111]],deep,.45);bands(g,x-1,53,14,6,'diamond',deep)}
        shape(g,[[24,54],[119,18],[215,54]],'#e5cfaa',ink,1.2);shape(g,[[41,50],[119,24],[197,50]],'#c4aa87',ink,.7);bands(g,48,43,144,6,'diamond',deep);bands(g,27,54,184,8,'step',deep);oval(g,119,38,7,5,null,deep,.8);for(let i=0;i<5;i++){let xx=68+i*24;oval(g,xx,48,3.8,2.4,null,deep,.45);line(g,[[xx-2,48],[xx,45.6],[xx+2,48],[xx,50.4]],deep,.52)}for(let i=0;i<17;i++){let xx=28+i*11;line(g,[[xx,63],[xx,68],[xx+3,68]],deep,.48)}
      }else{for(let i=0;i<6;i++){let h=34+(i*19)%46;building(g,16+i*35,125,30,h,['#d5a77e','#e7cda5','#cf9b80','#c4b5a0'][i%4],'#a46b55',true);if(i===3){shape(g,[[121,70],[125,25],[130,70]],'#c9a477',ink,1)}}}
      for(let i=0;i<20;i++){let x=(i*31)%220,y=135+(i*11)%20;line(g,[[x,y],[x+8,y-2]],'#8f745a77',.6)}
    }
    // Plate edge: fine double rules, corners and ornamental footer, not a copy of a game UI.
    g.strokeStyle='#5e554a';g.lineWidth=.8;g.strokeRect(4,4,232,152);g.strokeStyle='#81715c';g.lineWidth=.48;g.strokeRect(7,7,226,146);for(const [x,y,sx,sy] of [[7,7,1,1],[233,7,-1,1],[7,153,1,-1],[233,153,-1,-1]]){g.save();g.translate(x,y);g.scale(sx,sy);line(g,[[0,12],[0,0],[12,0]],ink,1);path(g,[[2,2],[8,2],[2,8]],true);g.strokeStyle=ink;g.stroke();g.restore()}
    g.restore();
  }
  function building(g,x,y,w,h,color,roof,traditional=false,grid=false){
    const top=y-h;shape(g,[[x,top],[x+w,top],[x+w,y],[x,y]],color,ink,.9);shape(g,[[x+w,top],[x+w+7,top-5],[x+w+7,y-5],[x+w,y]],'#ad9277',ink,.7);hatch(g,[[x+w,top],[x+w+7,top-5],[x+w+7,y-5],[x+w,y]],3,'#6f594a65',.5,.4);
    if(traditional){const r=[[x-3,top],[x+w*.48,top-15],[x+w+3,top]];shape(g,r,roof,ink,.9);g.save();path(g,r,true);g.clip();for(let i=1;i<=5;i++){let t=i/5,yy=top-15+15*t,left=x+w*.48+(x-3-x-w*.48)*t,right=x+w*.48+(x+w+3-x-w*.48)*t;line(g,[[left,yy],[right,yy]],'#5e4d419c',.55);for(let xx=left+(i%2?2:0);xx<right;xx+=5)line(g,[[xx,yy],[xx+1,yy+3]],'#684c3d88',.43)}g.restore();line(g,[[x-3,top],[x+w+3,top]],ink,1.15)}else{shape(g,[[x-1,top],[x+7,top-5],[x+w+7,top-5],[x+w,top]],roof,ink,.7);for(let i=0;i<6;i++)line(g,[[x+2+i*w/6,top],[x+7+i*w/6,top-5]],deep,.45)}
    if(grid){for(const yy of [top+2,top+5,y-3,y-6])line(g,[[x+1,yy],[x+w-1,yy]],deep,.45)}else{bands(g,x+1,top+2,w-2,5,traditional?'diamond':'step',deep);bands(g,x+1,y-6,w-2,4,'step',deep)}
    const rows=Math.max(1,Math.floor((h-15)/15)),cols=grid?Math.max(2,Math.floor(w/7)):Math.max(2,Math.floor(w/13));
    if(!grid){for(let i=0;i<h/5;i++){let yy=top+7+i*5;if(yy>y-7)break;line(g,[[x+1,yy],[x+w-1,yy]],'#7561493c',.4);for(let xx=x+4+(i%2?3:0);xx<x+w-2;xx+=7)line(g,[[xx,yy],[xx,Math.min(y-6,yy+5)]],'#75614938',.4)}}
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){let a=x+3+c*(w-6)/cols,b=top+10+r*(h-17)/rows,ww=(w-8)/cols-2,hh=Math.min(10,(h-18)/rows-1);if(hh<3)continue;
      if(!grid&&ww>5){g.strokeStyle='#887058';g.lineWidth=.52;g.strokeRect(a-.85,b-1,ww+1.7,hh+2);line(g,[[a-1.5,b+hh+1.3],[a+ww+1.5,b+hh+1.3]],deep,.75)}
      shape(g,[[a,b],[a+ww,b],[a+ww,b+hh],[a,b+hh]],grid?'#829a98':'#68695e',ink,.52);line(g,[[a+ww*.5,b],[a+ww*.5,b+hh]],cream,.46);line(g,[[a,b+hh*.55],[a+ww,b+hh*.55]],cream,.46);if(ww>5&&hh>5)line(g,[[a+.6,b+1],[a+.6,b+hh-1]],'#e7d4b8aa',.45);
    }
    for(let i=0;i<rows;i++){const yy=top+8+i*(h-17)/rows;line(g,[[x,yy],[x+w,yy]],deep,.45)}if(!grid&&w>22){line(g,[[x+2,top+8],[x+2,y-7]],deep,.65);line(g,[[x+w-2,top+8],[x+w-2,y-7]],deep,.65)}
  }
  // Detailed surface treatment for the existing rotatable 3D-projected building miniatures.
  function face(g,pts,color,kind){
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);if(w<5||h<5)return;
    path(g,pts,true);g.strokeStyle='#514940';g.lineWidth=.72;g.stroke();
    if(w<17||h<12)return;
    const [a,b,c,d]=pts;const modern=['dessau','main','horn','masters','torten','archive'].includes(kind);
    g.save();path(g,pts,true);g.clip();
    if(pts.length===4){
      const at=(u,v)=>[a[0]*(1-u)*(1-v)+b[0]*u*(1-v)+c[0]*u*v+d[0]*(1-u)*v,a[1]*(1-u)*(1-v)+b[1]*u*(1-v)+c[1]*u*v+d[1]*(1-u)*v];
      const span=Math.hypot(b[0]-a[0],b[1]-a[1]);
      // Measured-looking seams and surface linework. Modernist facades get panel divisions, not invented stone ornament.
      for(const v of [.08,.14,.86,.92])line(g,[at(.03,v),at(.97,v)],'#61554876',.53);
      if(w>30&&h>25){for(let i=1;i<Math.min(13,Math.floor(span/9));i++){let u=i/Math.min(13,Math.floor(span/9));if(modern)line(g,[at(u,.16),at(u,.83)],'#685b4a47',.55);else{line(g,[at(u-.025,.08),at(u,.14),at(u+.025,.08),at(u,.023),at(u-.025,.08)],'#64594c88',.55);line(g,[at(u,.91),at(u+.035,.86),at(u+.07,.91)],'#64594c88',.5)}}}
      if(!modern)for(let i=1;i<5;i++)line(g,[at(.69+i*.045,.19),at(.53+i*.06,.82)],'#63564845',.45);
    }else hatch(g,pts,4,'#615a535f',.48,.65);
    g.restore();
  }
  window.EngravedAtlas={map,plate,face,ink,rust,cream};
})();
