const majors={DGA:{name:'Digital Arts',title:'นักเสกจินตนาการ',district:'ย่านศิลป์: ตรอกจินตนาการ',color:'#B56CFF',desc:'คุณมองเห็นตัวละคร โลก และเรื่องราวที่ยังไม่มีใครเห็น แล้วทำให้มันมีรูปร่างขึ้นมา'},DGD:{name:'Digital Graphic Design',title:'นักออกแบบประจำเมือง',district:'ย่านดีไซน์: ถนนแบรนด์',color:'#B6FF3B',desc:'คุณเปลี่ยนความคิดให้กลายเป็นภาพที่ชัดเจน มีเอกลักษณ์ และสื่อสารกับผู้คนได้'},IGD:{name:'Interactive and Game Design',title:'นักสร้างสนามเล่น',district:'ย่านเกม: สนามเล่น',color:'#00E5FF',desc:'คุณชอบคิดระบบ กติกา และประสบการณ์ที่ชวนให้คนเข้ามามีส่วนร่วม'},AFX:{name:'Computer Animation and Visual Effects',title:'นักปั้นภาพให้มีชีวิต',district:'ย่านภาพยนตร์: สตูดิโอหลังกำแพง',color:'#FF3CAC',desc:'คุณทำให้ภาพและไอเดียที่เป็นไปไม่ได้ดูเหมือนจริงและมีชีวิต'},DEN:{name:'Digital Entertainment',title:'นักรวมใจคนทั้งเมือง',district:'ย่านบันเทิง: ลานเวที',color:'#FFB547',desc:'คุณเชื่อมผู้คนเข้าหากันด้วยเรื่องเล่า คอนเทนต์ และประสบการณ์ที่แบ่งปันร่วมกัน'}};

