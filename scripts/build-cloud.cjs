const fs=require('node:fs');
const url=process.env.SUPABASE_URL?.trim()||'',key=process.env.SUPABASE_PUBLISHABLE_KEY?.trim()||'';
if(Boolean(url)!==Boolean(key))throw Error('Set both SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY');
if(url){
 const parsed=new URL(url);
 if(parsed.protocol!=='https:'||!parsed.hostname.endsWith('.supabase.co')||parsed.pathname!=='/'||parsed.search||parsed.hash||parsed.username||parsed.password)throw Error('Expected HTTPS Supabase project URL');
 if(/^sb_secret_/.test(key)||(!/^sb_publishable_/.test(key)&&!key.startsWith('eyJ')))throw Error('Use a publishable or legacy anon key, not a service-role key');
 if(key.startsWith('eyJ')){const claims=JSON.parse(Buffer.from(key.split('.')[1],'base64url'));if(claims.role!=='anon')throw Error('Only anon JWT keys are permitted')}
 require('esbuild').buildSync({stdin:{contents:"import {createClient} from '@supabase/supabase-js';window.TMSupabase={createClient};",resolveDir:process.cwd()},bundle:true,platform:'browser',minify:true,outfile:'dist/supabase-client.js'});
}else fs.writeFileSync('dist/supabase-client.js','// Cloud authentication not configured.\n');
fs.writeFileSync('dist/cloud-config.js','window.TMCloudConfig='+JSON.stringify({url,key})+';\n');
console.log(url?'Google authentication client bundled':'Guest-only build; no cloud credentials configured');
