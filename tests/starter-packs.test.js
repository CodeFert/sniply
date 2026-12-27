import test from 'node:test';
import assert from 'node:assert/strict';
import {STARTER_PACKS,addStarterPacks,availableStarterItems} from '../src/starterPacks.js';
import {SEED} from '../src/data.js';
import {normalizeDb,healthCheck,evaluateSnippet} from '../src/workflows.js';

test('all starter templates are unique, expand without errors and pass library health',()=>{
 const {db,added}=addStarterPacks(normalizeDb(SEED),STARTER_PACKS.map(p=>p.id));
 assert.equal(added.length,40);
 assert.equal(new Set(added.map(s=>s.shortcut)).size,40);
 assert.equal(new Set(added.map(s=>s.starterKey)).size,40);
 assert.equal(db.starterOnboarding,'complete');
 assert.deepEqual(healthCheck(db),[]);
 for(const snippet of added){
   assert.equal(snippet.trigger,'tab');
   assert.deepEqual(evaluateSnippet(snippet,db).errors,[],snippet.label);
   assert.equal(evaluateSnippet(snippet,db).actions.length,0,snippet.label);
 }
 const quote=added.find(s=>s.label==='Quote summary');
 assert.match(evaluateSnippet(quote,db,{quantity:'3',unit_price:'20'}).text,/\$60\.00/);
});

test('starter pack installation preserves existing and archived snippets, never duplicates or overwrites',()=>{
 const original={id:'starter-everyday-thanks',folderId:'existing',label:'My thank-you',shortcut:'/THANKS',content:'My text'};
 const initial=normalizeDb({folders:[{id:'existing',name:'Existing'},{id:'starter-everyday',name:'Unrelated'}],snippets:[original]});
 const first=addStarterPacks(initial,['everyday']);
 assert.deepEqual(first.db.snippets[0],initial.snippets[0]);
 assert.equal(first.added.length,5);
 assert.notEqual(first.added[0].id,original.id);
 assert.notEqual(first.added[0].shortcut.toLowerCase(),original.shortcut.toLowerCase());
 assert.notEqual(first.added[0].folderId,'starter-everyday');
 assert.deepEqual(healthCheck(first.db),[]);
 const repeated=addStarterPacks(first.db,['everyday']);
 assert.equal(repeated.added.length,0);
 const archived=first.added[0];
 const afterArchive={...first.db,snippets:first.db.snippets.filter(s=>s.id!==archived.id),archived:[archived]};
 assert.equal(availableStarterItems(afterArchive,STARTER_PACKS[0]).length,0);
 assert.equal(addStarterPacks(afterArchive,['everyday']).added.length,0);
 assert.equal(initial.snippets.length,1);
});

test('selecting multiple packs or skipping is optional and does not load clinical legacy content',()=>{
 const fresh=normalizeDb(SEED);
 assert.equal(fresh.starterOnboarding,'pending');
 assert.equal(fresh.snippets.length,0);
 const skipped=addStarterPacks(fresh,[]);
 assert.equal(skipped.added.length,0);
 assert.equal(skipped.db.starterOnboarding,'complete');
 const {db,added}=addStarterPacks(skipped.db,['education','tech']);
 assert.equal(added.length,10);
 assert.equal(db.folders.length,3);
 assert.ok(added.every(s=>!s.label.includes('PGT')));
});
