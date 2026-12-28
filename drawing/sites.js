// courses section: how the two sites fit together. "free to read": the exercises of 9 courses are in private repos
const y=60, h=600, w=530, lx=60, rx=1010;
rect(lx,y,w,h); rect(rx,y,w,h);
text('learn data',lx+w/2,y+85,68); text('free to read',lx+w/2,y+145,48,'middle','#666');
text('mark mentorship',rx+w/2,y+85,56); text('one-on-one',rx+w/2,y+145,48,'middle','#666');
['comics','courses','cheat sheets'].forEach((s,i)=>{const cy=y+190+i*130; rect(lx+75,cy,380,100,{strokeWidth:2.6}); text(s,lx+w/2,cy+68,56);});
['quiz','note','call','Slack'].forEach((s,i)=>{const cy=y+225+i*98; ell(rx+130,cy,66,66,{strokeWidth:2.6}); text(String(i+1),rx+130,cy+17,48); text(s,rx+195,cy+19,58,'start');});
highlight(628,205,346,84);
text('stuck?',800,175,54); text('get a review',800,265,54);
arrow([[615,340],[800,310],[985,335]],{stroke:BLUE,strokeWidth:3.4});
arrow([[985,470],[800,500],[615,475]],{strokeWidth:3});
text('study first',800,565,54);
signature();
