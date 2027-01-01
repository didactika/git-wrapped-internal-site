(()=>{var Jt=["blue","orange","mint","pink","lemon","violet","cyan","ink","white"];var ne=(...e)=>({kind:"metrics",items:e}),ht=(e,t,s)=>({kind:"ring",ratio:Math.max(0,Math.min(1,e)),value:t,label:s}),wt=(e,t,s="bars",a)=>({kind:"series",title:t,style:s,points:e,...a?{stack:a}:{}});var ie=(e,t)=>({kind:"list",title:t,rows:e});var Ze=(e,t="")=>t?`${e}:${t}`:e;var l=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Y=(e,t=0,s="")=>`<span class="rv${s?" "+s:""}" style="--i:${Number(t)||0}"><span>${e}</span></span>`,We=e=>`<span class="hl">${e}</span>`;function xe(e,t){let s=t(e),a=0,n=`<span class="odo" role="img" aria-label="${l(s)}">`;for(let i of s)if(/\d/.test(i)){let o="";for(let r=0;r<20;r++)o+=`<i${r%10===Number(i)?' class="f"':""}>${r%10}</i>`;n+=`<span class="col lead" aria-hidden="true" style="--d:${Number(i)+10};--c:${a++}"><span class="strip">${o}</span></span>`}else n+=`<span class="sep">${l(i)}</span>`;return n+"</span>"}function pe(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function de(e){let t=2166136261;for(let s=0;s<e.length;s++)t^=e.charCodeAt(s),t=Math.imul(t,16777619);return t>>>0}var Me=(e,t)=>e.has(t)?` data-d="${l(t)}"`:"",F=(e,t,s,a=!1)=>e.has(t)?`<button type="button" class="dtl${a?"":" fi"}" data-more style="--i:${Number(s)||0}" data-d="${l(t)}"><span>${l(e.t("d.more"))}</span></button>`:"",V=e=>`<div class="pane pa">${e}</div>`,U=e=>`<div class="pane pv">${e}</div>`,oe=e=>e?`<div class="pane pb">${e}</div>`:"",gt=e=>new Date(`${e}T00:00:00Z`),ft=(e,t)=>new Intl.DateTimeFormat(e,{month:"short",timeZone:"UTC"}).format(gt(`${t}-01`)),ue=(e,t)=>new Intl.DateTimeFormat(e,{month:"long",year:"numeric",timeZone:"UTC"}).format(gt(`${t}-01`));function Ge(e){let t=[],[s,a]=e.period.start.split("-").map(Number),n=e.period.end.slice(0,7);for(let i=0;i<12;i++){let r=new Date(Date.UTC(s,a-1+i,1)).toISOString().slice(0,7);if(t.push(r),r>=n)break}return t}var Ke=(e,t)=>t>0?Math.round(e/t*1e3)/10:0,lt=["hexagon","shield","circle","medal","rosette","diamond","star","patch"],es=["blue","orange","mint","pink","lemon","violet","cyan"],ct=["mon","tue","wed","thu","fri","sat","sun"],ba=40*1024,va=512*1024,ts=/^[a-z0-9][a-z0-9-]{0,39}$/,ss="[function]",ke=e=>typeof e=="function"||e===ss,as=/^[a-z][a-z0-9-]{1,30}$/,pt=/^[a-z][a-z0-9-]{1,30}$/,ns=/^[a-z][a-z0-9-]{0,30}$/,is=/^[a-z][a-z0-9]{0,15}$/,bt=/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})?$/,os=/^[A-Za-z][A-Za-z0-9._-]{0,79}$/,rs=/^[a-z0-9][a-z0-9-]{0,40}$/,vt=/^[a-z][a-zA-Z0-9]{0,30}$/,Pe=/^[A-Za-z0-9_]+(\.[A-Za-z0-9_]+)*$/,dt=/^[a-z][a-z0-9-]{0,24}$/,ls=new Set(["__proto__","constructor","prototype"]),ut=600,mt=1e5,cs=["major","minor","dorian","phrygian","lydian","mixolydian","harmonicMinor"],ps=["4/4","3/4","6/8","5/4"],ds=["triad","seventh","sus","open","power"],us=["boom","gong","slam","bell","pop"],ms=["tick","click","marimba","blip","bell","type"],hs=["riser","swell","none"],ws=["chime","tick"],gs=["kick","snare","clap","hat","ohat","shaker","perc","bass","arp"],b=e=>!!e&&typeof e=="object"&&!Array.isArray(e),$=(e,t=-1/0,s=1/0)=>typeof e=="number"&&Number.isFinite(e)&&e>=t&&e<=s,O=(e,t=-1/0,s=1/0)=>$(e,t,s)&&Number.isInteger(e),M=(e,t=200)=>typeof e=="string"&&e.length>0&&e.length<=t;function fs(e){return e.length>mt?`styles is longer than ${mt} characters`:/@import/i.test(e)?"styles cannot use @import":/url\s*\(/i.test(e)?"styles cannot use url(): resources go in the site itself, not in the stylesheet of the module":/expression\s*\(|javascript:|behaviou?r\s*:|-moz-binding|<\/?\s*style|<!--|<script/i.test(e)?"styles holds a construct that is not allowed":(e.match(/\{/g)??[]).length!==(e.match(/\}/g)??[]).length?"styles has unclosed braces":null}function Ue(e,t,s){if(typeof e=="string"){(!e||e.length>120)&&s.push(`${t} must have between 1 and 120 characters`);return}if(!b(e)||!Object.keys(e).length){s.push(`${t} must be a text or an object with one text per language`);return}for(let[a,n]of Object.entries(e))bt.test(a)||s.push(`${t}: “${a}” is not a language code`),(typeof n!="string"||!n||n.length>120)&&s.push(`${t}.${a} must have between 1 and 120 characters`)}function $e(e,t,s,a=0){if(a>6||!b(e)){s.push(`${t} is not a valid condition`);return}if("all"in e||"any"in e){let n=e.all??e.any;if(!Array.isArray(n)||!n.length||n.length>20){s.push(`${t} must hold between 1 and 20 conditions`);return}n.forEach((i,o)=>$e(i,`${t}[${o}]`,s,a+1));return}if("not"in e){$e(e.not,`${t}.not`,s,a+1);return}if("trivia"in e){M(e.trivia,30)||s.push(`${t}.trivia is not valid`);return}if("date"in e){(typeof e.date!="string"||!/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(e.date))&&s.push(`${t}.date must be “MM-DD”`);return}if("weekday"in e){ct.includes(e.weekday)||s.push(`${t}.weekday must be one of ${ct.join(", ")}`);return}if("hours"in e){let n=e.hours;(!Array.isArray(n)||n.length!==2||!O(n[0],0,23)||!O(n[1],0,24)||n[0]===n[1])&&s.push(`${t}.hours must be [from, to] with hours of the day`);return}(!M(e.metric,31)||!vt.test(e.metric))&&s.push(`${t}.metric is not valid`);for(let n of["gte","gt","lte","lt","eq"])n in e&&!$(e[n])&&s.push(`${t}.${n} must be a number`);if("between"in e){let n=e.between;(!Array.isArray(n)||n.length!==2||!$(n[0])||!$(n[1])||Number(n[0])>Number(n[1]))&&s.push(`${t}.between must be two numbers, the smaller first`)}}function Xe(e,t,s){if(e.years!==void 0){let a=e.years;(Array.isArray(a)?a.length<=100&&a.every(i=>O(i,1970,9999)):b(a)&&Object.keys(a).every(i=>(i==="from"||i==="to")&&O(a[i],1970,9999)))||s.push(`${t}.years must be a list of years or { from, to }`)}e.image!==void 0&&!(typeof e.image=="string"&&ts.test(e.image))&&s.push(`${t}.image must be the id of an image`)}function bs(e,t,s){if(!b(e)){s.push(`${t} must be an object`);return}let a=Array.isArray(e.p)?e.p:[e.p];(!a.length||a.length>16||!a.every(i=>typeof i=="string"&&i.length>=1&&i.length<=64&&/^[.xXo0-7 ]+$/.test(i)))&&s.push(`${t}.p must be a pattern of the characters “.xXo0-7”`),"v"in e&&!$(e.v,0,1)&&s.push(`${t}.v must be between 0 and 1`);for(let i of["from","until","oct","len"])i in e&&!O(e[i],-3,64)&&s.push(`${t}.${i} must be a small whole number`);"min"in e&&!$(e.min,0,1)&&s.push(`${t}.min must be between 0 and 1`);let n=Array.isArray(e.voice)?e.voice:e.voice===void 0?[]:[e.voice];(n.length>8||!n.every(i=>M(i,24)))&&s.push(`${t}.voice is not valid`)}function vs(e,t,s){if(!b(e)){s.push(`${t} must be an object`);return}$(e.bpm,40,220)||s.push(`${t}.bpm must be between 40 and 220`),ps.includes(e.meter)||s.push(`${t}.meter is not valid`),O(e.root,24,84)||s.push(`${t}.root must be a MIDI note between 24 and 84`),cs.includes(e.mode)||s.push(`${t}.mode is not valid`),(!Array.isArray(e.prog)||!e.prog.length||e.prog.length>16||!e.prog.every(a=>O(a,-7,14)))&&s.push(`${t}.prog must be a list of degrees`),"chord"in e&&!ds.includes(e.chord)&&s.push(`${t}.chord is not valid`),"swing"in e&&!$(e.swing,0,.4)&&s.push(`${t}.swing must be between 0 and 0.4`);for(let a of gs)a in e&&e[a]!=null&&bs(e[a],`${t}.${a}`,s);if((!b(e.space)||!["room","hall","delay","fb"].every(a=>$(e.space[a],0,1))||!$(e.space.beats,.25,4))&&s.push(`${t}.space is not valid`),$(e.tone,200,2e4)||s.push(`${t}.tone must be between 200 and 20000`),"drive"in e&&!$(e.drive,0,1)&&s.push(`${t}.drive must be between 0 and 1`),$(e.trim,-30,30)||s.push(`${t}.trim must be between -30 and 30`),$(e.energy,0,1)||s.push(`${t}.energy must be between 0 and 1`),(!b(e.kit)||!us.includes(e.kit.impact)||!ms.includes(e.kit.tick))&&s.push(`${t}.kit is not valid`),hs.includes(e.entry)||s.push(`${t}.entry is not valid`),"lead"in e&&e.lead!=null){let a=e.lead;(!b(a)||!M(a.voice,24)||!Array.isArray(a.motif)||a.motif.length>64||!a.motif.every(n=>Array.isArray(n)&&n.length===4&&n.every(i=>O(i,0,64)))||!O(a.span,1,16))&&s.push(`${t}.lead is not valid`)}if("pad"in e&&e.pad!=null&&(!b(e.pad)||!M(e.pad.voice,24))&&s.push(`${t}.pad is not valid`),"sections"in e&&e.sections!=null&&(!Array.isArray(e.sections)||e.sections.length>8)&&s.push(`${t}.sections is not valid`),"energyBy"in e&&e.energyBy!=null){let a=e.energyBy;(!b(a)||!M(a.path,60)||!Pe.test(a.path)||!$(a.over,1,12)||!$(a.weight,0,.5))&&s.push(`${t}.energyBy is not valid`)}}function ys(e,t,s){if(typeof e=="string"){(!Pe.test(e)||e.length>60)&&s.push(`${t} is not a valid path`);return}(!b(e)||!M(e.path,60)||!Pe.test(e.path)||"gt"in e&&!$(e.gt)||"gte"in e&&!$(e.gte)||!("gt"in e)&&!("gte"in e))&&s.push(`${t} is not a valid condition`)}var ks=new Set(["id","name","version","data","slides","texts","details","rules","styles"]);function $s(e){let t=[];if(!b(e))return["the definition must be an object"];for(let a of Object.keys(e))ks.has(a)||t.push(`the key “${a}” does not exist in a module`);if(!M(e.id,31)||!as.test(e.id))return t.push("id must be 2 to 31 characters: lower case letters, digits and hyphens, starting with a letter"),t;"name"in e&&e.name!==void 0&&Ue(e.name,"name",t),"version"in e&&e.version!==void 0&&!M(e.version,40)&&t.push("version must be a short text");let s=new Set;if(e.slides!==void 0&&(!Array.isArray(e.slides)||e.slides.length>24?t.push("slides must be a list of up to 24 screens"):e.slides.forEach((a,n)=>{let i=`slides[${n}]`;if(!b(a)){t.push(`${i} must be an object`);return}if(!M(a.id,31)||!pt.test(a.id)?t.push(`${i}.id is not valid`):s.has(a.id)?t.push(`${i}.id “${a.id}” is repeated`):s.add(a.id),O(a.act,0,9)||typeof a.act=="string"&&ns.test(a.act)||t.push(`${i}.act must be a number from 0 to 9 or a name`),"after"in a&&a.after!==void 0&&!(M(a.after,31)&&pt.test(a.after))&&t.push(`${i}.after is not valid`),(!Array.isArray(a.colors)||a.colors.length!==4||!a.colors.every(o=>Jt.includes(o)))&&t.push(`${i}.colors must be a list of 4 colours of the palette`),"dur"in a&&a.dur!==void 0&&!O(a.dur,2e3,3e4)&&t.push(`${i}.dur must be between 2000 and 30000 milliseconds`),"interactive"in a&&a.interactive!==void 0&&typeof a.interactive!="boolean"&&t.push(`${i}.interactive must be true or false`),ke(a.html)||t.push(`${i}.html must be a function`),"fx"in a&&a.fx!==void 0&&!ke(a.fx)&&t.push(`${i}.fx must be a function`),"when"in a&&a.when!==void 0&&(!Array.isArray(a.when)||a.when.length>10?t.push(`${i}.when must be a short list`):a.when.forEach((o,r)=>ys(o,`${i}.when[${r}]`,t))),"stagger"in a&&a.stagger!==void 0){let o=a.stagger;(!b(o)||!M(o.sel,100)||!$(o.start,0,10)||!$(o.step,.005,2)||!ws.includes(o.hit))&&t.push(`${i}.stagger is not valid`)}"hits"in a&&a.hits!==void 0&&(!Array.isArray(a.hits)||a.hits.length>12||!a.hits.every(o=>b(o)&&M(o.name,20)&&$(o.after,0,20)))&&t.push(`${i}.hits is not valid`),"cue"in a&&a.cue!==void 0&&vs(a.cue,`${i}.cue`,t)})),e.texts!==void 0)if(!b(e.texts))t.push("texts must be an object per language");else{for(let[n,i]of Object.entries(e.texts)){if(!bt.test(n)){t.push(`texts: “${n}” is not a language code`);continue}if(!b(i)){t.push(`texts.${n} must be an object`);continue}let o=Object.keys(i);o.length>600&&t.push(`texts.${n} has too many texts (600 at most)`);for(let r of o)!os.test(r)||ls.has(r)?t.push(`texts.${n}: the key “${r}” is not valid`):(typeof i[r]!="string"||i[r].length>ut)&&t.push(`texts.${n}.${r} must be a text of up to ${ut} characters`)}let a=b(e.texts.en)?e.texts.en:{};if(Array.isArray(e.slides))for(let n of e.slides)b(n)&&typeof n.id=="string"&&(`slide.${n.id}`in a||t.push(`texts.en must have “slide.${n.id}” (the name of the screen)`),n.interactive===!0&&!(`s.${n.id}.hint`in a)&&t.push(`texts.en must have “s.${n.id}.hint” (the hint of the interactive screen)`),typeof n.act=="string"&&!(`act.${n.act}`in a)&&t.push(`texts.en must have “act.${n.act}” (the name of the act)`))}else Array.isArray(e.slides)&&e.slides.length&&t.push("texts.en must have “slide.<id>” for each screen");if(e.details!==void 0)if(!b(e.details))t.push("details must be an object");else for(let[a,n]of Object.entries(e.details))is.test(a)||t.push(`details: “${a}” is not a valid key kind`),ke(n)||t.push(`details.${a} must be a function`);if(e.rules!==void 0){let a=e.rules;if(!b(a))t.push("rules must be an object");else{for(let o of Object.keys(a))["archetypes","modifiers","badges","metrics"].includes(o)||t.push(`rules: the key “${o}” does not exist`);let n=new Set,i=(o,r,c)=>!b(o)||!M(o.id,41)||!rs.test(o.id)?(t.push(`${r}.id is not valid`),!1):(n.has(`${c}:${o.id}`)&&t.push(`${r}.id “${o.id}” is repeated`),n.add(`${c}:${o.id}`),"name"in o&&o.name!==void 0&&Ue(o.name,`${r}.name`,t),"description"in o&&o.description!==void 0&&Ue(o.description,`${r}.description`,t),!0);if(a.badges!==void 0&&(!Array.isArray(a.badges)||a.badges.length>40?t.push("rules.badges must be a list of up to 40"):a.badges.forEach((o,r)=>{let c=`rules.badges[${r}]`;if(!i(o,c,"badge"))return;let p=o;(!M(p.icon,25)||!dt.test(p.icon))&&t.push(`${c}.icon is not valid`),p.rarity==="auto"||O(p.rarity,0,3)||t.push(`${c}.rarity must be 0, 1, 2, 3 or “auto”`),p.people!==void 0&&!(Array.isArray(p.people)&&p.people.length<=1e3&&p.people.every(d=>M(d,64)))&&t.push(`${c}.people must be a list of person ids`),p.shape!==void 0&&!lt.includes(p.shape)&&t.push(`${c}.shape must be one of ${lt.join(", ")}`),p.color!==void 0&&p.color!=="auto"&&!es.includes(p.color)&&t.push(`${c}.color is not valid`),(p.when!==void 0||p.people===void 0)&&$e(p.when,`${c}.when`,t),Xe(p,c,t)})),a.archetypes!==void 0&&(!Array.isArray(a.archetypes)||a.archetypes.length>20?t.push("rules.archetypes must be a list of up to 20"):a.archetypes.forEach((o,r)=>{let c=`rules.archetypes[${r}]`;if(!i(o,c,"archetype"))return;let p=o;p.when!==void 0&&$e(p.when,`${c}.when`,t),Xe(p,c,t),(!M(p.emblem,25)||!dt.test(p.emblem))&&t.push(`${c}.emblem is not valid`),(!M(p.color,20)||!/^[a-z]+$/.test(p.color))&&t.push(`${c}.color is not valid`),O(p.rarity,0,3)||t.push(`${c}.rarity must be 0, 1, 2 or 3`),(!Array.isArray(p.score)||!p.score.length||p.score.length>8||!p.score.every(d=>b(d)&&M(d.metric,31)&&$(d.weight,0,10)))&&t.push(`${c}.score is not valid`)})),a.modifiers!==void 0&&(!Array.isArray(a.modifiers)||a.modifiers.length>20?t.push("rules.modifiers must be a list of up to 20"):a.modifiers.forEach((o,r)=>{let c=`rules.modifiers[${r}]`;i(o,c,"modifier")&&($e(o.when,`${c}.when`,t),Xe(o,c,t))})),a.metrics!==void 0)if(!b(a.metrics))t.push("rules.metrics must be an object");else for(let[o,r]of Object.entries(a.metrics)){let c=`rules.metrics.${o}`;vt.test(o)||t.push(`${c}: invalid identifier`),(!b(r)||!M(r.label,80)||!$(r.min)||!$(r.max)||!(Number(r.max)>Number(r.min))||!M(r.path,60)||!Pe.test(r.path))&&t.push(`${c} must have label, min, max (greater than min) and path`)}}}if(e.data!==void 0){let a=e.data;if(!b(a))t.push("data must be an object");else{for(let n of Object.keys(a))["inputs","provide","demo"].includes(n)||t.push(`data: the key “${n}” does not exist`);if(ke(a.provide)||t.push("data.provide must be a function"),"demo"in a&&a.demo!==void 0&&!ke(a.demo)&&t.push("data.demo must be a function"),a.inputs!==void 0)if(!b(a.inputs)||Object.keys(a.inputs).length>8)t.push("data.inputs must be an object of up to 8 entries");else for(let[n,i]of Object.entries(a.inputs)){let o=`data.inputs.${n}`;if(/^[a-z][a-zA-Z0-9]{0,30}$/.test(n)||t.push(`${o}: invalid name`),!b(i)||!M(i.path,200)){t.push(`${o}.path must be a path`);continue}"option"in i&&i.option!==void 0&&!(M(i.option,31)&&/^[a-z][a-zA-Z0-9_]*$/.test(i.option))&&t.push(`${o}.option is not valid`),"maxBytes"in i&&i.maxBytes!==void 0&&!O(i.maxBytes,1,8*1024*1024)&&t.push(`${o}.maxBytes must be between 1 and 8388608`)}}}if(e.styles!==void 0)if(typeof e.styles!="string")t.push("styles must be a text");else{let a=fs(e.styles);a&&t.push(a)}return t}var xs="__gitWrappedModules";function yt(e){let t=$s(e);if(t.length)throw new Error(`The module “${String(e?.id??"?")}” is not valid:
${t.map(a=>`  - ${a}`).join(`
`)}`);let s=globalThis;return(s[xs]??=[]).push(e),e}var qe=(e,t)=>t>0?Math.round(e/t*10)/10:0,R=e=>e.data,Le=e=>e.replace(/_/g,"_​"),Ms=e=>{let t=R(e);if(!t)return null;let s=[...t.courses?[{label:e.t("d.impact.courses"),value:t.courses}]:[],...t.actions?[{label:e.t("d.impact.actions"),value:t.actions}]:[],...t.hoursCovered?[{label:e.t("d.impact.hours"),value:t.hoursCovered}]:[],...t.courses&&t.accounts?[{label:e.t("d.impact.perCourse"),value:qe(t.accounts,t.courses),decimals:1}]:[]],a=[...s.length?[ne(...s.slice(0,4))]:[],...t.teachers&&t.accounts?[ht(t.teachers/t.accounts,`${e.d(Ke(t.teachers,t.accounts))} %`,e.t("d.impact.teachersShare"))]:[],...t.topPlugin?[ie([{label:Le(t.topPlugin.name),to:"plugin"}],e.t("slide.plugin"))]:[]];return a.length?{key:"impact",kicker:e.t("act.3"),title:e.t("d.impact.title"),icon:"globe",blocks:a}:null},qs=e=>{let t=R(e);if(!t||!t.sites)return null;let s=[{label:e.t("d.reach.perSite"),value:qe(t.accounts,t.sites),decimals:1},...t.countries?[{label:e.t("d.reach.sitesPerCountry"),value:qe(t.sites,t.countries),decimals:1}]:[],...t.courses?[{label:e.t("d.reach.coursesPerSite"),value:qe(t.courses,t.sites),decimals:1}]:[],...t.actions?[{label:e.t("d.reach.actionsPerAccount"),value:qe(t.actions,t.accounts),decimals:1}]:[]];return{key:"reach",kicker:e.t("s.globe.k"),title:e.t("d.reach.title"),icon:"globe",blocks:[ne(...s.slice(0,4)),...t.topPlugin?[ie([{label:Le(t.topPlugin.name),to:"plugin"}],e.t("slide.plugin"))]:[]]}},zs=e=>{let t=R(e)?.topPlugin;if(!t)return null;let s=t.monthly,a=Ge(e.b),n=s.length===a.length,i=s.map((d,f)=>{let k=n?ft(e.locale,a[f]):String(f+1);return{label:k.slice(0,3),value:d,text:`${n?ue(e.locale,a[f]):k} · ${e.n(d)}`,to:Ze("pm",String(f))}}),o=s[0]??0,r=s[s.length-1]??0,c=s.length?s.indexOf(Math.max(...s)):-1,p=[...s.length>1&&o>0?[{label:e.t("d.plugin.growth"),value:Math.round((r-o)/o*100),prefix:r>=o?"+":"",suffix:" %"}]:[],...c>=0?[{label:e.t("d.plugin.best"),value:s[c],note:n?ue(e.locale,a[c]):`#${c+1}`}]:[],...s.length?[{label:e.t("d.plugin.avg"),value:Math.round(s.reduce((d,f)=>d+f,0)/s.length),note:e.t("d.plugin.perMonth")}]:[]];return!p.length&&s.length<2?null:{key:"plugin",kicker:e.t("s.plugin.k"),title:Le(t.name),icon:"bolt",blocks:[...p.length?[ne(...p)]:[],...s.length>1?[wt(i,e.t("s.plugin.alt"),"line")]:[]]}};function me(e,t){let s=Ge(e.b);return(R(e)?.topPlugin?.monthly??[]).length===s.length?ue(e.locale,s[t]):`#${t+1}`}var Ts=(e,t)=>{let s=R(e)?.topPlugin,a=Number(t);if(!s||!Number.isInteger(a)||a<0||a>=s.monthly.length)return null;let n=s.monthly,i=n[a],o=a>0?n[a-1]:null,r=[{label:e.t("d.impact.accounts"),value:i},{label:e.t("d.pm.ofMax"),value:Ke(i,Math.max(...n,1)),decimals:1,suffix:" %"}];o&&o>0&&r.push({label:e.t("d.month.vsPrev"),value:Math.round((i-o)/o*100),prefix:i>=o?"+":"",suffix:" %"});let c=[a-1,a+1].filter(p=>p>=0&&p<n.length).map(p=>({label:me(e,p),value:e.n(n[p])}));return{key:Ze("pm",t),kicker:Le(s.name),title:me(e,a),icon:"bolt",blocks:[ne(...r),ie(c,e.t("d.pm.near"))]}},kt={impact:Ms,reach:qs,plugin:zs,pm:Ts};var Qe=4,Ss=["commits","reviews","pullRequests","activeDays","longestStreak","repositories","languages"],js=["commits","reviews","pullRequests"],Cs=e=>e>=10?Math.round(e):Math.round(e*10)/10;function Je(e){let t=Object.entries(e),s=t.length;if(s<Qe)return{};let a=new Map;for(let[,o]of t)for(let r of o.monthly){let c=a.get(r.month)??{total:0,authors:0};r.commits>0&&(c.total+=r.commits,c.authors++),a.set(r.month,c)}let n=Ss.map(o=>{let r=t.map(([,c])=>c[o]);return{id:o,values:r,total:r.reduce((c,p)=>c+p,0)}}).filter(o=>o.values.filter(r=>r>0).length>=Qe),i={};for(let[o,r]of t){let c=n.flatMap(({id:f,values:k,total:_})=>{let te=r[f];if(te<=0)return[];let se=Math.round(te/_*100);return[{id:f,value:te,position:1+k.filter(J=>J>te).length,average:Cs(_/s),...js.includes(f)&&se>=1?{share:se}:{}}]}).sort((f,k)=>f.position-k.position||k.value/k.average-f.value/f.average);if(!c.length)continue;let p,d=0;for(let f of[...r.monthly].sort((k,_)=>k.month.localeCompare(_.month))){let k=a.get(f.month);!k||k.authors<Qe||f.commits/k.total<=d||(d=f.commits/k.total,Math.round(d*100)>=1&&(p={month:f.month,share:Math.round(d*100)}))}i[o]={people:s,measures:c,...p?{month:p}:{}}}return i}function $t(e,t){let s=[e,"b","c","d","e","f","g"].map((a,n)=>{let i=pe(de(`${a}:${t}:team`)),o=(p,d)=>p+Math.floor(i()*d),r=Array.from({length:12},(p,d)=>({month:`${t}-${String(d+1).padStart(2,"0")}`,commits:o(10,60)+(n===0&&d===2?70:0)})),c=r.reduce((p,d)=>p+d.commits,0);return[a,{commits:c,reviews:o(20,180),pullRequests:o(15,90),activeDays:o(90,110),longestStreak:o(4,20),repositories:o(3,14),languages:o(2,6),monthly:r}]});return Je(Object.fromEntries(s))[e]}var As=["teachers","students","sites","countries","courses","actions","hoursCovered"],Ds=["firstUse","lastUse","peakHour"],ze=e=>!!e&&typeof e=="object"&&!Array.isArray(e);function Ie(e,t){if(typeof e!="number"||!Number.isFinite(e)||e<0)throw new Error(`The impact file is not valid at "${t}": a non-negative number was expected.`);return e}function xt(e,t){if(typeof e!="string"||e.length>200)throw new Error(`The impact file is not valid at "${t}": a short text was expected.`);return e}var Mt=/^\d{4}-\d{2}-\d{2}$/;function Es(e,t){let s=ze(e)?e.period:void 0;if(!ze(s)||typeof s.from!="string"||typeof s.to!="string"||!Mt.test(s.from)||!Mt.test(s.to)||s.from>s.to)throw new Error(`The impact file is not valid at "${t}.period": the period of the data is missing ({ "from": "YYYY-MM-DD", "to": "YYYY-MM-DD" }). Generate it again with providers/moodle.`);return{from:s.from,to:s.to}}function Ps(e,t){if(!ze(e))throw new Error(`The impact file is not valid at "${t}": an object was expected.`);let s={accounts:Ie(e.accounts,`${t}.accounts`)};for(let a of As)e[a]!==void 0&&(s[a]=Ie(e[a],`${t}.${a}`));for(let a of Ds)e[a]!==void 0&&(s[a]=xt(e[a],`${t}.${a}`));if(e.topPlugin!==void 0){let a=e.topPlugin;if(!ze(a)||!Array.isArray(a.monthly)||a.monthly.length>36)throw new Error(`The impact file is not valid at "${t}.topPlugin".`);s.topPlugin={name:xt(a.name,`${t}.topPlugin.name`),accounts:Ie(a.accounts,`${t}.topPlugin.accounts`),monthly:a.monthly.map((n,i)=>Ie(n,`${t}.topPlugin.monthly.${i}`))}}return s}function Ls(e){let t;try{t=JSON.parse(e)}catch(s){throw new Error(`The impact file is not valid JSON: ${s.message}`)}if(!ze(t))throw new Error("The impact file is not valid: an object with the entries of each person was expected.");return Object.fromEntries(Object.entries(t).map(([s,a])=>{if(!Array.isArray(a))throw new Error(`The impact file is not valid at "${s}": a list with one entry per period was expected. Generate it again with providers/moodle.`);let n=a.map((r,c)=>({period:Es(r,`${s}.${c}`),data:Ps(r,`${s}.${c}`)})),i=n.map(r=>`${r.period.from} to ${r.period.to}`),o=i.find((r,c)=>i.indexOf(r)!==c);if(o)throw new Error(`The impact file is not valid at "${s}": the period ${o} is repeated.`);return[s,n]}))}var qt=e=>Date.parse(e.to)-Date.parse(e.from);function Is(e,t,s){return e.filter(a=>a.period.from>=t&&a.period.to<=s).sort((a,n)=>qt(n.period)-qt(a.period)||n.period.to.localeCompare(a.period.to))[0]}function zt({inputs:e,period:t,activity:s}){let a=e.impact?Object.entries(Ls(e.impact)):[],n=Object.fromEntries(a.flatMap(([i,o])=>{let r=Is(o,t.start,t.end);return r?[[i,r.data]]:[]}));for(let[i,o]of Object.entries(Je(s??{})))n[i]={...n[i],standing:o};return{data:n}}function Tt(e,t){let s=pe(de(`${e}:${t}`)),a=2e4+Math.floor(s()*4e4);return{accounts:a,teachers:Math.round(a*.07),students:Math.round(a*.93),sites:17,countries:6,courses:3200,actions:a*40,topPlugin:{name:"local_example",accounts:Math.round(a*.26),monthly:Array.from({length:12},(n,i)=>Math.round(a*(.02+i*.022)))},hoursCovered:24,firstUse:"01-01 00:04",lastUse:"12-31 23:58",peakHour:"Tue 10:00",standing:$t(e,t)}}var y=(e,t={})=>({p:e,...t}),ee={people:{id:"people",bpm:86,meter:"6/8",root:57,mode:"major",prog:[0,3,0,4,5,3,0,4],chord:"triad",kick:y("X.....x.....",{voice:"soft",v:.7}),clap:y("..x...x...x.",{v:.6}),shaker:y("xxxxxxxxxxxx",{v:.3,from:1}),bass:y("0.....2.....",{voice:"pluck",v:.75}),arp:y("0.1.2.4.2.1.",{voice:"keys",oct:1,v:.5,from:1}),pad:{voice:"choir",v:.95},space:{room:.2,hall:.55,delay:.1,beats:1.5,fb:.3},tone:7500,trim:8.5,energy:.58,energyBy:{path:"accounts",over:6,weight:.2},kit:{impact:"pop",tick:"marimba"},entry:"riser"},globe:{id:"globe",bpm:66,meter:"4/4",root:50,mode:"lydian",prog:[0,4,5,3],chord:"open",arp:y("4...6...5...7...",{voice:"glass",oct:1,v:.7,len:10}),bass:y("0...............",{voice:"sub",v:.7,len:16}),shaker:y("....o.......o...",{v:.35,from:1}),pad:{voice:"air",v:.9},tex:{kind:"wind",v:.2},space:{room:.05,hall:.9,delay:.55,beats:.75,fb:.55},tone:9500,trim:1,energy:.38,kit:{impact:"bell",tick:"bell"},entry:"swell"},plugin:{id:"plugin",bpm:120,meter:"4/4",root:52,mode:"major",prog:[0,1,2,3,4,5,3,4],chord:"triad",kick:y("X...X...X...X...",{voice:"deep",v:.9}),clap:y("....x.......x...",{v:.7}),hat:y("..x...x...x...x.",{v:.55}),bass:y("..0...0...0...0.",{voice:"saw",v:.7}),arp:y("0.1.2.1.0.1.2.4.",{voice:"blip",oct:1,v:.6,from:1}),lead:{voice:"brass",motif:[[0,0,7,4],[0,4,9,4],[0,8,11,8]],span:1,from:3,v:.45},pad:{voice:"strings",v:.5,from:2},space:{room:.2,hall:.3,delay:.3,beats:.75,fb:.3},tone:8500,drive:.2,trim:-2,energy:.7,dyn:{from:.6,bars:4},kit:{impact:"slam",tick:"blip"},entry:"riser"},pulse:{id:"pulse",bpm:68,meter:"4/4",root:42,mode:"phrygian",prog:[0,0,1,0],chord:"sus",kick:y("X.x.........X.x.",{voice:"heart",v:.9}),bass:y("0...............",{voice:"sub",v:.8,len:16}),arp:y("......4.........",{voice:"blip",oct:1,v:.35,len:2}),pad:{voice:"deep",v:.4},space:{room:.1,hall:.6,delay:.25,beats:.75,fb:.4},tone:3800,trim:-8,energy:.28,kit:{impact:"boom",tick:"blip"},entry:"swell"},place:{id:"place",bpm:104,meter:"4/4",root:55,mode:"mixolydian",prog:[0,3,4,0],chord:"triad",kick:y("X.......X.......",{voice:"soft",v:.7}),snare:y("....x.......x.xx",{v:.45}),hat:y("x.x.x.x.x.x.x.x.",{v:.35,from:1}),bass:y("0...4...0...4...",{voice:"pluck",v:.7}),arp:y("0...1...2...4...",{voice:"marimba",oct:1,v:.6}),pad:{voice:"strings",v:.55},space:{room:.25,hall:.4,delay:.15,beats:.75,fb:.25},tone:8e3,trim:-2,energy:.6,kit:{impact:"gong",tick:"marimba"},entry:"riser"},versus:{id:"versus",bpm:92,meter:"4/4",root:53,mode:"major",prog:[0,5,3,4],chord:"seventh",kick:y("X.....x.X.......",{voice:"soft",v:.65}),clap:y("....x.......x...",{v:.45}),shaker:y("..x...x...x...x.",{v:.3}),bass:y("0.......2.......",{voice:"sub",v:.7,len:8}),arp:y("0.2.....4.1.....",{voice:"keys",oct:1,v:.55}),lead:{voice:"glass",motif:[[0,8,7,3],[0,12,4,3],[1,8,9,6]],span:2,from:2,v:.4},pad:{voice:"air",v:.6},space:{room:.2,hall:.5,delay:.3,beats:.75,fb:.35},tone:8500,trim:0,energy:.5,kit:{impact:"bell",tick:"bell"},entry:"swell"}};var Os=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];function Oe(e,t){let s=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(\d{1,2}:\d{2})$/.exec(t);if(s)return`${new Intl.DateTimeFormat(e,{weekday:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2023,0,1+Os.indexOf(s[1]))))} ${s[2]}`;let a=/^(\d{2})-(\d{2})\s+(\d{1,2}:\d{2})$/.exec(t);return a?`${new Intl.DateTimeFormat(e,{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2024,Number(a[1])-1,Number(a[2]))))} ${a[3]}`:t}function Re(e,t){let s=t.match(/[^_]*_|[^_]+$/g)??[t],a=e.has("plugin"),n=s.pop()??"",i=a?`${l(n.slice(0,-4))}<span class="ptail">${l(n.slice(-4))}</span>`:l(n),o=[...s.map(l),i].join("<wbr>"),r=l(t),c=`--i:1;--n:${t.length+(a?2:0)}`;return`<div class="pnamebox">${a?`<button type="button" class="pname fi" title="${r}" style="${c}"${Me(e,"plugin")}>${o}</button>`:`<p class="pname fi" title="${r}" style="${c}">${o}</p>`}</div>`}function Rs(e,t){let s=!0,a=0,n=null,i=o=>{s&&(n===null&&(n=o),t((o-n)/1e3),a=requestAnimationFrame(i))};return e?t(99):a=requestAnimationFrame(i),()=>{s=!1,cancelAnimationFrame(a)}}function Ys(e){let t=e.getBoundingClientRect(),s=Math.min(devicePixelRatio||1,2);return e.width=Math.max(2,Math.round(t.width*s)),e.height=Math.max(2,Math.round(t.height*s)),s}function Fs(e,t){let s=!1,a=0,n=0,i=0;e.addEventListener("pointerdown",r=>{s=!0,a=r.clientX,n=r.clientY,i=0,e.setPointerCapture(r.pointerId),t.down?.()}),e.addEventListener("pointermove",r=>{if(s){let c=r.clientX-a,p=r.clientY-n;i+=Math.abs(c)+Math.abs(p),a=r.clientX,n=r.clientY,t.move?.(r,c,p)}else t.hover?.(r)});let o=r=>{s&&(s=!1,t.up?.(r,i))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o)}function St(e){let t=e.el.querySelector("canvas.globe"),s=t.getContext("2d"),a=Ys(t),n=700,i=Math.PI*(3-Math.sqrt(5)),o=[];for(let u=0;u<n;u++){let h=1-2*(u+.5)/n,g=Math.sqrt(1-h*h),T=i*u;o.push([Math.cos(T)*g,h,Math.sin(T)*g])}let r=pe(de(e.b.person.id)),c=Math.min(24,Math.max(3,Number(t.dataset.sites)||12)),p=[],d=new Set;for(;p.length<c;){let u=Math.floor(r()*n);d.has(u)||(d.add(u),p.push({p:o[u]}))}let f=(u,h)=>u[0]*h[0]+u[1]*h[1]+u[2]*h[2],k=[],_=new Set,te=(u,h)=>{let g=u<h?`${u}-${h}`:`${h}-${u}`;if(u===h||_.has(g))return;_.add(g);let T=p[u].p,S=p[h].p;k.push({a:T,b:S,om:Math.acos(Math.max(-1,Math.min(1,f(T,S)))),off:r()})};p.forEach((u,h)=>{let g=-1,T=-2;p.forEach((S,j)=>{if(h!==j){let C=f(u.p,S.p);C>T&&(T=C,g=j)}}),te(h,g)});for(let u=0;u<Math.round(c*.7);u++)te(Math.floor(r()*c),Math.floor(r()*c));let se=1,J=.38,Ce=0,Ae=0,_e=!1,it=0,De=(u,h,g,T,S=1)=>{let j=Math.cos(se),C=Math.sin(se),z=Math.cos(J),x=Math.sin(J),I=u[0]*j+u[2]*C,A=-u[0]*C+u[2]*j,ae=u[1]*z-A*x,ve=u[1]*x+A*z;return[g+I*h*S,T-ae*h*S,ve]},ot=(u,h,g,T)=>{if(g<.001)return u;let S=Math.sin(g),j=Math.sin((1-T)*g)/S,C=Math.sin(T*g)/S;return[j*u[0]+C*h[0],j*u[1]+C*h[1],j*u[2]+C*h[2]]},rt=t.dataset.art,Ee=rt===void 0?void 0:getComputedStyle(t),ce=(u,h,g)=>Ee?(s.globalAlpha=g,h?Ee.borderTopColor:Ee.color):u,Ve=(u,h,g)=>{s.beginPath(),rt==="square"?s.rect(u-g,h-g,g*2,g*2):s.arc(u,h,g,0,6.283),s.fill()};return Fs(t,{down:()=>{_e=!0,Ce=0,Ae=0},move:(u,h,g)=>{se+=h*.008,J=Math.max(-.9,Math.min(.9,J+g*.006)),Ce=h*.0016,Ae=g*.0012},up:()=>{_e=!1}}),Rs(e.reduce,u=>{let h=u-it;it=u,_e||(e.reduce||(se+=h*.22+Ce),Ce*=.94,J=Math.max(-.9,Math.min(.9,J+Ae)),Ae*=.94);let g=t.width,T=t.height,S=g*.4,j=g/2,C=T/2;if(s.clearRect(0,0,g,T),s.globalAlpha=1,!Ee){let z=s.createRadialGradient(j,C,S*.2,j,C,S*1.3);z.addColorStop(0,"rgba(25,181,216,.3)"),z.addColorStop(1,"rgba(25,181,216,0)"),s.fillStyle=z,s.fillRect(0,0,g,T)}for(let z of o){let x=De(z,S,j,C),I=x[2]>0?.2+.5*x[2]:.05;s.fillStyle=ce(`rgba(255,255,255,${x[2]>0?I.toFixed(2):".05"})`,!1,I),Ve(x[0],x[1],(x[2]>0?1.6:.8)*a)}s.lineCap="round";for(let z of k){let x=null;for(let A=0;A<=26;A++){let ae=A/26,ve=1+.2*Math.sin(Math.PI*ae)*Math.min(1,z.om/1.2),H=De(ot(z.a,z.b,z.om,ae),S,j,C,ve);if(x&&H[2]>-.12&&x[2]>-.12){let ye=.18+.3*Math.max(0,H[2]);s.strokeStyle=ce(`rgba(255,140,80,${ye.toFixed(2)})`,!0,ye+.2),s.lineWidth=1.2*a,s.beginPath(),s.moveTo(x[0],x[1]),s.lineTo(H[0],H[1]),s.stroke()}x=H}let I=(u*.3+z.off)%1;x=null;for(let A=0;A<=10;A++){let ae=Math.max(0,I-.2+.2*A/10),ve=1+.2*Math.sin(Math.PI*ae)*Math.min(1,z.om/1.2),H=De(ot(z.a,z.b,z.om,ae),S,j,C,ve);if(x&&H[2]>-.12&&x[2]>-.12){let ye=.2+.8*A/10;s.strokeStyle=ce(`rgba(255,255,255,${ye.toFixed(2)})`,!0,ye),s.lineWidth=(1+2*A/10)*a,s.beginPath(),s.moveTo(x[0],x[1]),s.lineTo(H[0],H[1]),s.stroke()}x=H}}p.forEach((z,x)=>{let I=De(z.p,S,j,C);if(I[2]<-.05)return;let A=(u*.8+x*.37)%1;s.strokeStyle=ce(`rgba(255,91,31,${(1-A).toFixed(2)})`,!0,1-A),s.lineWidth=1.6*a,s.beginPath(),s.arc(I[0],I[1],(3+A*16)*a,0,6.283),s.stroke(),s.fillStyle=ce("#FF5B1F",!0,1),Ve(I[0],I[1],3.6*a),s.fillStyle=ce("#fff",!1,1),Ve(I[0],I[1],1.3*a)})})}function he(e,t,s){let a=Math.max(1,Math.min(e,s)),n=e>1?Math.round((t-1)/(e-1)*(a-1)):0;return t>1&&(n=Math.max(1,n)),t<e&&(n=Math.min(a-2,n)),{count:a,own:Math.max(0,n)}}function tt(e,t,s){if(e<=s)return Array.from({length:e},(o,r)=>r+1);let a=s-4,n=Math.max(2,Math.min(t-Math.floor(a/2),e-a)),i=Array.from({length:a},(o,r)=>n+r);return[1,...n>2?[null]:[],...i,...n+a<e?[null]:[],e]}var X=(e,t)=>Array.from({length:e},(s,a)=>t(a)),Ye=e=>`${(Math.max(0,Math.min(1,e))*100).toFixed(1)}%`,q=e=>e.toFixed(1),re=(e,t,s)=>`<div class="tw-fit ${t}"><div class="tw-art" role="img" aria-label="${l(e.alt)}">${s}</div><p class="tw-own"><b>${l(e.value)}</b> ${l(e.measure)}</p></div>`,Te=e=>`<p class="tw-key"><span class="tw-ka">${l(e.you)}</span><span class="tw-kb">${l(e.avg)}</span></p>`,Z=e=>`<span class="tw-name" title="${l(e.name)}">${l(e.name)}</span>`,Ct=(e,t)=>`<div class="tw-table"><p class="tw-cols">${e}</p>${t}</div>`,we=e=>`<span class="tw-nums"><b>${l(e.me)}</b> · ${l(e.avg)}</span>`,W=(e,t,s)=>`<ul class="tw-rows ${t}">${e.map((a,n)=>`<li style="--i:${n};--a:${Ye(a.a)};--b:${Ye(a.b)}">${s(a)}</li>`).join("")}</ul>`,Hs={head:(e,t)=>`<p class="po-k">${l(e)}</p><h4 class="po-h h2 tw-h">${l(t)}</h4>`,ordinal:!1,place(e){let{count:t,own:s}=he(e.people,e.position,16);return re(e,"tw-po",`<b class="tw-big" style="--len:${e.rank.length}">${l(e.rank)}</b><span class="tw-discs">${X(t,a=>`<i data-tm-step${a===s?' class="on"':""}></i>`).join("")}</span>`)},versus(e,t){let[s,...a]=e,n=62*Math.sqrt(s.a),i=62*Math.sqrt(s.b);return Te(t)+`<div class="tw-art tw-draw" aria-hidden="true"><svg viewBox="0 0 100 62"><rect class="tw-a" x="${q(50-n*.72)}" y="${q(62-n)}" width="${q(n)}" height="${q(n)}"/><rect class="tw-x" x="${q(50-i*.28)}" y="${q(62-i)}" width="${q(i)}" height="${q(i)}"/></svg></div><p class="tw-main"><b>${l(s.me)}</b><span class="tw-name">${l(s.name)}</span><span class="tw-avg">${l(s.avg)}</span></p>`+W(a,"tw-po",o=>`<b>${l(o.me)}</b>${Z(o)}<span class="tw-nums">${l(t.avg)} ${l(o.avg)}</span>`)}},Ns={head:(e,t)=>`<header class="tm-head"><p class="tm-cmd" aria-hidden="true"><b>$</b> <span>${l(e)}</span><i class="tm-cur"></i></p><h4 class="tm-h tw-h">${l(t)}</h4></header>`,box:e=>[`<div class="tm tm-team tw-${e}">`,"</div>"],place(e){let t=tt(e.people,e.position,9).map(s=>s===null?'<li class="gap" data-tm-step>⋮</li>':s===e.position?`<li class="on" data-tm-step><span>${s}</span><span>${l(e.you)}</span><span class="tw-lead"></span><span>${l(e.value)}</span></li>`:`<li data-tm-step><span>${s}</span><span class="tw-lead"></span></li>`).join("");return`<div class="tw-fit tw-tm"><div class="tw-art" role="img" aria-label="${l(e.alt)}"><p class="tw-cols"><span>#</span><span>${l(e.measure)}</span></p><ol>${t}</ol></div></div>`},versus(e,t){let a=n=>{let i=Math.max(1,Math.round(n.a*20)),o=Math.max(0,Math.min(19,Math.round(n.b*20)));return X(20,r=>r===o?"<em>|</em>":r<i?"+":"·").join("")};return`<p class="tw-key"><span class="tw-ka">+ ${l(t.you)}</span><span class="tw-kb">| ${l(t.avg)}</span></p>`+W(e,"tw-tm",n=>`<p>${Z(n)}${we(n)}</p><span class="tw-diff" aria-hidden="true">${a(n)}</span>`)}},Bs={head:(e,t)=>`<p class="mz-k fi">${l(e)}</p><h3 class="say mz-hl tw-h">${l(t)}</h3>`,place(e){let t=tt(e.people,e.position,12).map(s=>s===null?'<li class="gap" data-tm-step>…</li>':`<li data-tm-step${s===e.position?' class="on"':""}><span>${s}</span>${s===e.position?'<svg viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><path d="M31 6C22 0 5 6 3 19c-2 14 14 20 25 16 10-4 12-19 5-27-4-4-12-6-19-3"/></svg>':""}</li>`).join("");return re(e,"tw-mz",`<span class="tw-rule"></span><ol>${t}</ol><span class="tw-rule"></span>`)},versus(e,t){let s=e.length,a=(o,r)=>`${q(50+r*Math.sin(o*2*Math.PI/s))},${q(50-r*Math.cos(o*2*Math.PI/s))}`,n=(o,r)=>`<polygon class="${o}" points="${e.map((c,p)=>a(p,38*r(c))).join(" ")}"/>`;return(s<3?"":`<div class="tw-art tw-draw" aria-hidden="true"><svg viewBox="-2 -2 104 104">${[13,26,38].map(o=>`<polygon class="tw-l tw-thin" points="${e.map((r,c)=>a(c,o)).join(" ")}"/>`).join("")}${e.map((o,r)=>`<path class="tw-l tw-thin" d="M50,50L${a(r,38)}"/><text x="${a(r,45).split(",")[0]}" y="${a(r,45).split(",")[1]}">${r+1}</text>`).join("")}${n("tw-soft",o=>o.a)}${n("tw-l tw-dash",o=>o.b)}</svg></div>`)+Ct(`<span></span><span>${l(t.you)}</span><span>${l(t.avg)}</span>`,W(e,"tw-mz",o=>`<i>${e.indexOf(o)+1}</i>${Z(o)}<b>${l(o.me)}</b><span class="tw-avg">${l(o.avg)}</span>`))}},_s={head:(e,t)=>`<p class="tr-kick"><span class="tr-arrow" aria-hidden="true"></span><span>${l(e)}</span></p><p class="tr-h tw-h">${l(t)}</p>`,place(e){let{count:t,own:s}=he(e.people,e.position,15),a=t>1?s/(t-1):.5;return re(e,"tw-tr",`<span class="tw-sign" style="--x:${Ye(a)}">${l(e.here)}</span><span class="tw-line">${X(t,n=>`<i data-tm-step${n===s?' class="on"':""} style="--x:${Ye(t>1?n/(t-1):.5)}"></i>`).join("")}</span><span class="tw-ends"><span>1</span><span>${l(e.people)}</span></span>`)},versus(e,t){let s=e.length,a=r=>(r+.5)*100/s,n=r=>92-r*84,i=(r,c)=>`<polyline class="${r}" points="0,${q(n(c(e[0])))} ${e.map((p,d)=>`${q(a(d))},${q(n(c(p)))}`).join(" ")} 100,${q(n(c(e[s-1])))}"/>`,o=(r,c,p)=>`<i class="${r}" data-tm-step style="left:${q(a(c))}%;top:${q(n(p))}%"></i>`;return Te(t)+`<div class="tw-art tw-draw" aria-hidden="true"><div class="tw-map"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${i("tw-rb",r=>r.b)}${i("tw-ra",r=>r.a)}</svg>${e.map((r,c)=>o("tw-sb",c,r.b)+o("tw-sa",c,r.a)).join("")}</div></div>`+W(e,"tw-stops",r=>`<i>${e.indexOf(r)+1}</i>${Z(r)}${we(r)}`)}},et=(e,t)=>[(50+e*Math.sin(t*2*Math.PI)).toFixed(1),(50-e*Math.cos(t*2*Math.PI)).toFixed(1)],Vs={head:(e,t)=>`<header class="cos-hd"><p class="cos-k"><span>${l(e)}</span></p><p class="cos-say say tw-h">${l(t)}</p></header>`,place(e){let{count:t,own:s}=he(e.people,e.position,12),a=X(t,i=>{let o=13+(t>1?i/(t-1)*34:17),[r,c]=et(o,(i*.382+.12)%1);return`<g data-tm-step${i===s?' class="on"':""}><circle class="orbit" cx="50" cy="50" r="${o.toFixed(1)}"/><circle class="body" cx="${r}" cy="${c}" r="${i===s?3.6:1.3}"/>${i===s?`<circle class="ring" cx="${r}" cy="${c}" r="6"/>`:""}</g>`}).join(""),n=X(12,i=>{let[o,r]=et(4.4,i/12),[c,p]=et(i%2?5.8:7,i/12);return`M${o} ${r}L${c} ${p}`}).join("");return re(e,"tw-cos",`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="sun" cx="50" cy="50" r="3.4"/><path class="rays" d="${n}"/>${a}</svg>`)},versus:(e,t)=>Te(t)+W(e,"tw-cos",s=>{let a=n=>(3+Math.sqrt(Math.max(0,Math.min(1,n)))*15).toFixed(1);return`<svg viewBox="0 0 80 40" aria-hidden="true"><ellipse class="orbit" cx="40" cy="20" rx="37" ry="17"/><circle class="team" cx="56" cy="20" r="${a(s.b)}"/><circle class="me" cx="24" cy="20" r="${a(s.a)}"/></svg>${Z(s)}${we(s)}`})},Us={head:(e,t)=>`<p class="bp-k"><i aria-hidden="true"></i><span>${l(e)}</span></p><h4 class="say bp-h tw-h">${l(t)}</h4>`,place(e){let{count:t,own:s}=he(e.people,e.position,12);return re(e,"tw-bp",`<span class="tw-tower">${X(t,a=>`<i data-tm-step${a===s?' class="on"':""}></i>`).join("")}</span><span class="tw-dim" style="--h:${((s+.5)/t).toFixed(3)}"><b>${l(e.rank)}</b></span>`)},versus(e,t){let s=56/e.length,a=(n,i,o,r)=>e.map((c,p)=>`<rect class="${i}" data-tm-step x="${q(n-o(c)*21)}" y="${q(4+p*s)}" width="${q(o(c)*42)}" height="${q(s-1.2)}"/>`).join("")+`<path class="tw-l tw-thin" d="M${n-22},62H${n+22}M${n-22},60v4M${n+22},60v4"/><text x="${n}" y="70">${r}</text>`;return`<div class="tw-art tw-draw" aria-hidden="true"><svg viewBox="0 0 100 76">${a(26,"tw-hatch",n=>n.a,"A")}${a(74,"tw-x",n=>n.b,"B")}</svg></div><p class="tw-key"><span class="tw-ka">A · ${l(t.you)}</span><span class="tw-kb">B · ${l(t.avg)}</span></p>`+W(e,"tw-stops",n=>`<i>${e.indexOf(n)+1}</i>${Z(n)}${we(n)}`)}},Xs={head:(e,t)=>`<p class="ar-tag"><span>${l(e)}</span></p><p class="ar-say tw-h">${l(t)}</p>`,place(e){let t=tt(e.people,e.position,9).map(s=>s===null?'<li class="gap" data-tm-step>···</li>':`<li data-tm-step${s===e.position?' class="on"':""}><span>${String(s).padStart(2,"0")}</span><span class="tw-px">${s===e.position?l(e.you):""}</span><span>${s===e.position?l(e.value):"???"}</span></li>`).join("");return`<div class="tw-fit tw-ar"><div class="tw-art" role="img" aria-label="${l(e.alt)}"><p class="tw-cols"><span>${l(e.measure)}</span></p><ol>${t}</ol></div></div>`},versus:(e,t)=>Ct(`<span>${l(t.you)}</span><span aria-hidden="true">VS</span><span>${l(t.avg)}</span>`,W(e,"tw-ar",s=>`<p><b>${l(s.me)}</b>${Z(s)}<span class="tw-avg">${l(s.avg)}</span></p><span class="tw-life" aria-hidden="true"><i></i><i></i></span>`))},Zs={head:(e,t)=>`<p class="vn-tag"><i aria-hidden="true"></i><span>${l(e)}</span></p><h4 class="vn-say tw-h">${l(t)}</h4>`,place(e){let{count:t,own:s}=he(e.people,e.position,9);return re(e,"tw-vn",`<span class="tw-singles" style="--n:${t}">${X(t,a=>`<i data-tm-step${a===s?' class="on"':""} style="--k:${a}">${a===s?`<b>${l(e.rank)}</b>`:""}</i>`).join("")}</span>`)},versus(e,t){let s=(a,n)=>`<path class="${n}" d="M50 52V12" transform="rotate(${(-58+Math.max(0,Math.min(1,a))*116).toFixed(1)} 50 52)"/>`;return Te(t)+W(e,"tw-vn",a=>`<svg viewBox="0 0 100 56" aria-hidden="true"><path class="dial" d="M5 52A45 45 0 0 1 95 52Z"/><path class="scale" d="M12 48A38 38 0 0 1 88 48"/>${s(a.b,"team")}${s(a.a,"me")}<circle cx="50" cy="52" r="4"/></svg>${Z(a)}${we(a)}`)}},jt=(e,t,s,a)=>{let n=s+t*e,i=s+t*e*.45,o=Math.min(9,3+e*.22);return`<path class="lf" d="M${s} ${a}Q${i.toFixed(1)} ${(a-o).toFixed(1)} ${n.toFixed(1)} ${(a-2).toFixed(1)}Q${i.toFixed(1)} ${(a+o*.7).toFixed(1)} ${s} ${a}Z"/>`},Ws={head:(e,t)=>`<p class="bo-k"><span>${l(e)}</span></p><h4 class="say bo-h tw-h">${l(t)}</h4>`,place(e){let{count:t,own:s}=he(e.people,e.position,10),a=100/t,n=X(t,i=>{let o=a*(i+.5),r=50-(t>1?i/(t-1)*34:0),c=60-r,p=Math.min(9,a*.46),d=[.35,.65].map((k,_)=>jt(p,_?1:-1,Number(o.toFixed(1)),Number((60-r*k).toFixed(1)))).join(""),f=i===s?X(6,k=>`<circle class="petal" cx="${(o+3.4*Math.sin(k/6*2*Math.PI)).toFixed(1)}" cy="${(c-3.4*Math.cos(k/6*2*Math.PI)).toFixed(1)}" r="2.3"/>`).join("")+`<circle class="heart" cx="${o.toFixed(1)}" cy="${c.toFixed(1)}" r="2"/>`:`<circle class="bud" cx="${o.toFixed(1)}" cy="${c.toFixed(1)}" r="1.3"/>`;return`<g data-tm-step${i===s?' class="on"':""}><path class="stem" d="M${o.toFixed(1)} 60V${c.toFixed(1)}"/>${d}${f}</g>`}).join("");return re(e,"tw-bo",`<svg viewBox="0 0 100 64" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${n}<path class="soil" d="M0 60H100"/></svg>`)},versus(e,t){let s=e.length,a=(n,i,o)=>{let r=`<path class="tw-l" d="M${n},74V8"/><path class="tw-l" d="M${n-10},74h20l-3,8h-14z"/>`;return e.forEach((c,p)=>{let d=68-p*56/Math.max(1,s-1||1),f=p%2?1:-1,k=6+o(c)*17;r+=`<g class="${i}" data-tm-step>${jt(k,f,n,d)}</g><text x="${n-f*5}" y="${q(d)}">${p+1}</text>`}),r};return`<div class="tw-art tw-draw" aria-hidden="true"><svg viewBox="0 0 100 84">${a(26,"tw-a",n=>n.a)}${a(74,"tw-b",n=>n.b)}</svg></div>`+Te(t)+W(e,"tw-stops",n=>`<i>${e.indexOf(n)+1}</i>${Z(n)}${we(n)}`)}},st={poster:Hs,terminal:Ns,magazine:Bs,transit:_s,cosmos:Vs,blueprint:Us,arcade:Xs,vinyl:Zs,botanical:Ws};var fe=e=>e.data?.standing,N=(e,t)=>e.t(`m.${t.id}`),ge=(e,t)=>e.t(`ord.${new Intl.PluralRules(e.locale,{type:"ordinal"}).select(t)}`,{n:e.n(t)}),B=(e,t)=>Number.isInteger(t)?e.n(t):e.d(t),at=(e,t)=>ue(e.locale,t),Gs=(e,t)=>N(e,t).toLocaleLowerCase(e.locale);function At(e,t){let s=t.position===1?"top":t.position<=3?"podium":t.value>t.average?"above":"average";return e.t(`s.place.${s}`,{m:Gs(e,t),v:B(e,t.average)})}function Ks(e,t){let s="";for(let a=1;a<=e;a++)s+=`<i${a===t?' class="tm-me"':""} style="--d:${a};--h:${(1-(a-1)/Math.max(1,e-1)*.72).toFixed(3)}"></i>`;return s}var Fe=e=>e.design&&Object.hasOwn(st,e.design)?[e.design,st[e.design]]:void 0,Dt=(e,t,s)=>({k:e.t(`w.${t}.${s}.k`),h:e.t(`w.${t}.${s}.h`),you:e.t("s.versus.you"),avg:e.t("s.versus.avg")}),Qs=(e,t)=>`<div class="tw-picks" role="group" aria-label="${l(e.t("s.place.pick"))}">${t.measures.map((s,a)=>`<button type="button" data-pick="${a}" aria-pressed="${a===0}">${l(N(e,s))}</button>`).join("")}${F(e,"place",7,!0)}</div>`;function He(e,t,s,a,n){if(!e.box)return V(s)+U(a)+oe(n);let[i,o]=e.box(t);return`${i}<div class="tw-top">${s}</div><div class="pv">${a}</div><div class="tw-bottom">${n}</div>${o}`}function Js(e,t,s){let a=fe(e),n=Dt(e,t,"place"),i=c=>a.measures.map((p,d)=>`<div class="tm-pick${d?"":" tm-sel"}" data-of="${d}">${c(p)}</div>`).join(""),o=i(c=>`<p class="tw-rank">${s.ordinal===!1?"":`<b>${l(ge(e,c.position))}</b> `}<span>${l(e.t("s.place.of",{n:e.n(a.people)}))}</span></p><p class="tw-say">${l(At(e,c))}</p>`),r=i(c=>s.place({people:Number(a.people),position:Number(c.position),rank:ge(e,c.position),value:B(e,c.value),measure:N(e,c),alt:e.t("s.place.alt",{p:ge(e,c.position),n:e.n(a.people)}),you:n.you,here:e.t("w.here")}));return He(s,"place",s.head(n.k,n.h)+o,r,Qs(e,a))}var Et=e=>[...e.measures].sort((t,s)=>s.value/s.average-t.value/t.average);function ea(e,t,s){let a=fe(e),n=Dt(e,t,"versus"),i=Pt(a),o=Et(a).map(p=>{let d=Math.max(p.value,p.average)*1.08;return{name:N(e,p),me:B(e,p.value),avg:B(e,p.average),a:p.value/d,b:p.average/d}}),r=i?`<p class="tw-share"><b><span data-count="${Number(i.share)}">${l(e.n(i.share))}</span><small>&#160;%</small></b> <span>${l(e.t(`s.versus.share.${i.id}`))}</span></p>`:`<p class="tw-say">${l(e.t("s.versus.together",{n:e.n(a.people)}))}</p>`,c=a.month?`<p class="tw-month">${l(e.t("s.versus.month",{month:at(e,a.month.month),share:e.n(a.month.share)}))}</p>`:"";return He(s,"versus",s.head(n.k,n.h)+r,`<div class="tw-fit tw-vs"${Me(e,"versus")}>${s.versus(o,n)}</div>`,c+F(e,"versus",7))}function ta(e){let t=Fe(e);if(t)return Js(e,...t);let s=fe(e),a=n=>s.measures.map((i,o)=>`<div class="tm-pick${o?"":" tm-sel"}" data-of="${o}">${n(i,o)}</div>`).join("");return V(`<p class="k fi">${l(e.t("s.place.k"))}</p>${a(n=>`<p class="tm-rank">${Y(l(ge(e,n.position)),0)}</p><p class="unit">${l(e.t("s.place.of",{n:e.n(s.people)}))}</p><p class="say">${l(At(e,n))}</p>`)}`)+U(a(n=>`<div class="tm-stairs" role="img" aria-label="${l(e.t("s.place.alt",{p:ge(e,n.position),n:e.n(s.people)}))}">${Ks(s.people,n.position)}</div><p class="tm-own"><b>${l(B(e,n.value))}</b> ${l(N(e,n))}</p>`))+oe(`<div class="tm-picks" role="group" aria-label="${l(e.t("s.place.pick"))}">${s.measures.map((n,i)=>`<button type="button" data-pick="${i}" aria-pressed="${i===0}">${l(N(e,n))}</button>`).join("")}</div>${F(e,"place",7)}`)}var Pt=e=>["commits","reviews","pullRequests"].map(t=>e.measures.find(s=>s.id===t&&s.share)).find(Boolean);function sa(e){let t=Fe(e);if(t)return ea(e,...t);let s=fe(e),a=Pt(s),n=Et(s).map((o,r)=>{let c=Math.max(o.value,o.average)*1.08,p=d=>`${(d/c*100).toFixed(1)}%`;return`<li style="--i:${r};--me:${p(o.value)};--team:${p(o.average)}"${Me(e,"versus")}><span class="tm-vn">${l(N(e,o))}</span><span class="tm-vv"><b>${l(B(e,o.value))}</b> · ${l(B(e,o.average))}</span><span class="tm-track" aria-hidden="true"><i class="tm-bar"></i><i class="tm-team"></i><i class="tm-me"></i></span></li>`}).join(""),i=a?`<div class="huge" data-replay style="font-size:22cqw">${xe(a.share,e.n)}<small>&#160;%</small></div><p class="say">${Y(l(e.t(`s.versus.share.${a.id}`)),0)}</p>`:`<p class="say">${Y(l(e.t("s.versus.together",{n:e.n(s.people)})),0)}</p>`;return V(`<p class="k fi">${l(e.t("s.versus.k"))}</p>${i}`)+U(`<ul class="tm-vs">${n}</ul><p class="tm-key"><span class="tm-me">${l(e.t("s.versus.you"))}</span><span class="tm-team">${l(e.t("s.versus.avg"))}</span></p>`)+oe(`${s.month?`<p class="foot tm-month fi" style="--i:6">${l(e.t("s.versus.month",{month:at(e,s.month.month),share:e.n(s.month.share)}))}</p>`:""}${F(e,"versus",7)}`)}var Lt=[{id:"place",act:4,after:"reviews",colors:["violet","white","lemon","mint"],dur:8e3,interactive:!0,when:["standing.people"],stagger:{sel:".tm-pick.tm-sel .tm-stairs i,.tm-pick.tm-sel [data-tm-step]",start:.5,step:.09,hit:"tick"},cue:ee.place,html:ta,fx:({el:e})=>{let t=s=>{let a=s.target.closest("[data-pick]");a&&(e.querySelectorAll("[data-of]").forEach(n=>n.classList.toggle("tm-sel",n.getAttribute("data-of")===a.dataset.pick)),e.querySelectorAll("[data-pick]").forEach(n=>n.setAttribute("aria-pressed",String(n===a))))};return e.addEventListener("click",t),()=>e.removeEventListener("click",t)}},{id:"versus",act:4,after:"place",colors:["mint","ink","blue","orange"],dur:8500,interactive:!0,when:["standing.people"],cue:ee.versus,html:sa}],aa=e=>{let t=fe(e);if(!t)return null;let s=t.measures.map(a=>({label:N(e,a),sub:B(e,a.value),value:e.t("d.place.row",{p:ge(e,a.position),n:e.n(t.people)}),share:(t.people-a.position+1)/t.people}));return{key:"place",kicker:e.t("s.place.k"),title:e.t("d.place.title"),icon:"crown",blocks:[ie(s)]}},na=e=>{let t=fe(e);if(!t)return null;let s=t.measures.map(i=>({label:N(e,i),sub:e.t("d.versus.avg",{v:B(e,i.average)}),value:B(e,i.value)})),a=t.measures.filter(i=>i.share).map(i=>({label:e.t("d.versus.ofTeam",{m:N(e,i)}),value:i.share,suffix:" %"})),n=t.month?[{label:e.t("d.versus.month"),value:t.month.share,suffix:" %",note:at(e,t.month.month)}]:[];return{key:"versus",kicker:e.t("s.versus.k"),title:e.t("d.versus.title",{n:e.n(t.people)}),icon:"arrows",blocks:[...a.length||n.length?[ne(...[...a,...n].slice(0,4))]:[],ie(s,e.t("d.versus.list"))]}},It={place:aa,versus:na};var m=e=>e.toFixed(1),Rt=(e,t)=>Array.from({length:e},(s,a)=>t(a)),L=(e,t)=>Rt(e,t).join(""),P=(e,t,s,a="")=>`<svg viewBox="0 0 ${e} ${t}" aria-hidden="true"${a}>${s}</svg>`,D=(e,t,s,a,n,i=0,o="")=>`<rect class="${e}" x="${m(t)}" y="${m(s)}" width="${m(a)}" height="${m(n)}"${i?` rx="${m(i)}"`:""}${o}/>`,w=(e,t,s,a,n="")=>`<circle class="${e}" cx="${m(t)}" cy="${m(s)}" r="${m(a)}"${n}/>`,v=(e,t,s="")=>`<path class="${e}" d="${t}"${s}/>`,Se=(e,t,s="")=>`<polyline class="${e}" points="${t.map(([a,n])=>`${m(a)},${m(n)}`).join(" ")}"${s}/>`,E=(e,t,s,a)=>[e+s*Math.sin(a*2*Math.PI),t-s*Math.cos(a*2*Math.PI)],be=(e,t,s,a,n,i="")=>{let[o,r]=E(t,s,a,n),[c,p]=E(t,s,a*.6,n-.09),[d,f]=E(t,s,a*.6,n+.09);return v(e,`M${m(t)},${m(s)}Q${m(c)},${m(p)} ${m(o)},${m(r)}Q${m(d)},${m(f)} ${m(t)},${m(s)}Z`,i)};var ia=e=>{let t=Math.max(1,Math.floor(72/Math.max(1,e)));return s=>s%t===Math.min(t-1,3)&&s/t<e},G=e=>` data-tm-step style="--i:${e}"`,K=(e,t)=>{let s=ia(e);return L(72,a=>t(s(a)?"tw-a":"tw-b",a,s(a)))},Yt={poster:e=>P(120,80,K(e,(t,s)=>D(t,s%12*10+.6,Math.floor(s/12)*13.4+.6,8.8,12,0,G(s)))),terminal:e=>`<p class="tw-chars" aria-hidden="true">${K(e,(t,s,a)=>`<span class="${t}"${G(s)}>${a?"@":"o"}</span>`)}</p>`,magazine:e=>P(120,80,K(e,(t,s,a)=>w(t,s%12*10+5,Math.floor(s/12)*13+7,a?4.6:1.6+s%12/11*2.6,G(s)))),transit:e=>{let t=L(3,s=>D("tw-x",3,s*27+1,114,22,8)+w("tw-b",20,s*27+25,2.2)+w("tw-b",100,s*27+25,2.2));return P(120,81,t+K(e,(s,a)=>D(s,8+a%12*8.8,Math.floor(a/24)*27+4+Math.floor(a/12)%2*9,7,7,2,G(a))))},cosmos:e=>P(100,100,K(e,(t,s,a)=>{let[n,i]=E(50,50,5.4*Math.sqrt(s+.5),s*.381966);return w(t,n,i,a?3:1.2+s%3*.45,G(s))})),blueprint:e=>{let t=[9,12,14,17,20],s=0,a=0;return`<svg viewBox="-16 0 152 92" aria-hidden="true">${K(e,(i,o)=>{o-a>=t[s]&&(a+=t[s],s+=1);let r=t[s],c=-.21+(o-a)/(r-1)*.42,[p,d]=E(60,86,22+s*13,c);return D(i==="tw-a"?"tw-a":"tw-x",p-2.6,d-2.6,5.2,5.2,0,`${G(o)} transform="rotate(${m(c*360)} ${m(p)} ${m(d)})"`)})}${D("tw-x",46,78,28,8)}${v("tw-l tw-thin","M2,90H118M2,87v6M118,87v6")}</svg>`},arcade:e=>P(120,84,K(e,(t,s)=>{let a=s%12*10+1,n=Math.floor(s/12)*14+1;return`<g class="${t}"${G(s)}>${D("",a+2,n,4,4)}${D("",a,n+4.5,8,4)}${D("",a+1,n+8.5,2,3.5)}${D("",a+5,n+8.5,2,3.5)}</g>`})),vinyl:e=>{let t=[14,24,34],s=0,a=0;return P(100,100,w("tw-x",50,50,16)+w("tw-a",50,50,5)+w("tw-hole",50,50,1.4)+K(e,(n,i)=>{i-a>=t[s]&&(a+=t[s],s+=1);let[o,r]=E(50,50,23+s*11,(i-a)/t[s]);return w(n,o,r,3,G(i))}))},botanical:e=>`<svg viewBox="-2 -8 104 108" aria-hidden="true">${v("tw-l","M50,99V58M50,80L34,62M50,72L68,56")}${K(e,(t,s)=>{let[a,n]=E(50,42,4.7*Math.sqrt(s+.5),s*.381966);return be(t,a,n,8,s*.381966,G(s))})}</svg>`},oa=(e,t,s,a="tw-l tw-thin")=>v(a,L(e,n=>{let i=E(50,50,t,n/e),o=E(50,50,s,n/e);return`M${m(i[0])},${m(i[1])}L${m(o[0])},${m(o[1])}`})),Ft={poster:()=>w("tw-soft",50,50,47)+v("tw-a","M0,100V72L28,100Z"),terminal:()=>v("tw-lh","M1,14V1H14M86,1H99V14M99,86V99H86M14,99H1V86")+w("tw-l tw-dash",50,50,45),magazine:()=>w("tw-l tw-thin",50,50,44)+w("tw-l",50,50,47)+v("tw-l tw-thin","M0,50H3M97,50H100M50,0V3M50,97V100"),transit:()=>w("tw-lh",50,50,46)+L(6,e=>{let[t,s]=E(50,50,46,e/6+.08);return w("tw-stop",t,s,2.4)}),cosmos:()=>'<ellipse class="tw-l tw-thin" cx="50" cy="50" rx="49" ry="17" transform="rotate(-24 50 50)"/><ellipse class="tw-l tw-thin tw-dash" cx="50" cy="50" rx="47" ry="27" transform="rotate(38 50 50)"/>'+w("tw-a",7,70,2)+w("tw-a",87,17,1.4),blueprint:()=>oa(72,44,46.5)+v("tw-l tw-thin tw-dash","M0,50H100M50,0V100")+w("tw-l",50,50,44),arcade:()=>v("tw-lh","M20,2H80V8H92V20H98V80H92V92H80V98H20V92H8V80H2V20H8V8H20Z"),vinyl:()=>L(4,e=>w("tw-l tw-thin",50,50,42+e*2.4))+w("tw-a",93,9,2.6)+v("tw-lh","M93,9L90,30L83,38"),botanical:()=>L(24,e=>{let[t,s]=E(50,50,45,.08+e*.035);return be("tw-a",t,s,6,.08+e*.035+(e%2?.17:.33))})+L(24,e=>{let[t,s]=E(50,50,45,.92-e*.035);return be("tw-a",t,s,6,.92-e*.035-(e%2?.17:.33))})},Ht=(e,t)=>t.replace("/>",` role="button" tabindex="0" aria-label="${e.label}" data-d="pm:${e.arg}"/>`),Q=(e,t,s,a,n=0,i=0)=>`<svg viewBox="${-i} ${-n} ${e+2*i} ${t+n}" role="group" aria-label="${a}">${s}</svg>`,le=(e,t)=>{let s=100/e.length,a=Math.max(1,...e.map(n=>n.v));return e.map((n,i)=>t(n.v/a,i*s,s,i)+Ht(n,D("tw-hit",i*s,0,s,70))).join("")},Ot=(e,t)=>{let s=Math.max(1,...e.map(n=>n.v)),a=e.map((n,i)=>t(n.v/s,i/e.length,i));return a.map(([n])=>n).join("")+a.map(([,n,i],o)=>Ht(e[o],w("tw-hit",n,i,7))).join("")},nt=e=>{let t=Math.max(1,...e.map(s=>s.v));return e.map((s,a)=>[(a+.5)*100/e.length,60-s.v/t*52])},Nt={poster:(e,t)=>Q(100,70,le(e,(s,a,n,i)=>D(i===e.length-1?"tw-a":"tw-b",a+.3,66-s*64,n-.6,s*64)),t),terminal:(e,t)=>Q(100,70,le(e,(s,a,n)=>L(Math.max(1,Math.round(s*12)),i=>D("tw-a",a+n*.18,66-(i+1)*5.3+1.4,n*.64,3.6)))+v("tw-l tw-thin","M0,67H100"),t),magazine:(e,t)=>{let a=nt(e).flatMap(([,n],i)=>[[i*100/e.length,n],[(i+1)*100/e.length,n]]);return Q(100,70,v("tw-soft",`M0,66 ${a.map(([n,i])=>`L${m(n)},${m(i)}`).join(" ")} L100,66Z`)+Se("tw-lh",a)+le(e,()=>"")+v("tw-l","M0,66H100"),t)},transit:(e,t)=>{let s=nt(e);return Q(100,70,Se("tw-lh tw-track",s)+s.map(([a,n],i)=>w("tw-stop",a,n,1.4+e[i].v/Math.max(1,...e.map(o=>o.v))*2)).join("")+le(e,(a,n,i)=>v("tw-l tw-thin",`M${m(n+i/2)},64v4`))+v("tw-l tw-thin","M0,66H100"),t)},cosmos:(e,t)=>{let s=Ot(e,(a,n,i)=>{let[o,r]=E(50,50,12+a*32,n);return[v("tw-l tw-thin",`M50,50L${m(o)},${m(r)}`)+w(i===e.length-1?"tw-a":"tw-star",o,r,1.4+a*2.2),o,r]});return Q(100,100,w("tw-l tw-thin tw-dash",50,50,28)+w("tw-l tw-thin tw-dash",50,50,44)+w("tw-a",50,50,4)+s,t)},blueprint:(e,t)=>Q(100,70,le(e,(s,a,n)=>D("tw-hatch",a+n*.14,66-s*56,n*.72,s*56)+v("tw-l tw-thin",`M${m(a+n*.14)},${m(64-s*56)}h${m(n*.72)}`))+v("tw-l","M0,66H100")+v("tw-l tw-thin","M0,4H100M0,1v6M100,1v6"),t),arcade:(e,t)=>Q(100,70,le(e,(s,a,n)=>{let i=Math.max(1,Math.round(s*9));return L(i,o=>D(o===i-1?"tw-a":"tw-b",a+.5,66-(o+1)*7+1,n-1,6))}),t),vinyl:(e,t)=>{let s=Ot(e,(a,n,i)=>{let o=E(50,50,17,n),r=E(50,50,19+a*27,n);return[Se(i===e.length-1?"tw-bar tw-last":"tw-bar",[o,r]),...E(50,50,40,n)]});return Q(100,100,w("tw-l tw-thin",50,50,48)+w("tw-l tw-thin",50,50,32)+s+w("tw-x",50,50,13)+w("tw-a",50,50,3),t)},botanical:(e,t)=>{let s=nt(e);return Q(100,70,v("tw-l","M0,66H100")+le(e,(a,n,i,o)=>{let[r,c]=s[o];return v("tw-l",`M${m(n+i/2)},66V${m(c)}`)+be("tw-a",r,c,4+a*5,-.13)+be("tw-a",r,c,4+a*5,.13)}),t,6,3)}},ra=(e,t,s,a)=>[[e,s],[e+t*.2,s],[e+t*.32,s-a*.25],[e+t*.42,s],[e+t*.54,s-a],[e+t*.66,s+a*.6],[e+t*.76,s],[e+t,s]],Ne=(e,t,s,a=3)=>Se(e,Rt(a,n=>ra(n*100/a,100/a,t,s)).flat()),Be=e=>.18+.82*Math.abs(Math.sin(e*.9)*Math.cos(e*.31)),Bt={poster:()=>P(100,40,Ne("tw-fat",24,20,2)),terminal:()=>P(100,40,L(33,e=>D(e%11===7?"tw-a":"tw-b",e*3,38-Be(e)*34,2,Be(e)*34))+v("tw-l tw-thin","M0,39H100")),magazine:()=>P(100,40,v("tw-l","M0,2H100M0,4H100M0,38H100")+Ne("tw-lh tw-thin",22,15,5)),transit:()=>P(100,40,Se("tw-lh tw-track",[[0,30],[22,30],[34,10],[66,10],[78,30],[100,30]])+[[12,30],[50,10],[89,30]].map(([e,t])=>w("tw-stop",e,t,4)).join("")),cosmos:()=>P(100,60,'<ellipse class="tw-l tw-thin" cx="50" cy="30" rx="46" ry="22"/>'+w("tw-a",50,30,9)+L(9,e=>w("tw-star",50+46*Math.sin(e*.7),30-22*Math.cos(e*.7),.8+e*.22))),blueprint:()=>P(100,40,L(11,e=>v("tw-l tw-thin tw-faint",`M${e*10},0V40`))+L(5,e=>v("tw-l tw-thin tw-faint",`M0,${e*10}H100`))+Ne("tw-lh",24,20)),arcade:()=>P(100,34,L(5,e=>{let t=4+e*20,s=e<4?"tw-a":"tw-x";return v(s,`M${t+3},6h3v3h2v-3h3v3h3v9h-3v3h-3v3h-2v-3h-3v-3h-3v-9h3Z`)})+Ne("tw-lh",31,4,5)),vinyl:()=>P(100,40,L(40,e=>D(e<17?"tw-a":"tw-b",e*2.5,20-Be(e)*19,1.5,Be(e)*38,.7))),botanical:()=>P(100,40,v("tw-l","M0,22C14,4 28,40 44,22S76,6 100,20")+[[8,14],[20,22],[33,28],[47,20],[61,14],[75,14],[90,17]].map(([e,t],s)=>be("tw-a",e,t,11,s%2?.4:.06)).join(""))};var Vt=(e,t,s)=>`<p class="tw-share tw-figure"><b><span data-count="${Number(t)}">${l(e.n(t))}</span></b> <span>${l(s)}</span></p>`,la={people(e,t,s){let a=Math.max(1,Math.round(s.accounts/72)),n=Math.max(1,Math.round((s.teachers&&s.accounts?s.teachers/s.accounts:.07)*72)),i=(o,r,c)=>`<span class="${c}"><b data-count="${Number(o)}">${l(e.n(o))}</b> ${l(r)}</span>`;return{top:Vt(e,s.accounts,e.t("s.people.unit")),visual:`<div class="tw-fit tw-people"><div class="tw-art tw-draw tw-units" role="img" aria-label="${l(`${e.t("s.people.say")} ${e.n(s.accounts)} ${e.t("s.people.unit")}`)}">${Yt[t](n)}</div><p class="tw-duo">${i(s.teachers??0,e.t("s.people.teachers"),"tw-ka")}${i(s.students??0,e.t("s.people.students"),"tw-kb")}</p></div>`,bottom:`<p class="tw-month">${l(e.t("s.people.each",{n:e.n(a)}))}</p>${F(e,"impact",7)}`}},globe(e,t,s){let a=t==="terminal"||t==="arcade"||t==="blueprint";return{top:`<p class="tw-say tw-reach">${l(e.t("s.globe.sites",{n:s.sites??0}))} ${l(e.t("s.globe.in"))} <b>${l(e.t("s.globe.countries",{n:s.countries??0}))}</b></p>`,visual:`<div class="tw-fit tw-globe"><div class="tw-art tw-draw"><div class="tw-orb"><svg viewBox="0 0 100 100" aria-hidden="true">${Ft[t]()}</svg><canvas class="globe" data-drag data-art="${a?"square":""}" data-sites="${Number(s.sites??12)}" aria-label="${l(e.t("s.globe.alt"))}"></canvas></div></div></div>`,bottom:F(e,"reach",5)}},plugin(e,t,s){let a=s.topPlugin,n=(a.monthly??[]).map((i,o)=>({v:i,label:l(`${me(e,o)} · ${e.n(i)}`),arg:String(o)}));return{top:`<div class="tw-plug">${Re(e,a.name)}</div>`+Vt(e,a.accounts,e.t("s.plugin.say")),visual:n.length?`<div class="tw-fit tw-plugin" data-rove><div class="tw-art tw-draw">${Nt[t](n,l(e.t("s.plugin.alt")))}</div></div>`:'<div class="tw-fit"></div>',bottom:""}},pulse(e,t,s){let a=(n,i,o)=>`<li data-tm-step style="--i:${o}"><span>${l(e.t(`s.pulse.${n}`))}</span><b>${l(i?Oe(e.locale,i):"–")}</b></li>`;return{top:"",visual:`<div class="tw-fit tw-pulse"><div class="tw-art tw-draw" aria-hidden="true">${Bt[t]()}</div><ul class="tw-times">${a("first",s.firstUse,0)}${a("last",s.lastUse,1)}${a("peak",s.peakHour,2)}</ul></div>`,bottom:""}}};function je(e,t){let s=Fe(t),a=R(t);if(!s||!a)return;let[n,i]=s,o=la[e](t,n,a);return He(i,e,i.head(t.t(`w.${n}.${e}.k`),t.t(`w.${n}.${e}.h`))+o.top,o.visual,o.bottom)}function ca(e){let t=R(e)?.topPlugin?.monthly??[];if(!t.length)return"";let s=Math.max(1,...t),a=t.map((p,d)=>[d*200/Math.max(1,t.length-1),72-p/s*62]),n="M"+a.map(p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L"),i=a[a.length-1],o=a.map(p=>`<circle class="pt" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.7"/>`).join(""),r=200/Math.max(1,t.length-1),c=a.map((p,d)=>`<rect class="hit" x="${(p[0]-r/2).toFixed(1)}" y="0" width="${r.toFixed(1)}" height="86" role="button" aria-label="${l(`${me(e,d)} · ${e.n(t[d])}`)}" data-d="pm:${d}"/>`).join("");return`<svg class="pspark" viewBox="0 0 200 86" role="img" aria-label="${l(e.t("s.plugin.alt"))}"><path class="ar" d="${n} L200,72 L0,72Z"/><path class="ln" pathLength="1" d="${n}"/><circle class="dt" cx="${i[0]}" cy="${i[1].toFixed(1)}" r="3"/>${o}${c}</svg>`}function pa(){let e="M0,40";for(let t=0;t+60<=200;t+=62)e+=` L${t+10},40 L${t+14},34 L${t+18},40 L${t+30},40 L${t+33},46 L${t+38},6 L${t+43},60 L${t+47},40 L${t+60},40`;return e+=" L200,40",`<svg class="ecg" viewBox="0 0 200 66" aria-hidden="true"><path class="base" d="${e}"/><path class="run" pathLength="1" d="${e}"/></svg>`}var Ut=[{id:"people",act:3,after:"pipes",colors:["cyan","ink","white","blue"],dur:7500,interactive:!0,when:["accounts"],stagger:{sel:".crowd i,.tw-units [data-tm-step]",start:.5,step:.018,hit:"tick"},cue:ee.people,html:e=>{let t=je("people",e);if(t!==void 0)return t;let s=R(e),a=Math.max(1,Math.round(s.accounts/72)),n=s.teachers&&s.accounts?s.teachers/s.accounts:.07,i="",o=Math.max(1,Math.round(n*72)),r=Math.max(2,Math.floor(72/o));for(let c=0;c<72;c++)i+=`<i${c%r===7%r?' class="t"':""} style="--d:${c}"></i>`;return V(`<p class="k fi">${l(e.t("s.people.k"))}</p><p class="say">${Y(l(e.t("s.people.say")),0)}</p><div class="huge" data-replay style="font-size:24cqw">${xe(s.accounts,e.n)}</div><p class="unit" style="color:var(--ink)">${Y(l(e.t("s.people.unit")),1)}</p>`)+U(`<div class="crowd">${i}</div><div class="duo" style="margin-top:4cqw"><div><b data-count="${Number(s.teachers??0)}">${e.n(s.teachers??0)}</b><span>${l(e.t("s.people.teachers"))}</span></div><div><b data-count="${Number(s.students??0)}">${e.n(s.students??0)}</b><span>${l(e.t("s.people.students"))}</span></div></div>`)+oe(`${F(e,"impact",7)}<p class="foot fi" style="--i:8">${l(e.t("s.people.each",{n:e.n(a)}))}</p>`)}},{id:"globe",act:3,after:"people",colors:["ink","white","cyan","orange"],dur:8e3,interactive:!0,when:["sites"],fx:St,hits:[{name:"reveal",after:.7,o:{i:3}}],cue:ee.globe,html:e=>{let t=je("globe",e);if(t!==void 0)return t;let s=R(e);return V(`<p class="k fi">${l(e.t("s.globe.k"))}</p><p class="say">${Y(l(e.t("s.globe.sites",{n:s.sites??0})),0)}${Y(l(e.t("s.globe.in"))+" "+We(l(e.t("s.globe.countries",{n:s.countries??0}))),1)}</p>`)+U(`<canvas class="globe" data-drag data-sites="${Number(s.sites??12)}" aria-label="${l(e.t("s.globe.alt"))}"></canvas>`)+oe(F(e,"reach",5))}},{id:"plugin",act:3,after:"globe",colors:["blue","white","lemon","mint"],interactive:!0,when:["topPlugin.name"],cue:ee.plugin,html:e=>{let t=je("plugin",e);if(t!==void 0)return t;let s=R(e)?.topPlugin;return V(`<p class="k fi">${l(e.t("s.plugin.k"))}</p>${Re(e,s.name)}<div class="huge" data-replay style="font-size:22cqw">${xe(s.accounts,e.n)}</div><p class="say">${Y(l(e.t("s.plugin.say")),0)}</p>`)+U(`<div data-rove>${ca(e)}</div>`)}},{id:"pulse",act:3,after:"plugin",colors:["ink","white","pink","blue"],when:["firstUse"],cue:ee.pulse,html:e=>{let t=je("pulse",e);if(t!==void 0)return t;let s=R(e),a=n=>l(n?Oe(e.locale,n):"–");return V(`<p class="k fi">${l(e.t("s.pulse.k"))}</p><p class="h2">${Y(l(e.t("s.pulse.l1")),0)}${Y(We(l(e.t("s.pulse.l2"))),1)}</p>`)+U(`${pa()}<div class="tm"><div><span>${l(e.t("s.pulse.first"))}</span><b>${a(s.firstUse)}</b></div><div><span>${l(e.t("s.pulse.last"))}</span><b>${a(s.lastUse)}</b></div><div><span>${l(e.t("s.pulse.peak"))}</span><b>${a(s.peakHour)}</b></div></div>`)}}];var da=["people","globe","plugin","pulse","place","versus"],ua={poster:["lemon ink blue violet","ink white lemon orange","blue white lemon pink","pink ink blue violet","violet white lemon white","white ink violet blue"],terminal:["ink white lemon mint","blue white lemon mint","white ink blue blue","violet white lemon mint","ink white orange mint","lemon ink ink blue"],magazine:["white ink blue violet","ink white lemon pink","lemon ink blue violet","violet white lemon pink","mint ink blue violet","pink ink ink blue"],transit:["white ink blue orange","ink white lemon mint","violet white lemon mint","lemon ink blue orange","blue white lemon mint","orange ink ink white"],cosmos:["white ink violet blue","ink white lemon mint","violet white lemon mint","ink white mint lemon","blue white lemon mint","white ink violet blue"],blueprint:["white ink blue ink","ink white mint orange","blue white lemon mint","violet white lemon pink","lemon ink blue ink","mint ink blue ink"],arcade:["violet white lemon mint","ink white lemon mint","blue white lemon mint","ink white lemon pink","blue white lemon pink","violet white lemon pink"],vinyl:["lemon ink blue violet","ink white lemon orange","blue white lemon mint","violet white lemon pink","orange ink ink violet","ink white lemon orange"],botanical:["blue white lemon orange","ink white lemon pink","violet white lemon mint","ink white mint orange","violet white lemon pink","blue white lemon pink"]},Xt=Object.entries(ua).map(([e,t])=>t.map((s,a)=>{let[n,i,o,r]=s.split(" ").map(c=>`var(--${c})!important`);return`:is(.story-wrap,.snap)[data-design="${e}"] .stage .slide.sl-${da[a]}{--bgc:${n};--fgc:${i};--hi:${o};--lo:${r}}`}).join(`
`)).join(`
`)+`
`;var Zt=`/*
 * The two team screens in the designs of the years (draw.ts). Everything here hangs from a \`tw-\` class, which \`classic\` never
 * writes. Colours are the tokens of the design. The drawing takes the room the text leaves (\`.tw-fit\`), and inside it cqw and
 * cqh are of that room. No text is smaller than 11px and nothing to press is lower than 40px.
 */

/* ───── what every design shares ───── */
.stage .slide.slide .pv:has(> .tm-pick > .tw-fit),
.stage .slide.slide .pv:has(> .tw-fit) {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
  min-width: 0;
  min-height: 0;
  margin-block: 2cqw;
  padding-block: 0;
}
.stage[data-mode='narrow'] .slide.slide .pv:has(> .tm-pick > .tw-fit),
.stage[data-mode='narrow'] .slide.slide .pv:has(> .tw-fit) {
  flex: 1 1 0;
}
.stage[data-mode='wide'] .slide.slide .pv:has(> .tm-pick > .tw-fit),
.stage[data-mode='wide'] .slide.slide .pv:has(> .tw-fit) {
  align-self: stretch;
  margin: 0;
}
.slide.slide .pv > .tm-pick.tm-sel:has(> .tw-fit) {
  width: 100%;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-height: 0;
}
.slide.slide .tw-fit {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
  container-type: size;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2cqh;
  text-align: left;
}
.slide.slide .tw-art {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4cqh;
  container-type: size;
}
.slide.slide .tw-art svg {
  display: block;
  width: 100cqw;
  height: 100cqh;
  overflow: visible;
}
.slide.slide .tw-fit :is(p, ol, ul, li) {
  margin: 0;
  padding: 0;
  list-style: none;
}
.slide.slide .tw-own {
  flex: none;
  text-align: center;
  font-size: clamp(12px, 3.8cqw, 22px);
  line-height: 1.2;
}
.slide.slide .tw-own b {
  font-size: 1.6em;
  margin-right: 0.15em;
}

.slide.slide .tw-h.tw-h.tw-h {
  margin: 1.6cqw 0 0;
  font-size: clamp(18px, min(7.4cqw, 4.4cqh), 46px);
  line-height: 1.04;
  text-wrap: balance;
  overflow-wrap: break-word;
}
.slide.slide .tw-rank {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 0.35em;
  margin: 1.6cqw 0 0;
  font-size: clamp(13px, min(4.2cqw, 2.6cqh), 24px);
  line-height: 1.1;
}
.slide.slide .tw-rank b {
  font-size: 3.2em;
  line-height: 0.95;
  color: var(--hi);
}
.slide.slide .tw-say {
  margin: 1.4cqw 0 0;
  font-size: clamp(12px, min(3.8cqw, 2.3cqh), 21px);
  line-height: 1.3;
  text-wrap: pretty;
}
.slide.slide .tw-share {
  display: flex;
  align-items: center;
  gap: 3cqw;
  margin: 1.6cqw 0 0;
  font-size: clamp(12px, min(3.6cqw, 2.3cqh), 20px);
  line-height: 1.25;
}
.slide.slide .tw-share b {
  flex: none;
  font-size: 3.4em;
  line-height: 0.95;
  color: var(--hi);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.slide.slide .tw-share b small {
  font-size: 0.45em;
}
.slide.slide .tw-share > span {
  min-width: 0;
  text-wrap: balance;
}
.slide.slide .tw-month {
  margin: 0 0 1.6cqw;
  font-size: clamp(11px, min(3.2cqw, 2cqh), 17px);
  line-height: 1.3;
  text-wrap: pretty;
}

.slide.slide .tw-picks {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.4cqw;
  justify-content: flex-start;
}
.slide.slide .tw-picks button:not(.dtl) {
  min-height: 40px;
  min-width: 40px;
  margin: 0;
  padding: 2px clamp(8px, 2.4cqw, 16px);
  border: 1px solid color-mix(in srgb, currentColor 55%, transparent);
  border-radius: 99px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: clamp(11px, 3.1cqw, 16px);
  line-height: 1.15;
  letter-spacing: 0;
  text-transform: none;
  cursor: pointer;
}
.slide.slide .tw-picks button:not(.dtl)[aria-pressed='true'] {
  background: var(--hi);
  border-color: var(--hi);
  color: var(--bgc);
}
.slide.slide .tw-picks button:not(.dtl):focus-visible,
.slide.slide .tw-vs[data-d]:focus-visible {
  outline: 2px solid var(--fgc);
  outline-offset: 2px;
}
.slide.slide .tw-picks .dtl,
.slide.slide.sl-versus .pb .dtl,
.slide.slide.sl-versus .tw-bottom .dtl {
  min-height: 40px;
  box-sizing: border-box;
}
.slide.slide .tw-picks .dtl {
  margin: 0;
  width: auto;
  align-self: center;
}
.slide.slide .tw-vs[data-d] {
  cursor: pointer;
}

/* the comparison: a key and one row per measure, all of them sharing the height */
.slide.slide .tw-vs {
  justify-content: flex-start;
}
.slide.slide .tw-key {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0 4cqw;
  font-size: clamp(11px, 3cqw, 16px);
  line-height: 1.3;
}
.slide.slide .tw-key span {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
}
.slide.slide .tw-key span::before {
  content: '';
  width: 1.2em;
  height: 0.7em;
  background: var(--hi);
}
.slide.slide .tw-key .tw-kb::before {
  background: color-mix(in srgb, var(--fgc) 45%, transparent);
}
.slide.slide .tw-rows {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  gap: 1cqh;
  width: 100%;
}
.slide.slide .tw-rows li {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: min(1cqh, 6px);
  min-width: 0;
  font-size: clamp(11px, min(3.8cqw, 4.2cqh), 19px);
  line-height: 1.15;
}
.slide.slide .tw-rows li p {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 2cqw;
  min-width: 0;
}
.slide.slide .tw-name {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* Headings and rows in one grid: the columns are computed once, for both. */
.slide.slide .tw-table {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr) max-content max-content;
  grid-template-rows: auto minmax(0, 1fr);
  column-gap: 2cqw;
  width: 100%;
  min-width: 0;
}
.slide.slide .tw-table > :is(.tw-cols, .tw-rows),
.slide.slide .tw-table li {
  display: grid;
  grid-template-columns: subgrid;
  grid-column: 1/-1;
  column-gap: 2cqw;
}
.slide.slide .tw-nums {
  flex: none;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.slide.slide .tw-nums b {
  font-size: 1.2em;
}
/* In a grid of dials or stars a cell is never narrower than its name and its figures: the grid takes fewer to a row. */
:is(.story-wrap, .snap):is([data-design='vinyl'], [data-design='cosmos']) .slide.slide .tw-rows li {
  min-width: max-content;
}
.stage[data-mode='wide'] .slide.slide .tw-rows {
  justify-content: center;
  gap: 4cqh;
}

.on .tm-pick.tm-sel [data-tm-step] {
  animation: team-step 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.4s + var(--k, 0) * 90ms);
}
.on .tw-rows li {
  animation: team-step 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.4s + var(--i, 0) * 90ms);
}
@keyframes team-step {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .on .tm-pick.tm-sel [data-tm-step],
  .on .tw-rows li {
    animation: none;
  }
}
/* The image to share carries no controls. */
.snap-stage .slide.slide .tw-picks {
  display: none;
}

/* ───── poster: flat inks, a giant figure, solid blocks ───── */
:is(.story-wrap, .snap)[data-design='poster'] .stage .slide {
  & .tw-picks {
    gap: 0;
  }
  & .tw-picks button:not(.dtl) {
    border-radius: 0;
    border: 0.5cqw solid currentColor;
    margin: 0 -0.5cqw -0.5cqw 0;
    font-weight: 800;
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    background: var(--fgc);
    border-color: var(--fgc);
  }
  & .tw-picks .dtl {
    margin: 0 0 0 2cqw;
  }
  & .tw-share b,
  & .tw-rank span {
    font-weight: 900;
    letter-spacing: -0.045em;
    color: inherit;
  }
  & .tw-share b {
    font-size: 4.4em;
  }
  & .tw-say,
  & .tw-share > span,
  & .tw-month {
    font-weight: 600;
  }
  & .tw-big {
    display: block;
    font-weight: 900;
    font-size: min(calc(165cqw / var(--len)), 66cqh);
    line-height: 0.8;
    letter-spacing: -0.07em;
    color: var(--hi);
    white-space: nowrap;
  }
  & .tw-discs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 1.6cqw;
    width: 100%;
  }
  & .tw-discs i {
    width: min(5cqw, 11cqh);
    aspect-ratio: 1;
    border-radius: 50%;
    background: color-mix(in srgb, var(--fgc) 30%, transparent);
  }
  & .tw-discs i.on {
    width: min(10cqw, 20cqh);
    background: var(--hi);
  }
  & .tw-own b,
  & .tw-nums b {
    font-weight: 900;
    letter-spacing: -0.04em;
  }
  & .tw-nums b {
    font-size: 1.1em;
  }
  & .tw-key .tw-kb::before {
    background: var(--fgc);
  }
}

/* ───── terminal: a table of processes and a diff, in the box of every screen ───── */
:is(.story-wrap, .snap)[data-design='terminal'] .stage .slide .tm.tm-team {
  gap: 1.6cqh;
  & .tm-h.tw-h.tw-h {
    font-size: clamp(17px, min(1.6em, 4.4cqh), 40px);
    margin-top: 0.3em;
  }
  & .tm-cmd {
    font-size: max(11px, 0.86em);
  }
  & .tw-top,
  & .tw-bottom {
    flex: none;
    min-width: 0;
  }
  & .pv {
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;
    min-width: 0;
    width: auto;
    margin: 0;
    padding: 0;
  }
  & .pv > .tm-pick.tm-sel {
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;
  }
  & .tw-rank {
    font-size: 1em;
  }
  & .tw-rank b {
    font-size: 2.6em;
    font-weight: 800;
    letter-spacing: -0.05em;
  }
  & .tw-say,
  & .tw-share,
  & .tw-month {
    color: var(--dim);
  }
  & .tw-say {
    font-size: max(11px, 0.95em);
  }
  & .tw-share {
    font-size: max(11px, 0.95em);
  }
  & .tw-share b {
    font-size: 3em;
    font-weight: 800;
  }
  & .tw-picks {
    gap: 0.4em;
  }
  & .tw-picks button:not(.dtl) {
    border-radius: 0;
    border: 1px solid var(--line);
    padding: 2px 0.6em;
    font-size: max(11px, 0.86em);
  }
  & .tw-picks button:not(.dtl)::before {
    content: '--';
    opacity: 0.7;
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    background: var(--hi);
    color: var(--bgc);
  }
  & .tw-picks .tm-more,
  & .tw-picks .dtl {
    border: 0;
    border-radius: 0;
    color: var(--hi);
    font: 700 max(11px, 0.9em) var(--mono);
    background: none;
  }
  & .dtl::after {
    font: inherit;
  }
  & .tw-picks .dtl span,
  & .tw-bottom .dtl span {
    font: inherit;
  }
  & .tw-bottom .dtl {
    margin: 0;
    padding: 0 0.8em;
    min-height: 40px;
    border: 1px solid var(--line);
    border-radius: 0;
    background: none;
    color: var(--hi);
    font: 700 max(11px, 0.9em) var(--mono);
  }
  & .tw-art {
    justify-content: flex-start;
    gap: 0;
    border: 3px double var(--line);
    padding: 0.3em 0.6em;
    box-sizing: border-box;
    container-type: normal;
  }
  & .tw-cols {
    display: grid;
    grid-template-columns: 3ch 1fr;
    gap: 0 1ch;
    width: 100%;
    background: var(--fgc);
    color: var(--bgc);
    font-weight: 700;
    font-size: clamp(11px, min(4cqw, 5cqh), 18px);
    text-transform: uppercase;
  }
  & .tw-art ol {
    flex: 1;
    min-height: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
  }
  & .tw-art li {
    display: grid;
    grid-template-columns: 3ch auto 1fr auto;
    gap: 0 1ch;
    align-items: baseline;
    font-size: clamp(11px, min(4cqw, 5cqh), 18px);
    line-height: 1.1;
    color: var(--dim);
  }
  & .tw-art li .tw-lead {
    align-self: center;
    height: 1px;
    grid-column: span 3;
    border-top: 2px dotted var(--line);
  }
  & .tw-art li.on {
    background: var(--hi);
    color: var(--bgc);
    font-weight: 800;
  }
  & .tw-art li.on .tw-lead {
    grid-column: auto;
    border-color: var(--bgc);
  }
  & .tw-art li.gap {
    display: block;
    line-height: 0.9;
  }
  & .tw-ka {
    color: var(--hi);
  }
  & .tw-key span::before {
    content: none;
  }
  & .tw-rows li {
    gap: 0;
  }
  & .tw-rows {
    gap: min(1cqh, 8px);
  }
  & .tw-diff {
    display: block;
    overflow: hidden;
    white-space: nowrap;
    font-size: clamp(11px, 3.6cqw, 18px);
    letter-spacing: 0.08em;
    line-height: 1.1;
    color: var(--hi);
  }
  & .tw-diff em {
    font-style: normal;
    font-weight: 800;
    color: var(--fgc);
  }
}
:is(.story-wrap, .snap)[data-design='terminal'] .stage[data-mode='wide'] .slide .tm.tm-team {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
  grid-template-rows: minmax(0, 1fr) auto;
  column-gap: 4cqw;
  & .tw-top {
    grid-area: 1/1;
    align-self: center;
  }
  & .tw-bottom {
    grid-area: 2/1;
  }
  & .pv {
    grid-area: 1/2/3/3;
  }
  /* The key stays right over its rows: the two are centred together. */
  & .tw-vs {
    justify-content: center;
  }
  & .tw-vs > .tw-rows {
    flex: 0 1 auto;
  }
}

/* ───── magazine: a page of results and two columns ───── */
:is(.story-wrap, .snap)[data-design='magazine'] .stage .slide {
  & .mz-hl.tw-h.tw-h {
    font-size: clamp(20px, min(8cqw, 4.8cqh), 52px);
  }
  & .tw-rank {
    font-style: italic;
  }
  & .tw-rank b,
  & .tw-share b {
    font-weight: 400;
    font-style: italic;
    letter-spacing: -0.035em;
  }
  & .tw-say,
  & .tw-month {
    font-style: italic;
  }
  & .tw-month {
    font-size: clamp(12px, min(3.6cqw, 2.4cqh), 17px);
  }
  & .tw-picks {
    gap: 0 3cqw;
  }
  & .tw-picks button:not(.dtl) {
    border: 0;
    border-bottom: 1px solid var(--rule);
    border-radius: 0;
    padding: 2px 2px;
    font: italic 400 clamp(12px, 3.8cqw, 18px)/1.2 var(--serif);
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    background: none;
    color: var(--hi);
    border-bottom: 3px double var(--hi);
    font-style: normal;
    font-weight: 700;
  }
  & .tw-picks .dtl {
    margin: 0 0 0 auto;
    border-bottom: 1px solid var(--hi);
  }
  & .tw-rule {
    flex: none;
    width: 100%;
    border-top: 3px double var(--fgc);
  }
  & .tw-art {
    gap: 3cqh;
  }
  & .tw-art ol {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 2cqh 4cqw;
    width: 100%;
  }
  & .tw-art li {
    position: relative;
    display: grid;
    place-items: center;
    min-width: 1.7em;
    font: 400 clamp(18px, min(10cqw, 22cqh), 80px)/1.2 var(--serif);
  }
  & .tw-art li.on {
    font-style: italic;
    font-weight: 700;
    font-size: clamp(30px, min(17cqw, 38cqh), 140px);
    color: var(--hi);
  }
  & .tw-art li svg {
    pointer-events: none;
    position: absolute;
    left: -12%;
    top: 0;
    width: 124%;
    height: 100%;
    fill: none;
    stroke: var(--fgc);
    stroke-width: 1.2;
    vector-effect: non-scaling-stroke;
  }
  & .tw-own b {
    font-weight: 400;
    font-style: italic;
  }
}

/* ───── transit: a stop on a line, two lines with their terminus ───── */
:is(.story-wrap, .snap)[data-design='transit'] .stage .slide {
  & .tr-h.tw-h.tw-h {
    font-weight: 800;
    letter-spacing: -0.035em;
  }
  & .tw-rank b {
    font-weight: 800;
    letter-spacing: -0.04em;
  }
  & .tw-say,
  & .tw-share > span,
  & .tw-month {
    font-weight: 500;
  }
  & .tw-share b {
    display: inline-block;
    padding: 0.08em 0.2em;
    border-radius: 1.2cqw;
    background: var(--fgc);
    color: var(--bgc);
    font-weight: 800;
    font-size: 2.8em;
  }
  & .tw-picks button:not(.dtl) {
    border-radius: 1.2cqw;
    border: 2px solid currentColor;
    font-weight: 800;
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    border-color: var(--hi);
  }
  & .tw-picks .dtl {
    margin: 0;
    min-height: 40px;
  }
  & .tw-art {
    gap: 0;
    justify-content: center;
  }
  & .tw-sign {
    position: relative;
    left: var(--x);
    align-self: flex-start;
    transform: translateX(calc(-1 * var(--x)));
    padding: 0.4em 0.8em;
    border-radius: 1.2cqw;
    background: var(--white);
    color: var(--ink);
    font-weight: 800;
    font-size: clamp(12px, 4cqw, 22px);
    white-space: nowrap;
  }
  & .tw-sign::after {
    content: '';
    position: absolute;
    left: clamp(8px, var(--x), calc(100% - 8px));
    top: 100%;
    height: 9cqh;
    border-left: 2px dashed var(--fgc);
  }
  & .tw-line {
    position: relative;
    flex: none;
    width: calc(100% - 11cqw);
    height: 2.6cqw;
    margin-top: 14cqh;
    border-radius: 99px;
    background: var(--hi);
  }
  & .tw-line i {
    position: absolute;
    left: var(--x);
    top: 50%;
    width: min(4.6cqw, 26px);
    aspect-ratio: 1;
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    border: max(2px, 0.7cqw) solid var(--ink);
    border-radius: 50%;
    background: var(--white);
  }
  & .tw-line i.on {
    width: min(10cqw, 56px);
    border-width: max(4px, 1.8cqw);
    background: var(--hi);
    box-shadow: 0 0 0 3px var(--white);
  }
  & .tw-ends {
    display: flex;
    justify-content: space-between;
    width: calc(100% - 4cqw);
    margin-top: 7cqh;
    font: 800 clamp(12px, 4cqw, 22px)/1 var(--mono);
  }
  & .tw-own b {
    font-weight: 800;
  }
  & .tw-key span::before {
    height: 0.4em;
    border-radius: 99px;
  }
  & .tw-nums b {
    font-size: 1.1em;
  }
}

/* ───── cosmos: orbits and double stars, engraved ───── */
:is(.story-wrap, .snap)[data-design='cosmos'] .stage .slide {
  & .cos-say.tw-h.tw-h {
    font: 400 clamp(20px, min(8cqw, 4.6cqh), 46px)/1.08 var(--cos-serif);
  }
  & .tw-rank,
  & .tw-share,
  & .tw-own,
  & .tw-say,
  & .tw-month {
    justify-content: center;
    font-family: var(--cos-serif);
    text-align: center;
  }
  & .tw-rank b,
  & .tw-share b {
    font-weight: 400;
  }
  & .tw-say,
  & .tw-month {
    font-style: italic;
  }
  & .tw-month {
    font-size: clamp(12px, min(3.6cqw, 2.4cqh), 17px);
  }
  & .tw-picks {
    justify-content: center;
  }
  & .tw-picks button:not(.dtl) {
    border-radius: 0;
    border-color: var(--ln);
    font: italic 400 clamp(12px, 3.4cqw, 17px)/1.15 var(--cos-serif);
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    outline: 1px solid var(--hi);
    outline-offset: 2px;
  }
  & .tw-picks .dtl {
    margin: 0;
    min-height: 40px;
    outline: 0;
  }
  & .orbit {
    fill: none;
    stroke: var(--hair);
    stroke-width: 0.5;
  }
  & .body {
    fill: var(--fgc);
  }
  & .on .orbit {
    stroke: var(--hi);
    stroke-width: 1;
  }
  & .on .body {
    fill: var(--hi);
  }
  & .ring {
    fill: none;
    stroke: var(--hi);
    stroke-width: 0.6;
  }
  & .sun {
    fill: var(--fgc);
  }
  & .rays {
    fill: none;
    stroke: var(--fgc);
    stroke-width: 0.5;
  }
  & .tw-key {
    justify-content: center;
  }
  & .tw-key span::before {
    width: 0.8em;
    height: 0.8em;
    border-radius: 50%;
  }
  & .tw-key .tw-kb::before {
    background: none;
    border: 1px solid var(--fgc);
  }
  & .tw-rows {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-content: space-evenly;
    gap: 2cqh 2cqw;
  }
  & .tw-rows li {
    width: calc(25% - 2cqw);
    align-items: center;
    text-align: center;
    gap: 1px;
    font-size: clamp(11px, min(3cqw, 4cqh), 17px);
    font-family: var(--cos-serif);
  }
  & .tw-rows svg {
    width: 100%;
    height: min(16cqh, 13cqw);
    overflow: visible;
  }
  & .tw-rows .orbit {
    stroke: var(--ln);
    stroke-dasharray: 1.5 2;
  }
  & .tw-rows .me {
    fill: var(--hi);
  }
  & .tw-rows .team {
    fill: none;
    stroke: var(--fgc);
    stroke-width: 1.4;
  }
}

/* ───── blueprint: an elevation with its dimension, sections against the average ───── */
:is(.story-wrap, .snap)[data-design='blueprint'] .stage .slide {
  & .bp-h.tw-h.tw-h {
    font-weight: 300;
    text-transform: uppercase;
  }
  & .tw-nums b {
    font-size: 1.1em;
  }
  & .tw-say,
  & .tw-month {
    font-size: max(11px, min(3.2cqw, 2cqh));
  }
  & .tw-rank b,
  & .tw-share b {
    font-weight: 300;
    letter-spacing: -0.04em;
  }
  & .tw-picks {
    gap: 0;
  }
  & .tw-picks button:not(.dtl) {
    border-radius: 0;
    border-color: var(--soft);
    margin: 0 -1px -1px 0;
    font-family: var(--mono);
    font-size: clamp(11px, 2.9cqw, 15px);
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    border-color: var(--hi);
  }
  & .tw-picks .dtl {
    margin: 0 0 0 2cqw;
    min-height: 40px;
    border-style: solid;
  }
  & .tw-art {
    flex-direction: row;
    align-items: stretch;
    gap: 3cqw;
    box-sizing: border-box;
  }
  & .tw-bp > .tw-art {
    border-bottom: 2px solid var(--fgc);
  }
  & .tw-tower {
    display: flex;
    flex-direction: column;
    width: 44cqw;
    border: 2px solid var(--fgc);
    border-bottom: 0;
  }
  & .tw-tower i {
    flex: 1;
    min-height: 0;
    border-bottom: 1px solid var(--line);
    background: linear-gradient(
      90deg,
      transparent 12%,
      var(--faint) 12% 30%,
      transparent 30% 41%,
      var(--faint) 41% 59%,
      transparent 59% 70%,
      var(--faint) 70% 88%,
      transparent 88%
    );
  }
  & .tw-tower i.on {
    background: repeating-linear-gradient(45deg, var(--hi) 0 2px, transparent 2px 6px);
    outline: 2px solid var(--hi);
    outline-offset: -2px;
  }
  & .tw-dim {
    position: relative;
    flex: none;
    width: max(22cqw, calc(16px + 3.2em));
    font: 700 clamp(14px, 5cqw, 26px)/1.4 var(--mono);
  }
  & .tw-dim::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 8px;
    height: calc(var(--h) * 100%);
    border-block: 1px solid var(--fgc);
    background: linear-gradient(var(--fgc) 0 0) center/1px 100% no-repeat;
  }
  & .tw-dim b {
    position: absolute;
    left: 14px;
    top: clamp(0px, calc(var(--h) * 50% - 0.7em), calc(100% - 1.4em));
    font: inherit;
    color: var(--hi);
    white-space: nowrap;
  }
  & .tw-key .tw-ka::before {
    border: 1px solid var(--hi);
    background: repeating-linear-gradient(45deg, var(--hi) 0 1.5px, transparent 1.5px 4px);
  }
  & .tw-key .tw-kb::before {
    height: 1px;
    background: var(--fgc);
  }
  & .tw-key {
    font-family: var(--mono);
  }
  & .tw-draw text {
    font-size: 9px;
  }
}

/* ───── arcade: the table of high scores and two life bars ───── */
:is(.story-wrap, .snap)[data-design='arcade'] .stage .slide {
  & .ar-say.tw-h.tw-h {
    font-weight: 700;
    font-size: clamp(18px, min(6.4cqw, 3.8cqh), 40px);
  }
  & .tw-rank b,
  & .tw-share b {
    font-weight: 900;
    text-shadow: 0.07em 0.07em 0 var(--shade);
  }
  & .tw-rank span,
  & .tw-own,
  & .tw-say {
    font-weight: 700;
  }
  & .tw-picks {
    gap: 2.4cqw 2cqw;
  }
  & .tw-picks button:not(.dtl) {
    border: 0;
    border-radius: 0;
    padding: 2px 0.7em;
    background: var(--panel);
    box-shadow: 0 0 0 var(--b) var(--edge);
    font-weight: 800;
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    background: var(--hi);
    color: var(--bgc);
  }
  & .tw-picks .dtl {
    margin: 0;
    min-height: 40px;
  }
  & .tw-art {
    gap: 1cqh;
    box-sizing: border-box;
    padding: 1cqh 2cqw;
    background: var(--panel);
    box-shadow: inset 0 0 0 var(--b) var(--edge);
    container-type: size;
  }
  & .tw-cols {
    font-weight: 900;
    font-size: clamp(11px, 3.4cqw, 18px);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--hi);
  }
  & .tw-art .tw-cols {
    flex: none;
    display: flex;
    justify-content: center;
    width: 100%;
  }
  & .tw-table > .tw-cols span:nth-child(2) {
    justify-self: center;
  }
  & .tw-table > .tw-cols span:last-child {
    justify-self: end;
  }
  & .tw-art ol {
    flex: 1;
    min-height: 0;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
  }
  & .tw-art li {
    display: grid;
    grid-template-columns: 3ch 1fr auto;
    gap: 2cqw;
    padding: 0 1cqw;
    font: 800 clamp(11px, min(4.6cqw, 8cqh), 24px)/1.2 var(--mono);
  }
  & .tw-art li.on {
    background: var(--hi);
    color: var(--bgc);
  }
  & .on .tw-art li.on .tw-px {
    animation: team-blink 1s steps(1) 6;
  }
  & .tw-art li.gap {
    display: block;
    text-align: center;
    line-height: 0.8;
  }
  & .tw-table {
    flex: 1 1 0;
    min-height: 0;
    grid-template-columns: max-content minmax(0, 1fr) max-content;
  }
  & .tw-rows {
    grid-template-rows: none;
    align-content: space-evenly;
  }
  & .tw-rows li p {
    display: grid;
    grid-template-columns: subgrid;
    grid-column: 1/-1;
    column-gap: 2cqw;
    text-transform: uppercase;
    font-weight: 800;
  }
  & .tw-rows li .tw-life {
    grid-column: 1/-1;
  }
  & .tw-rows b {
    color: var(--hi);
  }
  & .tw-rows .tw-name {
    justify-self: center;
    font-size: max(11px, 0.86em);
  }
  & .tw-avg {
    text-align: right;
  }
  & .tw-life {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3cqw;
  }
  & .tw-life i {
    position: relative;
    display: block;
    height: clamp(7px, 2.8cqh, 16px);
    background: var(--panel);
    box-shadow: 0 0 0 var(--b) var(--edge);
  }
  /* Each bar starts under its own figure, at the outer edge of its half, and grows towards the other. */
  & .tw-life i::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: var(--a);
    background: repeating-linear-gradient(90deg, var(--hi) 0 7px, transparent 7px 9px);
  }
  & .tw-life i + i::before {
    left: auto;
    right: 0;
    width: var(--b);
    background: repeating-linear-gradient(270deg, var(--fgc) 0 7px, transparent 7px 9px);
  }
}
@keyframes team-blink {
  50% {
    opacity: 0.25;
  }
}