const scenes=[

{chapter:'บทที่ 1 · พลังงานหลักขัดข้อง',title:'ตื่นขึ้นมา',intro:'ระบบพลังงานหลักของ Imagine City ขัดข้อง สีสันและชีวิตชีวาของเมืองกำลังหายไป Digital Spirit ปรากฏตัวขึ้นเพื่อช่วยนำทาง ภารกิจแรกของเธอคือ…',o:[['หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง','DGA'],['เดินดูป้ายที่ตัวอักษรซีดจนอ่านไม่ออก แล้วลองจัดใหม่ให้อ่านง่ายขึ้น','DGD'],['ถามดวงไฟว่าเมืองนี้มีกติกาอะไร แล้วจะผ่านด่านไปได้ยังไง','IGD'],['ลองดันของรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงนิ่งสนิทแบบนี้','AFX'],['ตะโกนเรียกคนในเมืองให้มารวมกันที่จัตุรัส','DEN']]},

{chapter:'บทที่ 1 · ตื่นขึ้นในเมืองไร้สี',title:'ของติดตัว',intro:'ดวงไฟบอกว่าพกไปได้แค่ชิ้นเดียว เธอเลือกหยิบ…',o:[['สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า','DGA'],['ชุดสีกับตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง','DGD'],['ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น','IGD'],['กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้','AFX'],['ไมโครโฟนที่เสียงดังไปทั่วทั้งเมือง','DEN']]},

{chapter:'บทที่ 1 · ตื่นขึ้นในเมืองไร้สี',title:'ทางแยกห้าสาย',intro:'ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน เธอเดินเข้าสายไหนก่อน',o:[['สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด','DGA'],['สายที่เต็มไปด้วยป้ายร้านและโลโก้','DGD'],['สายที่มีเสียงเกมกับแสงไฟหลากสี','IGD'],['สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์','AFX'],['สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน','DEN']]},

{chapter:'บทที่ 2 · ปัญหาของชาวเมือง',title:'สะพานที่พังครึ่งหนึ่ง',intro:'สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีคนรออยู่ เธอจะข้ามไปยังไง',o:[['วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ','DGA'],['ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง','DGD'],['ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง','IGD'],['ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น','AFX'],['ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ','DEN']]},

{chapter:'บทที่ 2 · ปัญหาของชาวเมือง',title:'เด็กน้อยร้องไห้',intro:'เด็กคนหนึ่งนั่งร้องไห้อยู่ข้างทาง ตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว เธอช่วยหนูน้อยยังไง',o:[['วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้','DGA'],['ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้','DGD'],['สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น','IGD'],['ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้','AFX'],['ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น','DEN']]},

{chapter:'บทที่ 2 · ปัญหาของชาวเมือง',title:'ร้านเก่าแก่ที่ใกล้ปิด',intro:'เจ้าของร้านเล่าว่าไม่มีใครรู้จักร้านเขาแล้ว เธอตอบเขาว่า…',o:[['“หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร”','DGA'],['“หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน”','DGD'],['“หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ”','IGD'],['“หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก”','AFX'],['“หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา”','DEN']]},

{chapter:'ด่านทดสอบหน้าประตูหินผา',title:'พร้อมฝึกอะไรทุกวัน',intro:'ไม่ว่าเธอจะเดินมาจากย่านไหน ทุกคนต้องเจอประตูหินบานใหญ่ก่อนไปต่อ ประตูถามว่า “เธอพร้อมฝึกอะไรทุกวัน”',o:[['จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว','DGD'],['วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น','DGA'],['คิดเป็นระบบ เป็นขั้นเป็นตอน','IGD'],['ทำให้ภาพเคลื่อนไหวและดูสมจริง','AFX'],['พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน','DEN']]},

{chapter:'บทที่ 4 · เพื่อนร่วมทาง',title:'เจอเพื่อนสี่คน',intro:'ที่ลานน้ำพุ เธอเจอนักเดินทางอีกสี่คน แต่ละคนมีของที่ตัวเองยังทำไม่ได้ เธอเลือกเป็นคนที่…',o:[['ช่วยวาดภาพให้ทุกคนเห็นตรงกัน','DGA'],['ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ','DGD'],['คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก','IGD'],['ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง','AFX'],['เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน','DEN']]},

{chapter:'บทที่ 4 · เพื่อนร่วมทาง',title:'เพื่อนเห็นไม่ตรงกัน',intro:'กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน เธอทำอะไร',o:[['ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น','DGD'],['วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง','DGA'],['ลองไปทั้งสองทาง แล้วดูผลลัพธ์','IGD'],['ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง','AFX'],['ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้','DEN']]},

{chapter:'บทที่ 5 · คืนเทศกาล',title:'ขึ้นเวที',intro:'ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ที่ยังว่างอยู่ ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…',o:[['ภาพวาดขนาดยักษ์','DGA'],['ภาพลักษณ์ใหม่ของเมือง ที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน','DGD'],['เกมที่ทั้งเมืองเข้ามาเล่นพร้อมกัน','IGD'],['โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง','AFX'],['การแสดงสดที่ทุกคนร่วมได้','DEN']]},

{chapter:'บทที่ 5 · คืนเทศกาล',title:'สีกลับมาแล้ว',intro:'เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ เธออยากให้พวกเขาจำเธอว่าเป็นใคร',o:[['คนที่ให้กำเนิดตัวละครที่ทุกคนรัก','DGA'],['คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์','DGD'],['คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น','IGD'],['คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง','AFX'],['คนที่ทำให้ทุกคนมารวมกันได้','DEN']]}

];

const districts={DGA:{name:'ย่านศิลป์: ตรอกจินตนาการ',ask:'เธออยากเป็นคนแบบไหนในเมืองนี้',jobs:[['สร้างตัวละครให้ทั้งโลกจำได้','Character Designer'],['วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต','Concept Artist / Background Artist'],['เล่าเรื่องด้วยภาพหลายช่อง','Webtoon / Comic / Storyboard Artist'],['ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม','Illustrator / Art Toy / Sticker Creator']]},DGD:{name:'ย่านดีไซน์: ถนนเอกลักษณ์',ask:'ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน',jobs:[['ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน','Brand Identity Designer'],['หน้าจอแอปและเว็บไซต์ของเมือง','UI Designer'],['กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บไว้','Packaging Designer'],['โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง','Art Director / Key Visual Designer']]},IGD:{name:'ย่านเกม: สนามแห่งการเล่น',ask:'เกมของเธอจะเริ่มจากอะไร',jobs:[['คิดกติกาและระบบให้คนเล่นแล้วติดใจ','Game Designer / Level Designer'],['ออกแบบฉากและตัวละครในเกม','Game Artist'],['สร้างโลกเสมือนที่เดินเข้าไปได้จริง','VR / AR Designer'],['ดูแลทีมให้เกมไปถึงมือผู้เล่นได้','Game Producer']]},AFX:{name:'ย่านภาพยนตร์: กำแพงแห่งเรื่องราว',ask:'เธออยากคุมฉากไหนของหนังเรื่องนี้',jobs:[['ตัวละครที่ขยับเหมือนมีชีวิตจริง','3D Animator / Rigging Artist'],['ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า','3D Modeler / Texture Artist'],['ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ','VFX Artist'],['รวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว','Compositor']]},DEN:{name:'ย่านบันเทิง: ลานเวที',ask:'บทบาทไหนทำให้เธอใจเต้นแรงที่สุด',jobs:[['คิดรายการและคอนเทนต์ที่คนรอดู','Content Creator / Scriptwriter'],['จัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน','Event / Show Producer'],['เบื้องหลังตัวตนเสมือนและสตรีมเมอร์','Virtual Talent / Streaming Producer'],['ทำให้ชุมชนแฟนคลับเติบโต','Entertainment Marketer / Community Manager']]}};

