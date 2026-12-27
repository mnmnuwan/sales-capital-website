import {figure} from '../../characters/cast.js';
import logo from '../../assets/logo.png';
// People and the three-wheeler. Pure strings, so Astro can use them too.
const C={y:'#F9BC15',b:'#3B4DB8',r:'#D63B28',g:'#2A9149',p:'#9C37A0',k:'#1B1F3B',w:'#fff'};
const person=({sk='#9A6545',hr='#231815',t=C.b,l='#2D3158',ty=0,long=0,arm='M-13-82Q-20-64-15-48M13-82Q20-64 15-48'}={})=>`<g stroke-linecap="round" fill="none"><g class="lg"><path d="M-6-46L-7-3" stroke="${l}" stroke-width="12"/><path d="M-10-2h9" stroke="#111" stroke-width="6"/></g><g class="lg"><path d="M6-46L7-3" stroke="${l}" stroke-width="12"/><path d="M4-2h9" stroke="#111" stroke-width="6"/></g></g>${ty===1?`<path d="M-13-50H13L18-8H-18z" fill="${l}"/>`:ty===2?`<path d="M-14-54H14L16-5H-16z" fill="${l}"/><path d="M-15-26H15M-15-14H15" stroke="#fff" stroke-width="2" opacity=".5"/>`:''}<path d="${arm}" fill="none" stroke="${ty===1?sk:t}" stroke-width="8" stroke-linecap="round"/><path d="M-14-80Q-14-90-5-90H5Q14-90 14-80L13-44H-13z" fill="${t}"/>${ty===1?`<path d="M-13-86L14-52V-44H4z" fill="${l}"/>`:''}<rect x="-4" y="-96" width="8" height="9" fill="${sk}"/><circle cy="-105" r="12" fill="${sk}"/><path d="M-12.500-104Q-14-119 0-119T12.500-104Q8-111 0-111T-12.500-104z" fill="${hr}"/>${long?`<path d="M-12-108Q-18-90-13-80L-6-84Q-10-96-8-108z" fill="${hr}"/>`:''}`;
const UP='M-13-82Q-28-94-28-114M13-82Q28-94 28-114';
const FO=[{t:C.b},{t:C.y,l:C.p,ty:1,long:1},{t:C.w,l:C.g,ty:2},{t:C.r},{t:'#E7A7C0',l:'#3E6A8A',long:1},{t:C.g,l:C.r,ty:1,long:1},{t:'#5F6FD0',l:'#4A3A2A'},{t:C.p,l:C.k},{t:'#F0C070',l:C.b,ty:2},{t:'#2F9C8C',long:1}],SK=['#8A5A3C','#A56F4C','#6F4630','#B98058'];
// three-wheeler, side view, facing right, ground at y=0
const wheel=(x,r)=>`<g transform="translate(${x} ${-r})"><circle r="${r}" fill="#15172E"/><g class="wh"><circle r="${r*.52}" fill="#D9DCE6"/><path d="M0-${r*.5}V${r*.5}M-${r*.5} 0H${r*.5}" stroke="#8A8FA8" stroke-width="4"/></g></g>`;
const DRV=figure('guide',1).replace('class="c-a" style="','class="c-a" style="transform:rotate(34deg);');
const TUK=`<ellipse cx="-5" cy="2" rx="180" ry="9" fill="#1B1F3B" opacity=".25"/><g class="bd">
<path d="M-150-122V-200H92L108-120V-60H-150z" fill="#2E3358"/>
<g transform="translate(-88 -100)"><path d="M-27 10V-22Q-27-44 0-44T27-22V10z" fill="${C.b}"/><path d="M-7-44L0-24L7-44z" fill="#fff"/><path d="M-2-40h4l2 18-4 6-4-6z" fill="${C.r}"/><circle cy="-62" r="17" fill="#A56F4C"/><path d="M-18-60Q-20-82 0-82T18-60Q11-71 0-71T-18-60z" fill="#231815"/><circle cx="8" cy="-61" r="2" fill="#231815"/><path d="M1-53Q7-49 12-54" stroke="#5a2d1c" stroke-width="2.500" fill="none"/></g>
<path d="M-24-98H44V-84H-24z" fill="#15172E"/>
<g transform="translate(12 -92)"><path d="M-18 0Q26-6 34 32" stroke="#2A3990" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M26 34h20" stroke="#111" stroke-width="10" stroke-linecap="round"/><g transform="scale(.43) translate(-168 -262)">${DRV}</g></g>
<path d="M74-122L86-62" stroke="#15172E" stroke-width="6"/><path d="M64-126H88" stroke="#15172E" stroke-width="7" stroke-linecap="round"/>
<path d="M-170-116H-34Q-28-116-26-108L-14-58H44L62-108Q64-116 72-116H118Q150-106 160-66Q164-44 150-36H-170Q-178-70-170-116z" fill="${C.y}"/><path d="M-173-50H156" stroke="${C.r}" stroke-width="10"/><path d="M-14-58H44" stroke="${C.k}" stroke-width="6"/>
<rect x="-164" y="-109" width="128" height="44" rx="5" fill="#fff"/><image href="${logo.src}" x="-158" y="-105" width="116" height="35"/>
<path d="M118-116L98-202" stroke="${C.k}" stroke-width="7"/><path d="M106-116L88-200H98L118-116z" fill="#DDF1FA" opacity=".6"/><path d="M-32-116V-204" stroke="${C.k}" stroke-width="6"/>
<path d="M-172-114Q-180-206-134-212L78-216Q100-214 106-196L102-188H-138V-114z" fill="${C.k}"/>
<circle cx="150" cy="-84" r="11" fill="#fff" stroke="${C.k}" stroke-width="4"/><path d="M92-34Q96-66 126-62Q152-58 154-34" fill="${C.k}"/><path d="M-142-36Q-138-68-106-68T-68-36z" fill="${C.k}"/>
<rect x="-98" y="-264" width="150" height="46" rx="7" fill="#0B0D24" stroke="${C.k}" stroke-width="4"/><text id="rd-rf" x="-23" y="-230" font-size="34" fill="${C.y}">Month 1</text></g>${wheel(-105,27)}${wheel(123,25)}`;
export{C,person,UP,FO,SK,TUK};
