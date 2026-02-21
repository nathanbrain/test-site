import fs from 'fs';
import path from 'path';
const DIR='/Users/nathan/Desktop/test-site/src/content/recipes';
function esc(s){return(s||'').replace(/\\/g,'\\\\').replace(/"/g,"'");}
function makeRecipe(r){
const sections=r.sections.map(s=>`  - section: "${s.name}"\n    items:\n`+s.items.map(i=>`      - { qty: "${esc(i[0])}", unit: "", item: "${esc(i[1])}", notes: "${esc(i[2]||'')}" }`).join('\n')).join('\n');
const steps=r.steps.map((t,i)=>`  - { step: ${i+1}, text: "${esc(t)}", timing: "${esc((r.timings||[])[i]||'')}" }`).join('\n');
const list=(arr)=>(arr||[]).map(x=>`  - "${esc(x)}"`).join('\n');
return`---
title: "${esc(r.title)}"
slug: "${r.slug}"
cuisine: "${esc(r.cuisine)}"
region: "${esc(r.region||'')}"
country: "${esc(r.country)}"
course: "${r.course}"
difficulty: "${r.difficulty}"
prepMinutes: ${r.prep}
cookMinutes: ${r.cook}
totalMinutes: ${r.prep+r.cook}
servings: ${r.servings}
headnote: "${esc(r.headnote)}"
ingredients:
${sections}
instructions:
${steps}
tips:
${list(r.tips)}
variations:
${list(r.variations)}
equipment:
${list(r.equipment)}
pairings:
${list(r.pairings)}
dietTags:
${list(r.dietTags)}
allergens:
${list(r.allergens)}
nutritionEstimate:
  calories: ${r.calories}
  protein: "${r.protein}"
  carbs: "${r.carbs}"
  fat: "${r.fat}"
  fiber: "${r.fiber}"
  disclaimer: "Estimates are approximate per serving."
image: "/test-site/images/placeholder-food.jpg"
imageAttribution:
  source: "Placeholder"
  author: "WorldTable"
  license: "CC0"
  link: "https://nathanbrain.github.io/test-site"
  notes: "Placeholder image"
keywords:
${list(r.keywords)}
datePublished: "${r.date}"
featured: ${r.featured||false}
---
`;}
const B1=[];
const B2=[];
const B3=[];
const B4=[];
const B5=[];
const ALL=[...B1,...B2,...B3,...B4,...B5];
let n=0;
for(const r of ALL){const f=path.join(DIR,`${r.slug}.md`);if(!fs.existsSync(f)){fs.writeFileSync(f,makeRecipe(r),'utf8');n++;console.log(`Created: ${r.slug}.md`);}else{console.log(`Skip: ${r.slug}.md`);}}
console.log(`Done: ${n} new files`);
