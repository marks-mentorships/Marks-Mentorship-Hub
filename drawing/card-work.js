// home card: what we work on — profile, projects, resume
rect(150,18,300,304); text('we work on',300,72,36);
line(180,96,420,94,{strokeWidth:2.4});
[['profile',150],['projects',212],['resume',274]].forEach(([s,y],i)=>{rect(184,y-30,34,34,{strokeWidth:2.4});text(s,240,y,34,'start');
  if(i<2)curve([[188,y-16],[198,y-4],[222,y-40]],{stroke:BLUE,strokeWidth:3.6});});
