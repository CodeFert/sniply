import { build } from 'esbuild';
import { mkdir, cp, rm } from 'node:fs/promises';
await rm('extension/dashboard',{recursive:true,force:true});
await mkdir('extension/dashboard',{recursive:true});
await cp('dist','extension/dashboard',{recursive:true});
await build({entryPoints:['extension/runtime.js'],outfile:'extension/content.js',bundle:true,format:'iife',target:'chrome110',minify:true});
await build({entryPoints:['extension/background-src.js'],outfile:'extension/background.js',bundle:true,format:'iife',target:'chrome110',minify:true});
console.log('Extension dashboard and content engine built. Load the extension folder in Chrome to test.');
