/* Presentation-only localization. Solvers and editable values stay untouched. */
(()=>{
  const root=document.documentElement,key='geometry-lab-language';
  let language='ar';try{if(localStorage.getItem(key)==='en')language='en';}catch{}
  root.lang=language;root.dir=language==='ar'?'rtl':'ltr';
  const ar=new Map([
    ['Workbench','مساحة العمل'],['Method guide','دليل الطرق'],['Main','التنقل الرئيسي'],['Public lab','معمل متاح للجميع'],
    ['Switch to light mode','التبديل إلى الوضع النهاري'],['Switch to dark mode','التبديل إلى الوضع الداكن'],['Light','نهاري'],['Dark','داكن'],
    ['Switch to Arabic','التبديل إلى العربية'],['Switch to English','Switch to English'],
    ['Geometry Lab by saeed shahyn · Analytic Geometry in 3D','معمل الهندسة · الهندسة التحليلية في ثلاثة أبعاد'],
    ['THE ANALYTIC GEOMETRY WORKBENCH','معملك التفاعلي للهندسة التحليلية'],['Points, lines, planes.','نقط وخطوط ومستويات.'],['See how they meet','وشاهد كيف تتقاطع'],
    ['Explore vectors, lines and planes in three dimensions — every topic is a hands-on experiment you can move, measure and question.','استكشف المتجهات والخطوط والمستويات في ثلاثة أبعاد — كل موضوع تجربة تفاعلية تحرّكها وتقيسها وتسأل عنها.'],
    ['Learn by changing','تعلّم بتغيير'],['one thing at a time.','شيء واحد في كل مرة.'],
    ['Lab topic','موضوع المعمل'],['Analytic Geometry','الهندسة التحليلية'],['First topics soon','المواضيع الأولى قريبًا'],['Analytic geometry lab','معمل الهندسة التحليلية'],
    ['This workbench is ready.','مساحة العمل جاهزة.'],
    ['Topics will appear here as interactive lessons: graphs you can drag, steps you can follow, and questions to check yourself.','ستظهر المواضيع هنا كدروس تفاعلية: رسوم تسحبها، وخطوات تمشي عليها، وأسئلة تختبر بها نفسك.'],
    ['Send the first topic and we begin.','ابعت أول موضوع ونبدأ.'],
    ['Coordinates & distance','الإحداثيات والمسافة'],['3D coordinate system','نظام ثلاثي الأبعاد'],['Coordinates and distance lab','معمل الإحداثيات والمسافة'],
    ['Two points in space','نقطتان في الفراغ'],['The coordinate planes and axes','المستويات والمحاور الإحداثية'],
    ['Application — the lecture questions, solved','التطبيق — أسئلة المحاضرة بحلولها'],
    ['The same questions from the lecture notebook (Lec 1 and Section 1) with their solutions, step by step. The "Try it in the graph" button loads the question\'s points into the interactive graph above.','نفس أسئلة كراسة المحاضرة (Lec 1 و Section 1) بحلولها خطوة بخطوة. زر «جرّبها في الرسم» بينقل نقط السؤال للرسم التفاعلي فوق.'],
    ['The sphere','الكرة'],['Center and radius','المركز ونصف القطر'],['Sphere lab','معمل الكرة'],
    ['Vectors','المتجهات'],['Dot and cross products','الضرب القياسي والاتجاهي'],['Vectors lab','معمل المتجهات'],
    ['The sphere — center and radius','الكرة — المركز ونصف القطر'],['The general form','الصورة العامة'],
    ['Two vectors from the origin','متجهان من نقطة الأصل'],['A quick reminder','تذكير سريع'],
    ['Direction of a line','اتجاه الخط المستقيم'],['Direction angles and cosines','زوايا وجيوب تمام الاتجاه'],['Line direction lab','معمل اتجاه الخط المستقيم'],
    ['A line through two points','خط مستقيم يمر بنقطتين'],['The core rules','القواعد الأساسية'],
    ['Cylindrical and spherical coordinates','الإحداثيات الأسطوانية والكروية'],['Converting between systems','التحويل بين الأنظمة'],['Coordinate systems lab','معمل أنظمة الإحداثيات'],
    ['One point — three systems','نقطة واحدة — ثلاثة أنظمة'],['Conversion relations','علاقات التحويل'],
    ['Equations of a line','معادلات الخط المستقيم'],['Vector, parametric and symmetric forms','الاتجاهية والبارامترية والمتماثلة'],['Line equations lab','معمل معادلات الخط المستقيم'],
    ['A line through a point in a known direction','خط يمر بنقطة في اتجاه معلوم'],['The three forms','الصور الثلاث'],
    ['Two lines in space','خطان في الفراغ'],['Intersection, skewness and point-line distance','التقاطع والتخالف ومسافة نقطة عن خط'],['Two lines lab','معمل خطين في الفراغ'],
    ['Two lines and a point in space','خطان ونقطة في الفراغ'],['The four cases','الحالات الأربع'],
    ['The plane','المستوى'],['Normals, distances and plane intersections','النواظم والمسافات وتقاطع المستويات'],['Plane lab','معمل المستوى'],
    ['The plane — equation and distance','المستوى — المعادلة والمسافة'],['Intersection of three planes','تقاطع ثلاثة مستويات']
  ]);
  const en=new Map([...ar].map(([a,b])=>[b,a]));
  function translate(text){const map=language==='ar'?ar:en;return map.get(text)??text;}
  function skip(node){let el=node.parentElement;while(el){if(el.hasAttribute('data-no-translate')||el.tagName==='SCRIPT'||el.tagName==='STYLE')return true;el=el.parentElement;}return false;}
  function textNode(node){
    if(skip(node))return;
    const raw=node.nodeValue,trimmed=raw.trim();
    if(!trimmed)return;
    const out=translate(trimmed);
    if(out!==trimmed)node.nodeValue=raw.replace(trimmed,out);
  }
  function elementAttributes(element){
    if(element.hasAttribute('data-no-translate'))return;
    for(const attr of ['title','aria-label','placeholder']){
      const value=element.getAttribute(attr);
      if(value)element.setAttribute(attr,translate(value));
    }
  }
  function localize(node){
    if(node.nodeType===3){textNode(node);return;}
    if(node.nodeType!==1)return;
    elementAttributes(node);
    const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
    const texts=[];while(walker.nextNode())texts.push(walker.currentNode);
    texts.forEach(textNode);
    node.querySelectorAll('[title],[aria-label],[placeholder]').forEach(elementAttributes);
  }
  function start(){
    const button=document.getElementById('language-toggle');
    function apply(){
      root.lang=language;root.dir=language==='ar'?'rtl':'ltr';
      document.title=translate(document.title);
      localize(document.body);
      if(button){
        button.textContent=language==='ar'?'English':'العربية';
        button.setAttribute('lang',language==='ar'?'en':'ar');
        const label=language==='ar'?'Switch to English':'Switch to Arabic';
        button.setAttribute('aria-label',label);button.title=label;
      }
    }
    apply();
    button?.addEventListener('click',()=>{language=language==='ar'?'en':'ar';try{localStorage.setItem(key,language);}catch{}apply();});
    window.addEventListener('storage',event=>{if(event.key===key){language=event.newValue==='en'?'en':'ar';apply();}});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
