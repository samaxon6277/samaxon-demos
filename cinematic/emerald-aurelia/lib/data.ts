export const rooms = [
  { id:'emerald-suite', name:'Emerald Aurelia Suite', type:'Suite', view:'Pool & Gardens', size:118, guests:3, bed:'King + Lounge', price:28500, tag:'Signature', hue:'#0e5c44', frame:88, desc:'A private terrace above the emerald pool, a marble soaking tub, and evening light that pours through arched windows.' },
  { id:'palm-villa', name:'Palm Court Villa', type:'Villa', view:'Private Garden', size:164, guests:4, bed:'King + Twin', price:42000, tag:'Most Loved', hue:'#14634a', frame:92, desc:'Your own courtyard, plunge pool and shaded cabana — a small palace hidden inside forty acres of green.' },
  { id:'ivory-room', name:'Ivory Garden Room', type:'Room', view:'Courtyard', size:52, guests:2, bed:'Queen', price:12500, tag:'', hue:'#8a6d3b', frame:80, desc:'Ivory walls, brass details and a balcony over jasmine hedges. Quiet mornings, golden evenings.' },
  { id:'golden-terrace', name:'Golden Terrace Suite', type:'Suite', view:'Sunset Terrace', size:96, guests:2, bed:'King', price:23800, tag:'Sunset Pick', hue:'#b07f2e', frame:94, desc:'West-facing terrace made for one ritual — chai at dusk while the resort turns to gold below you.' },
  { id:'aurelia-residence', name:'Aurelia Residence', type:'Villa', view:'Lake & Lawns', size:230, guests:6, bed:'2 King + Lounge', price:68000, tag:'Grand', hue:'#0a4a38', frame:96, desc:'Two bedrooms, a dining hall for eight, private chef on call and a lawn that ends at the water.' },
  { id:'heritage-room', name:'Heritage Wing Room', type:'Room', view:'Old Courtyard', size:58, guests:2, bed:'King', price:14900, tag:'', hue:'#6d5527', frame:76, desc:'Hand-painted arches, teak floors and windows that frame the century-old banyan in the courtyard.' },
];
export const dining = [
  { name:'The Emerald Table', kind:'Fine Dining', time:'7 PM – 11 PM', frame:26, desc:'Seven-course tasting menus under a canopy of brass leaves. Chef-led, candle-lit, unhurried.', hue:'#0e5c44' },
  { name:'Poolside Aurelia', kind:'All-Day Café', time:'7 AM – 10 PM', frame:14, desc:'Slow breakfasts, wood-fired lunches and sunset coolers served where the water turns gold.', hue:'#b07f2e' },
  { name:'The Palm Bar', kind:'Lounge & Bar', time:'4 PM – 1 AM', frame:32, desc:'Rare spirits, live strings on weekends, and a terrace that watches the fountain dance.', hue:'#123f31' },
  { name:'Courtyard Chai House', kind:'Tea & Bakery', time:'6 AM – 8 PM', frame:20, desc:'Single-estate teas, saffron bakes and the quietest corner of the resort to read in.', hue:'#8a6d3b' },
];
export const experiences = [
  { name:'Dawn Yoga on the Lawns', kind:'Wellness', dur:'60 min', frame:34, desc:'Sunrise practice on dew-soft grass with the resort still asleep around you.', hue:'#14634a' },
  { name:'Aurelia Spa Rituals', kind:'Spa', dur:'90 min', frame:58, desc:'Emerald-stone therapy, warm oil rituals and a steam carved from dark marble.', hue:'#0a4a38' },
  { name:'Golden Hour Boat Ride', kind:'Lake', dur:'45 min', frame:90, desc:'A slow circuit of the lake as the palace lights come on, one window at a time.', hue:'#b07f2e' },
  { name:'Chef’s Table Masterclass', kind:'Culinary', dur:'2 hours', frame:24, desc:'Cook beside our chefs, then sit down to everything you made — with pairings.', hue:'#6d5527' },
  { name:'Heritage Walk & Stories', kind:'Culture', dur:'75 min', frame:48, desc:'The old wing, the banyan, the fountain — forty acres of stories with our historian.', hue:'#123f31' },
  { name:'Star Deck Evenings', kind:'Night', dur:'After 9 PM', frame:68, desc:'Telescopes, blankets and hot kahwa on the roof deck, far from city light.', hue:'#0e3a2c' },
];
export const offers = [
  { name:'Stay 3, Pay for 2', off:'33% off', desc:'Three nights in any room or suite, the third night on us. Breakfast included every morning.', code:'AURELIA3' },
  { name:'Golden Honeymoon', off:'25% off + perks', desc:'Suite upgrade on arrival, private poolside dinner, couple spa ritual and late checkout.', code:'GOLDEN25' },
  { name:'Weekday Escape', off:'20% off', desc:'Monday to Thursday stays with complimentary high tea and a golden-hour boat ride.', code:'ESCAPE20' },
  { name:'Family Aurelia', off:'Kids stay free', desc:'Children under 12 stay and dine free, plus a treasure hunt across the gardens.', code:'FAMILY' },
];
export const gallery = [
  { title:'The Grand Entrance', kind:'Lobby', hue:'#0e5c44', scene:'lobby', frame:6 },
  { title:'Chandelier Hall', kind:'Lobby', hue:'#12805f', scene:'lobby', frame:18 },
  { title:'Marble Lobby Lounge', kind:'Lounge', hue:'#8a6d3b', scene:'lobby', frame:30 },
  { title:'The Carpeted Corridor', kind:'Hallway', hue:'#14634a', scene:'night', frame:44 },
  { title:'Brass Sconce Hallway', kind:'Hallway', hue:'#0a4a38', scene:'night', frame:56 },
  { title:'Doors to the Suite', kind:'Suite', hue:'#1a7a5c', scene:'terrace', frame:70 },
  { title:'Ocean Window Reveal', kind:'Suite', hue:'#b07f2e', scene:'terrace', frame:80 },
  { title:'The King Suite', kind:'Suite', hue:'#0b2e24', scene:'villa', frame:90 },
  { title:'Sea-View Suite', kind:'Suite', hue:'#a07c3f', scene:'villa', frame:96 },
];
export const testimonials = [
  { name:'Demo Guest — Aarav M.', text:'“The evening the lights came on across the pool, we just stood there. Nothing else in the trip came close.”', meta:'Demo testimonial · Suite stay' },
  { name:'Demo Guest — Sana K.', text:'“Breakfast by the water, spa by noon, stars by night. It felt like the resort was breathing with us.”', meta:'Demo testimonial · Villa stay' },
  { name:'Demo Guest — Rohan & Priya', text:'“We booked two nights and extended to four. The staff remembered everything — even how we take our chai.”', meta:'Demo testimonial · Honeymoon' },
];
export const inr = (n:number)=> '₹' + n.toLocaleString('en-IN');