/* ───── vinyl: singles in a row, a deck of dial meters ───── */
:is(.story-wrap, .snap)[data-design='vinyl'] .stage .slide {
  & .vn-say.tw-h.tw-h {
    font-weight: 800;
  }
  & .tw-rank b,
  & .tw-share b {
    font-family: var(--display);
    font-weight: 800;
    text-shadow:
      0.04em 0.04em 0 var(--s1),
      0.08em 0.08em 0 var(--s2);
    color: var(--fgc);
  }
  & .tw-say,
  & .tw-month {
    font-weight: 500;
  }
  & .tw-picks button:not(.dtl) {
    border: 2px solid currentColor;
    font-weight: 700;
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    background: var(--fgc);
    border-color: var(--fgc);
  }
  & .tw-picks .dtl {
    margin: 0;
    min-height: 40px;
  }
  & .tw-singles {
    --d: min(calc(150cqw / (var(--n) + 2.4)), 46cqh);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
  }
  & .tw-singles i {
    position: relative;
    flex: none;
    display: grid;
    place-items: center;
    width: var(--d);
    aspect-ratio: 1;
    margin-left: calc(var(--d) * -0.45);
    border-radius: 50%;
    background: radial-gradient(
      circle,
      var(--bgc) 0 4%,
      var(--s2) 5% 30%,
      var(--wax) 31% 52%,
      color-mix(in srgb, var(--white) 20%, var(--wax)) 53% 55%,
      var(--wax) 56% 100%
    );
    box-shadow: -2px 0 0 color-mix(in srgb, var(--white) 40%, transparent);
  }
  & .tw-singles i:first-child {
    margin-left: 0;
  }
  & .tw-singles i.on {
    z-index: 1;
    width: calc(var(--d) * 1.75);
    margin-inline: calc(var(--d) * -0.35) calc(var(--d) * 0.2);
    background: radial-gradient(
      circle,
      var(--lemon) 0 40%,
      var(--wax) 41% 54%,
      color-mix(in srgb, var(--white) 25%, var(--wax)) 55% 57%,
      var(--wax) 58% 100%
    );
    box-shadow: 0 0 0 3px var(--hi);
  }
  & .tw-singles i.on:first-child {
    margin-left: 0;
  }
  & .tw-singles b {
    font: 800 clamp(12px, calc(var(--d) * 0.4), 56px)/1 var(--display);
    color: var(--ink);
  }
  & .tw-own b {
    font-family: var(--display);
    font-weight: 800;
  }
  & .tw-key {
    justify-content: center;
  }
  & .tw-key span::before {
    width: 1.4em;
    height: 3px;
  }
  & .tw-key .tw-kb::before {
    height: 1px;
    background: var(--fgc);
  }
  & .tw-rows {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    align-content: space-evenly;
    gap: 2cqh 2cqw;
  }
  & .tw-rows li {
    width: calc(25% - 2cqw);
    align-items: center;
    text-align: center;
    gap: 2px;
    font-size: clamp(11px, min(3cqw, 4cqh), 17px);
  }
  & .tw-rows svg {
    width: 100%;
    height: min(15cqh, 13cqw);
  }
  /* Five dials go three and two, not four and one. */
  & .tw-rows li:first-child:nth-last-child(5),
  & .tw-rows li:first-child:nth-last-child(5) ~ li {
    width: calc(33% - 2cqw);
  }
  & .tw-rows .dial {
    fill: var(--white);
    stroke: var(--ink);
    stroke-width: 2;
  }
  & .tw-rows .scale {
    fill: none;
    stroke: var(--rust);
    stroke-width: 4;
    stroke-dasharray: 2 5;
  }
  & .tw-rows path.me {
    stroke: var(--violet);
    stroke-width: 4.5;
    stroke-linecap: round;
  }
  & .tw-rows path.team {
    stroke: var(--ink);
    stroke-width: 1.5;
    stroke-dasharray: 4 2;
  }
  & .tw-rows circle {
    fill: var(--ink);
  }
  & .tw-key .tw-ka::before {
    background: var(--hi);
  }
}
:is(.story-wrap, .snap)[data-design='vinyl'] .stage[data-mode='wide'] .slide {
  /* The key stays right over its dials: the two are centred together. */
  & .tw-vs {
    justify-content: center;
  }
  & .tw-vs > .tw-rows {
    flex: 0 1 auto;
    row-gap: 4cqh;
  }
}

