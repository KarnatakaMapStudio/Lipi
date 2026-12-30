(()=>{
const $=id=>document.getElementById(id),src=$('src'),out=$('out'),kn=new Kn()
let rev=false,lang=0,size=20,timer
const icons={help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2.3Q12 12 12 14M12 17h.01',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q4 12 12 22Q20 12 12 2',moon:'M21 14A9.5 9.5 0 0 1 10 3 9.5 9.5 0 1 0 21 14Z',paste:'M8 5H5v16h14V5h-3M8 3h8v4H8Z',swap:'M3 7h17l-4-4M21 17H4l4 4',copy:'M9 9h12v12H9ZM15 5V3H3v12h2',down:'M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5',upload:'M12 16V3M7 8l5-5 5 5M3 16v5h18v-5',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3M12 15v2',spark:'M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3M19 2v6m-3-3h6',settings:'M3 7h4m6 0h8M3 17h9m6 0h3M13 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M18 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0'}
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[e.dataset.i]+'"/></svg>'))
const tr=s=>s.split('|')[lang]
function toast(s){$('toast').textContent=tr(s);$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2600)}
function count(v){let n=(v.match(/\S+/g)||[]).length;return n+tr(n===1?' word| ಪದ':' words| ಪದಗಳು')+' · '+[...v].length+tr(' chars| ಅಕ್ಷರಗಳು')}
function convert(v,r=rev){return v.split(/(\n|\t)/).map(line=>/^\s*$/.test(line)?line:kn[r?'unicode_to_ascii':'ascii_to_unicode'](line,$('nums').checked,$('spaces').checked)).join('')}
function update(){out.value=convert(src.value);$('count').textContent=count(src.value);$('total').textContent=count(out.value);for(let id of ['download','copy','expand'])$(id).disabled=!out.value}
function render(){
document.documentElement.lang=lang?'kn':'en'
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=tr(e.dataset.t))
document.querySelectorAll('article').forEach((e,i)=>{let uni=!!i!==rev,b=e.querySelector('.badge');b.textContent=uni?'ಅ':'A';b.className='badge'+(uni?' kn':'');e.querySelector('b').textContent=uni?tr('Unicode|ಯುನಿಕೋಡ್'):tr('ASCII (Nudi / Baraha)|ಆಸ್ಕಿ (ನುಡಿ / ಬರಹ)')})
src.placeholder=tr(rev?'Type or paste Unicode Kannada here…|ಯುನಿಕೋಡ್ ಕನ್ನಡ ಪಠ್ಯ ಇಲ್ಲಿ ಬರೆಯಿರಿ…':'Paste your Nudi or Baraha text here…|ನುಡಿ ಅಥವಾ ಬರಹ ಪಠ್ಯ ಇಲ್ಲಿ ಅಂಟಿಸಿ…')
out.placeholder=tr(rev?'Converted ASCII text will appear here…|ಆಸ್ಕಿ ಪಠ್ಯ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ…':'ಯುನಿಕೋಡ್ ಪಠ್ಯ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ…|ಯುನಿಕೋಡ್ ಪಠ್ಯ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ…');update()}
src.oninput=$('nums').onchange=$('spaces').onchange=update
$('swap').onclick=()=>{src.value=out.value;rev=!rev;render()}
$('lang').onclick=()=>{lang=1-lang;render()}
$('theme').onclick=()=>document.body.classList.toggle('dark')
$('clear').onclick=()=>{src.value='';update();src.focus()}
$('sample').onclick=()=>{let t='ನಮಸ್ಕಾರ ಕರ್ನಾಟಕ!\nಕನ್ನಡ ನಮ್ಮ ಹೆಮ್ಮೆ.';src.value=rev?t:convert(t,true);update()}
$('paste').onclick=async()=>{src.focus();try{let t=await navigator.clipboard.readText();if(t){src.setRangeText(t,src.selectionStart,src.selectionEnd,'end');update()}else toast('Clipboard empty|ಕ್ಲಿಪ್‌ಬೋರ್ಡ್ ಖಾಲಿ ಇದೆ')}catch{toast('Long press or use Ctrl+V to paste|ಅಂಟಿಸಲು ದೀರ್ಘವಾಗಿ ಒತ್ತಿ ಅಥವಾ Ctrl+V ಬಳಸಿ')}}
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.value)}catch{out.select();if(!document.execCommand('copy'))return toast('Select and copy manually|ಪಠ್ಯ ಆಯ್ಕೆ ಮಾಡಿ ನಕಲಿಸಿ')}toast('Copied!|ನಕಲಿಸಲಾಗಿದೆ!')}
$('download').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out.value],{type:'text/plain;charset=utf-8'}));a.download='Lipi-'+(rev?'ASCII':'Unicode')+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('upload').onclick=()=>$('file').click()
$('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let b=await f.arrayBuffer();try{src.value=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{src.value=new TextDecoder('windows-1252').decode(b)}rev=/[ಅ-೯]/.test(src.value);render()}catch{toast('Cannot open file|ಕಡತ ತೆರೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ')}e.target.value=''}
for(let id of ['minus','plus'])$(id).onclick=()=>document.body.style.setProperty('--size',(size=Math.max(14,Math.min(42,size+(id==='plus'?2:-2))))+'px')
for(let [id,pane] of [['help','guide'],['settings','prefs'],['expand','large']])$(id).onclick=()=>{for(let p of ['guide','prefs','large'])$(p).style.display=p===pane?'block':'none';$('title').textContent=$(id).textContent||tr('Output|ಫಲಿತಾಂಶ');$('large').value=out.value;$('modal').style.width=pane==='large'?'min(90%,1000px)':'';$('modal').showModal()}
$('closeBtn').onclick=()=>$('modal').close()
render()
})();
