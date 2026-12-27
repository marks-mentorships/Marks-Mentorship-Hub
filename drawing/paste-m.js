// beside the LinkedIn button, phone cut: the three steps stacked
text('what happens in LinkedIn',50,80,64,'start');
const x=50, w=1000, ys=[150,450,750], hs=[220,220,250];
const button=(s,x,y,w)=>{rect(x,y,w,100,{strokeWidth:2.8}); text(s,x+w/2,y+68,58);};
const scribble=(x,y,w)=>curve([[x,y],[x+w*0.3,y-5],[x+w*0.6,y+5],[x+w,y-2]],{strokeWidth:2.4,stroke:'#666'});
ys.forEach((y,i)=>{rect(x,y,w,hs[i]); ell(x+16,y+6,88,88,{fill:'#fff',fillStyle:'solid'}); text(String(i+1),x+16,y+27,62);});
// 1: the profile
ell(210,ys[0]+110,130,130); text('Mark',300,ys[0]+110,62,'start'); scribble(300,ys[0]+150,220);
button('connect',680,ys[0]+60,310);
[-1,1].forEach(d=>ell(210+d*24,ys[0]+110-14.4,9,14,{fill:INK,fillStyle:'solid',strokeWidth:1.2})); curve([[210-24,ys[0]+110+19.2],[210,ys[0]+110+33.6],[210+24,ys[0]+110+19.2]],{strokeWidth:2.4});
// 2: the question
scribble(140,ys[1]+90,380); scribble(140,ys[1]+140,270);
highlight(615,ys[1]+45,395,130); button('add a note',640,ys[1]+60,350);
// 3: the note box
rect(130,ys[2]+40,540,175,{strokeWidth:2.2}); text('hi Mark - ...',160,ys[2]+110,58,'start'); scribble(160,ys[2]+155,440); scribble(160,ys[2]+188,300);
button('send',760,ys[2]+75,230);
[0,1].forEach(i=>arrow([[835,ys[i]+hs[i]+8],[845,ys[i]+hs[i]+38],[835,ys[i+1]-8]],{strokeWidth:2.8}));
arrow([[300,1085],[260,1040],[280,ys[2]+225]],{stroke:BLUE,strokeWidth:3.2}); text('paste your note',320,1110,60,'start',BLUE);
signature();
