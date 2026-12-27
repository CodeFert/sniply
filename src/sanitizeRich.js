import DOMPurify from 'dompurify';
const config={ALLOWED_TAGS:['p','br','div','span','section','strong','b','em','i','u','s','strike','del','mark','a','blockquote','pre','code','ul','ol','li','h1','h2','h3','h4','h5','h6','hr','sub','sup'],ALLOWED_ATTR:['href','title','target','rel','style','class','data-command','data-conditional','data-mode','data-rules','data-source','data-type','data-syntax','data-label'],ALLOW_DATA_ATTR:false};
export function sanitizeRich(html){
 const clean=DOMPurify.sanitize(html,config);
 const body=new DOMParser().parseFromString(clean,'text/html').body;
 for(const node of body.querySelectorAll('[style]')){
  const safe=[];
  for(const item of node.getAttribute('style').split(';')){
   const colon=item.indexOf(':');if(colon<0)continue;
   const key=item.slice(0,colon).trim().toLowerCase(),value=item.slice(colon+1).trim();
   if((['color','background-color'].includes(key)&&/^(#[\da-f]{3,8}|rgba?\([\d.,%\s]+\)|[a-z]+)$/i.test(value))||(key==='font-family'&&/^[\w ,"'-]+$/.test(value))||(key==='text-align'&&/^(left|right|center|justify)$/.test(value)))safe.push(key+': '+value);
  }
  if(safe.length)node.setAttribute('style',safe.join('; '));else node.removeAttribute('style');
 }
 for(const a of body.querySelectorAll('a')){const href=a.getAttribute('href')||'';if(!/^(https?:\/\/|mailto:|#)/i.test(href))a.removeAttribute('href');a.setAttribute('rel','noopener noreferrer');}
 return body.innerHTML;
}