const pairNames={'DGA-DGD':'นักออกแบบที่เล่าเรื่องด้วยภาพวาด','AFX-DGD':'นักออกแบบที่ทำให้ภาพขยับ','DGD-IGD':'นักออกแบบประสบการณ์','DEN-DGD':'นักออกแบบที่เล่าเรื่องเก่ง','AFX-DGA':'นักวาดที่ทำให้ภาพมีชีวิต','DGA-IGD':'นักวาดโลกของเกม','DEN-DGA':'ครีเอเตอร์สายวาด','AFX-IGD':'นักสร้างโลกเสมือนจริง','AFX-DEN':'นักเล่าเรื่องด้วยภาพยนตร์','DEN-IGD':'นักสร้างสนามเล่นให้คนมารวมกัน'};

const endings={

DGA:{title:'นักรังสรรค์จินตนาการ',story:'ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า “นี่แหละโลกที่เราเคยฝันถึง”',careers:['Illustrator','Concept Artist','Character Designer','Webtoon / Comic Artist','Storyboard Artist','Background Artist','Art Toy Designer','Sticker / LINE Creator',"Children's Book Illustrator",'Visual Development Artist']},

DGD:{title:'นักสร้างอัตลักษณ์แห่งธานี',story:'ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน',careers:['Graphic Designer','Brand Identity Designer','Art Director','UI Designer','Packaging Designer','Editorial Designer','Social Media Designer','Motion Graphic Designer','Poster / Key Visual Designer','Creative Director']},

IGD:{title:'นักสร้างเป้าหมายแห่งเกม',story:'ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ',careers:['Game Designer','Level Designer','Game Artist','UI/UX Designer for Games','VR / AR Designer','Game Producer','Narrative Designer','Technical Artist','Playtest Designer','Esports Content Producer']},

AFX:{title:'ผู้มอบชีวิตแด่ภาพ',story:'ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว',careers:['3D Animator','3D Modeler','VFX Artist','Compositor','Rigging Artist','Lighting Artist','Texture Artist','Motion Capture Artist','Layout / Previs Artist','Visual Effects Supervisor']},

DEN:{title:'ผู้รวมใจให้เป็นหนึ่ง',story:'เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน',careers:['Content Creator','Event / Show Producer','Streaming Producer','VTuber / Virtual Talent Producer','Entertainment Marketer','Social Media Manager','Video Producer','Community Manager','Scriptwriter','Brand Experience Designer']}

};

const app=document.getElementById('app');let answers=Array(scenes.length).fill(null),step=-1,quizOrder=[],selectedJob={},formData={},lastEnergy=null;const codes=['DGA','DGD','IGD','AFX','DEN'];

function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