/* ───── botanical: plants of different heights, leaves in pairs ───── */
:is(.story-wrap, .snap)[data-design='botanical'] .stage .slide {
  & .bo-h.tw-h.tw-h {
    font-weight: 750;
  }
  & .tw-rank b,
  & .tw-share b {
    font-family: var(--display);
    font-weight: 800;
    letter-spacing: -0.045em;
  }
  & .tw-say,
  & .tw-month {
    font-style: italic;
  }
  & .tw-month {
    font-size: clamp(12px, min(3.6cqw, 2.4cqh), 17px);
  }
  & .tw-picks button:not(.dtl) {
    border-radius: 0 1.2em 0 1.2em;
    border-color: var(--rule);
    font-family: var(--mono);
    font-size: clamp(11px, 2.9cqw, 15px);
  }
  & .tw-picks button:not(.dtl)[aria-pressed='true'] {
    border-color: var(--hi);
  }
  & .tw-picks .dtl {
    margin: 0;
    min-height: 40px;
    align-self: center;
  }
  & .tw-draw text {
    font-size: 7.5px;
  }
  & .tw-art svg .stem {
    fill: none;
    stroke: var(--stem);
    stroke-width: 0.7;
  }
  & .tw-art svg .lf {
    fill: var(--lf);
  }
  & .tw-art svg .bud {
    fill: var(--lf);
  }
  & .tw-art svg g.on .stem {
    stroke-width: 1.4;
  }
  & .tw-art svg .petal {
    fill: var(--bloom);
  }
  & .tw-art svg .heart {
    fill: var(--heart);
  }
  & .tw-art svg .soil {
    fill: none;
    stroke: var(--fgc);
    stroke-width: 0.5;
  }
  & .tw-own b {
    font-family: var(--display);
    font-weight: 800;
  }
  & .tw-key span::before {
    border-radius: 100% 0;
    background: var(--hi);
  }
  & .tw-key .tw-kb::before {
    background: color-mix(in srgb, var(--fgc) 34%, var(--bgc));
    border-radius: 0 100%;
  }
}
`;var Wt=`/*
 * The impact screens in the designs of the years (impact-slides.ts) and the comparisons that are not rows of bars (draw.ts).
 * Everything hangs from a \`tw-\` class. Shared: tw-a highlight, tw-b muted, tw-l line, tw-lh highlighted line, tw-x outline.
 */
