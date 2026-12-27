// THE SCOREBOARD. The numbers, and the switch that says they are samples, are in content/landing-page.json (editing screen: Landing page)
import P from '../../../content/landing-page.json';
const V=P.score.numbers;
export const SAMPLE=P.score.sample;
// In the order they are scored. The last one is the big number at the top of the board. shot: 4 runs along the ground, 6 goes into the crowd.
export const R=[
{label:'People reached',pre:'',val:V.reached,dec:0,suf:'million',shot:4,what:'people reached.',line:'They saw our clients’ ads, videos and posts.'},
{label:'Leads',pre:'',val:V.leads,dec:0,suf:'',shot:6,what:'leads.',line:'People who called, sent a message or filled in a form.'},
{label:'Online orders',pre:'',val:V.orders,dec:0,suf:'',shot:4,what:'online orders.',line:'Bought from our clients’ websites and online shops.'},
{label:'Sales per Rs 1 of ads',pre:'Rs',val:V.back,dec:2,suf:'',shot:6,what:'back for every Rs 1 spent on ads.',line:'We keep moving the budget to whatever sells.'},
{label:'Online sales',pre:'Rs',val:V.sales,dec:0,suf:'million',shot:6,what:'in online sales.',line:'All of it made for our clients.'}];
export const fmt=(v,d)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
export const full=r=>[r.pre,fmt(r.val,r.dec),r.suf].filter(Boolean).join(' ');