function landing(){step=-1;app.innerHTML=`<section class="hero fade"><div><div class="eyebrow">DISCOVER · ก่อนออกเดินทาง</div><h1>IMAGINE<br><em>CITY</em></h1><p>Imagine City เมืองแห่งอนาคตที่เคยเต็มไปด้วยสีสันและความคิดสร้างสรรค์ แต่ระบบพลังงานหลักขัดข้อง ทำให้สีสันและชีวิตชีวาของเมืองค่อย ๆ หายไป Digital Spirit จะช่วยนำทางเธอตามหาพลังงานสีทั้ง 5 และฟื้นฟูเมืองให้กลับมามีชีวิตอีกครั้ง</p><div class="phaseFlow"><div class="phaseStep"><b>Discover</b><span>สำรวจเมือง</span></div><div class="phaseStep"><b>Interact</b><span>พบเรื่องราว</span></div><div class="phaseStep"><b>Choose</b><span>เลือกคำตอบ</span></div><div class="phaseStep"><b>Collect</b><span>สะสมพลังสี</span></div><div class="phaseStep"><b>Reboot</b><span>ฟื้นฟูเมือง</span></div></div><button class="cta" onclick="start()">เริ่มออกเดินทาง <span>↗</span></button><p class="small"><b>Every Choice Creates Your Color.</b><br>ทุกการตัดสินใจ คือการสร้างสีสันที่เป็นตัวตนของคุณ</p></div><div class="city"><div class="stars"></div><div class="moon"></div><div class="neon">DIGITAL SPIRIT</div><div class="building b1"></div><div class="building b2"></div><div class="building b3"></div><div class="building b4"></div><div class="street"></div><div class="beam"></div></div></section>`}

function syncCityColor(){const answered=answers.filter(x=>x!==null).length;document.querySelectorAll("#cityBackground .colorSpot").forEach((spot,i)=>spot.classList.toggle("active",i<answered));document.querySelector("#cityBackground .cityFullColor").classList.toggle("active",answered===scenes.length)}

function start(){
  if(bgMusic && bgMusic.paused){
    bgMusic.play().then(()=>{
      musicToggle.textContent="♫ MUSIC ON";
      musicToggle.classList.add("playing");
    }).catch(error=>{
      console.log("Music error:",error);
    });
  }

  answers=Array(scenes.length).fill(null);
  syncCityColor();
  selectedJob={};
  lastEnergy=null;
  quizOrder=[...Array(scenes.length).keys()];
  step=0;
  showScene();
}

function showScene(){const i=quizOrder[step],s=scenes[i],opts=shuffle(s.o.map((o,j)=>({o,j})));let pct=(step/scenes.length)*100;const energy=lastEnergy?`<div class="energyChip"><i class="energyOrb" style="background:${majors[lastEnergy].color};box-shadow:0 0 18px ${majors[lastEnergy].color}"></i><span>COLLECT · เก็บพลังสีแล้ว</span></div>`:'';app.innerHTML=`<section class="screen fade"><div class="progressHead"><span>${s.chapter}</span><span>${step+1} / ${scenes.length}</span></div><div class="track"><div class="fill" style="width:${pct}%"></div></div>${collectionDock()}<div class="eyebrow">INTERACT · ฉาก ${step+1}</div>${energy}<h2 class="question">${s.title}</h2><p class="sceneIntro">${s.intro}</p><div class="choices">${opts.map(({o,j},n)=>`<button class="choice" onclick="answer(${i},${j})"><span class="num">${String(n+1).padStart(2,'0')}</span><span class="choiceText">${o[0]}</span></button>`).join('')}</div><div class="nav"><button class="ghost" onclick="back()">← ย้อนกลับ</button><span class="small">CHOOSE · เลือกคำตอบที่ตรงกับตัวเอง</span></div></section>`}

function answer(i,j){answers[i]=j;syncCityColor();lastEnergy=scenes[i].o[j][1];if(step===5){showDistricts();return}if(step<scenes.length-1){step++;showScene()}else survey()}

function back(){if(step===0){landing();return}if(step===6){showDistricts();return}step--;const prior=quizOrder[step-1];lastEnergy=step>0&&answers[prior]!==null?scenes[prior].o[answers[prior]][1]:null;showScene()}

function scores(until=answers.length){let sc=Object.fromEntries(codes.map(x=>[x,0]));for(let i=0;i<until;i++){let j=answers[i];if(j!==null)sc[scenes[i].o[j][1]]++}return sc}

