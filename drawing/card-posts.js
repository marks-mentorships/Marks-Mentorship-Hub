// home card: everything I've written — the handbook posts, by track
rect(200,20,300,290,{strokeWidth:2.4}); rect(150,36,300,290,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});
rect(100,52,300,270,{fill:'#fff',fillStyle:'solid'});
highlight(124,76,190,52);
text('handbook',132,116,36,'start');
[160,200,240,280].forEach((y,i)=>line(130,y,i==3?280:370,y+2,{strokeWidth:2.4,stroke:i==1?BLUE:INK}));
