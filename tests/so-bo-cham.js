// So bộ chấm điền khuyết bản cũ và bản mới (js/quiz.js) trên mọi câu điền khuyết của đề có sẵn (data/banks/: câu của đề cố định
// và câu riêng của đề ngẫu nhiên; Phiên 9ab, L55) và một nhóm câu chữ kiểu quản trị viên nhập, với nhiều cách gõ.
// Chạy: node tests/so-bo-cham.js [bản cũ, mặc định c66061e: bộ chấm sau L35, Phiên 9k] → dòng thứ hai “Tự kiểm: … đã so đủ”,
// ba dòng cuối là 0 (không có chỗ khác).
// Sửa bộ chấm câu điền thì so với bản mặc định, ghi các chỗ khác vào Pull Request, rồi đổi bản mặc định sang commit của phiên đó.
// Bản sao nông (git clone --depth) có thể thiếu commit đó: chạy git fetch --unshallow trước.
// Tự kiểm (L55): số câu của đề có sẵn đã so phải bằng số câu điền khuyết đếm thẳng trong các file câu hỏi; khác thì dòng cuối là
// “LỖI tự kiểm”, thoát mã 1 (có cách ghi đề mới mà dòng lấy câu bỏ sót hay lấy hai lần).
const fs=require('fs'),vm=require('vm'),cp=require('child_process'),R=__dirname+'/../';
function load(src){const w={};vm.runInNewContext(src,{window:w});return w.Quiz.isRight}
const oldR=load(cp.execSync('git show '+(process.argv[2]||'c66061e')+':js/quiz.js',{cwd:R}).toString()),newR=load(fs.readFileSync(R+'js/quiz.js','utf8'));
// câu của đề có sẵn: mọi câu của đề cố định và câu riêng của đề ngẫu nhiên (q.src là mã đề ngẫu nhiên, như cacCau của tests/de-chung.js);
// kho của đề ngẫu nhiên còn gộp câu của các đề cố định trong from, các câu đó đã lấy ở đề cố định
let qs=[],rieng=0;require('./nap-de.js').napDe().forEach(b=>(b.questions||[]).forEach((q,i)=>{if(q.type==='fill'&&(!b.pool||q.src===b.id)){qs.push({id:b.id+'#'+i,q});if(b.pool)rieng++}}));
const coSan=qs.length;
// tự kiểm: nạp lại danh mục và các file câu hỏi trong một vm riêng (như đầu napDe của tests/nap-de.js), đếm câu điền khuyết trong mọi mục
// của window.ONTAP_SEED_QUESTIONS (đề cố định, câu riêng của đề ngẫu nhiên); file, mục không có trong danh mục thì tests/kiem-tra-de.js báo lỗi
const demThang=(()=>{const ctx=vm.createContext({window:{}}),run=f=>vm.runInContext(fs.readFileSync(R+f,'utf8'),ctx,{filename:f});run('data/banks/index.js');
 [...new Set(ctx.window.ONTAP_SEED_BANKS.map(b=>b.file))].forEach(f=>run('data/banks/'+f));
 return Object.values(ctx.window.ONTAP_SEED_QUESTIONS||{}).reduce((s,v)=>s+((v&&v.questions)||[]).filter(q=>q&&q.type==='fill').length,0)})();
// câu chữ kiểu quản trị viên nhập (Quiz.parse) — không được chấm đúng nhầm; them: cách gõ thêm riêng cho câu đó
const admin=[
 {q:'Bạn ngủ đủ ___ tiếng mỗi ngày.',ans:['tám','8']},{q:'Thủ đô nước ta là ___ .',ans:['Hà Nội']},
 {q:'Nước đá là nước ở thể ___ rắn',ans:['thể']},{q:'Con vật kêu meo meo là con ___ nhà',ans:['mèo']},
 {q:'Từ trái nghĩa với "cao" là ___',ans:['thấp']},{q:'(−3) · 4 = ___',ans:['-12']},{q:'___ kg là khối lượng con heo',ans:['80']},
 {q:'Một năm có ___ tháng',ans:['mười hai','12']},{q:'Sông ___ chảy qua Hà Nội',ans:['Hồng']},{q:'Âm ___ không',ans:['-']},{q:'Góc bẹt bằng ___°',ans:['180']},{q:'Diện tích là ___ m²',ans:['5']},{q:'Lũy thừa: 4 = 2___',ans:['²']},{q:'1 250 g = ___ kg',ans:['1,25']},
 {q:'Viết phân số tối giản: 1/2 + 1/4 = ___',ans:['3/4']},
 {q:'1/2 kg + 1/4 kg = ___ kg',ans:['3/4'],them:['3/4 kg','3/4kg','3 / 4 kg','3/4 KG','6/8 kg','0,75 kg','3/4 g']},
 {q:'1/4 kg − 1 kg = ___ kg',ans:['−3/4'],them:['-3/4','–3/4','- 3/4','− 3/4','-3/4 kg','- 3/4 kg','–3/4 kg','3/4','3/4 kg','-6/8','-6/8 kg','-0,75 kg']},
 {q:'Viết phân số tối giản: 1/4 − 1 = ___',ans:['-3/4'],them:['−3/4','–3/4','- 3/4','− 3/4','-3/4 kg','3/4','-6/8','−6/8']},
 {q:'Viết dưới dạng hỗn số: −3/2 = ___',ans:['−1 1/2'],them:['-1 1/2','- 1 1/2','–1 1/2','1 1/2','-11/2','-3/2']}];