function collectionDock(){const sc=scores(),order=["AFX","DEN","DGA","IGD","DGD"];return `<div class="collectionDock"><span>COLLECT · พลังงานสี</span><div class="energyMascots">${order.map(k=>`<span class="energyMascotSlot ${sc[k]>0?'active':''} ${lastEnergy===k?'recent':''}" style="--energy-color:${majors[k].color}" title="${majors[k].name}"><img src="./mascot-${k.toLowerCase()}.gif?v=20261127-7" alt="${majors[k].name}" /></span>`).join('')}</div></div>`}function leaders(sc){let arr=codes.map(k=>[k,sc[k]]).sort((a,b)=>b[1]-a[1]),tieResolved=false;if(arr[0][1]===arr[1][1]){let last=answers[scenes.length-1],lastCode=last==null?null:scenes.at(-1).o[last][1];if(lastCode){const i=arr.findIndex(x=>x[0]===lastCode);if(i>0)arr.unshift(arr.splice(i,1)[0]);tieResolved=true}}let win=arr[0][0],second=arr[1][0];return {arr,win,second,mixed:arr[0][1]-arr[1][1]<=1&&!tieResolved}}

function districtKeys(){let sc=scores(6),arr=codes.map(k=>[k,sc[k]]).sort((a,b)=>b[1]-a[1]);return arr[0][1]-arr[1][1]<=1?arr.slice(0,2).map(x=>x[0]):[arr[0][0]]}

function showDistricts(){let keys=districtKeys();keys.forEach(k=>{if(selectedJob[k]===undefined)selectedJob[k]=null});app.innerHTML=`<section class="screen fade"><div class="progressHead"><span>บทที่ 3 · ย่านของเธอ</span><span>${keys.length===2?'สองย่านที่ใกล้ใจ':'ย่านที่ใกล้ใจที่สุด'}</span></div><div class="track"><div class="fill" style="width:55%"></div></div>${collectionDock()}<div class="eyebrow">แสงไฟพาเธอมาถึง</div><h2 class="question">เลือกอาชีพที่เรียกหาเธอ</h2><p class="sceneIntro">${keys.length===2?'คะแนนสูสีกัน เมืองจึงเปิดให้เธอเห็นสองย่าน':'คะแนนหลังฉาก 2.3 พาเธอมายังย่านที่นำอยู่'} เลือกอาชีพหนึ่งอย่างใน${keys.length===2?'แต่ละย่าน':'ย่านนี้'} เรื่องราวจะจำตัวเลือกของเธอไว้</p><div class="districtGrid">${keys.map(k=>`<div class="panel"><div class="pill">${majors[k].name}</div><h3>${districts[k].name}</h3><p style="color:#bfbac5">${districts[k].ask}</p><div class="career">${districts[k].jobs.map(([q,job],j)=>`<button class="${selectedJob[k]===j?'sel':''}" onclick="pickJob('${k}',${j})">${q}<br><span class="small">${job}</span></button>`).join('')}</div></div>`).join('')}</div><div class="nav"><button class="ghost" onclick="step=5;showScene()">← ย้อนกลับ</button><button class="cta" onclick="continueFromDistrict()" ${keys.some(k=>selectedJob[k]===null)?'disabled style="opacity:.45;cursor:not-allowed"':''}>เดินทางต่อ ↗</button></div></section>`}

function pickJob(k,j){selectedJob[k]=j;showDistricts()}

function continueFromDistrict(){if(districtKeys().some(k=>selectedJob[k]===null||selectedJob[k]===undefined))return;step=6;showScene()}

