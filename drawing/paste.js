// beside the LinkedIn button: the three steps that follow the tap. Generic boxes, not LinkedIn's real screen
text('what happens in LinkedIn',60,85,60,'start');
const y=190, w=430, h=400, xs=[60,585,1110];
const button=(s,x,y,w)=>{rect(x,y,w,84,{strokeWidth:2.6}); text(s,x+w/2,y+58,50);};
const scribble=(x,y,w)=>curve([[x,y],[x+w*0.3,y-5],[x+w*0.6,y+5],[x+w,y-2]],{strokeWidth:2,stroke:'#666'});
xs.forEach((x,i)=>{rect(x,y,w,h); ell(x+12,y+4,78,78,{fill:'#fff',fillStyle:'solid'}); text(String(i+1),x+12,y+22,54);});
// 1: the profile
ell(xs[0]+120,y+130,110,110); text('Mark',xs[0]+200,y+130,54,'start'); scribble(xs[0]+200,y+165,170);
button('connect',xs[0]+85,y+275,260);
[-1,1].forEach(d=>ell(xs[0]+120+d*20,y+130-12,9,14,{fill:INK,fillStyle:'solid',strokeWidth:1.2})); curve([[xs[0]+120-20,y+130+16],[xs[0]+120,y+130+28],[xs[0]+120+20,y+130+16]],{strokeWidth:2.4});
// 2: the question
scribble(xs[1]+65,y+110,300); scribble(xs[1]+65,y+160,220);
highlight(xs[1]+60,y+262,310,110); button('add a note',xs[1]+75,y+275,280);
// 3: the note box
rect(xs[2]+50,y+60,330,180,{strokeWidth:2}); text('hi Mark - ...',xs[2]+75,y+120,48,'start'); scribble(xs[2]+75,y+165,270); scribble(xs[2]+75,y+205,190);
button('send',xs[2]+215,y+275,165);
[0,1].forEach(i=>arrow([[xs[i]+w+12,y+205],[xs[i]+w+45,y+190],[xs[i+1]-14,y+200]],{strokeWidth:2.8}));
arrow([[1020,660],[1095,600],[1140,y+255]],{stroke:BLUE,strokeWidth:3}); text('paste your note',1005,690,50,'end',BLUE);
signature();
