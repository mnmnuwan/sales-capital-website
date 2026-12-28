// THE SIX MAIN SERVICES, in order of importance. Their words are in content/services.json (change them on the editing screen).
// Here: who = the character, page = the address of its own page (/services/<page>/), colours, s = the addresses of the smaller services
import W from '../content/services.json';
const Y={pill:'#F9BC15',pt:'#1B1F3B',fg:'#fff',t:'#fff'},I={pill:'#2A3990',pt:'#fff',fg:'#1B1F3B',t:'#1B1F3B'};
export const TEAMS=[
{id:'social',who:'social',page:'social-media',...I,c:'#C3E3F4',bg:'#C3E3F4',s:['social-media','social-media#influencers']},
{id:'content',who:'eye',page:'content',...Y,c:'#C9301F',bg:'#C9301F',s:['content','content']},
{id:'web',who:'guide',page:'web-development',...I,c:'#FFFFFF',bg:'#FFF3CC',s:['web-development','web-development#seo']},
{id:'calls',who:'voice',page:'call-centre-crm',...Y,c:'#2A3990',bg:'#2A3990',s:['call-centre-crm','call-centre-crm#crm']},
{id:'events',who:'loud',page:'activations',...Y,c:'#1F7F3A',bg:'#1F7F3A',s:['activations#activations','activations#promotions']},
{id:'ads',who:'numbers',page:'paid-media',...Y,c:'#8E278F',bg:'#8E278F',s:['paid-media#meta','paid-media#google','paid-media#tiktok']}
].map(t=>{const w=W[t.id];return {...t,role:w.name,bean:w.name,h:w.heading,p:w.text,say:w.says,s:[[w.first.name,t.s[0],w.first.line],[w.second.name,t.s[1],w.second.line],...(w.third?[[w.third.name,t.s[2],w.third.line]]:[])]}});
// the address of a service page. A # goes to a part of the page
export const svc=s=>{const [p,h]=s.split('#');return `/services/${p}/${h?'#'+h:''}`};
// OUR WORK in the menu: name, address (/work/<page>/), one line, colours, character ('' = the animation picture)
export const WORKS=[['Social media content','social-media','Posts and stories people stop for','#C3E3F4','#1B1F3B','social'],['Video content','video','Reels, commercials and product films','#C9301F','#fff','eye'],['Animation','animation','Ideas that move','#8E278F','#fff',''],['Case studies','case-studies','What it did for real clients','#2A3990','#fff','numbers']];
// OUR TEAM page: the colour and name that fill the screen on the way in
import TP from '../content/team.json';
export const TEAMPAGE={role:TP.name,c:'#F9BC15',t:'#1B1F3B'};
// TALK TO US page: the same
import CP from '../content/contact.json';
export const TALKPAGE={role:CP.name,c:'#161A40',t:'#fff'};
// The kinds of brand on the shelf
export const GROUPS=[['','All'],['f','Food and drink'],['r','Shops and fun'],['h','Home and health'],['b','Business']];
// The kinds of post, occasions and kinds of animation you can sort Our work by. The same lists are on the editing screen (public/admin/config.js)
export const KINDS=[['product','Products'],['idea','Ideas'],['festival','Festivals'],['launch','Launches'],['tip','Tips'],['offer','Offers']];
export const OCCASIONS=[['avurudu','Avurudu'],['christmas','Christmas and new year'],['vesak','Vesak and Poson'],['eid','Ramadan and Eid'],['family','Mothers and fathers'],['days','Special days']];
export const MOVES=[['characters','Characters'],['products','Products'],['words','Words']];
