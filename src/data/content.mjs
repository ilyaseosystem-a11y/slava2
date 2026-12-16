// Problems slider — copy supplied in the brief. `photo` = index of a real company photo; `art` = blueprint plate.
export const problems = [
  { h: 'Refrigerator Not Cooling?', p: "Your refrigerator is running, but your food isn't staying cold. We can help diagnose the problem.", photo: 9, pos: '50% 30%', alt: 'TERMOCOOL technician checking food compartments inside a stainless steel refrigerator', tag: 'Refrigeration' },
  { h: 'Freezer Not Freezing Properly?', p: 'Food is thawing or ice is building up inside your freezer.', photo: 0, pos: '55% 20%', alt: 'Technician working at an open refrigerator and freezer in a home kitchen', tag: 'Freezers' },
  { h: 'Refrigerator Ice Maker Not Working?', p: 'No ice, slow ice production, or problems with your ice dispenser?', photo: 5, pos: '50% 35%', alt: 'Technician testing the ice dispenser panel of a refrigerator with a multimeter', tag: 'Ice makers' },
  { h: 'Refrigerator Making Strange Noises?', p: 'Buzzing, clicking, rattling, or unusual sounds coming from your refrigerator?', photo: 1, pos: '45% 30%', alt: 'Technician with a multimeter kneeling beside an open refrigerator', tag: 'Refrigeration' },
  { h: 'Dishwasher Not Draining?', p: 'Standing water, leaks, or dishes coming out dirty?', art: 'dishwasher', tag: 'Dishwashers' },
  { h: 'Oven Not Heating Properly?', p: "Your oven won't heat up, heats unevenly, or cannot maintain the correct temperature?", art: 'oven', tag: 'Ovens & ranges' },
  { h: "Washing Machine Won't Drain or Spin?", p: 'Your washer leaves clothes soaking wet or stops during the cycle?', photo: 2, pos: '30% 40%', alt: 'Technician smiling beside a front-load washer and dryer while testing with a multimeter', tag: 'Laundry' },
  { h: 'Dryer Not Heating?', p: 'Your dryer runs, but your clothes are still wet after a full cycle?', art: 'dryer', tag: 'Laundry' },
  { h: 'Wine Cooler Not Maintaining Temperature?', p: 'Your wine refrigerator is too warm, too cold, or experiencing temperature fluctuations?', art: 'wine', tag: 'Wine storage' },
  { h: 'Built-In Coffee Machine Not Working?', p: "Your coffee machine won't brew, leaks water, or displays an error?", art: 'coffee', tag: 'Coffee systems' }
];

export const services = [
  { id: 'fridge', t: 'Refrigerator & Freezer Repair', d: 'Built-in, French-door, side-by-side and freezer units — cooling, defrost, ice and electrical faults.', photo: 8, pos: '50% 35%', alt: 'Technician beside an open stainless steel refrigerator', size: 'lg', slug: 'refrigerator-repair' },
  { id: 'oven', t: 'Oven, Range & Cooktop Repair', d: 'Heating, ignition and temperature control for wall ovens, ranges and cooktops.', art: 'oven', size: 'tall', slug: 'oven-repair' },
  { id: 'dish', t: 'Dishwasher Repair', d: 'Drainage, leaks, cleaning performance and error codes.', art: 'dishwasher', slug: 'dishwasher-repair' },
  { id: 'laundry', t: 'Washer & Dryer Repair', d: "Washers that won't drain or spin and dryers that won't heat.", photo: 2, pos: '30% 40%', alt: 'Technician testing a washer and dryer stack with a multimeter', size: 'tall' },
  { id: 'wine', t: 'Wine Cooler Repair', d: 'Temperature stability for built-in and freestanding wine storage.', art: 'wine', size: 'wide', slug: 'wine-cooler-repair' },
  { id: 'ice', t: 'Ice Maker Repair', d: 'Built-in, undercounter and refrigerator ice makers and dispensers.', photo: 5, pos: '50% 35%', alt: 'Technician diagnosing a refrigerator ice dispenser panel', size: 'wide' },
  { id: 'micro', t: 'Built-In Microwave Repair', d: 'Drawer and built-in microwaves that stop heating or lose power.', art: 'microwave' },
  { id: 'coffee', t: 'Built-In Coffee Machine Repair', d: 'Brewing, leaking and error-code issues on built-in coffee systems.', art: 'coffee', size: 'wide' }
];

export const whyUs = [
  { n: '10', t: 'Years of Marine Engineering Experience', d: 'Real engineering experience working aboard ships.', big: true },
  { t: 'Luxury Appliance Expertise', d: 'Experience with sophisticated premium appliance systems.' },
  { t: 'Same-Day Appointments Available', d: 'Convenient scheduling when availability allows.' },
  { t: 'Free Diagnostic with Approved Repair', d: 'The diagnostic fee is waived when you approve the repair.' },
  { t: 'Residential & Yacht Services', d: 'Technical appliance repair for homes, businesses, and luxury yachts.' },
  { t: 'Professional Approach', d: 'Personal attention and a technically informed approach to every service call.' }
];

