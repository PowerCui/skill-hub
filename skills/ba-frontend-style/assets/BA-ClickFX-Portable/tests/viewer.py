"""Make a self-contained offline inspector from compare.py outputs."""
from pathlib import Path
import argparse, base64, hashlib, json, zlib
p=argparse.ArgumentParser()
p.add_argument('reference',type=Path)
p.add_argument('results',type=Path)
p.add_argument('html',type=Path)
args=p.parse_args()
report=json.loads((args.results/'report.json').read_text())
frames={}
store={}
for name,meta in report['reference'].items():
    c=meta['case']
    w,h=(int(c[k]*c['dpr']+.5) for k in ('width','height'))
    case=frames[name]={'w':w,'h':h,'dpr':c['dpr'],'rows':[]}
    for t in c['times']:
        keys=[]
        for root in (args.reference,args.results/'d3d',args.results/'gl'):
            raw=(root/name/f'{t}.rgba').read_bytes()
            key=hashlib.sha256(raw).hexdigest()
            if key not in store:store[key]=base64.b64encode(zlib.compress(raw,3)).decode()
            keys.append(key)
        case['rows'].append([t,*keys])
page="""<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Click FX · 逐帧检查</title>
<style>
body{margin:0;background:#eff7fd;color:#1d3954;font:15px/1.55 'Microsoft YaHei UI',sans-serif}
main{max-width:1560px;margin:auto;padding:4vw}
small{color:#008dce;font-weight:bold;letter-spacing:.12em}
h1{margin:6px 0;font-size:clamp(22px,3vw,36px)}
nav,footer{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:20px 0}
button,select{padding:9px 16px;background:white;border:1px solid #cbdce9;border-radius:6px;color:inherit;font:inherit}
button{cursor:pointer;background:#72daff;font-weight:bold}input{flex:1;accent-color:#069ddc;min-width:120px}
section{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
article{background:#fff;border-radius:9px;overflow:hidden;box-shadow:0 3px 0 #d4e4ef}
strong{display:block;padding:12px 16px}canvas{display:block;width:100%;object-fit:contain;max-height:55vh}
output{font:14px monospace}aside{word-break:break-all;font:12px/1.8 monospace;color:#506c83}
@media(max-width:740px){section{grid-template-columns:1fr}canvas{max-height:32vh}main{padding:14px}}
</style>
<main><small>BA CLICK FX &nbsp; / &nbsp; WebGL2</small><h1>原版与 C++20 逐帧对照</h1>
<div>同一组输入、随机序列和时间戳。下方按 RGBA8 实测数据绘制，相同 SHA-256 的帧共用一份无损数据。</div>
<nav><select id="scene" aria-label="场景"></select><select id="bg" aria-label="背景"><option value="14283f">深色底</option><option value="dcefff">浅蓝底</option><option value="ffffff">纯白底</option><option value="000000">黑底</option></select>
<select id="zoom" aria-label="取景"><option value="1">完整画面</option><option value="2">中心 2×</option><option value="4">中心 4×</option></select>
<output id="size"></output></nav><section>
<article><strong>原版 · WebGL2</strong><canvas></canvas></article>
<article><strong>C++ · Direct3D 11</strong><canvas></canvas></article>
<article><strong>C++ · OpenGL</strong><canvas></canvas></article></section>
<footer><button id="prev">上一帧</button><button id="next">下一帧</button><input type="range" min="0" id="time" aria-label="时间"><output id="at"></output></footer>
<b id="status"></b><aside id="hash"></aside>
<p>背景使用 Screen 公式合成。纯白无法继续加亮。差异统计取合成前的完整 RGBA，包含透明度，不受缩放和背景影响。</p></main>
<script>
const frames=FRAMES_JSON, data=STORE_JSON;
const names={hd:'1080p 单击',click:'单击',drag:'拖尾',repeat:'连击与取消',hover:'悬停与接管',theme:'主题色',boundary:'生命周期边界',stress:'快速往返'};
const $=id=>document.getElementById(id),scene=$('scene'),time=$('time');
for(const key in names)if(frames[key])scene.add(new Option(names[key],key));
let ticket=0;
async function decode(key){
 const bytes=Uint8Array.from(atob(data[key]),c=>c.charCodeAt(0));
 return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())
}
async function show(){
 const id=++ticket,{w,h,dpr,rows}=frames[scene.value], [ms,...keys]=rows[+time.value];
 const cache=new Map();for(const key of keys)if(!cache.has(key))cache.set(key,await decode(key));
 if(id!==ticket)return;
 const colors=$('bg').value.match(/../g).map(x=>parseInt(x,16)),z=+$('zoom').value;
 const a=cache.get(keys[0]),diff=[0,0,0];
 document.querySelectorAll('canvas').forEach((canvas,index)=>{
   const b=cache.get(keys[index]);
   canvas.width=Math.floor(w/z);canvas.height=Math.floor(h/z);
   const ctx=canvas.getContext('2d'),img=ctx.createImageData(w,h),dst=img.data;
   for(let i=0;i<b.length;i+=4){
     for(let c=0;c<3;c++)dst[i+c]=255-(255-colors[c])*(255-b[i+c])/255;
     dst[i+3]=255;
     if(a!==b)for(let c=0;c<4;c++)diff[index]+=Number(a[i+c]!==b[i+c]);
   }
   ctx.putImageData(img,Math.floor((canvas.width-w)/2),Math.floor((canvas.height-h)/2))
 });
 $('size').textContent=w+' × '+h+' px  /  DPR '+dpr;
 $('at').textContent=(+time.value+1)+' / '+rows.length+'   '+ms+' ms';
 $('status').textContent='与原版不同的通道值　 D3D11  '+diff[1]+'　 OpenGL  '+diff[2];
 $('hash').textContent='RGBA SHA-256  '+Array.from(cache.keys()).join(' / ');
}
function reset(){time.max=frames[scene.value].rows.length-1;time.value=6;show()}
scene.onchange=reset;time.oninput=$('zoom').onchange=$('bg').onchange=show;
$('prev').onclick=()=>{time.stepDown();show()};$('next').onclick=()=>{time.stepUp();show()};reset()
</script>"""
args.html.write_text(page.replace('FRAMES_JSON',json.dumps(frames)).replace('STORE_JSON',json.dumps(store)),encoding='utf8')
