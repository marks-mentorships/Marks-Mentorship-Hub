// courses section, phone cut: the two sites stacked. "free to read": the exercises of 9 courses are in private repos
const x=40, w=1020, h=330, ty=40, by=690;
rect(x,ty,w,h); rect(x,by,w,h);
text('learn data',x+45,ty+90,72,'start'); text('free to read',x+w-45,ty+88,54,'end','#666');
[['comics',85,270],['courses',385,270],['cheat sheets',675,350]].forEach(([s,cx,cw])=>{rect(cx,ty+155,cw,115,{strokeWidth:2.8}); text(s,cx+cw/2,ty+230,51);});
text('mark mentorship',x+45,by+90,72,'start'); text('one-on-one',x+w-45,by+88,54,'end','#666');
['quiz','note','call','Slack'].forEach((s,i)=>{const cx=160+i*250; text(s,cx,by+235,64); if(i<3)arrow([[cx+76,by+218],[cx+115,by+208],[cx+143,by+216]],{strokeWidth:2.6});});
arrow([[190,ty+h+20],[170,530],[195,by-20]],{stroke:BLUE,strokeWidth:3.6});
highlight(222,482,385,90);
text('stuck?',240,450,60,'start'); text('get a review',240,548,60,'start');
arrow([[930,by-20],[950,530],[925,ty+h+20]],{strokeWidth:3.2});
text('study first',895,650,60,'end');
signature();