.slide.slide .tw-art.tw-draw {
  container-type: size;
  justify-content: center;
}
.slide.slide .tw-draw svg {
  width: 100cqw;
  height: 100cqh;
}
.slide.slide .tw-draw :is(.tw-a, .tw-star, .tw-bloom) {
  fill: var(--hi);
  color: var(--hi);
}
.slide.slide .tw-draw :is(.tw-b) {
  fill: color-mix(in srgb, var(--fgc) 34%, var(--bgc));
  color: color-mix(in srgb, var(--fgc) 60%, var(--bgc));
}
.slide.slide .tw-draw .tw-star {
  fill: var(--fgc);
}
.slide.slide .tw-draw .tw-soft {
  fill: color-mix(in srgb, var(--hi) 28%, transparent);
  stroke: var(--hi);
  stroke-width: 0.8;
}
.slide.slide .tw-draw .tw-l {
  fill: none;
  stroke: color-mix(in srgb, var(--fgc) 70%, var(--bgc));
  stroke-width: 0.9;
}
.slide.slide .tw-draw .tw-lh {
  fill: none;
  stroke: var(--hi);
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.slide.slide .tw-draw .tw-thin {
  stroke-width: 0.5;
}
.slide.slide .tw-draw .tw-faint {
  opacity: 0.35;
}
.slide.slide .tw-draw .tw-dash {
  stroke-dasharray: 2 2;
}
.slide.slide .tw-draw .tw-x {
  fill: var(--bgc);
  stroke: var(--fgc);
  stroke-width: 0.8;
}
.slide.slide .tw-draw .tw-hole {
  fill: var(--bgc);
}
.slide.slide .tw-draw .tw-hatch {
  fill: color-mix(in srgb, var(--hi) 30%, var(--bgc));
  stroke: var(--hi);
  stroke-width: 0.8;
}
.slide.slide .tw-draw .tw-stop {
  fill: var(--bgc);
  stroke: var(--fgc);
  stroke-width: 1;
}
.slide.slide .tw-draw .tw-track {
  stroke-width: 3.2;
}
.slide.slide .tw-draw .tw-fat {
  fill: none;
  stroke: var(--hi);
  stroke-width: 4;
  stroke-linejoin: miter;
}
.slide.slide .tw-draw .tw-bar {
  fill: none;
  stroke: color-mix(in srgb, var(--fgc) 55%, var(--bgc));
  stroke-width: 4;
}
.slide.slide .tw-draw .tw-last {
  stroke: var(--hi);
}
.slide.slide .tw-draw .tw-hit {
  fill: transparent;
  stroke: none;
  cursor: pointer;
}
.slide.slide .tw-draw .tw-hit:hover {
  fill: var(--hi);
  opacity: 0.25;
}
.slide.slide .tw-draw .tw-hit:focus {
  outline: none;
}
.slide.slide .tw-draw .tw-hit:focus-visible {
  fill: var(--hi);
  opacity: 0.4;
}
.slide.slide .tw-draw text {
  fill: var(--fgc);
  font: 700 7px var(--mono);
  text-anchor: middle;
  dominant-baseline: middle;
}
.on .tw-units [data-tm-step] {
  animation: team-step 0.4s both;
  animation-delay: calc(0.4s + var(--i, 0) * 18ms);
}
.on .tw-times li {
  animation: team-step 0.5s both;
  animation-delay: calc(0.4s + var(--i, 0) * 150ms);
}
@media (prefers-reduced-motion: reduce) {
  .on .tw-units [data-tm-step],
  .on .tw-times li {
    animation: none;
  }
}

.slide.slide .tw-figure b {
  font-size: 3em;
  line-height: 1;
}
.slide.slide .tw-reach b {
  color: var(--hi);
}
.slide.slide .pnamebox {
  margin-top: 2cqw;
}
.slide.slide .tw-duo {
  flex: none;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0 6cqw;
  font-size: clamp(11px, 3.4cqw, 18px);
}
.slide.slide .tw-duo b {
  font-size: 1.5em;
}
.slide.slide .tw-duo .tw-ka b {
  color: var(--hi);
}
.slide.slide .tw-chars {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  width: 100%;
  text-align: center;
  font: 700 max(11px, min(6cqw, 12cqh))/1.25 var(--mono);
  height: 100%;
  align-content: space-evenly;
}
.slide.slide .tw-chars .tw-a {
  color: var(--hi);
}
.slide.slide .tw-orb {
  position: relative;
  width: min(100cqw, 100cqh);
  aspect-ratio: 1;
  flex: none;
}
.slide.slide .tw-orb svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.slide.slide .tw-art .tw-orb .globe {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  color: var(--fgc);
  border-top: 0 solid var(--hi);
  touch-action: none;
  cursor: grab;
}
.slide.slide .tw-times {
  flex: none;
  display: flex;
  flex-direction: column;
  width: 100%;
}
.slide.slide .tw-times li {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 0 3cqw;
  padding: 1.4cqh 0;
  font-size: clamp(11px, min(3.6cqw, 5cqh), 18px);
  border-top: 1px solid color-mix(in srgb, var(--fgc) 35%, transparent);
}
.slide.slide .tw-times b {
  font-size: 1.5em;
  font-variant-numeric: tabular-nums;
}

/* the comparisons */
.slide.slide .tw-vs .tw-draw {
  flex: 1.3 1 0;
}
.slide.slide .tw-main {
  flex: none;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: baseline;
  gap: 0 3cqw;
  font-size: clamp(12px, 4cqw, 20px);
}
.slide.slide .tw-main b {
  font-size: 2.6em;
  font-weight: 900;
  color: var(--hi);
  text-align: left;
}
.slide.slide .tw-main .tw-avg {
  font-size: 2em;
  font-weight: 900;
  text-align: right;
}
.slide.slide .tw-main .tw-name {
  text-align: center;
  font-weight: 800;
}
.slide.slide .tw-rows.tw-po {
  flex: none;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: stretch;
  gap: 0;
  border-top: 0.7cqw solid currentColor;
}
.slide.slide .tw-rows.tw-po li {
  flex: 1 1 30%;
  min-width: max-content;
  justify-content: flex-start;
  gap: 0;
  padding: 1cqh 1.4cqw;
}
.slide.slide .tw-rows.tw-po b {
  font-size: 1.8em;
  font-weight: 900;
  letter-spacing: -0.04em;
}
.slide.slide .tw-rows.tw-po .tw-nums {
  font-size: max(11px, 0.85em);
}
/* Where the screen is short, the figure stands beside its name: the other measures take half the height. */
@container (max-height:340px) {
  .slide.slide .tw-rows.tw-po li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-content: center;
    column-gap: 0.4em;
  }
  .slide.slide .tw-rows.tw-po b {
    grid-row: 1/3;
    align-self: center;
  }
}
.slide.slide .tw-table:has(> .tw-mz) {
  flex: none;
}
.slide.slide .tw-table > .tw-cols:has(+ .tw-mz) {
  border-bottom: 3px double var(--fgc);
  font: italic 700 clamp(12px, 3.6cqw, 19px)/1.4 var(--serif);
  white-space: nowrap;
}
.slide.slide .tw-cols:has(+ .tw-mz) span {
  justify-self: end;
}
.slide.slide .tw-cols:has(+ .tw-mz) span:first-child {
  grid-column: 1/3;
}
.slide.slide .tw-rows.tw-mz {
  flex: none;
  gap: 0;
}
.slide.slide .tw-rows.tw-mz li {
  align-items: baseline;
  padding: 0.8cqh 0;
  border-bottom: 1px solid color-mix(in srgb, var(--fgc) 30%, transparent);
}
.slide.slide .tw-rows.tw-mz i {
  min-width: 1.6em;
  border: 1px solid currentColor;
  border-radius: 99px;
  text-align: center;
  font-style: normal;
  font-weight: 800;
  font-size: max(11px, 0.75em);
}
.slide.slide .tw-rows.tw-mz .tw-name {
  font-style: italic;
}
.slide.slide .tw-rows.tw-mz b {
  font: italic 700 1.4em/1 var(--serif);
  color: var(--hi);
  justify-self: end;
}
.slide.slide .tw-rows.tw-mz .tw-avg {
  font-size: 1.2em;
  justify-self: end;
}
/* The numbers of the radar are read at the size of the plate: it keeps enough of it on a phone. */
.slide.slide .tw-vs:has(> .tw-table) .tw-draw text {
  font-size: 10px;
}
.stage[data-mode='narrow'] .slide.slide .tw-vs:has(> .tw-table) > .tw-draw {
  min-height: 112px;
}
@container (max-height:340px) {
  .slide.slide .tw-rows.tw-mz li {
    padding: 0;
    line-height: 1.1;
  }
  .slide.slide .tw-rows.tw-mz b {
    font-size: 1.2em;
  }
  .slide.slide .tw-rows.tw-mz i {
    line-height: 1;
  }
}
.slide.slide .tw-rows.tw-stops {
  flex: none;
  gap: 0.6cqh;
}
.slide.slide .tw-rows.tw-stops li {
  flex-direction: row;
  justify-content: flex-start;
  align-items: baseline;
  gap: 2cqw;
}
.slide.slide .tw-stops i {
  flex: none;
  min-width: 1.6em;
  border: 1px solid currentColor;
  border-radius: 99px;
  text-align: center;
  font-style: normal;
  font-weight: 800;
  font-size: max(11px, 0.85em);
}
.slide.slide .tw-stops .tw-name {
  flex: 1;
}
.slide.slide .tw-map {
  position: relative;
  width: calc(100cqw - 20px);
  height: calc(100cqh - 20px);
}
.slide.slide .tw-map svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}
.slide.slide .tw-map polyline {
  fill: none;
  vector-effect: non-scaling-stroke;
  stroke-linejoin: round;
  stroke-linecap: round;
  stroke-width: 7;
}
.slide.slide .tw-map .tw-ra {
  stroke: var(--hi);
}
.slide.slide .tw-map .tw-rb {
  stroke: color-mix(in srgb, var(--fgc) 45%, var(--bgc));
  stroke-width: 5;
}
.slide.slide .tw-map i {
  position: absolute;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border: 4px solid var(--hi);
  border-radius: 50%;
  background: var(--bgc);
  transform: translate(-50%, -50%);
}
.slide.slide .tw-map i.tw-sb {
  width: 12px;
  height: 12px;
  border: 3px solid var(--fgc);
}

