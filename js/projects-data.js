/* js/projects-data.js — single source of truth for the 7 main projects.
   photos   : how many photos you have in photos/projects/<slug>/ (named 1.jpg, 2.jpg …)
   captions : optional, one text per photo, same order. Empty = no caption.
              Tip: say WHERE and WHEN, e.g. "Inya Lake, Yangon — night, 2019".
   video    : paste the YouTube video ID (the part after v=) to show an embedded player.
   focus    : where to anchor the cover photo, e.g. 'center 30%' to keep a subject in frame. */
(function () {
  const IG = 'https://www.instagram.com/pphn8279';
  const YT = 'https://www.youtube.com/@pphn';
  const FB = 'https://www.facebook.com/pphn3344';

  window.PPHN_PROJECTS = [
    {
      slug: 'nothing-is-something', name: 'Nothing is Something',
      type: 'Photo Essay', year: '2019', place: 'Yangon, Myanmar',
      tagline: 'Photographs from the hours when everyone else is asleep.',
      taglineMM: 'လူတိုင်း အိပ်ပျော်နေချိန် နာရီများမှ ဓာတ်ပုံများ။',
      quote: 'The nights became my own world.',
      themes: ['night', 'solitude', 'sleeplessness'],
      focus: 'center', photos: 8, captions: [],
      video: { id: '', title: '2019 Edition' },
      links: [{ label: '2019 Edition · YouTube', url: YT }], // TODO exact video URL
      smm: '',
      stmt: `When I was doing this project, I could hardly sleep at night.
The nights became my own world.
I'm fine alone in that, where everyone is asleep.
How do I face the world tomorrow?
What do I want to be? What am I?
I can think without interruption.
It was with this in mind that I decided to take pictures at night.
Every time I think about what I want to shoot,
I can only imagine the feeling of loneliness.
Every time I try to express my feelings; there comes a headache.
Need a reason to survive?`
    },
    {
      slug: 'ihnttw', name: 'ihnttw', sub: 'I Have Never Tasted The World.',
      type: 'Photo Series', year: '2020', place: 'Yangon, Myanmar',
      tagline: 'A series about forgiveness, silence, and what memory keeps.',
      taglineMM: 'ခွင့်လွှတ်ခြင်း၊ တိတ်ဆိတ်မှုနှင့် မှတ်ဉာဏ်ကျန်ရစ်သည်များအကြောင်း ဓာတ်ပုံစီးရီး။',
      quote: 'I do forgive others, but not myself.',
      themes: ['memory', 'silence', 'forgiveness'],
      focus: 'center', photos: 9, captions: [],
      video: { id: '', title: '2020 Edition' },
      links: [{ label: '2020 Edition · YouTube', url: YT }], // TODO exact video URL
      smm: '',
      stmt: `I do forgive others, but not myself. I feel like they can't forgive me, either.

When no one can be by my side, I look for what's left. When I think about it, I'm sure my memories aren't (all) gone.

A boy who usually listens without speaking in a conversation gave an excuse that he was also talking.

At night, when I was about to sleep, I had to tie my legs with my dream just because I try to sleepwalk.

I couldn't hear the silence, so I tried to shout, but the mother in the next room told me to go to sleep.

These are the worst-case scenarios. I lied to myself again and again.

Finally, all I have left are the events.

A boy who grew up with solutions was searching for answers from dusk till dawn. In fact, he still doesn't understand that this is just his nature.

Since it is no longer there, how will I know why it is no longer there, where it went, and whether it is okay?`
    },
    {
      slug: 'thabarwa', name: 'thabarwa',
      type: 'Photo Series', year: '2021', place: 'Thanlyin, Myanmar',
      tagline: 'A community that lives by leaning on nature — and on each other.',
      taglineMM: 'သဘာဝကိုရော အချင်းချင်းကိုပါ မှီခိုနေထိုင်ကြသော လူ့အသိုင်းအဝိုင်း။',
      quote: 'They rely on each other for support.',
      themes: ['community', 'nature', 'care'],
      focus: 'center', photos: 5, captions: [],
      video: { id: '', title: 'Refreshed in 2024' },
      links: [{ label: 'Refreshed edition (2024) — coming soon', url: '' }],
      smm: '',
      stmt: `'thabarwa,' means nature in English, which is the final project of the CDPP21 program. The main objective of this photo series was to document a human community that depends on nature for survival. They rely on each other for support, as they are either elderly, displaced, or disabled. Just 10 days after the completion of this project, another coup d'état took place in Myanmar.`
    },
    {
      slug: 'actionless-action', name: 'actionless action',
      type: 'Handmade Storyboard', year: '2022', place: 'Bagan, Myanmar',
      tagline: 'A handmade book. Life storyboarded as a journey.',
      taglineMM: 'လက်ဖြင့်ပြုလုပ်သော စာအုပ် — ဘဝကို ခရီးတစ်ခုအဖြစ် ဇာတ်ကြောင်းဖွဲ့ထားသည်။',
      quote: 'Representing life as a journey.',
      themes: ['handmade', 'recycled', 'exhibition'],
      focus: 'center', photos: 5, captions: [],
      video: { id: '', title: '' },
      links: [],
      smm: '',
      stmt: `Featured in the Bagan Exhibition in 2022, this is a recycled handmade book that uses visual storyboarding. I named the book 'actionless action,' which means representing life as a journey. It is filled with selected photographs from my projects 'ihnttw' and 'Nothing is Something,' archiving the very early years of my career and serving as a reminder of where I came from.`
    },
    {
      slug: 'arf', name: 'ARF',
      type: 'Photo Story', year: '2022', place: 'Bagan, Myanmar',
      tagline: 'The first time in years I met people again.',
      taglineMM: 'နှစ်ပေါင်းများစွာအကြာ လူတွေနဲ့ ပြန်ဆုံခဲ့သော ပထမဆုံးအကြိမ်။',
      quote: 'It was the first time I met people and captured moments again.',
      themes: ['people', 'artists', 'return'],
      focus: 'center', photos: 5, captions: [],
      video: { id: '', title: '' },
      links: [
        { label: 'Full story I · Facebook album', url: FB },   // TODO exact album URL
        { label: 'Full story II · Instagram layout', url: IG } // TODO exact post URL
      ],
      smm: '',
      stmt: `The 'ARF' photo story, created right after my return to Yangon from the Bagan Exhibition in 2022 November. These images have stayed with me for months, evoking powerful emotions. This project celebrates my first career grant and reminds me of the artistic mind I had but didn't notice since I was really young. After not getting any nighttime sleep for several years, not only did I quit all of my groups and friends, but I also didn't leave the house for years. It was the first time I met people and captured moments again. At the time, I thought I had turned into a camera myself. I met with over 100 various artists from different backgrounds, such as painters, performers, photographers, poets, video makers, voice talents, actors, and gallerists at there.`
    },
    {
      slug: 'a-space', name: 'A space',
      type: 'Exploration', year: '2023', place: 'Yangon, Myanmar',
      tagline: 'Memory, hobby, childhood — no gravity, no force.',
      taglineMM: 'မှတ်ဉာဏ်၊ ဝါသနာ၊ ငယ်ဘဝ — ဆွဲအားမရှိ၊ အားမရှိ။',
      quote: 'Can still feel and smell Mistakes.',
      themes: ['memory', 'childhood', 'play'],
      focus: 'center', photos: 6, captions: [],
      video: { id: '', title: '' },
      links: [],
      smm: '',
      stmt: `'A space' is an explorational project about my memory, hobby and childhood. Just like no gravity and force. Can rethinking, slowly, burning and drawing. Sure, no longer than this. Can still feel and smell Mistakes.`
    },
    {
      slug: 'swim-through-the-mess', name: 'Swim Through the Mess',
      type: 'Photo Series · Developing', year: '2024', place: 'Yangon, Myanmar',
      tagline: 'A story of healing and resilience, still being written.',
      taglineMM: 'ပြန်လည်သက်သာခြင်းနှင့် ခံနိုင်ရည်ရှိခြင်း ဇာတ်လမ်း — ရေးသားနေဆဲ။',
      quote: 'A journey of healing and resilience.',
      themes: ['healing', 'resilience', 'becoming'],
      focus: 'center', photos: 6, captions: [],
      video: { id: '', title: '' },
      links: [],
      smm: '',
      stmt: `Swim Through the Mess is a developing project that highlights the journey of 'p', a 25-year-old photographer who faced a series of challenging life events — the aftermath of the coup in Myanmar, a breakup, and financial hardship. In late 2023, he began to turn his life around by reconnecting with friends and refocusing on his unfinished education.

This project aims to showcase 'p's journey of healing and resilience.`
    }
  ];
})();