// Chrome host permissions are scheme + exact hostname, across ports.
export function websitePattern(input) {
  const url = new URL(input.trim().includes('://') ? input.trim() : 'https://' + input.trim());
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || !url.hostname || url.hostname.includes('*') || url.hostname.startsWith('[')) throw Error('Enter a valid HTTP or HTTPS website without credentials or wildcard hosts.');
  return url.protocol + '//' + url.hostname + '/*';
}
export function isWebsitePattern(pattern) {
  try { return typeof pattern === 'string' && websitePattern(pattern) === pattern; } catch { return false; }
}
export function siteEnabled(url, patterns) {
  try { return Array.isArray(patterns) && patterns.includes(websitePattern(url)); } catch { return false; }
}
export function registrationId(pattern) { return 'sniply-' + Array.from(pattern, c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join(''); }
export async function getEnabledSites(api=chrome) {
  const {sniplyEnabledSites=[]}=await api.storage.local.get('sniplyEnabledSites');
  return sniplyEnabledSites.filter(isWebsitePattern);
}
export async function enableWebsite(pattern, api=chrome) {
  if (!isWebsitePattern(pattern)) throw Error('Invalid website.');
  // Call immediately from the user's click handler, not after an await.
  if (!await api.permissions.request({origins:[pattern]})) return false;
  const id=registrationId(pattern);
  const existing=await api.scripting.getRegisteredContentScripts({ids:[id]});
  if (!existing.length) await api.scripting.registerContentScripts([{id,matches:[pattern],js:['content.js'],runAt:'document_idle',allFrames:false,persistAcrossSessions:true}]);
  const sites=await getEnabledSites(api);
  await api.storage.local.set({sniplyEnabledSites:[...new Set([...sites,pattern])]});
  return true;
}
export async function disableWebsite(pattern, api=chrome) {
  const sites=await getEnabledSites(api);
  await api.storage.local.set({sniplyEnabledSites:sites.filter(p=>p!==pattern)});
  const id=registrationId(pattern);
  if ((await api.scripting.getRegisteredContentScripts({ids:[id]})).length) await api.scripting.unregisterContentScripts({ids:[id]});
  await api.permissions.remove({origins:[pattern]});
}
export async function reconcilePermissions(api=chrome) {
  const sites=await getEnabledSites(api);
  const allowed=[];
  for (const pattern of sites) if(await api.permissions.contains({origins:[pattern]})) allowed.push(pattern);
  if (allowed.length!==sites.length) await api.storage.local.set({sniplyEnabledSites:allowed});
  const valid=new Set(allowed.map(registrationId));
  const scripts=await api.scripting.getRegisteredContentScripts();
  const stale=scripts.filter(s=>s.id.startsWith('sniply-')&&!valid.has(s.id)).map(s=>s.id);
  if(stale.length) await api.scripting.unregisterContentScripts({ids:stale});
}