/* what there is to press, and the terminal's box */
.slide.slide.sl-people :is(.pb, .tw-bottom) .dtl,
.slide.slide.sl-globe :is(.pb, .tw-bottom) .dtl {
  min-height: 40px;
  box-sizing: border-box;
}
.slide.slide .tw-plug button.pname {
  min-height: 40px;
}
.stage .slide.slide .tm.tm-team .tw-art.tw-draw {
  container-type: size;
  justify-content: center;
}
.slide.slide.sl-versus .tw-vs .tw-draw .tw-x {
  fill: color-mix(in srgb, var(--fgc) 22%, transparent);
  stroke-width: 1;
}
/* On wide screens the picture and its table stand side by side: under one another the picture would be tiny. The table takes
   the width of its longest row, and the picture the rest. */
.stage[data-mode='wide'] .slide.slide .tw-vs:has(> .tw-draw:first-child):has(> :is(.tw-stops, .tw-table)) {
  display: grid;
  grid-template-columns: minmax(34%, 1fr) minmax(50%, max-content);
  grid-auto-rows: max-content;
  align-content: center;
  gap: 2cqh 3cqw;
}
.stage[data-mode='wide'] .slide.slide .tw-vs:has(> .tw-draw:first-child):has(> :is(.tw-stops, .tw-table)) > * {
  grid-column: 2;
}
.stage[data-mode='wide'] .slide.slide .tw-vs:has(> :is(.tw-stops, .tw-table)) > .tw-draw:first-child {
  grid-column: 1;
  grid-row: 1 / span 3;
  height: 80cqh;
  align-self: center;
}
.stage[data-mode='wide'] .slide.slide .tw-vs > :is(.tw-rows.tw-stops, .tw-table) {
  min-height: auto;
  gap: 0;
}
.stage[data-mode='wide'] .slide.slide .tw-vs > .tw-rows.tw-stops {
  gap: 1cqh;
}
.stage[data-mode='wide'] .slide.slide .tw-vs > :is(.tw-rows.tw-stops, .tw-table) :is(li, .tw-cols) {
  font-size: clamp(11px, min(3cqw, 4.2cqh), 19px);
}
`;var Gt=`/* Styles of the impact screens; they go into modules.css. */
.crowd {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 2cqw;
  margin-top: 5cqw;
}
.crowd i {
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--ink);
  opacity: 0.85;
}
.crowd i.t {
  background: var(--white);
  opacity: 1;
}
.on .crowd i {
  animation:
    pop 0.5s both,
    team-wave 3s ease-in-out infinite;
  animation-delay: calc(0.5s + var(--d) * 18ms), calc(1.8s + var(--d) * 45ms);
}
@keyframes team-wave {
  50% {
    transform: scale(1.3);
  }
}
.crowd i:hover {
  transform: scale(1.5);
  position: relative;
  z-index: 2;
}
.crowd i {
  transition:
    transform 0.2s,
    opacity 0.2s,
    filter 0.2s,
    background 0.2s;
}
.globe {
  display: block;
  width: 84cqw;
  aspect-ratio: 1;
  margin: 3cqw auto 0;
  max-width: 100%;
}
.pnamebox {
  container-type: inline-size;
  width: 100%;
  margin-top: 4cqw;
}
.pname {
  font-family: var(--mono);
  font-weight: 500;
  font-size: clamp(12px, calc(100cqw / (var(--n) * 0.65)), 7cqw);
  color: var(--hi);
  overflow: hidden;
  text-overflow: ellipsis;
}
.pspark {
  display: block;
  width: 100%;
  margin-top: 5cqw;
  overflow: visible;
}
.pspark .ln {
  fill: none;
  stroke: var(--hi);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
}
.pspark .ar {
  fill: var(--hi);
  opacity: 0.2;
}
.pspark .dt {
  fill: var(--hi);
}
.pspark text {
  font-family: var(--mono);
  font-size: 5px;
  fill: currentColor;
  opacity: 0.7;
  text-anchor: middle;
}
.on .pspark .ln {
  animation: draw 2s ease-out 0.5s both;
}
.on .pspark .ar {
  animation: fi2 1s 2s both;
}
.on .pspark .dt {
  animation: pop 0.5s 2.4s both;
  transform-box: fill-box;
  transform-origin: center;
}
.ecg {
  width: 100%;
  margin-top: 7cqw;
  overflow: visible;
}
.ecg path {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}
.ecg .base {
  stroke: rgba(255, 255, 255, 0.22);
}
.ecg .run {
  stroke: var(--hi);
  stroke-width: 2.4;
  stroke-dasharray: 0.14 0.86;
  filter: drop-shadow(0 0 3px var(--hi));
}
.on .ecg .run {
  animation: team-runner 2.6s linear infinite;
}
@keyframes team-runner {
  from {
    stroke-dashoffset: 0.14;
  }
  to {
    stroke-dashoffset: -0.86;
  }
}
/* Scoped to the screen: the terminal design draws every screen of the story in a \`.tm\` box of its own. */
.sl-pulse .tm:not(.tm-team) {
  display: grid;
  gap: 3cqw;
  margin-top: auto;
}
.sl-pulse .tm:not(.tm-team) div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 3cqw;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 2.4cqw;
}
.sl-pulse .tm:not(.tm-team) span {
  font-size: 3.2cqw;
  opacity: 0.8;
}
.sl-pulse .tm:not(.tm-team) b {
  font-family: var(--display);
  font-weight: 800;
  font-size: 6.4cqw;
  letter-spacing: -0.03em;
}
.pspark .hit {
  fill: transparent;
  cursor: pointer;
}
.pspark .hit:hover {
  fill: var(--hi);
  opacity: 0.25;
}
.pname {
  display: block;
  max-width: 100%;
  border: 0;
  padding: 0;
  background: none;
  text-align: left;
}
button.pname {
  cursor: pointer;
  text-decoration: underline dotted;
  text-underline-offset: 0.25em;
}
/* The end of the name and the arrow stay together: the arrow is never left alone on another line. */
button.pname .ptail {
  white-space: nowrap;
}
button.pname .ptail::after {
  content: '\\00A0\\203A';
}
.pspark .pt {
  fill: var(--hi);
  opacity: 0.85;
  pointer-events: none;
}
.pspark .hit:focus {
  outline: none;
}
.pspark .hit:focus-visible {
  fill: var(--hi);
  opacity: 0.4;
}

