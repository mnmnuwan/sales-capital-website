// SOCIAL MEDIA PAGE. The words are in content/social-media.json (change them on the editing screen). Only the colours of the six groups live here
import S from '../content/social-media.json';
const COLOURS={plan:['#F9BC15','#1B1F3B'],make:['#C9301F','#fff'],publish:['#2A3990','#fff'],reply:['#1F7F3A','#fff'],grow:['#8E278F','#fff'],report:['#C3E3F4','#1B1F3B']};
// [name, colour, text colour, [[job, one line]]]
export const SCOPE=Object.entries(COLOURS).map(([k,[c,t]])=>[S.calendar.jobs[k].name,c,t,S.calendar.jobs[k].jobs.map(j=>[j.name,j.line])]);
