const sensitive=String.raw`password|passwd|passcode|otp|one[\s_-]*time|2fa|mfa|verification[\s_-]*code|security[\s_-]*code|credit[\s_-]*card|card[\s_-]*(number|expiry|expiration|holder|code)|cvv|cvc|ssn|social[\s_-]*security|pin[\s_-]*code`;
const matcher=new RegExp(sensitive,'i');
export function sensitiveElement(el) {
  if (!el || el.nodeType!==1) return true;
  if(el.closest('[hidden],[inert],[aria-hidden="true"],[data-sniply-overlay]'))return true;
  if(el.matches('input[type=password],input[type=hidden],input[type=file],input[readonly],textarea[readonly],input:disabled,textarea:disabled'))return true;
  const auto=(el.getAttribute('autocomplete')||'').toLowerCase();
  if(auto.split(/\s+/).some(v=>v.startsWith('cc-')||['current-password','new-password','one-time-code','transaction-amount','transaction-currency','webauthn'].includes(v)))return true;
  const labels=Array.from(el.labels||[],l=>l.textContent).join(' ');
  if(matcher.test(['id','name','placeholder','aria-label','title'].map(a=>el.getAttribute(a)||'').join(' ')+' '+labels))return true;
  for(let node=el;node;node=node.parentElement){const style=el.ownerDocument.defaultView.getComputedStyle(node);if(style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse'||style.opacity==='0')return true;}
  return false;
}
export function isEditable(el) {
  return !sensitiveElement(el)&&(el.isContentEditable||el.matches('textarea,input:not([type]),input[type=text],input[type=search],input[type=url],input[type=tel],input[type=email]'));
}
export function canMapElement(el) {
  if(sensitiveElement(el)||el.matches('html,body,form,script,style,iframe,object,embed,select,button'))return false;
  if(el.querySelector('input,textarea,select,[contenteditable],iframe,script,style,[hidden],[aria-hidden=true]'))return false;
  return el.matches('input:not([type]),input[type=text],input[type=search],input[type=url],input[type=tel],input[type=email],textarea')||el.children.length===0;
}