.stage[data-mode='wide'] .sl-people .crowd {
  margin-top: 0;
}
.stage[data-mode='wide'] .sl-globe .globe {
  width: min(94cqw, 82cqh);
  margin: 0 auto;
}
.stage[data-mode='wide'] .sl-plugin .pspark {
  margin-top: 0;
}
.stage[data-mode='narrow'] .sl-plugin .pspark {
  height: auto;
  margin-top: 0;
}
.stage[data-mode='wide'] .sl-pulse .ecg {
  margin-top: 0;
}
.stage[data-mode='wide'] .sl-pulse .tm:not(.tm-team) {
  margin-top: 7cqw;
}

/* Where the person stands in the team: one panel per measure, of which the chosen one shows. */
.tm-pick {
  display: none;
}
.tm-pick.tm-sel {
  display: block;
}
.tm-rank {
  font-family: var(--display);
  font-weight: 800;
  font-size: 26cqw;
  line-height: 1;
  letter-spacing: -0.04em;
  color: var(--hi);
  margin-top: 2cqw;
}
.tm-stairs {
  display: flex;
  align-items: flex-end;
  gap: 1.6cqw;
  height: 34cqw;
  margin-top: 3cqw;
  padding-top: 7cqw;
}
.tm-stairs i {
  flex: 1;
  min-width: 0;
  height: calc(var(--h) * 100%);
  border-radius: 1.4cqw 1.4cqw 0 0;
  background: currentColor;
  opacity: 0.22;
  transform-origin: bottom;
}
.tm-stairs i.tm-me {
  background: var(--hi);
  opacity: 1;
  position: relative;
}
.tm-stairs i.tm-me::before {
  content: '';
  position: absolute;
  left: 50%;
  bottom: calc(100% + 1.4cqw);
  width: min(4cqw, 100%);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--hi);
  transform: translateX(-50%);
}
.on .tm-stairs i {
  animation: team-rise 0.6s cubic-bezier(0.3, 1.4, 0.4, 1) both;
  animation-delay: calc(0.45s + var(--d) * 90ms);
}
@keyframes team-rise {
  from {
    transform: scaleY(0);
  }
}
.tm-own {
  margin-top: 2.4cqw;
  font-size: 4cqw;
  text-align: center;
}
.tm-own b {
  font-family: var(--display);
  font-size: 7cqw;
  margin-right: 1cqw;
}
.tm-picks {
  display: flex;
  flex-wrap: wrap;
  gap: 1.6cqw;
  margin-bottom: 2cqw;
}
.tm-picks button {
  font: inherit;
  font-size: max(11px, 3.4cqw);
  min-height: 28px;
  padding: 1.2cqw 2.8cqw;
  border-radius: 99px;
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.tm-picks button[aria-pressed='true'] {
  background: var(--hi);
  border-color: var(--hi);
  color: var(--ink);
}

/* You and the team: per measure, your dot against the mark of the average. */
.tm-vs {
  list-style: none;
  margin: 3cqw 0 0;
  padding: 0;
  display: grid;
  gap: 2.4cqw;
}
.tm-vs li {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: baseline;
  gap: 0.8cqw 3cqw;
  font-size: 3.4cqw;
  cursor: pointer;
}
.tm-vs .tm-vv {
  font-variant-numeric: tabular-nums;
}
.tm-vs .tm-vv b {
  font-family: var(--display);
  font-size: 4.6cqw;
}
.tm-vs .tm-track {
  grid-column: 1/-1;
  position: relative;
  height: 3cqw;
  margin: 0 1.5cqw;
}
.tm-vs .tm-track::before {
  content: '';
  position: absolute;
  inset: calc(50% - 0.5px) 0 auto;
  height: 1px;
  background: currentColor;
  opacity: 0.3;
}
.tm-vs .tm-track i {
  position: absolute;
  top: 50%;
}
.tm-vs .tm-bar {
  left: 0;
  width: var(--me);
  height: 0.9cqw;
  margin-top: -0.45cqw;
  border-radius: 99px;
  background: var(--hi);
}
.tm-vs .tm-me {
  left: var(--me);
  width: 3cqw;
  height: 3cqw;
  margin: -1.5cqw 0 0 -1.5cqw;
  border-radius: 50%;
  background: var(--hi);
}
.tm-vs .tm-team {
  left: var(--team);
  width: 0.9cqw;
  height: 4cqw;
  margin: -2cqw 0 0 -0.45cqw;
  border-radius: 99px;
  background: currentColor;
}
.on .tm-vs .tm-bar {
  animation: team-fill 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.5s + var(--i) * 90ms);
}
.on .tm-vs .tm-me {
  animation: pop 0.5s both;
  animation-delay: calc(1.2s + var(--i) * 90ms);
}
/* Horizontal bars fill from the left; the clip keeps their rounded end while they grow. Keyframes are global: every name here starts with the id of the module. */
@keyframes team-fill {
  from {
    clip-path: inset(0 100% 0 0 round 99px);
  }
  to {
    clip-path: inset(0 0 0 0 round 99px);
  }
}
.tm-key {
  display: flex;
  gap: 4cqw;
  margin-top: 2.4cqw;
  font-size: 3.2cqw;
}
.tm-key span::before {
  content: '';
  display: inline-block;
  margin-right: 1.4cqw;
  vertical-align: -0.1em;
}
.tm-key .tm-me::before {
  width: 2.6cqw;
  height: 2.6cqw;
  border-radius: 50%;
  background: var(--hi);
}
.tm-key .tm-team::before {
  width: 0.9cqw;
  height: 3.2cqw;
  border-radius: 99px;
  background: currentColor;
}
.huge small {
  font-size: 0.45em;
  margin-left: 0.1em;
}