function survey(){app.innerHTML=`<section class="screen fade"><div class="progressHead"><span>ประตูสุดท้าย: บัตรผ่านนักเดินทาง</span><span>กรอกเท่าที่สะดวก</span></div><div class="track"><div class="fill" style="width:92%"></div></div>${lastEnergy?`<div class="energyChip"><i class="energyOrb" style="background:${majors[lastEnergy].color};box-shadow:0 0 18px ${majors[lastEnergy].color}"></i><span>COLLECT · เก็บพลังสีแล้ว</span></div>`:""}${collectionDock()}<div class="eyebrow">ก่อนขึ้นเวทีใหญ่</div><h2 class="question">เมืองอยากรู้จักเธออีกนิด</h2><p class="sceneIntro">กรอกเท่าที่สะดวกได้เลย ข้อไหนไม่อยากตอบก็ข้ามได้</p><div class="fieldgrid"><div class="field"><label>1. ชื่อเล่นของเธอ</label><input id="f_name" placeholder="ไม่บังคับ"></div><div class="field"><label>2. ตอนนี้เรียนอยู่ชั้นไหน</label><select id="f_grade"><option value="">ข้ามได้</option><option>ม.4</option><option>ม.5</option><option>ม.6</option><option>ปวช.</option><option>ปวส.</option><option>อื่น ๆ</option></select></div><div class="field wide"><label>3. เรียนสายอะไรอยู่</label><div class="checkrow">${['ศิลป์-คำนวณ','ศิลป์-ภาษา','วิทย์-คณิต','สายอาชีพ','อื่น ๆ'].map(x=>`<label><input type="checkbox" name="interest" value="${x}"> ${x}</label>`).join('')}</div></div><div class="field"><label>4. อยู่จังหวัดอะไร</label><input id="f_province" placeholder="ไม่บังคับ"></div><div class="field wide"><label>5. รู้จักคณะนี้จากที่ไหน</label><div class="checkrow">${['Facebook','Instagram','TikTok','เพื่อนหรือรุ่นพี่','ครูแนะแนว','งานกิจกรรม','อื่น ๆ'].map(x=>`<label><input type="checkbox" name="source" value="${x}"> ${x}</label>`).join('')}</div></div><div class="field wide"><label>6. เลือกปัจจัยที่มีผลต่อการเลือกคณะ ไม่เกิน 2 ข้อ</label><div class="checkrow">${['ค่าเทอม','ทุนการศึกษา','ชื่อเสียงมหาวิทยาลัย','อาชีพหลังเรียนจบ','ผลงานของรุ่นพี่','การเดินทาง','ความชอบของตัวเอง','ผู้ปกครองสนับสนุน'].map(x=>`<label><input type="checkbox" name="interest2" value="${x}" onchange="limitChecks(this)"> ${x}</label>`).join('')}</div></div><div class="field wide"><label>7. ตอนนี้อยู่ขั้นตอนไหนของการเลือกคณะ</label><select id="f_status"><option value="">ข้ามได้</option><option>เพิ่งเริ่มหาข้อมูล</option><option>กำลังเปรียบเทียบหลายที่</option><option>ตั้งใจสมัครแล้ว</option><option>รอผลสอบที่อื่นก่อน</option></select></div><div class="field wide"><label>8. เคยทำงานสร้างสรรค์อะไรบ้าง (เลือกได้หลายข้อ)</label><div class="checkrow">${['วาดรูป','ออกแบบ','ตัดต่อวิดีโอ','ทำเกม','จัดกิจกรรม','ถ่ายคอนเทนต์','ยังไม่เคยเลย'].map(x=>`<label><input type="checkbox" name="experience" value="${x}"> ${x}</label>`).join('')}</div></div><div class="field wide"><label>9. อยากรับข่าวสารของคณะทางไหน</label><div class="checkrow">${['LINE','อีเมล','Facebook','Instagram','โทรศัพท์'].map(x=>`<label><input type="checkbox" name="contact" value="${x}"> ${x}</label>`).join('')}</div></div></div><div class="nav"><button class="ghost" onclick="step=10;showScene()">← กลับไปฉากก่อน</button><button class="cta" onclick="showResult()">ไปดูผลลัพธ์ ↗</button></div></section>`}

function limitChecks(el){let a=[...document.querySelectorAll('input[name="interest2"]:checked')];if(a.length>2){el.checked=false;}}

function closeResultPopup(){document.getElementById("resultPopup")?.remove()}

