// home card: learn Python — a script takes api data and loads it into a database
const cyl=(x,y,w,h)=>{ell(x+w/2,y,w,34);line(x,y,x,y+h);line(x+w,y,x+w,y+h);curve([[x,y+h],[x+w/2,y+h+20],[x+w,y+h]]);};
rect(20,125,120,90); text('api',80,184,40);
arrow([[146,170],[170,162],[196,170]],{strokeWidth:2.6});
highlight(204,104,200,132);
rect(204,104,200,132); text('load.py',304,160,38); text('tests pass',304,210,28,'middle',BLUE);
arrow([[410,170],[434,162],[458,170]],{strokeWidth:2.6});
cyl(466,120,116,110); text('db',524,196,40);
