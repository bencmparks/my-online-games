(function(){
  var s=document.currentScript,base=s.src.replace(/favicon\.js(\?.*)?$/,"")+"favicon-options/";
  var icons=["1-controller","2-dice","3-joystick","4-invader","5-card","6-cowboy","7-star","8-heart","9-ghost","10-gem"].map(function(n){return base+n+".svg"});
  var l=document.querySelector('link[rel="icon"]');
  if(!l){l=document.createElement("link");l.rel="icon";l.type="image/svg+xml";document.head.appendChild(l)}
  var i=Math.floor(Math.random()*icons.length);
  function next(){l.href=icons[i];i=(i+1)%icons.length}
  next();setInterval(next,3500);
})();
