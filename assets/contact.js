/* OriginsIQ contact form: any link to #cta, any .nav-cta/.nd-cta button, or [data-contact] opens this form. */
(function(){
  var KEY='87742fdf-7ee3-45dc-8000-f0c6fc639c99';
  var C=['Argentina','Australia','Bahamas','Barbados','Belgium','Belize','Bermuda','Brazil','Canada','Chile','China','Colombia','Costa Rica','Croatia','Cyprus','Denmark','Dominican Republic','Ecuador','Estonia','Finland','France','Germany','Greece','Honduras','Iceland','India','Ireland','Israel','Italy','Jamaica','Japan','Malta','Mexico','Montenegro','Morocco','Netherlands','New Zealand','Norway','Panama','Peru','Poland','Portugal','Singapore','South Africa','Spain','Sweden','Switzerland','Thailand','Turkey','United Arab Emirates','United Kingdom','United States','Uruguay','Vietnam'];
  var css='.cm{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(10,20,40,.82);backdrop-filter:blur(6px);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s;font-family:"Plus Jakarta Sans",system-ui,sans-serif}'+
  '.cm.open{opacity:1;visibility:visible}'+
  '.cm-card{position:relative;width:100%;max-width:520px;max-height:calc(100vh - 40px);overflow:auto;background:#13264A;border:1px solid rgba(126,179,255,.28);border-radius:18px;padding:34px 32px 28px;color:#fff;box-shadow:0 30px 80px rgba(0,0,0,.45);transform:translateY(12px);transition:transform .25s}'+
  '.cm.open .cm-card{transform:none}'+
  '.cm-x{position:absolute;top:12px;right:14px;background:none;border:0;color:#9FB3D6;font-size:26px;line-height:1;cursor:pointer;padding:6px 10px}'+
  '.cm-x:hover{color:#fff}'+
  '.cm h3{font-family:"Playfair Display",Georgia,serif;font-size:27px;margin:0 0 6px;font-weight:700}'+
  '.cm p.s{font-size:14px;line-height:1.55;color:#B7C6E3;margin:0 0 20px}'+
  '.cm-g{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+
  '.cm-g .w{grid-column:1/-1}'+
  '.cm label{display:block;font-size:12px;letter-spacing:.04em;color:#9FB3D6;margin-bottom:5px}'+
  '.cm input,.cm textarea,.cm select{width:100%;box-sizing:border-box;background:#0D1B38;border:1px solid rgba(126,179,255,.25);border-radius:9px;padding:11px 12px;color:#fff;font:inherit;font-size:14.5px}'+
  '.cm textarea{min-height:76px;resize:vertical}'+
  '.cm select{appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg,transparent 50%,#9FB3D6 50%),linear-gradient(135deg,#9FB3D6 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-size:5px 5px,5px 5px;background-repeat:no-repeat;padding-right:34px}.cm select option{background:#0D1B38;color:#fff}.cm input:focus,.cm textarea:focus,.cm select:focus{outline:2px solid #3B82F6;outline-offset:1px}'+
  '.cm .bad{border-color:#E0396A}'+
  '.cm-go{width:100%;margin-top:16px;padding:14px;border:0;border-radius:10px;background:linear-gradient(110deg,#3B82F6,#6D5BF0);color:#fff;font:inherit;font-weight:700;font-size:15px;cursor:pointer}'+
  '.cm-go:disabled{opacity:.6;cursor:wait}'+
  '.cm-err{color:#FF8FAE;font-size:13px;margin-top:10px;min-height:16px}'+
  '.cm-ok{text-align:center;padding:18px 0 6px}.cm-ok h3{margin-bottom:10px}'+
  '@media(max-width:520px){.cm-g{grid-template-columns:1fr}.cm-card{padding:30px 20px 22px}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var m=document.createElement('div');m.className='cm';m.id='contactModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','cmT');m.setAttribute('aria-hidden','true');
  m.innerHTML='<div class="cm-card"><button class="cm-x" type="button" aria-label="Close">&times;</button>'+
  '<div id="cmForm"><h3 id="cmT">Talk to us</h3><p class="s">Tell us a little about you and we will get back to you shortly.</p>'+
  '<div class="cm-g">'+
  '<div class="w"><label for="cmTopic">What is this about?</label><select id="cmTopic"><option value="">Choose one</option><option>ExcursionsIQ</option><option>Advisory &amp; custom AI</option><option>AI training &amp; webinars</option><option>Keynotes &amp; speaking</option><option>Something else</option></select></div>'+
  '<div><label for="cmName">Name</label><input id="cmName" autocomplete="name"></div>'+
  '<div><label for="cmEmail">Work email</label><input id="cmEmail" type="email" autocomplete="email"></div>'+
  '<div><label for="cmCo">Company</label><input id="cmCo" autocomplete="organization"></div>'+
  '<div><label for="cmCountry">Country</label><input id="cmCountry" list="cmCL" autocomplete="country-name"><datalist id="cmCL">'+C.map(function(c){return '<option value="'+c+'">'}).join('')+'</datalist></div>'+
  '<div class="w"><label for="cmPhone">Phone (optional)</label><input id="cmPhone" type="tel" autocomplete="tel"></div>'+
  '<div class="w"><label for="cmMsg">How can we help? (optional)</label><textarea id="cmMsg"></textarea></div>'+
  '</div><input type="checkbox" id="cmHp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px">'+
  '<button class="cm-go" type="button" id="cmGo">Send request</button><div class="cm-err" id="cmErr" role="alert"></div></div>'+
  '<div class="cm-ok" id="cmOk" hidden><h3>Thank you.</h3><p class="s">Your request has been received. We will be in touch shortly.</p><button class="cm-go" type="button" id="cmDone" style="max-width:160px">Close</button></div></div>';
  function ready(){document.body.appendChild(m);wire()}
  function $(i){return document.getElementById(i)}
  var last=null,openedAt=0;
  var MAP={'Training and webinars':'AI training & webinars','Speaking engagement':'Keynotes & speaking'};
  function preset(){var p=MAP[topic]||topic;if(!p&&/\/(excursionsiq|pricing)\//.test(location.pathname))p='ExcursionsIQ';var sel=$('cmTopic');sel.value='';for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===p||sel.options[i].text===p){sel.selectedIndex=i;break}}}
  function open(e){if(e){e.preventDefault();e.stopImmediatePropagation()}last=document.activeElement;preset();openedAt=Date.now();$('cmForm').hidden=false;$('cmOk').hidden=true;$('cmErr').textContent='';m.classList.add('open');m.setAttribute('aria-hidden','false');setTimeout(function(){$('cmName').focus()},60)}
  function close(){m.classList.remove('open');m.setAttribute('aria-hidden','true');if(last&&last.focus)last.focus()}
  var topic='';
  function wire(){
    m.querySelector('.cm-x').addEventListener('click',close);$('cmDone').addEventListener('click',close);
    m.addEventListener('click',function(e){if(e.target===m)close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
    document.addEventListener('click',function(e){
      var t=e.target.closest&&e.target.closest('a[href$="#cta"],[data-contact],.nav-cta,.nd-cta');
      if(t){topic=t.getAttribute('data-topic')||'';open(e);}
    },true);
    $('cmGo').addEventListener('click',send);
  }
  function send(){
    var f={n:$('cmName'),e:$('cmEmail'),c:$('cmCo'),k:$('cmCountry')},bad=false;
    ['n','e','c','k'].forEach(function(k){f[k].classList.remove('bad')});
    if(!f.n.value.trim()){f.n.classList.add('bad');bad=true}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.e.value.trim())){f.e.classList.add('bad');bad=true}
    if(!f.c.value.trim()){f.c.classList.add('bad');bad=true}
    if(!f.k.value.trim()){f.k.classList.add('bad');bad=true}
    if(bad){$('cmErr').textContent='Please complete name, work email, company and country.';return}
    if(Date.now()-openedAt<4000){$('cmForm').hidden=true;$('cmOk').hidden=false;return}
    var b=$('cmGo');b.disabled=true;$('cmErr').textContent='';
    var tp=$('cmTopic').value;var body={access_key:KEY,subject:'Contact request: OriginsIQ website'+(tp?' ('+tp+')':''),topic:tp||'Not specified',from_name:'OriginsIQ Website',name:f.n.value.trim(),email:f.e.value.trim(),company:f.c.value.trim(),country:f.k.value.trim(),phone:$('cmPhone').value.trim(),message:$('cmMsg').value.trim()||'(no message)',page:location.href,botcheck:$('cmHp').checked};
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
    .then(function(r){return r.json().then(function(d){if(!r.ok||!d.success)throw 0;})})
    .then(function(){$('cmForm').hidden=true;$('cmOk').hidden=false;['cmName','cmEmail','cmCo','cmCountry','cmPhone','cmMsg'].forEach(function(i){$(i).value=''});b.disabled=false})
    .catch(function(){$('cmErr').textContent='Something went wrong. Please try again, or email support@originsiq.com.';b.disabled=false});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