export const steps = [
  { n: '01', t: 'Contact Us', d: 'Call or submit a service request.' },
  { n: '02', t: 'Schedule a Visit', d: 'Arrange a convenient appointment with the technician.' },
  { n: '03', t: 'Diagnose the Problem', d: 'The technician inspects the appliance and identifies the issue.' },
  { n: '04', t: 'Approve & Complete the Repair', d: 'Once you approve the repair, the diagnostic fee is waived and the repair proceeds.' }
];

export const yachtServices = ['Yacht Refrigerators & Freezers','Marine Ice Makers','Wine Coolers','Ovens & Cooktops','Dishwashers','Washers & Dryers'];

export const gallery = [
  { i: 4, alt: 'TERMOCOOL technician kneeling at an open refrigerator with a multimeter and tool bag', pos: '50% 30%' },
  { i: 5, alt: 'Technician testing a refrigerator dispenser panel with a multimeter', pos: '50% 35%' },
  { i: 2, alt: 'Technician smiling beside a washer and dryer, testing with a multimeter', pos: '35% 40%' },
  { i: 3, alt: 'Technician measuring wiring at a wall-mounted control panel', pos: '55% 40%' },
  { i: 0, alt: 'Technician at work inside a refrigerator with a cordless drill and tool bag on the floor', pos: '50% 30%' },
  { i: 7, alt: 'Close-up of a technician testing a wall control with a yellow multimeter', pos: '50% 40%' },
  { i: 8, alt: 'Technician smiling at a stainless steel refrigerator with a multimeter in hand', pos: '50% 30%' },
  { i: 9, alt: 'Technician reaching into a refrigerator drawer during a service call', pos: '55% 30%' },
  { i: 1, alt: 'Technician diagnosing a refrigerator with a multimeter and wires on the floor', pos: '45% 30%' },
  { i: 6, alt: 'Technician kneeling beside a refrigerator with tools and a multimeter', pos: '50% 30%' }
];

export const areas = [
  { county: 'Miami-Dade County', cities: ['Miami','Miami Beach','Coral Gables','Aventura','Sunny Isles Beach','Bal Harbour','Key Biscayne','Doral'] },
  { county: 'Broward County', cities: ['Hallandale Beach','Hollywood','Fort Lauderdale','Pembroke Pines','Weston','Pompano Beach','Coral Springs'] },
  { county: 'Palm Beach County', cities: ['Boca Raton','Delray Beach','West Palm Beach','Palm Beach','Jupiter'] }
];

export const faqs = [
  { q: 'What appliance brands do you repair?', a: 'We repair luxury brands such as Sub-Zero, Wolf, Miele, Thermador, Viking, Gaggenau, Monogram, JennAir, Liebherr and many more, as well as everyday brands including GE, Whirlpool, LG, Samsung, Frigidaire, KitchenAid and Bosch. See the full lists in the <a href="#brands">brand directory</a>.', plain: 'We repair luxury brands such as Sub-Zero, Wolf, Miele, Thermador, Viking, Gaggenau, Monogram, JennAir, Liebherr and many more, as well as everyday brands including GE, Whirlpool, LG, Samsung, Frigidaire, KitchenAid and Bosch.' },
  { q: 'Do you repair Sub-Zero refrigerators?', a: 'Yes. Sub-Zero is one of the luxury brands we service, including refrigerators, freezers, wine coolers and ice makers.' },
  { q: 'Do you provide same-day appliance repair?', a: 'Same-day appointments may be available, depending on the technician’s schedule. Call (305) 954-9925 or send a service request and we will confirm the earliest time we can visit.' },
  { q: 'How does the diagnostic fee work?', a: 'During the visit, the technician inspects your appliance and identifies the problem. The diagnostic service carries a fee, and that fee is waived when you approve the repair.' },
  { q: 'Is the diagnostic fee waived if I approve the repair?', a: 'Yes. When you approve the repair, the diagnostic fee is waived. This can also be combined with our 10% OFF offer on your first appliance repair.' },
  { q: 'Do you service luxury yachts?', a: 'Yes. We repair appliances aboard private yachts and luxury vessels throughout South Florida. The work is performed personally by an experienced technician with a marine engineering background.' },
  { q: 'What areas of South Florida do you cover?', a: 'We serve Miami-Dade County, Broward County and Palm Beach County. We do not currently offer service outside these three counties.' },
  { q: 'Do you repair both luxury and standard household appliances?', a: 'Yes. We work on premium built-in appliances and on everyday household brands alike.' },
  { q: 'Can I pay online?', a: 'Yes, online payment is accepted.' },
  { q: 'Do you work with commercial clients and property managers?', a: 'Yes. We work with property managers, condominiums, commercial clients and business facilities, in addition to private residences.' }
];

export const offers = ['10% OFF Your First Appliance Repair!', 'FREE DIAGNOSTIC WITH APPROVED REPAIR', 'SAME-DAY SERVICE AVAILABLE'];
