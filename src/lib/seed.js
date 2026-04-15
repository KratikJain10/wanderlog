// ============================================================
// WanderLog — Seed Data (realistic Indian travel trips)
// ============================================================
import { db } from './db';

const SEED_KEY = 'wanderlog_seeded';

export async function seedIfEmpty() {
  if (localStorage.getItem(SEED_KEY)) return;

  const count = await db.trips.count();
  if (count > 0) {
    localStorage.setItem(SEED_KEY, '1');
    return;
  }

  const now = new Date();

  // ── Trip 1: Hampta Pass Trek ─────────────────────────────
  const trip1 = {
    id: 'trip-hampta-pass',
    name: 'Hampta Pass Trek',
    location: 'Manali, Himachal Pradesh',
    type: 'trek',
    startDate: '2025-09-15',
    endDate: '2025-09-20',
    description: 'A 5-day trek from lush green Kullu valley to the barren landscapes of Spiti. One of the most dramatic crossovers in the Indian Himalayas.',
    coverColor: 'linear-gradient(135deg, #5b9a6f, #3a6b4a)',
    budget: [
      { id: 'b1', label: 'Trek operator', amount: 8500, category: 'activity' },
      { id: 'b2', label: 'Bus Manali-Delhi', amount: 1200, category: 'transport' },
      { id: 'b3', label: 'Gear rental', amount: 1500, category: 'gear' },
      { id: 'b4', label: 'Food & snacks', amount: 800, category: 'food' },
    ],
    entryCount: 5,
    photoCount: 0,
    createdAt: '2025-09-14T10:00:00.000Z',
    updatedAt: now.toISOString(),
  };

  const entries1 = [
    {
      id: 'entry-h1',
      tripId: 'trip-hampta-pass',
      title: 'Arrival in Manali — The Excitement Begins',
      content: `Reached Manali after an overnight bus from Delhi. The air hit different the moment I stepped out — crisp, pine-scented, and cold even in September. Checked into a small guesthouse in Old Manali. Spent the afternoon walking through the narrow lanes, eating momos at a tiny shop near the temple.\n\nMet my trekking group at the briefing — 12 people from all over India. The trek leader Vikram seems experienced. He showed us the route on a map and warned us about the river crossing on Day 3. I'm nervous but excited.\n\nPacked my bag three times. Still feels too heavy.`,
      date: '2025-09-15',
      mood: '🤩',
      location: 'Old Manali',
      weather: 'Partly cloudy, 18°C',
      tags: ['day0', 'manali', 'preparation'],
      createdAt: '2025-09-15T18:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-h2',
      tripId: 'trip-hampta-pass',
      title: 'Jobra to Chika — First Day on the Trail',
      content: `The trek began! Jeep took us from Manali to Jobra (3100m). The trail started through a dense forest of birch and maple trees. The colors were insane — every shade of green you can imagine.\n\nWalked for about 4 hours to reach Chika campsite. My legs were already complaining but the views kept me going. Set up camp by a stream. The sound of water and the occasional bird call — this is why I trek.\n\nDinner was rajma chawal cooked on a kerosene stove. Best rajma I've ever had. Slept at 8pm — the tent was surprisingly warm inside the sleeping bag.`,
      date: '2025-09-16',
      mood: '😊',
      location: 'Chika, 3100m',
      weather: 'Clear sky, 12°C',
      tags: ['day1', 'forest', 'camping'],
      createdAt: '2025-09-16T17:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-h3',
      tripId: 'trip-hampta-pass',
      title: 'Balu Ka Ghera — Above the Tree Line',
      content: `Today was harder. The trail climbed steeply out of the forest and we crossed the tree line. Suddenly — no trees, just vast meadows and rocks with snow-capped peaks all around.\n\nThe famous Hampta valley opened up before us. I literally sat down on a rock and stared for 10 minutes. Photos cannot capture this — the scale of these mountains is humbling.\n\nReached Balu Ka Ghera (3600m) by afternoon. Starting to feel the altitude — slight headache and breathlessness. Drank lots of water and had garlic soup (apparently helps with altitude). Stars tonight were otherworldly. Milky Way clearly visible.`,
      date: '2025-09-17',
      mood: '🤯',
      location: 'Balu Ka Ghera, 3600m',
      weather: 'Sunny, 8°C',
      tags: ['day2', 'meadows', 'altitude', 'stars'],
      createdAt: '2025-09-17T16:30:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-h4',
      tripId: 'trip-hampta-pass',
      title: 'The Pass! — 4270m Summit Day',
      content: `SUMMIT DAY. Woke up at 4am. Frost on everything. Started the climb in darkness with headlamps.\n\nThe final ascent to the pass was brutal — loose scree, thin air, and my lungs were burning. But when I reached 4270m and looked at Spiti valley on the other side... I actually teared up. Kullu side: green, lush, alive. Spiti side: brown, barren, moon-like. Standing at the border between two worlds.\n\nEveryone was hugging and cheering. We did it. This is the highest I've ever been. The descent to Shea Goru was steep but the adrenaline carried me.\n\nCamped by the river. Legs are GONE but spirits are sky-high.`,
      date: '2025-09-18',
      mood: '💪',
      location: 'Hampta Pass, 4270m',
      weather: 'Clear, 2°C at summit',
      tags: ['summit', 'day3', 'milestone', 'spiti'],
      createdAt: '2025-09-18T15:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-h5',
      tripId: 'trip-hampta-pass',
      title: 'Chandratal — The Moon Lake',
      content: `Bonus day! Took a drive to Chandratal (4300m), one of the most beautiful high-altitude lakes in India. The water is an impossible shade of turquoise-blue, surrounded by barren brown mountains.\n\nWalked around the lake for an hour. So peaceful — just the wind and a few prayer flags fluttering. This is the kind of place that stays with you forever.\n\nSaid goodbye to the group. Some of these strangers have become friends. That's the magic of trekking — shared suffering creates bonds.\n\nBack to civilization tomorrow. Already missing the mountains.`,
      date: '2025-09-19',
      mood: '😌',
      location: 'Chandratal Lake, 4300m',
      weather: 'Windy, 5°C',
      tags: ['chandratal', 'lake', 'reflection', 'farewell'],
      createdAt: '2025-09-19T14:00:00.000Z',
      updatedAt: now.toISOString(),
    },
  ];

  // ── Trip 2: Goa Road Trip ────────────────────────────────
  const trip2 = {
    id: 'trip-goa-roadtrip',
    name: 'Bangalore to Goa Road Trip',
    location: 'Goa',
    type: 'road_trip',
    startDate: '2025-12-23',
    endDate: '2025-12-27',
    description: 'Christmas road trip with college friends. 560km of highway, 5 days of beaches, seafood, and sunsets.',
    coverColor: 'linear-gradient(135deg, #e8a838, #c05e3c)',
    budget: [
      { id: 'b5', label: 'Fuel (round trip)', amount: 4200, category: 'transport' },
      { id: 'b6', label: 'Airbnb (5 nights)', amount: 6000, category: 'stay' },
      { id: 'b7', label: 'Food & drinks', amount: 5500, category: 'food' },
      { id: 'b8', label: 'Water sports', amount: 2000, category: 'activity' },
    ],
    entryCount: 3,
    photoCount: 0,
    createdAt: '2025-12-22T09:00:00.000Z',
    updatedAt: now.toISOString(),
  };

  const entries2 = [
    {
      id: 'entry-g1',
      tripId: 'trip-goa-roadtrip',
      title: 'Highway Vibes — The Drive Down',
      content: `Left Bangalore at 5am with Rahul, Neha, and Karthik. The car was packed with bags, a speaker, and way too many snacks. NH48 was smooth — we made it to Hubli by 10am.\n\nStopped for filter coffee and masala dosa at a highway dhaba. The kind of meal that costs ₹80 but tastes like a million bucks.\n\nCrossed into Goa by 3pm. The landscape changed instantly — red laterite roads, coconut palms, Portuguese-style houses. We all screamed when we saw the first beach sign. Adulthood is just pretending to be calm.\n\nReached our Airbnb in Assagao by 5pm. It's a cute villa with a pool. Christmas in Goa hits different.`,
      date: '2025-12-23',
      mood: '🤩',
      location: 'Assagao, North Goa',
      weather: 'Sunny, 30°C',
      tags: ['roadtrip', 'highway', 'friends'],
      createdAt: '2025-12-23T18:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-g2',
      tripId: 'trip-goa-roadtrip',
      title: 'Palolem Sunset — The Golden Hour',
      content: `Drove down to South Goa today. Palolem beach was everything — crescent-shaped, palm-lined, relatively uncrowded. We rented beach chairs and spent the entire afternoon doing nothing.\n\nThe sunset was cinematic. The sky went from blue to orange to pink to purple in 20 minutes. Neha got the most incredible timelapse on her phone. We sat in silence watching it — rare for our group.\n\nDinner was at a shack right on the beach. Fresh grilled fish, prawn curry, rice, and sol kadhi. Cost ₹400 per person. Life is good.\n\nKarthik tried karaoke at a bar later. We don't talk about what happened.`,
      date: '2025-12-25',
      mood: '😊',
      location: 'Palolem Beach, South Goa',
      weather: 'Clear, 28°C',
      tags: ['beach', 'sunset', 'seafood', 'christmas'],
      createdAt: '2025-12-25T20:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-g3',
      tripId: 'trip-goa-roadtrip',
      title: 'Last Day — Flea Market & Farewell Chai',
      content: `Our last morning in Goa. Went to the Saturday Night Market (yes, it runs on Saturday mornings too). Bought a few souvenirs — a fridge magnet (tradition), some spices, and a coconut shell lamp.\n\nHad our farewell chai at Artjuna Café in Anjuna. We did the thing where everyone says "we should do this more often" knowing full well we'll struggle to plan the next one for 6 months.\n\nThe drive back was quieter. Everyone was sunburnt, tired, and happy. Reached Bangalore by midnight. Already planning the next one — Pondicherry in February, maybe?\n\nThis trip reminded me why road trips with friends are the best form of travel. No itinerary, no pressure, just the road and good company.`,
      date: '2025-12-27',
      mood: '😢',
      location: 'Anjuna, North Goa',
      weather: 'Sunny, 31°C',
      tags: ['market', 'friends', 'farewell', 'roadtrip'],
      createdAt: '2025-12-27T23:00:00.000Z',
      updatedAt: now.toISOString(),
    },
  ];

  // ── Trip 3: Rishikesh Solo ───────────────────────────────
  const trip3 = {
    id: 'trip-rishikesh-solo',
    name: 'Solo in Rishikesh',
    location: 'Rishikesh, Uttarakhand',
    type: 'backpacking',
    startDate: '2026-02-10',
    endDate: '2026-02-13',
    description: 'A solo trip to reset. Yoga, rafting, cafe-hopping, and sitting by the Ganges.',
    coverColor: 'linear-gradient(135deg, #6b8cae, #4a6b8a)',
    budget: [
      { id: 'b9', label: 'Hostel (3 nights)', amount: 1800, category: 'stay' },
      { id: 'b10', label: 'Rafting', amount: 1200, category: 'activity' },
      { id: 'b11', label: 'Food', amount: 2000, category: 'food' },
      { id: 'b12', label: 'Bus ticket', amount: 800, category: 'transport' },
    ],
    entryCount: 3,
    photoCount: 0,
    createdAt: '2026-02-09T14:00:00.000Z',
    updatedAt: now.toISOString(),
  };

  const entries3 = [
    {
      id: 'entry-r1',
      tripId: 'trip-rishikesh-solo',
      title: 'The Ganges at Dawn',
      content: `I woke up at 5:30am and walked down to Triveni Ghat. The Ganges was still — like glass reflecting the first light. A few sadhus were already there, performing morning rituals.\n\nI sat on the steps and just breathed. No phone. No music. Just the sound of the river and temple bells in the distance. This is why I came here.\n\nI've been running on empty for months — work pressure, screen fatigue, decision overload. Sitting by this river, I felt something unclench inside me.\n\nHad breakfast at a small shop — aloo paratha and chai for ₹40. Then walked across Laxman Jhula. The bridge swayed enough to make my palms sweat.`,
      date: '2026-02-10',
      mood: '😌',
      location: 'Triveni Ghat, Rishikesh',
      weather: 'Foggy morning, 14°C',
      tags: ['solo', 'morning', 'ganges', 'reflection'],
      createdAt: '2026-02-10T08:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-r2',
      tripId: 'trip-rishikesh-solo',
      title: 'White Water Rafting — Grade 3 Rapids',
      content: `Rafting day! Went with a group from my hostel. We did the 16km stretch from Shivpuri to Rishikesh — Grade 2 and 3 rapids.\n\nThe first rapid hit us hard. I fell off the raft into freezing cold water. Came up gasping and laughing. The guide pulled me back in. "First blood!" he shouted.\n\nBy the end, we were all soaked, bruised, and grinning like idiots. There's something about controlled danger that makes you feel alive.\n\nEvening: Attended the Ganga Aarti at Parmarth Niketan. Hundreds of people, fire, chanting, flowers floating on the river. Goosebumps.`,
      date: '2026-02-11',
      mood: '🤩',
      location: 'Shivpuri, Rishikesh',
      weather: 'Sunny, 20°C',
      tags: ['rafting', 'adventure', 'aarti'],
      createdAt: '2026-02-11T17:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-r3',
      tripId: 'trip-rishikesh-solo',
      title: 'Café Hopping & Going Home',
      content: `Last day. Spent it café-hopping in Tapovan. Started at Little Buddha Café — banana pancakes and a view of the Ganges. Then moved to The 60's Café for their famous hummus plate.\n\nI journaled for 2 hours straight. Wrote down everything I want to change when I get back — sleep schedule, screen time limits, weekend trips at least once a month.\n\nSolo travel is weird. You're lonely sometimes, yes. But you also discover that you're actually decent company for yourself. I had conversations with 4 strangers today — an Israeli backpacker, a yoga teacher from Kerala, and a Japanese couple on their honeymoon.\n\nBus back to Delhi at 9pm. Three days felt like a week. Coming back lighter.`,
      date: '2026-02-13',
      mood: '💪',
      location: 'Tapovan, Rishikesh',
      weather: 'Clear, 22°C',
      tags: ['cafe', 'solo', 'reflection', 'journals'],
      createdAt: '2026-02-13T19:00:00.000Z',
      updatedAt: now.toISOString(),
    },
  ];

  // ── Trip 4: Rajasthan Vlog ───────────────────────────────
  const trip4 = {
    id: 'trip-rajasthan-vlog',
    name: 'Rajasthan Heritage Circuit',
    location: 'Jaipur, Rajasthan',
    type: 'vlog',
    startDate: '2026-03-05',
    endDate: '2026-03-10',
    description: 'Filming a travel vlog covering Jaipur, Jodhpur, and Udaipur — the golden triangle of Rajasthan.',
    coverColor: 'linear-gradient(135deg, #c05e3c, #8b3a62)',
    budget: [
      { id: 'b13', label: 'Trains (3 legs)', amount: 2400, category: 'transport' },
      { id: 'b14', label: 'Hotels', amount: 7500, category: 'stay' },
      { id: 'b15', label: 'Monument tickets', amount: 1800, category: 'activity' },
      { id: 'b16', label: 'Food & chai', amount: 3200, category: 'food' },
      { id: 'b17', label: 'Auto rickshaws', amount: 1500, category: 'transport' },
    ],
    entryCount: 2,
    photoCount: 0,
    createdAt: '2026-03-04T12:00:00.000Z',
    updatedAt: now.toISOString(),
  };

  const entries4 = [
    {
      id: 'entry-j1',
      tripId: 'trip-rajasthan-vlog',
      title: 'Jaipur — The Pink City Lives Up to Its Name',
      content: `Arrived in Jaipur by Shatabdi Express. The city IS pink — not metaphorically, literally. Every building in the old city is painted terracotta pink. It's surreal.\n\nHawa Mahal at sunrise was the first shot for the vlog. Got there at 6am — almost no tourists, perfect golden light hitting the 953 windows. Got 3 minutes of A-roll that I'm really happy with.\n\nSpent the afternoon at Amber Fort. The scale is insane. The mirror palace (Sheesh Mahal) alone is worth the trip — thousands of tiny mirrors reflecting candlelight. Shot some B-roll with the GoPro.\n\nEvening: Street food walk in Johari Bazaar. Pyaaz kachori, lassi, and dal baati churma. My stomach said stop, my heart said more.`,
      date: '2026-03-05',
      mood: '🤩',
      location: 'Jaipur',
      weather: 'Hot, 34°C',
      tags: ['jaipur', 'vlog', 'heritage', 'food'],
      createdAt: '2026-03-05T20:00:00.000Z',
      updatedAt: now.toISOString(),
    },
    {
      id: 'entry-j2',
      tripId: 'trip-rajasthan-vlog',
      title: 'Udaipur — City of Lakes',
      content: `Udaipur is the most romantic city I've visited in India. The City Palace sits right on Lake Pichola, and the whole thing reflects in the water during sunset. It's almost too beautiful.\n\nTook a boat ride to Jag Mandir island. Got a drone shot (legally!) of the lake from up high — the contrast between the white palace and the blue water is going to be the thumbnail for sure.\n\nWalked through the narrow streets of the old town. Every corner has a rooftop café with a lake view. Had masala chai at one and edited yesterday's footage.\n\nThis trip is teaching me that Rajasthan is wildly underrated for content. The colors, the architecture, the food — it's a visual feast. Already planning a Jodhpur + Jaisalmer sequel.`,
      date: '2026-03-09',
      mood: '🤯',
      location: 'Udaipur',
      weather: 'Warm, 30°C',
      tags: ['udaipur', 'vlog', 'lake', 'drone', 'palace'],
      createdAt: '2026-03-09T19:00:00.000Z',
      updatedAt: now.toISOString(),
    },
  ];

  // ── Write everything to DB ───────────────────────────────
  await db.transaction('rw', db.trips, db.entries, async () => {
    await db.trips.bulkPut([trip1, trip2, trip3, trip4]);
    await db.entries.bulkPut([...entries1, ...entries2, ...entries3, ...entries4]);
  });

  localStorage.setItem(SEED_KEY, '1');
  console.log('🌱 WanderLog seeded with demo trips!');
}
