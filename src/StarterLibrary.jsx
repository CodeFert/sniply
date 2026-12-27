import { useEffect, useRef, useState } from 'react';
import { STARTER_PACKS, availableStarterItems } from './starterPacks.js';

export default function StarterLibrary({ db, firstRun, onAdd, onClose }) {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(firstRun ? ['everyday'] : []);
  const [expanded, setExpanded] = useState(null);
  useEffect(() => {
    const node = dialog.current;
    if (!node.open) node.showModal();
    return () => { if (node.open) node.close(); };
  }, []);
  const packs = STARTER_PACKS.map(pack => ({ ...pack, available: availableStarterItems(db, pack) }));
  const count = packs.filter(p => selected.includes(p.id)).reduce((sum,p) => sum + p.available.length,0);
  function toggle(id) {
    setSelected(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]);
  }
  return <dialog ref={dialog} className="starter-dialog" aria-labelledby="starter-title"
    onCancel={event=>{event.preventDefault();onClose();}}>
    <div className="starter-header">
      <div><span className="starter-kicker">{firstRun?'Welcome to Sniply':'Starter library'}</span>
      <h2 id="starter-title">{firstRun?'What will you use Sniply for?':'Find your next shortcut'}</h2>
      <p>Pick the categories that fit your workflow. Each includes free, editable snippets you can customize.</p></div>
      <button className="dialog-close" type="button" aria-label="Close starter library" onClick={onClose}>×</button>
    </div>
    <div className="starter-body">
      <div className="starter-grid">{packs.map(pack=>{
        const checked=selected.includes(pack.id), installed=!pack.available.length;
        return <article key={pack.id} className={'starter-card'+(checked?' selected':'')+(installed?' installed':'')}>
          <label className="starter-select">
            <input type="checkbox" checked={checked} disabled={installed} onChange={()=>toggle(pack.id)} aria-label={pack.label}/>
            <span><strong>{pack.label}</strong><small>{pack.description}</small></span>
          </label>
          <div className="starter-card-footer">
            <span>{installed?'Already in your library':pack.available.length+' free snippets'}</span>
            <button className="starter-preview" type="button" aria-expanded={expanded===pack.id} onClick={()=>setExpanded(expanded===pack.id?null:pack.id)}>{expanded===pack.id?'Hide examples':'See examples'}</button>
          </div>
          {expanded===pack.id&&<ul className="starter-examples">{pack.snippets.map(s=><li key={s.key}><span>{s.label}</span><code>{s.shortcut}</code></li>)}</ul>}
        </article>;
      })}</div>
      <div className="starter-note"><strong>How to use a shortcut</strong><span>In the extension, type a starter shortcut and press Tab. Your library stays on this device. You can add more packs whenever you like.</span></div>
    </div>
    <div className="starter-footer"><button type="button" className="ghost" onClick={onClose}>{firstRun?'Skip for now':'Close'}</button>
      <button type="button" className="btn accent" disabled={!count} onClick={()=>onAdd(selected)}>Add {count||''} {count===1?'snippet':'snippets'}{count?' to my library':''}</button></div>
  </dialog>;
}
