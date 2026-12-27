import { reconcilePermissions } from '../src/siteAccess.js';
chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());
const reconcile=()=>reconcilePermissions().catch(console.error);
chrome.permissions.onRemoved.addListener(reconcile);
chrome.runtime.onInstalled.addListener(reconcile);
chrome.runtime.onStartup.addListener(reconcile);