function showResult(){

 const sc=scores(),L=leaders(sc),selected=L.mixed?[L.win,L.second]:[L.win],pair=selected.slice().sort().join('-'),title=selected.length===2?pairNames[pair]:majors[L.win].title,near=districtKeys();

 const endingsHtml=selected.map(k=>{const picked=selectedJob[k]!==undefined&&selectedJob[k]!==null?districts[k].jobs[selectedJob[k]][1]:endings[k].careers[0];const pickedParts=picked.split(/\s*\/\s*/);const careers=[picked,...endings[k].careers.filter(x=>!pickedParts.includes(x))];return `<article class="panel"><h3>${endings[k].title} [${k}]</h3><p>${endings[k].story}</p><b>อาชีพที่เกี่ยวข้อง:</b><ul class="careerList">${careers.map(x=>`<li>${x}</li>`).join('')}</ul><b>เรียนได้ที่:</b> ${majors[k].name}</article>`}).join('');

 app.innerHTML=`<section class="screen fade"><div class="eyebrow">REBOOT · ฟื้นฟูเมือง</div><div class="resultTop reboot"><div class="eyebrow">${selected.length===2?'ผลลัพธ์ผสม':majors[L.win].name}</div><h2>${title}</h2></div>${collectionDock()}${selected.length===2?`<div class="mixedMascotPair">${selected.map(k=>`<div class="mixedMascot" style="--energy-color:${majors[k].color}"><img src="./mascot-${k.toLowerCase()}.gif?v=20261127-7" alt="${majors[k].name}" /><span>${majors[k].name}</span></div>`).join('')}</div>`:''}<div class="resultGrid"><div class="panel"><h3>ย่านในบทที่ 3</h3><p>${near.map(k=>majors[k].district).join(' + ')}</p></div><div class="panel"><h3>เรียนได้ที่</h3><ul class="careerList">${selected.map(k=>`<li>${majors[k].name}</li>`).join('')}</ul></div></div>${selected.length===2?`<p class="sceneIntro">ถ้าเธอเป็นสองแบบพอ ๆ กัน บางคนเดินมาตลอดทางโดยเลือกสลับไปมาระหว่างสองแบบ นั่นไม่ใช่เรื่องแปลก ตอนจบจะเล่าถึงทั้งสองแบบ และโชว์อาชีพจากทั้งสองสาขาให้เลือกดู</p>`:''}${selected.length===1?`<div class="endingStage"><div class="districtGrid single">${endingsHtml}</div><aside class="resultMascotPanel" style="--energy-color:${majors[L.win].color}"><div class="mascotAura"></div><img src="./mascot-${L.win.toLowerCase()}.gif?v=20261127-7" alt="${majors[L.win].name}" /></aside></div>`:`<div class="districtGrid">${endingsHtml}</div>`}<div class="nav"><button class="ghost" onclick="landing()">เริ่มใหม่</button></div></section>`;

 const popupIcons=selected.map(k=>`<span class="popupMascot" style="--energy-color:${majors[k].color}"><i class="popupMascotAura"></i><img src="./mascot-${k.toLowerCase()}.gif?v=20261127-7" alt="${majors[k].name}" /></span>`).join(''),branchNames=selected.map(k=>majors[k].name).join(' + ');

 document.body.insertAdjacentHTML('beforeend',`<div id="resultPopup" class="resultPopup" onclick="closeResultPopup()"><div class="resultPopupCard" role="dialog" aria-modal="true" aria-labelledby="resultPopupTitle" onclick="event.stopPropagation()"><button class="popupClose" type="button" aria-label="ปิด" onclick="closeResultPopup()">×</button><div class="resultPopupMascots ${selected.length===2?'mixed':''}">${popupIcons}</div><div class="eyebrow">ผลลัพธ์ของคุณ</div><h2 id="resultPopupTitle">${title}</h2><p>${branchNames}</p><button class="cta" type="button" onclick="closeResultPopup()">ดูผลลัพธ์</button></div></div>`);

}

function chooseJob(k,j){selectedJob[k]=j;showResult()}

function confetti(){let c=document.getElementById('confetti');c.innerHTML='';let colors=['#FF3CAC','#FFB547','#B56CFF','#00E5FF','#B6FF3B'];for(let i=0;i<70;i++){let d=document.createElement('i');d.className='dot';d.style.left=Math.random()*100+'%';d.style.top='-20px';d.style.background=colors[i%colors.length];d.style.animationDelay=Math.random()*.7+'s';d.style.transform=`rotate(${Math.random()*360}deg)`;c.appendChild(d)}setTimeout(()=>c.innerHTML='',3600)}

landing();syncCityColor();

let answerAnimating = false;

let answerTimer = null;

function getCityTarget(index) {
  const spots = document.querySelectorAll(
    "#cityBackground .colorSpot"
  );

  const spot = spots[index % spots.length];

  if (!spot) {
    return {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.5
    };
  }

  const shape = spot.style.getPropertyValue("--shape");

  const points = shape
    .split(",")
    .map(point => {
      const values = point.trim().split(/\s+/);

      return {
        x: parseFloat(values[0]) / 100 * window.innerWidth,
        y: parseFloat(values[1]) / 100 * window.innerHeight
      };
    })
    .filter(point =>
      Number.isFinite(point.x) &&
      Number.isFinite(point.y)
    );

  if (!points.length) {
    return {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.5
    };
  }

  const x = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const y = points.reduce((sum, p) => sum + p.y, 0) / points.length;

  return { x, y };
}


