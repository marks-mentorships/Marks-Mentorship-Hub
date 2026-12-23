// home card: learn ingestion — an api, a sheet and daily files land in one warehouse
const cyl=(x,y,w,h)=>{ell(x+w/2,y,w,40);line(x,y,x,y+h);line(x+w,y,x+w,y+h);curve([[x,y+h],[x+w/2,y+h+22],[x+w,y+h]]);};
[['api',24],['sheet',130],['files',236]].forEach(([s,y])=>{rect(24,y,170,78);text(s,109,y+52,36);});
arrow([[200,63],[280,90],[352,140]],{strokeWidth:2.6});
arrow([[200,169],[276,165],[352,170]],{strokeWidth:2.6,stroke:BLUE});
arrow([[200,275],[280,250],[352,200]],{strokeWidth:2.6});
cyl(362,100,214,150); text('warehouse',469,200,34);
