// courses section, phone cut: the two sites stacked. "free to read": the exercises of 9 courses are in private repos
const x=40, w=1020, h=330, ty=40, by=690;
rect(x,ty,w,h); rect(x,by,w,h);
text('learn data',x+45,ty+90,72,'start'); text('free to read',x+w-45,ty+88,54,'end','#666');
[['comics',85,255],['courses',370,255],['cheat sheets',655,360]].forEach(([s,cx,cw])=>{rect(cx,ty+155,cw,115,{strokeWidth:2.8}); text(s,cx+cw/2,ty+230,51);});
text('mark mentorship',x+45,by+90,72,'start'); text('one-on-one',x+w-45,by+88,54,'end','#666');
// [word, width at 64px]: equal gaps from edge to edge, so the three arrows are the same length
let sx=x+45; [['quiz',107],['note',128],['call',93],['Slack',164]].forEach(([s,sw],i)=>{text(s,sx,by+235,64,'start'); sx+=sw+146; if(i<3)arrow([[sx-122,by+218],[sx-72,by+208],[sx-24,by+216]],{strokeWidth:2.6});});
arrow([[190,ty+h+20],[170,530],[195,by-20]],{stroke:BLUE,strokeWidth:3.6});
highlight(222,482,385,90);
text('stuck?',240,450,60,'start'); text('get a review',240,548,60,'start');
arrow([[930,by-20],[950,530],[925,ty+h+20]],{strokeWidth:3.2});
text('study first',895,650,60,'end');
signature();
