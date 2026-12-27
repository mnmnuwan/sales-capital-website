// The ten people in the pit: their job there, and what happens without them.
export const J=[
{n:'Account manager',l:['Account','manager'],c:'r',k:'board',u:470,side:1,s:0,d:0,pit:'Holds the stop and go board',miss:'Everyone is ready, but nobody gives the signal to go.'},
{n:'Activations planner',l:['Activations','planner'],c:'p',k:'wing',u:392,side:-1,s:.5,d:3,pit:'Fits the front wing',miss:'People see your ads, but never get to try the product.'},
{n:'Content writer',l:['Content','writer'],c:'b',k:'tyre',u:235,side:-1,s:.2,d:3.2,w:0,pit:'Changes the front left tyre',miss:'Your ads look beautiful and say nothing.'},
{n:'Graphic designer',l:['Graphic','designer'],c:'g',k:'tyre',u:235,side:1,s:.9,d:3.2,w:1,pit:'Changes the front right tyre',miss:'The words are good, but nobody stops scrolling to read them.'},
{n:'Social media manager',l:['Social media','manager'],c:'r',k:'wipe',u:64,side:-1,s:1.7,d:3,pit:'Cleans the visor',miss:'Customers comment and nobody replies.'},
{n:'Call centre agent',l:['Call centre','agent'],c:'y',k:'radio',u:64,side:1,s:2.5,d:3,pit:'Stays on the radio',miss:'The enquiries come in and nobody calls them back.'},
{n:'Paid media specialist',l:['Paid media','specialist'],c:'b',k:'fuel',u:-112,side:-1,s:1.2,d:4.2,pit:'Fills the tank',miss:'The campaign is great, but hardly anyone sees it.'},
{n:'Video producer',l:['Video','producer'],c:'g',k:'tyre',u:-255,side:-1,s:2.1,d:3.2,w:2,pit:'Changes the rear left tyre',miss:'Nobody gets to see your product in action.'},
{n:'SEO specialist',l:['SEO','specialist'],c:'p',k:'tyre',u:-255,side:1,s:1.5,d:3.2,w:3,pit:'Changes the rear right tyre',miss:'People search for what you sell and find someone else.'},
{n:'Web developer',l:['Web','developer'],c:'b',k:'jack',u:-440,side:1,s:0,d:6,pit:'Holds the car up on the jack',miss:'People click your ad and land on a page that doesn’t work.'}];

const C={y:'#F9BC15',b:'#2A3990',r:'#C9301F',g:'#1F7F3A',p:'#8E278F',k:'#1B1F3B'};
const fig=(c,skin='#8A5A3C')=>`<ellipse cx="4" cy="7" rx="32" ry="19" fill="#1B1F3B" opacity=".18"/><g class="ft" fill="#1B1F3B"><ellipse cx="-10" cy="2" rx="7" ry="13"/><ellipse cx="10" cy="2" rx="7" ry="13"/></g><g class="ar" fill="none" stroke-linecap="round"><path d="M-23 2Q-26 20-11 32M23 2Q26 20 11 32" stroke="#1B1F3B" stroke-width="15"/><path d="M-23 2Q-26 20-11 32M23 2Q26 20 11 32" stroke="${c}" stroke-width="12"/><path d="M-11 32h.1M11 32h.1" stroke="#1B1F3B" stroke-width="13"/></g><rect x="-31" y="-14" width="62" height="28" rx="14" fill="${c}" stroke="#1B1F3B" stroke-width="2"/><path d="M-20-12v24M20-12v24" stroke="#fff" stroke-width="4"/><circle cy="1" r="17" fill="${c}" stroke="#1B1F3B" stroke-width="2"/><path d="M-4-15.500a17 17 0 0 1 8 0V6h-8z" fill="#fff"/><path d="M-13.500 9Q0 3 13.500 9A17 17 0 0 1-13.500 9z" fill="#1B1F3B"/><path d="M-8 11Q-3 9 2 9.500" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`;
export{C,fig};
// who belongs to which of the six teams (numbers = places in the list above). 0 is the account manager, who works with all of them
export const CREWS={social:[4],content:[2,3,7],web:[9,8],calls:[5],events:[1],ads:[6]};