.stage[data-mode='wide'] .sl-place .tm-stairs {
  margin-top: 0;
  height: min(48cqw, 44cqh);
}
.stage[data-mode='wide'] .sl-versus .tm-vs {
  margin-top: 0;
}
/* On a phone the seven measures, the month and the button fit under the figure. */
.stage[data-mode='narrow'] .sl-versus .huge {
  font-size: 17cqw !important;
}
.stage[data-mode='narrow'] .sl-versus .tm-vs {
  margin-top: 1cqw;
  gap: 1.2cqw;
}
.stage[data-mode='narrow'] .sl-versus .tm-key {
  margin: 1.4cqw 0 2cqw;
}
.tm-month {
  color: inherit;
  opacity: 1;
}
/* The image to share carries no controls. */
.snap-stage .sl-place .tm-picks {
  display: none;
}
`;var Kt={"act.3":"Your impact","slide.people":"People reached","slide.globe":"Reach around the world","slide.plugin":"Your most used plugin","slide.pulse":"Your code never sleeps","s.people.k":"Impact","s.people.say":"Your code reached","s.people.unit":"people","s.people.teachers":"teachers","s.people.students":"students","s.people.each":"Each dot is about {n} accounts.","s.globe.k":"Reach","s.globe.sites_one":"{n} site","s.globe.sites_other":"{n} sites","s.globe.in":"in","s.globe.countries_one":"{n} country","s.globe.countries_other":"{n} countries","s.globe.alt":"Globe with the sites where your code runs","s.globe.hint":"Drag the globe. {Tap} the button for the numbers.","s.plugin.k":"Your most used plugin","s.plugin.say":"user accounts this year","s.plugin.alt":"Monthly growth of accounts","s.plugin.hint":"{Tap} the plugin name or a point on the curve.","s.pulse.k":"Pulse","s.pulse.l1":"Your code","s.pulse.l2":"never sleeps","s.pulse.first":"First use of the year","s.pulse.last":"Last use of the year","s.pulse.peak":"Busiest hour","badge.cosmopolitan":"Cosmopolitan","badge.cosmopolitan.rule":"Your code reached 10,000 accounts.","badge.great-hall":"Great hall","badge.great-hall.rule":"Your code reached 100,000 accounts.","d.impact.accounts":"Accounts","d.impact.sites":"Sites","d.impact.countries":"Countries","d.impact.courses":"Courses","d.impact.actions":"Actions","d.impact.hours":"Hours covered","d.impact.teachersShare":"Of the accounts are teachers","d.plugin.growth":"Growth over the year","d.pm.ofMax":"Of the best month","d.pm.near":"Neighbouring months","d.metric.reach":"Accounts reached","s.people.hint":"{Tap} the button for the numbers.","d.impact.title":"Behind the numbers","d.impact.perCourse":"Accounts per course","d.reach.title":"How far it travels","d.reach.perSite":"Accounts per site","d.reach.sitesPerCountry":"Sites per country","d.reach.coursesPerSite":"Courses per site","d.reach.actionsPerAccount":"Actions per account","d.plugin.best":"Best month","d.plugin.avg":"Monthly average","d.plugin.perMonth":"accounts per month","adm.metric.reach":"Accounts reached (impact)","slide.place":"Your place in the team","slide.versus":"You and the team","m.commits":"Commits","m.reviews":"Reviews","m.pullRequests":"Pull requests","m.activeDays":"Active days","m.longestStreak":"Longest streak","m.repositories":"Repositories","m.languages":"Languages","ord.one":"{n}st","ord.two":"{n}nd","ord.few":"{n}rd","ord.other":"{n}th","s.place.k":"Your place in the team","s.place.of":"of {n} people","s.place.top":"You lead the team in {m}.","s.place.podium":"You are on the podium in {m}.","s.place.above":"You are above the team average in {m}.","s.place.average":"The team average in {m} is {v}.","s.place.alt":"You are {p} of {n}","s.place.pick":"Choose a measure","s.place.hint":"Choose a measure to see your place.","s.versus.k":"You and the team","s.versus.share.commits":"of the team's commits are yours","s.versus.share.reviews":"of the team's reviews are yours","s.versus.share.pullRequests":"of the team's pull requests are yours","s.versus.together":"{n} people, one team, and you are part of it.","s.versus.you":"You","s.versus.avg":"Team average","s.versus.month":"{month} was your month: {share}% of the team's commits.","s.versus.hint":"{Tap} a measure for the numbers.","d.place.title":"Your marks","d.place.row":"{p} of {n}","d.versus.title":"You among {n}","d.versus.list":"You and the average","d.versus.avg":"Team average: {v}","d.versus.ofTeam":"{m}: your part","d.versus.month":"Your heaviest month","w.here":"You are here","w.poster.place.k":"The ranking","w.poster.place.h":"Your number in the line-up","w.poster.versus.k":"Face to face","w.poster.versus.h":"Your block beside the team’s","w.terminal.place.k":"team --rank","w.terminal.place.h":"Your row in the table","w.terminal.versus.k":"team --diff","w.terminal.versus.h":"Your diff against the average","w.magazine.place.k":"Results","w.magazine.place.h":"The standings of the year","w.magazine.versus.k":"Head to head","w.magazine.versus.h":"You and the team, in two columns","w.transit.place.k":"Team line","w.transit.place.h":"Your stop on the line","w.transit.versus.k":"Two tracks","w.transit.versus.h":"Your line and the team’s","w.cosmos.place.k":"Orbits","w.cosmos.place.h":"The orbit you travel","w.cosmos.versus.k":"Double star","w.cosmos.versus.h":"Two bodies, one sky","w.blueprint.place.k":"Elevation","w.blueprint.place.h":"Your level in the building","w.blueprint.versus.k":"Section","w.blueprint.versus.h":"Your measure against the average","w.arcade.place.k":"High scores","w.arcade.place.h":"Your spot on the board","w.arcade.versus.k":"Two players","w.arcade.versus.h":"Your bar and the team’s","w.vinyl.place.k":"The charts","w.vinyl.place.h":"Your number in the charts","w.vinyl.versus.k":"In stereo","w.vinyl.versus.h":"Two channels: you and the team","w.botanical.place.k":"Heights","w.botanical.place.h":"Your height in the nursery","w.botanical.versus.k":"Two leaves","w.botanical.versus.h":"Your leaf beside the team’s","w.poster.people.k":"The audience","w.poster.people.h":"Your bill packs the house","w.poster.globe.k":"The tour","w.poster.globe.h":"Your name at every stop","w.poster.plugin.k":"The headliner","w.poster.plugin.h":"The piece on top","w.poster.pulse.k":"Live","w.poster.pulse.h":"No break between sets","w.terminal.people.k":"who | wc -l","w.terminal.people.h":"People logged in","w.terminal.globe.k":"traceroute world","w.terminal.globe.h":"Your code answers from afar","w.terminal.plugin.k":"top -n 1","w.terminal.plugin.h":"The busiest process","w.terminal.pulse.k":"uptime","w.terminal.pulse.h":"Running at any hour","w.magazine.people.k":"Readership","w.magazine.people.h":"A print run of people","w.magazine.globe.k":"Correspondents","w.magazine.globe.h":"Your work crosses borders","w.magazine.plugin.k":"Profile","w.magazine.plugin.h":"The most read byline","w.magazine.pulse.k":"Chronicle","w.magazine.pulse.h":"The hours of your code","w.transit.people.k":"Passengers","w.transit.people.h":"Who rides your cars","w.transit.globe.k":"World network","w.transit.globe.h":"Your lines go all the way round","w.transit.plugin.k":"Main line","w.transit.plugin.h":"The one that carries most","w.transit.pulse.k":"Timetable","w.transit.pulse.h":"Service round the clock","w.cosmos.people.k":"Population","w.cosmos.people.h":"A galaxy of people","w.cosmos.globe.k":"Orbit","w.cosmos.globe.h":"Signals from your planet","w.cosmos.plugin.k":"Main star","w.cosmos.plugin.h":"Everything turns round it","w.cosmos.pulse.k":"Pulsar","w.cosmos.pulse.h":"Your signal stays on","w.blueprint.people.k":"Capacity","w.blueprint.people.h":"Plan of a full hall","w.blueprint.globe.k":"Locations","w.blueprint.globe.h":"Where your work stands","w.blueprint.plugin.k":"Keystone","w.blueprint.plugin.h":"The one that bears most","w.blueprint.pulse.k":"Log","w.blueprint.pulse.h":"Loads through the day","w.arcade.people.k":"Players","w.arcade.people.h":"A full arcade","w.arcade.globe.k":"World map","w.arcade.globe.h":"Levels unlocked","w.arcade.plugin.k":"Selected character","w.arcade.plugin.h":"The crowd favourite","w.arcade.pulse.k":"Endless run","w.arcade.pulse.h":"Game over never shows","w.vinyl.people.k":"The listeners","w.vinyl.people.h":"Everyone on your record","w.vinyl.globe.k":"World tour","w.vinyl.globe.h":"Your record plays far away","w.vinyl.plugin.k":"The single","w.vinyl.plugin.h":"The most played track","w.vinyl.pulse.k":"Side B","w.vinyl.pulse.h":"The music never stops","w.botanical.people.k":"The crown","w.botanical.people.h":"A canopy of people","w.botanical.globe.k":"Seeds","w.botanical.globe.h":"What you sowed has travelled","w.botanical.plugin.k":"The main branch","w.botanical.plugin.h":"The one that grew most","w.botanical.pulse.k":"Seasons","w.botanical.pulse.h":"It sprouts at any hour"};var Qt={"act.3":"Tu impacto","slide.people":"Personas alcanzadas","slide.globe":"Alcance en el mundo","slide.plugin":"Tu plugin más usado","slide.pulse":"Tu código no duerme","s.people.k":"Impacto","s.people.say":"Tu código llegó a","s.people.unit":"personas","s.people.teachers":"docentes","s.people.students":"estudiantes","s.people.each":"Cada punto son unas {n} cuentas.","s.globe.k":"Alcance","s.globe.sites_one":"{n} sitio","s.globe.sites_other":"{n} sitios","s.globe.in":"en","s.globe.countries_one":"{n} país","s.globe.countries_other":"{n} países","s.globe.alt":"Globo con los sitios donde corre tu código","s.globe.hint":"Arrastra el globo. {Tap} el botón para ver las cifras.","s.plugin.k":"Tu plugin más usado","s.plugin.say":"cuentas de usuario este año","s.plugin.alt":"Crecimiento mensual de cuentas","s.plugin.hint":"{Tap} el nombre del plugin o un punto de la curva.","s.pulse.k":"Pulso","s.pulse.l1":"Tu código","s.pulse.l2":"nunca duerme","s.pulse.first":"Primer uso del año","s.pulse.last":"Último uso del año","s.pulse.peak":"Hora de más uso","badge.cosmopolitan":"Cosmopolita","badge.cosmopolitan.rule":"Tu código llegó a 10.000 cuentas.","badge.great-hall":"Aula magna","badge.great-hall.rule":"Tu código llegó a 100.000 cuentas.","d.impact.accounts":"Cuentas","d.impact.sites":"Sitios","d.impact.countries":"Países","d.impact.courses":"Cursos","d.impact.actions":"Acciones","d.impact.hours":"Horas cubiertas","d.impact.teachersShare":"De las cuentas son docentes","d.plugin.growth":"Crecimiento en el año","d.pm.ofMax":"Del mejor mes","d.pm.near":"Meses contiguos","d.metric.reach":"Cuentas alcanzadas","s.people.hint":"{Tap} el botón para ver las cifras.","d.impact.title":"Detrás de las cifras","d.impact.perCourse":"Cuentas por curso","d.reach.title":"Hasta dónde llega","d.reach.perSite":"Cuentas por sitio","d.reach.sitesPerCountry":"Sitios por país","d.reach.coursesPerSite":"Cursos por sitio","d.reach.actionsPerAccount":"Acciones por cuenta","d.plugin.best":"Mejor mes","d.plugin.avg":"Media mensual","d.plugin.perMonth":"cuentas al mes","adm.metric.reach":"Cuentas alcanzadas (impacto)","slide.place":"Tu puesto en el equipo","slide.versus":"Tú y el equipo","m.commits":"Commits","m.reviews":"Revisiones","m.pullRequests":"Pull requests","m.activeDays":"Días activos","m.longestStreak":"Mejor racha","m.repositories":"Repositorios","m.languages":"Lenguajes","ord.one":"{n}.º","ord.two":"{n}.º","ord.few":"{n}.º","ord.other":"{n}.º","s.place.k":"Tu puesto en el equipo","s.place.of":"de {n} personas","s.place.top":"Lideras el equipo en {m}.","s.place.podium":"Estás en el podio en {m}.","s.place.above":"Estás por encima de la media del equipo en {m}.","s.place.average":"La media del equipo en {m} es {v}.","s.place.alt":"Eres {p} de {n}","s.place.pick":"Elige una medida","s.place.hint":"Elige una medida para ver tu puesto.","s.versus.k":"Tú y el equipo","s.versus.share.commits":"de los commits del equipo son tuyos","s.versus.share.reviews":"de las revisiones del equipo son tuyas","s.versus.share.pullRequests":"de las pull requests del equipo son tuyas","s.versus.together":"{n} personas, un equipo, y tú formas parte de él.","s.versus.you":"Tú","s.versus.avg":"Media del equipo","s.versus.month":"Tu mes fue {month}: {share} % de los commits del equipo.","s.versus.hint":"{Tap} una medida para ver los números.","d.place.title":"Tus marcas","d.place.row":"{p} de {n}","d.versus.title":"Tú entre {n}","d.versus.list":"Tú y la media","d.versus.avg":"Media del equipo: {v}","d.versus.ofTeam":"{m}: tu parte","d.versus.month":"Tu mes de más peso","w.here":"Estás aquí","w.poster.place.k":"La clasificación","w.poster.place.h":"Tu número en la fila","w.poster.versus.k":"Frente a frente","w.poster.versus.h":"Tu bloque junto al del equipo","w.terminal.place.k":"team --rank","w.terminal.place.h":"Tu fila en la tabla","w.terminal.versus.k":"team --diff","w.terminal.versus.h":"Tu diff con la media","w.magazine.place.k":"Resultados","w.magazine.place.h":"La clasificación del año","w.magazine.versus.k":"Cara a cara","w.magazine.versus.h":"Tú y el equipo, a dos columnas","w.transit.place.k":"Línea del equipo","w.transit.place.h":"Tu parada en la línea","w.transit.versus.k":"Dos vías","w.transit.versus.h":"Tu línea y la del equipo","w.cosmos.place.k":"Órbitas","w.cosmos.place.h":"La órbita que recorres","w.cosmos.versus.k":"Estrella doble","w.cosmos.versus.h":"Dos cuerpos, un mismo cielo","w.blueprint.place.k":"Alzado","w.blueprint.place.h":"Tu cota en el edificio","w.blueprint.versus.k":"Sección","w.blueprint.versus.h":"Tu medida sobre la media","w.arcade.place.k":"Puntuaciones","w.arcade.place.h":"Tu puesto en el marcador","w.arcade.versus.k":"Dos jugadores","w.arcade.versus.h":"Tu barra y la del equipo","w.vinyl.place.k":"Lista de éxitos","w.vinyl.place.h":"Tu número en las listas","w.vinyl.versus.k":"En estéreo","w.vinyl.versus.h":"Dos canales: tú y el equipo","w.botanical.place.k":"Alturas","w.botanical.place.h":"Tu altura en el vivero","w.botanical.versus.k":"Dos hojas","w.botanical.versus.h":"Tu hoja junto a la del equipo","w.poster.people.k":"El público","w.poster.people.h":"Tu cartel llena la sala","w.poster.globe.k":"La gira","w.poster.globe.h":"Tu nombre en cada parada","w.poster.plugin.k":"El titular","w.poster.plugin.h":"La pieza que manda","w.poster.pulse.k":"En directo","w.poster.pulse.h":"Sin descanso entre pases","w.terminal.people.k":"who | wc -l","w.terminal.people.h":"Gente conectada","w.terminal.globe.k":"traceroute mundo","w.terminal.globe.h":"Tu código responde desde fuera","w.terminal.plugin.k":"top -n 1","w.terminal.plugin.h":"El proceso que más trabaja","w.terminal.pulse.k":"uptime","w.terminal.pulse.h":"En marcha a cualquier hora","w.magazine.people.k":"Lectores","w.magazine.people.h":"Una tirada de personas","w.magazine.globe.k":"Corresponsalías","w.magazine.globe.h":"Tu trabajo cruza fronteras","w.magazine.plugin.k":"Retrato","w.magazine.plugin.h":"La firma más leída","w.magazine.pulse.k":"Crónica","w.magazine.pulse.h":"Las horas de tu código","w.transit.people.k":"Viajeros","w.transit.people.h":"Quién va en tus vagones","w.transit.globe.k":"Red mundial","w.transit.globe.h":"Tus líneas dan la vuelta","w.transit.plugin.k":"Línea principal","w.transit.plugin.h":"La que más viajeros lleva","w.transit.pulse.k":"Horarios","w.transit.pulse.h":"Servicio a todas horas","w.cosmos.people.k":"Población","w.cosmos.people.h":"Una galaxia de gente","w.cosmos.globe.k":"Órbita","w.cosmos.globe.h":"Señales desde tu planeta","w.cosmos.plugin.k":"Estrella principal","w.cosmos.plugin.h":"Todo gira a su alrededor","w.cosmos.pulse.k":"Púlsar","w.cosmos.pulse.h":"Tu señal no se apaga","w.blueprint.people.k":"Aforo","w.blueprint.people.h":"Plano de la sala llena","w.blueprint.globe.k":"Emplazamientos","w.blueprint.globe.h":"Dónde se levanta tu obra","w.blueprint.plugin.k":"Pieza maestra","w.blueprint.plugin.h":"La que sostiene más","w.blueprint.pulse.k":"Registro","w.blueprint.pulse.h":"Cargas a lo largo del día","w.arcade.people.k":"Jugadores","w.arcade.people.h":"Sala llena de partidas","w.arcade.globe.k":"Mapa del mundo","w.arcade.globe.h":"Niveles desbloqueados","w.arcade.plugin.k":"Personaje elegido","w.arcade.plugin.h":"El favorito de la sala","w.arcade.pulse.k":"Partida continua","w.arcade.pulse.h":"Nunca sale el game over","w.vinyl.people.k":"El público","w.vinyl.people.h":"Todos escuchando tu disco","w.vinyl.globe.k":"Gira mundial","w.vinyl.globe.h":"Tu disco suena lejos","w.vinyl.plugin.k":"El sencillo","w.vinyl.plugin.h":"El tema que más suena","w.vinyl.pulse.k":"Cara B","w.vinyl.pulse.h":"La música no para","w.botanical.people.k":"La copa","w.botanical.people.h":"Una hoja por cada tanto","w.botanical.globe.k":"Semillas","w.botanical.globe.h":"Lo que sembraste viajó","w.botanical.plugin.k":"La rama mayor","w.botanical.plugin.h":"La que más ha crecido","w.botanical.pulse.k":"Estaciones","w.botanical.pulse.h":"Brota a cualquier hora"};var vn=yt({id:"team",name:{en:"Impact",es:"Impacto"},version:"1.3.2",data:{inputs:{impact:{path:"data/impact.json",option:"impact",optional:!0,maxBytes:8*1024*1024}},provide:zt,demo:({id:e,year:t})=>Tt(e,t)},slides:[...Ut,...Lt],details:{...kt,...It},texts:{en:Kt,es:Qt},rules:{metrics:{reach:{label:"Accounts reached (impact)",min:0,max:1e5,path:"accounts"}},badges:[{id:"cosmopolitan",icon:"globe",rarity:2,when:{metric:"reach",gte:1e4}},{id:"great-hall",icon:"crown",rarity:3,when:{metric:"reach",gte:1e5}}]},styles:Gt+Zt+Wt+Xt});})();