admin.forEach((q,i)=>qs.push({id:'admin#'+i,q:Object.assign({type:'fill'},q)}));
const unit=q=>((q.q.split('___')[1]||'').trim().split(/\s+/)[0]||'').replace(/[.,;:!?]+$/,'');
const others=[...new Set(qs.flatMap(x=>x.q.ans))];
let n=0,diff=[],newWrongAccept=[];
for(const {id,q} of qs){const u=unit(q),G=new Set();
 for(const a of q.ans){[a,a.replace(',','.'),a+'.',a+' ',' '+a,a.toUpperCase(),a.replace(/\s/g,''),'('+a+')','( '+a+' ).','('+a,a+')',a+' '+u,a+u,a+'  '+u+'.','('+a+') '+u,u+' '+a,a+' '+u+' '+u,a+' '+u.normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d'),a+u.replace('²','2'),a+' '+u.replace('²','2'),a+' '+u.replace('²',''),a.slice(0,-1),a+'x','x'+a,a+' '+a,a.replace('/',' / '),a.replace('/','/ '),a.replace('/',' /')].forEach(g=>G.add(g));
  if(/^[-−]?\d/.test(a)){const v=parseFloat(a.replace(/[\s.]/g,'').replace(',','.').replace('−','-'));[v+1,v-1,-v,v*10,v/10].forEach(z=>{const s=String(z);G.add(s);G.add('('+s+')');G.add(s+' '+u);G.add('('+s+') '+u)})}}
 ['', ' ', '()', '(', ')', u, '('+u+')', 'abc', 'không biết', '???', '0', '(0)', '-', '( )', u+' '+u].concat(q.them||[]).forEach(g=>G.add(g));
 for(let k=0;k<6;k++)G.add(others[(id.length*7+k*13)%others.length]);
 for(const g of G){n++;const o=oldR(q,g),m=newR(q,g);if(o!==m){diff.push(`${id} | "${g}" | cũ ${o} → mới ${m} | ans ${JSON.stringify(q.ans)} | q: ${q.q}`);if(m&&!o)newWrongAccept.push(g)}}}
console.log(`Số câu điền khuyết: ${qs.length} (${coSan} câu của đề có sẵn, trong đó ${rieng} câu riêng của đề ngẫu nhiên; ${admin.length} câu chữ kiểu quản trị viên nhập) · số cách gõ đã so: ${n}`);
if(demThang===coSan)console.log(`Tự kiểm: đếm thẳng trong các file câu hỏi có ${demThang} câu điền khuyết, đã so đủ.`);
console.log('Khác nhau:',diff.length);if(process.env.CHI_TIET)diff.forEach(d=>console.log('  '+d));
const lost=diff.filter(d=>/cũ true → mới false/.test(d));console.log('Cũ đúng → mới sai:',lost.length);
// Mọi trường hợp cũ sai → mới đúng phải là: bỏ ngoặc hoặc bỏ từ in sau ___, hoặc đổi dấu chấm thập phân thành dấu phẩy (L31),
// hoặc bỏ khoảng trắng quanh "/" (L32), hoặc viết dấu trừ đầu chữ và khoảng trắng ngay sau nó đúng như đáp án ("−", "–", "-";
// L35), thì cũ đã chấm đúng.
const strip=g=>{let s=g.trim().replace(/[.!?;:]+$/,'').trim();const m=/^\(\s*(.+?)\s*\)(.*)$/.exec(s);if(m)s=(m[1]+m[2]).trim();return s};
let bad=0;for(const {id,q} of qs){const u=unit(q).toLowerCase(),tru=q.ans.map(a=>(/^\s*([-−–]\s*)/.exec(a)||[])[1]).filter(Boolean);for(const d of diff.filter(d=>d.startsWith(id+' |'))){const g=d.split(' | ')[1].slice(1,-1);let s=strip(g);const F=x=>x.normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').toLowerCase().replace(/2/g,'²');for(let k=1;u&&k<=s.length;k++)if(F(s.slice(-k))===F(u)){s=s.slice(0,-k).trim();break}s=strip(s);if(![s,s.replace(/^(-?\d+)\.(\d+)$/,'$1,$2'),s.replace(/\s*\/\s*/g,'/')].concat(tru.map(m=>s.replace(/^[-−–]\s*/,m))).some(x=>oldR(q,x))){bad++;console.log('NGHI:',d)}}}
console.log('Chấm đúng nhầm (sau khi bỏ ngoặc/đơn vị mà bản cũ vẫn chấm sai):',bad);
if(demThang!==coSan){process.exitCode=1;console.log(`LỖI tự kiểm: đếm thẳng trong các file câu hỏi có ${demThang} câu điền khuyết, script so ${coSan} câu của đề có sẵn`+
 ` (${coSan<demThang?'thiếu':'thừa'} ${Math.abs(demThang-coSan)}). Sửa dòng lấy câu: mọi câu của đề cố định và câu riêng của đề ngẫu nhiên (q.src là mã đề ngẫu nhiên), mỗi câu một lần.`)}
if(bad||lost.length)process.exitCode=1;
