// home card: what my mentees built — one pipeline over 117,000 airline reviews, then dashboards
highlight(34,24,300,56);
text('117,000 reviews',44,66,36,'start');
line(40,300,560,298); line(40,300,42,100);
[[80,150,150],[190,90,210],[300,120,180],[410,60,240]].forEach(([x,h],i)=>rect(x,300-h,80,h,i==3?{stroke:BLUE}:{}));
