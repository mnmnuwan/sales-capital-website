// The still picture of a video is fetched only when the video is about to come into view
export function late(){const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:y})=>{if(y){v.poster=v.dataset.poster;io.unobserve(v)}}),{rootMargin:'700px 300px'});document.querySelectorAll('video[data-poster]').forEach(v=>io.observe(v))}
