import {readFileSync,writeFileSync} from 'node:fs'
export const profile=JSON.parse(readFileSync('profile.json'))
export const ink='#161122', paper='#fff9ff', gold='#ffda22', pink='#ff639f', blue='#59ebff'
export const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
export const label=(x,y,size,s,color=ink,anchor='start')=>`<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="${size}" fill="${color}" text-anchor="${anchor}">${escape(s)}</text>`
export const path=(d,c,stroke='none',w=0)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`
export function save(name,w,h,title,body,style=''){
writeFileSync('assets/'+name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${escape(title)}</title>
<defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="${ink}" opacity=".24"/><circle cx="7" cy="7" r="1.6" fill="${ink}" opacity=".24"/></pattern></defs>
<style>${style} @media(prefers-reduced-motion:reduce){*{animation:none!important}.effect{display:none}}</style>
${body}
<rect x="4" y="4" width="${w-8}" height="${h-8}" stroke="${ink}" stroke-width="8" fill="none"/></svg>\n`)
}

export const portrait=(file,x,y,w)=>`<image x="${x}" y="${y}" width="${w}" height="${w}" xlink:href="data:image/webp;base64,${readFileSync(file).toString('base64')}"/>`
export const star=(x,y,r,c=paper)=>`<g transform="translate(${x} ${y}) scale(${r/10})">${path('M0 -14Q1 -1 10 0Q1 1 0 14Q-1 1 -10 0Q-1 -1 0 -14',c)}</g>`
export function familiar(x,y,k,c,icon='',variant=''){
 const horns=path('M-39 -13Q-69 -21 -50 -53Q-47 -31 -23 -34'+(variant==='horn'?'':'M39 -13Q69 -21 50 -53Q47 -31 23 -34'),c,ink,5)
 return `<g transform="translate(${x} ${y}) scale(${variant==='reverse'?-k:k} ${k})" stroke-linejoin="round">
 ${path('M-25 21Q-43 10 -84 20L-64 28L-82 44Q-56 30 -30 39Z','#ff345c',ink,5)}
 ${horns}${path('M-44 0C-44 -55 44 -55 44 0L49 45L25 36L8 49L-10 38L-33 47L-32 30Q-46 21 -44 0Z',ink,paper,3)}
 ${path('M-42 -21Q0 -34 42 -21L45 -5Q0 -15 -45 -5Z',c)}
 ${path('M-31 0L-6 7Q-29 22 -31 0'+(variant==='wink'?'M29 -1L6 7L29 8Z':'M31 0L6 7Q29 22 31 0'),blue)}
 ${path('M-40 16Q0 30 41 16L44 31Q0 45 -40 28Z',c,ink,3)}
 ${label(0,-11,19,icon,ink,'middle')}</g>`
}
