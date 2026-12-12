const sel = (name, opts, chosen) => `<select name="${name}">${opts.map(([v, t]) => `<option value="${v}"${v === chosen ? ' selected' : ''}>${t}</option>`).join('')}</select>`;

export const PHYSICS = [
/* =============================== ARCHER'S PARADOX =============================== */
{
  slug: 'archers-paradox', category: 'Physics', icon: '🏹', short: 'Archer\'s paradox',
  title: 'The archer\'s paradox: how an arrow aimed off target hits the bullseye',
  metaTitle: 'Archer\'s Paradox Explained — Slow-Motion Arrow Flex Animation',
  description: 'A traditional bow makes you aim the arrow slightly to one side of the target, yet it flies straight to the bullseye. See the arrow flex around the bow in slow motion and why spine matters.',
  tagline: 'The arrow points to one side of the target, yet flies straight into it.',
  teaser: 'The arrow points off to the side, yet hits the middle. Watch it flex in slow motion.',
  puzzle: `<p>On a traditional bow, the arrow rests against the side of the bow's handle. At full draw, the string is lined up with the target, but the arrow itself runs from the string to the <em>side</em> of the handle, so it points slightly <b>off to one side</b>.</p>
<p>By simple geometry, the arrow should miss. Yet a well-matched arrow flies straight to the bullseye. Archers have called this the archer's paradox for over a century.</p>`,
  lab: `<div data-sim="archer">
<section class="card lab google-auto-ads-ignore">
<h2>🏹 Shoot in slow motion</h2>
<div class="controls"><label class="grow">Arrow stiffness (spine): <b data-spinev>Matched to the bow</b><input type="range" name="spine" min="0" max="4" step="1" value="2"></label></div>
<svg class="net" data-scene viewBox="0 0 640 260" role="img" aria-label="Top-down view of a bow, an arrow and a target"></svg>
<div class="row"><button type="button" class="btn" data-shoot>Shoot</button><button type="button" class="btn alt" data-clear>Clear the target</button></div>
<p class="msg" data-msg aria-live="polite"></p>
<p class="hint">Seen from above, for a right-handed archer, with the bend exaggerated and everything slowed down hugely. It's a simplified illustration, not a physics model. Try a matched arrow, then a stiff one and a weak one.</p>
</section>
</div>`,
  explain: `<h2>The answer: the arrow bends around the bow</h2>
<p>An arrow isn't rigid. When the string is released, it shoves the back of the arrow forward with enormous force, and the arrow buckles. It then flexes back and forth like a plucked guitar string as it flies.</p>
<p>A well-matched arrow bends <em>away</em> from the bow handle at just the moment it passes it, snaking around the handle rather than slapping into it. The flexing also swings the arrow's heading back towards the line of the string, so it leaves the bow pointing at the target.</p>
<h2>Why "spine" matters</h2>
<p>Archers call an arrow's stiffness its <b>spine</b>. Each bow needs an arrow of the right spine for its draw weight and the archer's draw length:</p>
<ul>
<li><b>Too stiff:</b> it doesn't bend enough to get around the handle, so it stays pointing where it was aimed and lands to the left (for a right-handed archer).</li>
<li><b>Too weak:</b> it bends too much, over-corrects and lands to the right.</li>
<li><b>Matched:</b> it flexes just enough and flies straight.</li>
</ul>
<p>Getting this right ("tuning" a bow) is a big part of traditional archery. Archers check it with tests like shooting through paper and looking at the tear, or shooting bare shafts without feathers.</p>
<h2>Seen at last</h2>
<p>For centuries archers could only guess what was happening. The flexing was confirmed with high-speed photography in the 1930s, which showed the arrow bending visibly as it left the bow.</p>
<h2>Do modern bows avoid it?</h2>
<p>Partly. Modern target recurves cut the handle away past the centre line ("centre-shot"), so the arrow can point straight at the target. But the arrow still flexes, because a finger release rolls the string off sideways. With a compound bow and a mechanical release, the flexing happens mostly up and down rather than side to side. Every arrow bends; matching the spine is still what makes it fly true.</p>`,
  faq: [
    ['What is the archer\'s paradox?', 'On a traditional bow, the arrow must point slightly to one side of the target because it rests against the bow handle, yet it still flies straight to the target. It works because the arrow flexes around the handle when released.'],
    ['What happens if an arrow is too stiff?', 'For a right-handed archer using fingers, an over-stiff arrow tends to hit to the left, because it doesn\'t flex enough to correct its heading. An under-spined (weak) arrow tends to hit to the right.'],
    ['What is arrow spine?', 'Spine is a measure of an arrow\'s stiffness, usually tested by hanging a standard weight from the middle of the shaft and measuring how far it bends.'],
  ],
  related: ['twin-paradox', 'braess-paradox'],
},

/* =============================== TWIN PARADOX =============================== */
{
  slug: 'twin-paradox', category: 'Physics', icon: '🚀', short: 'Twin paradox',
  title: 'The twin paradox: why the space traveller comes home younger',
  metaTitle: 'Twin Paradox Calculator — How Much Younger Is the Travelling Twin?',
  description: 'One twin flies to a star at near light speed and back; the other stays home. Pick a speed and a destination to see how many years pass for each, and why the traveller ages less.',
  tagline: 'One twin rockets to a star and back. When they return, they\'re younger than the twin who stayed home.',
  teaser: 'Fly to a star at near light speed and come home younger than your twin. Pick a speed.',
  puzzle: `<p>Two 30-year-old twins say goodbye. One boards a spaceship and flies to a nearby star at close to the speed of light, then turns around and comes home. The other stays on Earth.</p>
<p>According to Einstein's special relativity, moving clocks run slow, so the traveller ages less. But from the traveller's point of view, <em>Earth</em> was moving, so shouldn't the Earth twin be younger? They can't both be younger. That's the paradox.</p>`,
  lab: `<div data-sim="twin">
<section class="card lab google-auto-ads-ignore">
<h2>🚀 Plan the trip</h2>
<div class="controls">
<label class="grow">Ship speed: <b data-speedv></b><input type="range" name="speed" min="0" max="8" step="1" value="5"></label>
<label>Destination ${sel('dest', [['4.37', 'Alpha Centauri (4.37 light-years)'], ['8.6', 'Sirius (8.6 light-years)'], ['25', 'Vega (25 light-years)'], ['26000', 'Centre of the Milky Way (about 26,000 light-years)']], '4.37')}</label>
<button type="button" class="btn" data-fly>Fly</button>
</div>
<svg class="net" data-trip viewBox="0 0 640 120" role="img" aria-label="A spaceship flying to a star and back"></svg>
<div class="stats" data-out></div>
<p class="hint">Ignores the time spent speeding up and slowing down, and assumes the twins are 30 when the trip starts.</p>
</section>
</div>`,
  explain: `<h2>Moving clocks run slow</h2>
<p>Special relativity says that a clock moving relative to you ticks more slowly, by a factor called gamma:</p>
<p class="formula">γ = 1 ÷ √(1 − v²/c²)</p>
<p>At everyday speeds gamma is so close to 1 that nobody notices. At 99% of the speed of light it's about 7, so for every year on the ship, about 7 pass on Earth.</p>
<h2>Why the situation isn't symmetrical</h2>
<p>It's true that each twin sees the other's clock running slow while they're moving apart at a steady speed. The difference is that only the travelling twin <b>turns around</b>. To come home, they have to fire the engines, decelerate and accelerate back, changing from one frame of reference to another. The Earth twin never does.</p>
<p>That change of frame is what breaks the symmetry. When the traveller turns around, their sense of "what time is it on Earth right now?" jumps forward dramatically. Add everything up and both twins agree, once they're back together, that the traveller is younger. There's no contradiction; the two journeys through space and time simply aren't the same length.</p>
<h2>It's been measured</h2>
<ul>
<li><b>Atomic clocks on planes.</b> In 1971, Joseph Hafele and Richard Keating flew caesium atomic clocks around the world on commercial flights and compared them with clocks left behind. The differences, measured in billionths of a second, matched relativity's predictions.</li>
<li><b>GPS.</b> Satellite clocks are affected by both their speed (which slows them) and weaker gravity (which speeds them up). The net effect is about 38 microseconds a day, and GPS has to correct for it, or positions would drift by kilometres a day.</li>
<li><b>Muons.</b> These short-lived particles are created high in the atmosphere by cosmic rays. They shouldn't live long enough to reach the ground, but because they move at nearly light speed, their clocks run slow and many of them make it.</li>
</ul>`,
  faq: [
    ['Is the twin paradox real?', 'Yes. The travelling twin really does age less. It isn\'t a contradiction, because the two twins\' journeys aren\'t symmetrical: only the traveller changes direction.'],
    ['How much younger would the travelling twin be?', 'It depends on the speed and distance. A return trip to Alpha Centauri at 99% of light speed takes about 8.8 years on Earth but only about 1.2 years on the ship.'],
    ['Has time dilation been proven?', 'Yes. It has been measured with atomic clocks on aircraft, is corrected for every day in GPS satellites, and explains why cosmic-ray muons reach the ground.'],
  ],
  related: ['archers-paradox', 'zenos-paradox'],
},

/* =============================== BRAESS =============================== */
{
  slug: 'braess-paradox', category: 'Physics', icon: '🚗', short: 'Braess\'s paradox',
  title: 'Braess\'s paradox: when a new road makes traffic worse',
  metaTitle: 'Braess\'s Paradox Simulator — How a New Road Slows Everyone Down',
  description: 'Add a free shortcut to a road network and every driver\'s trip can get slower. Change the traffic level, open the shortcut and see Braess\'s paradox in action.',
  tagline: 'Open a free shortcut, and everyone\'s drive gets slower.',
  teaser: 'Add a free shortcut and every driver gets slower. Open it and see.',
  puzzle: `<p>Drivers travel from Start to End by one of two routes. Each route has one busy road, where the more cars use it the slower it gets, and one wide highway that always takes 45 minutes.</p>
<p>Now the council opens a new shortcut linking the two routes, and it takes no time at all. More options can't make things worse, surely? Yet once drivers start using it, <b>every single trip gets slower</b>.</p>`,
  lab: `<div data-sim="braess">
<section class="card lab google-auto-ads-ignore">
<h2>🚗 Run the morning rush</h2>
<div class="controls">
<label class="grow">Cars on the road: <b data-carsv></b><input type="range" name="cars" min="1000" max="10000" step="500" value="4000"></label>
<label class="check"><input type="checkbox" name="shortcut" checked> Open the shortcut from A to B</label>
</div>
<svg class="net" data-net viewBox="0 0 640 300" role="img" aria-label="Road network with traffic flows"></svg>
<div class="stats" data-out></div>
<p class="verdict warn" data-msg aria-live="polite"></p>
<p class="hint">A busy road takes one minute for every 100 cars using it. Drivers each pick whichever route is fastest for them, given what everyone else is doing. Line thickness shows how many cars use each road.</p>
</section>
</div>`,
  explain: `<h2>What happens with 4,000 cars</h2>
<p><b>Without the shortcut:</b> drivers split evenly. 2,000 take each route, so each busy road takes 20 minutes, and every trip takes 20 + 45 = <b>65 minutes</b>.</p>
<p><b>With the shortcut:</b> any single driver can do better by taking the busy road to A (at most 40 minutes), the free shortcut to B, then the other busy road (at most 40 minutes), never touching a 45-minute highway. So everyone does it. Now all 4,000 cars are on both busy roads, each takes 40 minutes, and every trip takes <b>80 minutes</b>.</p>
<p>Nobody can improve by switching back, either: the highways still take 45 minutes plus a 40-minute busy road, which is worse. Everyone is stuck at 80.</p>
<h2>Selfish choices, worse for everyone</h2>
<p>Each driver makes the best choice for themselves, but their choices slow everyone else down. When everyone acts this way, the result (an <em>equilibrium</em>) can be worse for all of them than if the option didn't exist. Game theorists call the gap between this and the best possible outcome the "price of anarchy". It's closely related to the prisoner's dilemma.</p>
<p>The paradox appears only in a middle range of traffic. Move the slider: with light traffic the shortcut helps, and with very heavy traffic it makes no difference.</p>
<h2>In the real world</h2>
<p>German mathematician Dietrich Braess described the effect in 1968. Cities have reported traffic flowing no worse, or even better, after closing major roads, with examples often cited from Stuttgart, New York and Seoul, where a busy elevated highway was demolished and replaced by a stream and park in the 2000s. Real traffic is more complicated than this model, but planners now take seriously the idea that a new road doesn't always help.</p>
<p>The same maths turns up in electrical circuits and even in networks of springs, where adding a link can make a weight hang <em>lower</em>.</p>`,
  faq: [
    ['What is Braess\'s paradox?', 'Adding extra capacity to a network, such as a new road, can make everyone\'s travel time worse, because each driver\'s self-interested choice of route creates more congestion for all.'],
    ['Has Braess\'s paradox happened in real life?', 'Several cities have reported that traffic did not get worse, and sometimes improved, after major roads were closed. Seoul\'s removal of an elevated highway in the 2000s is a frequently cited example.'],
    ['Why doesn\'t everyone just go back to the old routes?', 'Because for any individual driver, switching back would be slower, given what everyone else is doing. Only a coordinated change, or closing the shortcut, gets everyone back to the faster outcome.'],
  ],
  related: ['parrondos-paradox', 'simpsons-paradox'],
},
/* =============================== FERMI PARADOX =============================== */
{
  slug: 'fermi-paradox', category: 'Physics', icon: '👽', short: 'Fermi paradox',
  title: 'The Fermi paradox: if aliens are likely, where is everybody?',
  metaTitle: 'Fermi Paradox Explained — Interactive Drake Equation Calculator',
  description: 'Our galaxy has hundreds of billions of stars and billions of years of history, yet we see no sign of anyone else. Try the Drake equation calculator and explore the main answers to the Fermi paradox.',
  tagline: 'Billions of stars, billions of years, and complete silence.',
  teaser: 'Billions of stars and no one calling. Plug your own guesses into the Drake equation.',
  puzzle: `<p>The Milky Way has somewhere between 100 and 400 billion stars. Most of them have planets, and many of those planets orbit where liquid water could exist. The galaxy is also about 13 billion years old, while Earth is only 4.5 billion.</p>
<p>So even if intelligent life is rare, there has been plenty of room and plenty of time for it to appear many times over. A civilisation only slightly ahead of us could have spread across the whole galaxy long before the dinosaurs.</p>
<p>Over lunch in 1950, the physicist Enrico Fermi asked the obvious question: <b>"Where is everybody?"</b> We still don't know.</p>`,
  lab: `<div data-sim="fermi-paradox">
<section class="card lab google-auto-ads-ignore">
<h2>🔭 Drake equation calculator</h2>
<p>In 1961 the astronomer Frank Drake broke the question into seven factors. Multiply them together to estimate how many civilisations in our galaxy might be sending out signals right now. Drag the sliders or type your own numbers.</p>
<div class="row" data-presets><button type="button" class="chip" data-p="opt">Optimistic</button><button type="button" class="chip" data-p="mid">Middle</button><button type="button" class="chip" data-p="pes">Pessimistic</button></div>
<div class="drake" data-factors></div>
<div class="drake-out" data-out aria-live="polite"></div>
<svg class="galaxy" data-galaxy viewBox="0 0 320 320" role="img" aria-label="Our galaxy with the estimated civilisations as dots"></svg>
<p class="hint">Each dot is a civilisation that could be signalling right now (up to 2,000 shown). The yellow dot is us. The first two factors are now fairly well measured. The rest are guesses, and they can swing the answer by billions.</p>
</section>
<section class="card lab google-auto-ads-ignore">
<h2>🚀 How long to fill the galaxy?</h2>
<p>Suppose one civilisation sends out ships that settle a nearby star, wait a while, then send out ships of their own. How long would it take to reach the whole galaxy, about 100,000 light years across?</p>
<div class="controls sliders">
<label class="grow">Ship speed: <b data-vv></b><input type="range" name="v" min="0" max="2" step="0.05" value="1"></label>
<label class="grow">Wait at each new star before moving on: <b data-wv></b><input type="range" name="w" min="0" max="4" step="0.05" value="3"></label>
</div>
<div class="stats" data-spread></div>
<p class="hint">Assumes hops of 10 light years between stars. Even with slow ships and long pauses, the answer is a small fraction of the galaxy's age. That's what makes the silence so strange.</p>
</section>
</div>`,
  explain: `<h2>Why it's a paradox</h2>
<p>Two things seem true at once. First, the numbers look generous: so many stars, so many planets, so much time. Second, we see nothing. No radio signals, no probes, no megastructures, no visitors. If even one civilisation had spread out at a modest speed, it should be everywhere by now. The Fermi paradox is the clash between those two facts.</p>
<h2>The main proposed answers</h2>
<ul>
<li><b>The Great Filter.</b> Some step between dead chemistry and a star-travelling civilisation is extremely hard. It might be behind us (life starting at all, or complex cells), which would make us lucky. Or it might be ahead of us (civilisations tend to destroy themselves), which is a grimmer thought.</li>
<li><b>Rare Earth.</b> Simple life might be common, but complex life needs a long list of lucky conditions: a stable star, a large moon, plate tectonics, a giant planet to sweep up comets, and billions of quiet years. Earth might be very unusual.</li>
<li><b>They're too far apart in time.</b> If civilisations last only a few thousand years (the L in the Drake equation), two of them may rarely exist at the same moment, even in a galaxy that has had many.</li>
<li><b>The zoo hypothesis.</b> Advanced civilisations know we're here but deliberately leave us alone, like a nature reserve, until we're ready.</li>
<li><b>We're not looking properly.</b> We've only searched a tiny fraction of the sky, at a handful of radio frequencies, for a few decades. Other civilisations might use signals we can't detect, or not broadcast at all.</li>
<li><b>Staying home.</b> Expansion may not be inevitable. Civilisations might turn inward, live in simulations, or find interstellar travel not worth the cost.</li>
<li><b>The dark forest.</b> If revealing yourself is dangerous, the sensible strategy is to stay quiet, and everyone else has worked that out too.</li>
<li><b>We're early.</b> Perhaps conditions for life have only recently become common, and we're among the first.</li>
</ul>
<h2>What the Drake equation can and can't tell us</h2>
<p>The Drake equation is a way of organising our ignorance, not a prediction. The first factors (how often stars form, how many have planets) have been measured by telescopes such as Kepler. But nobody knows how often life starts, how often it becomes intelligent, or how long civilisations last. Reasonable guesses for those range over many powers of ten, so the answer can be anything from millions of civilisations to essentially none.</p>
<p>Try the presets above. The difference between "the galaxy is crowded" and "we're alone" comes almost entirely from the factors nobody has measured.</p>`,
  faq: [
    ['What is the Fermi paradox?', 'The puzzle that our galaxy seems old and large enough for intelligent life to have appeared and spread many times, yet we see no evidence of anyone else.'],
    ['What is the Drake equation?', 'A formula proposed by Frank Drake in 1961 that estimates the number of civilisations in our galaxy we could detect, by multiplying the star formation rate, the fraction of stars with planets, habitable planets per system, and the chances of life, intelligence and communication, by how long civilisations last.'],
    ['What is the Great Filter?', 'The idea that at least one step on the path from lifeless planet to galaxy-spanning civilisation is extremely unlikely. If the hard step is behind us, we are rare. If it is ahead, civilisations like ours may not last.'],
    ['Has SETI found anything?', 'No confirmed signal has ever been found. The famous 1977 "Wow!" signal was never repeated, and searches so far have covered only a tiny part of the sky and the radio spectrum.'],
  ],
  related: ['birthday-paradox', 'inspection-paradox', 'twin-paradox'],
},
];
