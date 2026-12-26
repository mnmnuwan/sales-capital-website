// THE EDITING SCREEN. Every box on it is listed here. It saves into content/*.json and src/assets.
// For the developer: names (first word of each box) must match the names in content/*.json. Docs: https://sveltiacms.app/en/docs
const words=(name,label,max,more={})=>({name,label,widget:'string',maxlength:max,...more});
const long=(name,label,max,more={})=>({name,label,widget:'text',maxlength:max,...more});
const group=(name,label,fields,more={})=>({name,label,widget:'object',collapsed:true,fields,...more});
const list=(name,label,one,fields,more={})=>({name,label,label_singular:one,widget:'list',collapsed:true,fields,...more});
const fixed={allow_add:false,allow_remove:false,allow_duplicate:false};
// pictures are turned into small, fast files by themselves when they are uploaded
const picture=(name,label,folder,size,more={})=>({name,label,widget:'image',media_folder:'/src/assets/'+folder,public_folder:'/src/assets/'+folder,media_libraries:{default:{config:{max_file_size:15000000,slugify_filename:true,transformations:{raster_image:{format:'webp',quality:84,width:size,height:size}}}}},...more});
const video=(name,label,folder,url,more={})=>({name,label,widget:'file',accept:'video/mp4',media_folder:folder,public_folder:url,required:false,media_libraries:{default:{config:{max_file_size:25000000,slugify_filename:true}}},...more});
const choose=(name,label,options,more={})=>({name,label,widget:'select',options:options.map(([value,label])=>({label,value})),...more});
// films of any size: videos.mjs makes them small and takes the still picture and flipbook pages by itself
const clip=(more={})=>video('video','Video','/src/assets/videos','/src/assets/videos',{hint:'An MP4 file, up to 90 MB. It is made small by itself. The still picture shows up a minute or so after you save.',media_libraries:{default:{config:{max_file_size:90000000,slugify_filename:true}}},...more});
const still={name:'still',label:'Still picture: which second of the video',widget:'number',value_type:'float',min:0,max:3600,required:false,hint:'Leave empty and one is picked for you.'};
const endOf=group('end','End of the page',[picture('photo','Background photo','photos',2000,{hint:'A wide photo. The words sit on the left, so keep that side calm.'}),words('heading','Heading',40)]);
const google=group('google','How it looks on Google',[words('title','Title',70),long('description','Description',170)]);
const service=(name,label)=>group(name,label,[words('name','Name of the service',28,{hint:'Used in the menu, on the stack and at the foot of the page.'}),words('heading','Heading',34),long('text','Text under the heading',110),words('says','What the character says when this piece is pulled out',44),
 group('first','First smaller service',[words('name','Name',30),words('line','One line about it',50)]),group('second','Second smaller service',[words('name','Name',30),words('line','One line about it',50)])]);
const job=(name,label)=>group(name,label,[words('name','Group name',10),list('jobs','The three jobs','job',[words('name','Job',26),words('line','One line about it',50)],{...fixed,summary:'{{name}}'})]);
const day=(name,label)=>words(name,label,34);
const tab=(name,label)=>group(name,label,[words('name','Word on the tab',9),words('says','What is said when it works',30)]);

// short samples on the content page: a few silent seconds are cut out of the video by themselves
const turned=(name,label)=>group(name,label,[words('name','Word on the stage',9),words('says','What the person watching says',34)]);
const from={name:'from',label:'Start the 4 seconds at which second?',widget:'number',value_type:'float',min:0,max:3600,hint:'Pick a moment without a price or a phone number on it.'};
const sampleOf=()=>[words('title','Name of the video',34),words('brand','Brand',24),clip({required:true}),from];
const pictures=(name,label,folder,min,max)=>({name,label,label_singular:'picture',widget:'list',min,max,field:picture('picture','Picture',folder,1400)});