function playColorFlight(code, targetIndex) {
  return new Promise(resolve => {

    const color = majors[code].color;
    const target = getCityTarget(targetIndex);

    const mascot = document.createElement("div");

    mascot.className = "colorFlight";
    mascot.style.setProperty("--flight-color", color);

    mascot.innerHTML = `
      <img
        src="./mascot-${code.toLowerCase()}.gif"
        alt="${majors[code].name}"
      >
    `;

    document.body.appendChild(mascot);

    const startX = Math.min(60, window.innerWidth * 0.08);
    const startY = Math.min(60, window.innerHeight * 0.1);

    mascot.style.left = "0px";
    mascot.style.top = "0px";
    mascot.style.transform =
      `translate(${startX}px, ${startY}px)`;

    const flight = mascot.animate(
      [
        {
          transform: `translate(${startX}px, ${startY}px) scale(.65)`,
          opacity: 0
        },
        {
          transform: `translate(${startX}px, ${startY}px) scale(1)`,
          opacity: 1,
          offset: 0.15
        },
        {
          transform:
            `translate(${target.x}px, ${target.y}px) scale(.85)`,
          opacity: 1
        }
      ],
      {
        duration: 1400,
        easing: "cubic-bezier(.22,.8,.25,1)",
        fill: "forwards"
      }
    );

    flight.onfinish = () => {

      const burst = document.createElement("div");

      burst.className = "colorBurst";
      burst.style.setProperty("--flight-color", color);
      burst.style.left = `${target.x}px`;
      burst.style.top = `${target.y}px`;

      document.body.appendChild(burst);

      mascot.remove();

      setTimeout(() => burst.remove(), 900);

      resolve();
    };

  });
}

async function answer(i, j) {

  if (answerAnimating) return;

  answerAnimating = true;

  const targetIndex = answers.filter(x => x !== null).length;

  answers[i] = j;
  lastEnergy = scenes[i].o[j][1];

  const code = lastEnergy;

  await playColorFlight(code, targetIndex);

  syncCityColor();

  answerAnimating = false;

  if (step === 5) {
    showDistricts();
    return;
  }

  if (step < scenes.length - 1) {
    step++;
    showScene();
  } else {
    survey();
  }
}


const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicVolume = document.getElementById("musicVolume");
const volumeValue = document.getElementById("volumeValue");

if (bgMusic && musicToggle && musicVolume && volumeValue) {
  bgMusic.volume = Number(musicVolume.value) / 100;

  function updateMusicButton() {
    if (bgMusic.paused) {
      musicToggle.textContent = "♫ MUSIC OFF";
      musicToggle.classList.remove("playing");
    } else {
      musicToggle.textContent = "♫ MUSIC ON";
      musicToggle.classList.add("playing");
    }
  }

  // ปรับระดับเสียง
  musicVolume.addEventListener("input", () => {
    const volume = Number(musicVolume.value);

    bgMusic.volume = volume / 100;
    bgMusic.muted = volume === 0;
    volumeValue.textContent = volume + "%";
  });

  // เปิด / ปิดเพลง
  musicToggle.addEventListener("click", async () => {
    if (bgMusic.paused) {
      try {
        bgMusic.muted = Number(musicVolume.value) === 0;
        await bgMusic.play();
        updateMusicButton();
      } catch (error) {
        console.error("เล่นเพลงไม่สำเร็จ:", error);
      }
    } else {
      bgMusic.pause();
      updateMusicButton();
    }
  });

  // อัปเดตปุ่มตามสถานะเพลง
  bgMusic.addEventListener("play", updateMusicButton);
  bgMusic.addEventListener("pause", updateMusicButton);

  // พยายามเล่นเพลงอัตโนมัติเมื่อเข้าเว็บไซต์
  bgMusic.play()
    .then(() => {
      updateMusicButton();
    })
    .catch((error) => {
      console.log("Browser blocked autoplay:", error);
      musicToggle.textContent = "♫ CLICK TO PLAY";
    });
}
