/* Gyvas kambarys: Supabase Realtime broadcast. Niekas nesaugoma serveryje. Raktas viešas (publishable). */
var SB_URL='https://iiekmeylpppczicrsxho.supabase.co',SB_KEY='sb_publishable_iJC59f30YJm7hU4OwZsLDQ_9FN-ygzF';
function Room(code,on,status){
  var cl=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false}}),ch=null,ok=false,made=0,self=this;
  function open(){
    if(ch){var old=ch;ch=null;cl.removeChannel(old);}
    ok=false;made=Date.now();
    var c=cl.channel('ra-viktorina-'+code,{config:{broadcast:{self:false}}});ch=c;
    Object.keys(on).forEach(function(ev){c.on('broadcast',{event:ev},function(m){if(c===ch)on[ev]((m&&m.payload)||{});});});
    c.subscribe(function(s){if(c!==ch)return;ok=(s==='SUBSCRIBED');status(ok);});
  }
  this.ok=function(){return ok;};
  this.send=function(ev,p){if(!ch||!ok)return false;ch.send({type:'broadcast',event:ev,payload:p});return true;};
  this.check=function(){if(!ok&&Date.now()-made>8000)open();};
  open();setInterval(self.check,4000);
  addEventListener('online',self.check);
}
function h(tag,attr,kids){var e=document.createElement(tag);attr=attr||{};
  Object.keys(attr).forEach(function(k){if(k==='on')Object.keys(attr.on).forEach(function(n){e.addEventListener(n,attr.on[n]);});
    else if(k==='text')e.textContent=attr[k];else if(k in e&&k!=='list'&&k!=='style')e[k]=attr[k];else e.setAttribute(k,attr[k]);});
  (kids||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==='string'?document.createTextNode(c):c);});return e;}
var ABC='ABCDEF';