CMS.init({config:{
 load_config_file:false,
 // ONLINE LOGIN: saves go to this private GitHub project, and the website rebuilds itself
 backend:{name:'github',repo:'mnmnuwan/sales-capital-website',branch:'main',auth_methods:['token']},
 site_url:location.origin,display_url:location.origin,logo:{src:'/admin/logo.png'},app_title:'Edit the website',
 media_folder:'/src/assets/work',public_folder:'/src/assets/work',
 editor:{preview:false},output:{json:{indent_style:'space',indent_size:2}},
 singletons:[
 {name:'home',label:'Home page',icon:'home',file:'content/home.json',format:'json',fields:[
  group('intro','Intro film',[video('film','Film','/public/films','/films',{required:true,hint:'An MP4 file, up to 25 MB.'}),{name:'standin',label:'Show the note that this film is a stand-in',widget:'boolean',required:false}]),
  long('story','The passage after the header',260),
  group('services','What we do',[words('label','Small label',30),words('heading','Heading',40),
   {name:'phone',label:'Pictures on the phone',label_singular:'picture',widget:'list',min:2,max:6,field:picture('picture','Picture','work',1400)},
   picture('shoot','Picture that changes shape (reel, post, TV, billboard)','work',1400,{hint:'A square picture works best.'}),
   group('call','The phone call',[words('customer','Customer asks',60),words('us','We answer',70),words('reply','Customer replies',40),words('saved','What we save',50)])]),
  group('brands','Brands and what clients say',[words('label','Small label',30),words('heading','Heading',60),
   list('logos','Client logos','logo',[words('name','Client',30),picture('logo','Logo','brands',600,{hint:'A PNG with a clear background works best.'}),{name:'group',label:'Type of business',widget:'select',options:[{label:'Food and drink',value:'f'},{label:'Shops and fun',value:'r'},{label:'Home and health',value:'h'},{label:'Business',value:'b'}]}],{summary:'{{name}}',thumbnail:'logo'}),
   list('quotes','What clients say','quote',[long('words','Their words',220,{hint:'No quote marks needed.'}),words('name','Name',40),words('job','Job and company',60)],{...fixed,summary:'{{name}}'})]),
  group('team','Way in to the team page',[words('heading','Heading',50),words('button','Word on the button',20)]),
  group('guarantee','Our guarantee',[words('label','Small label',30),words('heading','Heading',70),list('steps','The three steps','step',[words('title','Step',34),long('words','Text',110)],{...fixed,summary:'{{title}}'}),long('note','Note at the bottom',130)]),
  group('work','Our work',[words('label','Small label',34),words('heading','Heading',44),list('pieces','Work on the line','piece',[picture('picture','Picture','work',1400),words('client','Client',30),words('about','What it is',34)],{min:6,max:24,summary:'{{client}}: {{about}}',thumbnail:'picture'})]),
  group('end','End of the page',[words('heading','Heading',70,{hint:'Keep the words "your brand" in it. They change to the visitor’s own brand name if they typed it higher up.'}),long('text','Text',110)]),
  google]},
 {name:'social',label:'Social media page',icon:'thumb_up',file:'content/social-media.json',format:'json',fields:[
  group('header','Header',[words('line1','Headline, first line',17),words('line2','Headline, second line',17),words('line3','Headline, third line',17),group('days','What is said each day',[day('monday','Monday'),day('tuesday','Tuesday'),day('wednesday','Wednesday'),day('thursday','Thursday'),day('friday','Friday'),day('saturday','Saturday'),day('sunday','Sunday')])]),
  group('calendar','Calendar',[picture('photo','Background photo','photos',2000,{hint:'A wide photo, at least 2000 pixels across, with a plain area on the left for the calendar.'}),words('heading','Heading',40),words('title','Title on the calendar',34),words('everyday','Every day',60),
   group('jobs','The 18 jobs',[job('plan','Yellow group'),job('make','Red group'),job('publish','Blue group'),job('reply','Green group'),job('grow','Purple group'),job('report','Light blue group')])]),
  group('band','Yellow band',[words('heading','Heading',40),words('text','Text',80)]),
  list('brands','Brands on the phone','brand',[words('name','Brand',24),words('sells','What they sell',34),long('story','What we did for them',170),
   picture('photo','Background photo','photos',2000,{hint:'A wide photo, at least 2000 pixels across. The words sit on the left, so keep that side calm.'}),{name:'colour',label:'Colour under the photo',widget:'color',hint:'Pick a colour from the bottom edge of the photo, so the two run into each other.'},{name:'words',label:'Colour of the words on it',widget:'select',options:[{label:'White, for a dark photo',value:'light'},{label:'Dark, for a light photo',value:'dark'}]},
   picture('profile','Profile picture on the phone','faces',400),{name:'fill',label:'Profile picture fills the circle (turn off for a logo)',widget:'boolean',required:false},
   list('posts','Posts','post',[words('title','Name of the post',34),long('idea','The idea behind it',120),picture('picture','Picture','work',1400,{hint:'For a video, this is the still picture shown before it plays.'}),
    video('video','Video (leave empty for a picture post)','/src/assets/reels','/src/assets/reels',{hint:'An MP4 file, up to 25 MB.'}),
    list('pins','Numbered notes on the picture','note',[words('words','Note',90),{name:'across',label:'How far across, 0 is left and 100 is right',widget:'number',value_type:'float',min:0,max:100},{name:'down',label:'How far down, 0 is the top and 100 is the bottom',widget:'number',value_type:'float',min:0,max:100}],{max:3,required:false,summary:'{{words}}',hint:'If you change the picture, move the notes to fit it.'}),
    list('moments','Notes on the video','note',[words('words','Note',90),{name:'second',label:'At which second of the video',widget:'number',value_type:'float',min:0,max:600}],{max:3,required:false,summary:'{{words}}',hint:'Only for video posts.'})
   ],{min:3,max:6,summary:'{{title}}',thumbnail:'picture',hint:'Six posts fill the phone.'})],{min:1,max:8,summary:'{{name}}',thumbnail:'photo'}),
  group('end','End of the page',[picture('photo','Background photo','photos',2000,{hint:'A wide photo. The words sit on the left, so keep that side calm.'}),words('heading','Heading',40)]),
  google]},
 {name:'web',label:'Web development page',icon:'web',file:'content/web-development.json',format:'json',fields:[
  group('header','Header',[words('line1','Headline, first line',12),words('line2','Headline, second line',12),words('line3','Headline, third line',12),group('tabs','The five tabs of the cartoon window',[tab('shop','Shop'),tab('map','Map'),tab('booking','Booking'),tab('homes','Homes'),tab('colours','Colours')])]),
  group('fly','The flight through the websites',[words('line1','Opening, first line',12,{pattern:['[oO]','Use a word with the letter o in it'],hint:'The first letter o becomes the hole you fly through.'}),words('line2','Opening, second line',12),words('hint','Small line under it',50),words('closing','Words at the end',34)]),
  list('websites','Websites','website',[words('name','Website',26),words('kind','What it is',28,{hint:'A note for you. It is not shown on the page.'}),words('link','Address',120,{pattern:['^https://.+','Start with https://']}),long('story','One line about it',90),{name:'colour',label:'Colour behind the words',widget:'color',hint:'Keep it dark, because the words on it are white.'},
   picture('background','Photo behind it','web',2000,{hint:'A wide photo without words, at least 1900 pixels across. It is darkened by itself.'}),picture('window','Picture of the website','web',1440,{hint:'A screenshot of the first screen, 1440 across and 900 down.'}),
   list('parts','What it can do','part',[words('title','Part',26),words('text','One line about it',84),picture('picture','Picture','web',1440,{hint:'A screenshot, 1440 across and 900 down.'})],{min:1,max:3,summary:'{{title}}',thumbnail:'picture'})],{min:2,max:10,summary:'{{name}}',thumbnail:'window',hint:'Drag to change the order. Six to eight works best.'}),
  group('demos','The small demos',[picture('photo','Background photo','photos',2000,{hint:'A light, calm photo.'}),words('heading','Heading',34),words('text','Text',70)]),
  group('needs','The checklist',[picture('photo','Background photo','photos',2000,{hint:'A dark, calm photo.'}),words('heading','Heading',30),words('text','Text',80),
   list('list','Things to tick','thing',[words('need','What they tick',28),words('message','The same in the WhatsApp message',50,{hint:'It follows the words "I need a website that can".'}),words('website','Website where we did it',26),words('link','Address',140,{pattern:['^https://.+','Start with https://']}),long('text','What it does there',110),picture('picture','Picture','web',1440)],{min:4,max:12,summary:'{{need}}',thumbnail:'picture'})]),
  endOf,google]},
 {name:'content',label:'Content development page',icon:'movie',file:'content/content-development.json',format:'json',fields:[
  group('header','Header',[words('line1','Headline, first line',12),words('line2','Headline, second line',12),words('line3','Headline, third line',12),group('tabs','The five things on the stage',[turned('video','Video'),turned('podcast','Podcast'),turned('post','Post'),turned('hoarding','Hoarding'),turned('pack','Pack')])]),
  group('videos','Kinds of video',[picture('photo','Background photo','photos',2000,{hint:'It is darkened by itself.'}),words('heading','Heading',34),words('text','Text',90),
   list('kinds','Kinds of video on the timeline','kind',[words('name','Name',13),words('text','One line about it',80),list('videos','Samples','sample',sampleOf(),{min:1,max:3,summary:'{{title}}, {{brand}}',hint:'Three upright videos fit side by side. For wide films, use two.'})],{min:3,max:8,summary:'{{name}}',hint:'Drag to change the order.'})]),
  group('film','Drawn first, then filmed',[words('heading','Heading',34),long('text','Text',160),words('credit','Name of the film and client',80),list('scenes','Scenes','scene',[words('name','Name of the scene',16),picture('drawing','The drawing','content',1400),clip({required:true}),from],{min:1,max:5,summary:'{{name}}',thumbnail:'drawing'})]),
  group('graphics','Graphics',[picture('photo','Background photo','photos',2000,{hint:'A light, calm photo.'}),words('heading','Heading',40),
   group('posts','Posts',[words('heading','Heading',20),words('text','Text',90),pictures('list','Posts in the pile','posts',3,12)]),
   group('banners','Web banners',[words('heading','Heading',20),words('text','Text',90),list('list','Banners','banner',[words('name','Name of the space',10),picture('picture','Banner','content',1456,{hint:'Use the real size, such as 728 by 90. The size is shown on the page.'})],{min:2,max:6,summary:'{{name}}',thumbnail:'picture'})]),
   group('stories','Stories',[words('heading','Heading',20),words('text','Text',60),pictures('list','Stories','content',2,8)]),
   group('moving','Moving posts',[words('heading','Heading',20),words('text','Text',60),list('videos','Two animations','animation',sampleOf(),{...fixed,summary:'{{title}}, {{brand}}'})]),
   group('languages','Three languages',[words('heading','Heading',20),words('text','Text',70),picture('sinhala','Sinhala','content',1000),picture('tamil','Tamil','content',1000),picture('english','English','content',1000)])]),
  group('branding','The hoarding',[picture('photo','Background photo','photos',2000,{hint:'A wide photo of a city or a road. The words sit on the left.'}),words('heading','Heading',30),words('text','Text',70),words('note','Small note',80),list('hoardings','Designs','design',[words('name','Name',18),picture('picture','Design','content',1600,{hint:'The hoarding takes the shape of the design.'})],{min:2,max:7,summary:'{{name}}',thumbnail:'picture'})]),
  group('table','Printed things',[picture('photo','Background photo','photos',2000,{hint:'A dark, calm photo.'}),words('heading','Heading',40),
   group('banner','Shop banner',[words('heading','Heading',20),words('text','Text',60),picture('picture','Picture (square)','content',1000)]),
   group('card','Loyalty card',[words('heading','Heading',20),words('text','Text',60),picture('front','Front','content',1000),picture('back','Back','content',1000)]),
   group('vouchers','Vouchers',[words('heading','Heading',20),words('text','Text',60),picture('picture','Picture','content',1000)]),
   group('shirts','T-shirts',[words('heading','Heading',20),words('text','Text',60),pictures('list','Four T-shirts','content',4,4)]),
   group('packs','Packaging',[words('heading','Heading',20),words('text','Text',70),pictures('list','Three packs','content',3,3)])]),
  group('order','The sentence people fill in',[words('heading','Heading',34),{name:'things',label:'I need ...',label_singular:'choice',widget:'list',min:2,max:14,field:words('thing','Choice',34)},{name:'reasons',label:'for ...',label_singular:'choice',widget:'list',min:2,max:10,field:words('reason','Choice',34)}]),
  endOf,google]},
 {name:'calls',label:'Call centre and CRM page',icon:'support_agent',file:'content/call-centre-crm.json',format:'json',fields:[
  group('header','Header',[words('line1','Headline, first line',13),words('line2','Headline, second line',13),words('line3','Headline, third line',13),list('calls','The calls on the big phone','call',[words('caller','What the caller says',26),words('reply','What our agent answers',36)],{min:2,max:6,summary:'{{caller}}'})]),
  group('qualify','Finding the buyers',[picture('photo','Background photo','calls',2000,{hint:'It is darkened by itself.'}),picture('agent','Photo of the agent (upright)','calls',1400),words('heading','Heading',38),long('text','Text',170),{name:'questions',label:'The four questions',label_singular:'question',widget:'list',min:4,max:4,field:words('question','Question',28)},
   list('leads','The three sample leads','lead',[words('name','Name (made up)',10),words('asked','How they reached you',26),{name:'answers',label:'Four answers, in the order of the questions',label_singular:'answer',widget:'list',min:4,max:4,field:words('answer','Answer',30)},choose('result','What happens to the lead',[['ready','Ready to talk'],['later','Not yet'],['no','Not a buyer']]),words('next','What happens next',70)],{min:3,max:3,summary:'{{name}}'}),long('note','Small note',190)]),
  group('support','The keypad: what we answer',[picture('photo','Background photo','calls',2000),words('heading','Heading',46),long('text','Text',140),list('keys','The nine keys','key',[words('name','Word on the key',15),words('caller','What the caller says',28),long('text','Text',150),picture('photo','Photo','calls',1600)],{min:9,max:9,summary:'{{name}}',thumbnail:'photo'}),words('more','Line under the keypad',90)]),
  group('floor','Your own team, on our floor',[picture('photo','Background photo','calls',2000,{hint:'It is darkened by itself.'}),clip({required:true}),from,words('heading','Heading',34),{name:'facts',label:'Facts',label_singular:'fact',widget:'list',min:3,max:6,field:words('fact','Fact',64)},{name:'steps',label:'The five steps',label_singular:'step',widget:'list',min:5,max:5,field:words('step','Step',34)},list('quotes','What clients say','quote',[long('text','Words',130),words('name','Name',26)],{min:3,max:3,summary:'{{name}}'})]),
  group('crack','CRM: the crack',[words('heading','Heading',34),long('text','Text',140),words('off','First button',16),words('on','Second button',16),list('notes','The notes','note',[words('note','Note',28),words('next','Next step in the CRM',26)],{min:8,max:8,summary:'{{note}}'}),words('whatHeading','What is a CRM, heading',26),long('what','What is a CRM, text',220)]),
  group('nurture','CRM: staying in touch',[picture('photo','Background photo','calls',2000),words('heading','Heading',48),long('text','Text',150),words('name','Name of the customer (made up)',12),list('days','The five messages','message',[{name:'day',label:'Day',widget:'number',value_type:'int',min:1,max:365},words('what','What the CRM does',32),choose('from','Who it is from',[['us','You'],['note','A note in the CRM'],['her','The customer']]),long('message','Message',110),{name:'ready',label:'How ready to buy, out of 100',widget:'number',value_type:'int',min:0,max:100}],{min:3,max:6,summary:'Day {{day}}'})]),
  group('growth','CRM: more customers',[picture('photo','Background photo','photos',2000),words('heading','Heading',34),long('text','Text',130),words('slider','Words above the slider',56),words('note','Small note',90),list('gains','Three gains','gain',[words('name','Heading',24),long('text','Text',140)],{min:3,max:3,summary:'{{name}}'})]),
  group('built','CRM built in',[picture('photo','Photo','calls',1600),words('heading','Heading',40),long('text','Text',200),words('button','Button',24)]),
  endOf,google]},
 {name:'work-posts',label:'Our work: social media posts',icon:'grid_view',file:'content/work-posts.json',format:'json',fields:[
  group('header','Header',[words('line1','After the number of posts',12,{hint:'The number counts itself.'}),words('line2','Second line',18)]),
  list('posts','Posts on the wall','post',[picture('picture','Picture','posts',1400),words('title','Name of the post',40),words('brand','Brand',24,{hint:'Write it the same way each time. A new brand gets its own group by itself.'}),choose('kind','Kind of post',[['product','Products'],['idea','Ideas'],['festival','Festivals'],['launch','Launches'],['tip','Tips'],['offer','Offers']]),choose('occasion','Occasion (leave empty if there is none)',[['avurudu','Avurudu'],['christmas','Christmas and new year'],['vesak','Vesak and Poson'],['eid','Ramadan and Eid'],['family','Mothers and fathers'],['days','Special days']],{required:false})],{min:6,add_to_top:true,summary:'{{brand}}: {{title}}',thumbnail:'picture',hint:'New posts are added at the top.'}),
  group('wall','The desk under the wall',[picture('photo','Photo','photos',2000)]),endOf,google]},
 {name:'work-video',label:'Our work: videos',icon:'tv',file:'content/work-video.json',format:'json',fields:[
  group('header','Header',[words('line1','Headline, first line',18),words('line2','Headline, second line',18)]),
  list('channels','Channels (the kinds of video)','channel',[words('name','Name of the channel',22),
   list('videos','Videos','video',[words('title','Name of the video',34),words('brand','Brand',24),clip(),words('link','Or a YouTube link',120,{required:false,hint:'Best for long films, such as a full podcast. Leave the video box empty when you use this.'}),still,picture('cover','Your own cover picture (optional)','work',1000,{required:false})],{add_to_top:true,summary:'{{title}}, {{brand}}'})],{min:1,max:10,summary:'{{name}}',hint:'Add a channel for each new kind of video. Drag to change the order.'}),
  endOf,google]},
 {name:'work-animation',label:'Our work: animations',icon:'animation',file:'content/work-animation.json',format:'json',fields:[
  group('header','Header',[words('line1','Headline, first line',18),words('line2','Headline, second line',18)]),
  list('animations','Flipbooks','animation',[words('title','Name of the animation',34),words('brand','Brand',24),choose('kind','Kind',[['characters','Characters'],['products','Products'],['words','Words']]),clip({required:true}),still],{min:1,add_to_top:true,summary:'{{title}}, {{brand}}',hint:'The pages of the flipbook are made from the video by themselves.'}),
  endOf,google]},
 {name:'team',label:'Our team page',icon:'groups',file:'content/team.json',format:'json',fields:[google,words('name','Name of the page',12),
  group('header','Header',[words('line1','Heading, line 1',13),words('line2','Heading, line 2',13),long('text','Line under it',80),{name:'captions',label:'Words under the photo',label_singular:'caption',widget:'list',min:2,max:8,field:words('caption','Caption',28)}]),
  group('teams','The six teams',[picture('photo','Background photo','photos',2000),words('heading','Heading',50),long('text','How we work',180),words('question','Question above the buttons',30),group('all','First button (all teams)',[words('name','Word on the button',20),words('says','What it says',80)]),
   list('needs','The other buttons','button',[words('name','Word on the button',20),choose('teams','Teams that help',[['social','Social media'],['content','Content'],['web','Web'],['calls','Call centre'],['events','Activations'],['ads','Paid media']],{multiple:true,min:1}),words('says','What it says',100)],{max:6,summary:'{{name}}'}),
   group('does','What each team does',[long('social','Social media',70),long('content','Content',70),long('web','Web',70),long('calls','Call centre',70),long('events','Activations',70),long('ads','Paid media',70)])]),
  group('people','The people',[picture('photo','Background photo','photos',2000,{hint:'A dark, calm photo.'}),words('heading','Heading',50),words('text','Line under the heading',70),
   list('list','People','person',[words('name','Name',34),words('job','Position',40),long('words','What they say about themselves',150,{hint:'Two or three short, funny lines, in their own voice.'}),clip({hint:'A short MP4 of the person. Four silent seconds are cut out of it by themselves.'}),from,
    group('look','How the cartoon looks',[choose('skin','Skin',[['1','1 (lightest)'],['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['7','7'],['8','8 (darkest)']]),
     choose('face','Shape of the face',[['oval','Oval'],['long','Long'],['round','Round'],['square','Square'],['heart','Narrow chin']]),
     choose('hair','Hair',[['spiky','Short and spiky'],['thick','Short and thick'],['quiff','Short, swept to the side'],['messy','Messy'],['fringe','Curly with a fringe'],['curly','Curly, longer at the back'],['wave','High and wavy'],['sleek','Pulled back'],['straight','Long, parted in the middle'],['swept','Long, behind one shoulder'],['sidelong','Long, parted at the side'],['flowing','Long and full'],['scarf','Headscarf'],['none','No hair']]),
     choose('hairColour','Hair colour',[['black','Black'],['brown','Dark brown'],['light','Brown'],['grey','Grey']]),
     choose('beard','Beard',[['no','None'],['moustache','Moustache'],['trim','Short beard'],['full','Full beard']]),
     choose('glasses','Glasses',[['no','None'],['square','Big and black'],['slim','Slim'],['head','On top of the head']]),
     choose('mouth','Mouth',[['closed','Small smile'],['smile','Big smile'],['smirk','Half smile']]),
     {name:'lashes',label:'Eyelashes and lipstick',widget:'boolean',required:false},
     choose('earrings','Earrings',[['no','None'],['studs','Studs'],['hoops','Hoops'],['drops','Drops']]),
     {name:'necklace',label:'Necklace',widget:'boolean',required:false},
     choose('clothes','Clothes',[['suit','Suit and white shirt'],['blazer','Blazer and top'],['shirt','Shirt with a collar'],['vneck','V-neck'],['tee','T-shirt'],['print','T-shirt with words'],['badge','T-shirt with a badge']]),
     choose('colour','Colour of the clothes',[['black','Black'],['navy','Navy'],['blue','Blue'],['sky','Light blue'],['lilac','Lilac blue'],['white','White'],['red','Red'],['pink','Dusty pink'],['green','Green'],['yellow','Yellow'],['purple','Purple'],['grey','Grey']]),
     {name:'tilt',label:'Tilt of the head',widget:'number',value_type:'int',min:-8,max:8,required:false,hint:'0 is straight.'}])],{min:1,max:24,summary:'{{name}}, {{job}}'})]),endOf]},
 {name:'services',label:'Our six services',icon:'layers',file:'content/services.json',format:'json',fields:[service('social','1. Social media'),service('content','2. Content'),service('web','3. Web'),service('calls','4. Call centre'),service('events','5. Activations'),service('ads','6. Paid media')]},
 {name:'settings',label:'Phone, WhatsApp and address',icon:'call',file:'content/settings.json',format:'json',fields:[words('phone','Phone number',14,{pattern:['^0[0-9]{2} ?[0-9]{3} ?[0-9]{4}$','Write it like 076 630 4304']}),words('whatsapp','WhatsApp number',12,{pattern:['^94[0-9]{9}$','Start with 94, with no spaces or plus sign, like 94766304304']}),words('address','Address',80)]}]
}});
