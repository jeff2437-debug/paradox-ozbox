export const REASONING = [
/* =============================== FALSIFIABILITY =============================== */
{
  slug: 'falsifiability', category: 'Evidence and reasoning', icon: '🦢', short: 'Falsifiability',
  title: 'Falsifiability: why a thousand white swans prove nothing',
  metaTitle: 'Falsifiability Explained — Black Swans, Popper and Claims You Can Test',
  description: 'No number of white swans proves all swans are white, but one black swan proves they aren\'t. Spot swans, sort testable claims from untestable ones, and see why "what would prove me wrong?" is the key question.',
  tagline: 'A thousand confirmations prove nothing. One counterexample proves a lot.',
  teaser: 'A thousand white swans can\'t prove a rule. One black swan sinks it. Try it.',
  puzzle: `<p>For centuries, Europeans used <b>"all swans are white"</b> as an example of something certainly true. Every swan anyone had ever seen was white, and there were millions of them.</p>
<p>Then in 1697 the Dutch explorer Willem de Vlamingh sailed up what's now the Swan River in Perth and saw black swans. One sighting undid every white swan ever seen.</p>
<p>So here's the puzzle: if millions of examples couldn't prove the rule, what could? And if no amount of agreeing evidence can prove a general claim, how does science ever know anything?</p>`,
  lab: `<div data-sim="falsifiability">
<section class="card lab google-auto-ads-ignore" data-swans>
<h2>🦢 Test "all swans are white"</h2>
<div class="controls"><label>Where are you looking? <select name="place"><option value="eu">A European lake, 1690s</option><option value="new">A lake no one has checked yet</option><option value="wa">The Swan River, Perth, 1697</option></select></label></div>
<div class="lake" data-lake aria-label="Swans you have spotted"></div>
<div class="row"><button type="button" class="btn" data-spot="1">Spot a swan</button><button type="button" class="btn alt" data-spot="100">Spot 100 swans</button><button type="button" class="btn alt" data-clear>Start again</button></div>
<div class="stats" data-stats></div>
<p class="msg verdict" data-claim aria-live="polite"></p>
<p class="hint">Every white swan leaves the claim standing but unproven. Try the lake no one has checked yet and keep going: you can't know in advance whether a black swan is there.</p>
</section>
<section class="card lab google-auto-ads-ignore" data-sorter>
<h2>🔍 Testable or not?</h2>
<p>For each claim, ask: <em>could any possible observation show it's wrong?</em></p>
<ol class="claims" data-claims></ol>
<div class="stats" data-score></div>
<div class="row"><button type="button" class="btn alt" data-again>Try again</button></div>
</section>
</div>`,
  explain: `<h2>Why one "no" outweighs a million "yes"es</h2>
<p>A general claim like "all swans are white" covers every swan, everywhere, past and future. You can never check them all, so each white swan only shows the claim <em>hasn't failed yet</em>. But a single black swan is enough to show it's false. Proving and disproving are lopsided.</p>
<p>The Scottish philosopher David Hume pointed out the first half of this in the 1700s, and it's called the <b>problem of induction</b>: no pile of past observations can logically guarantee the next one. The sun has risen every day so far, but that alone doesn't prove it will rise tomorrow.</p>
<h2>Popper's answer: falsifiability</h2>
<p>In the 1930s the Austrian-British philosopher Karl Popper turned the problem around. Science, he argued, doesn't prove theories true. It proposes bold ideas and then tries hard to knock them down. A theory earns our trust by surviving tests that could have sunk it.</p>
<p>That only works if a theory <em>could</em> be sunk. So Popper's test for a scientific claim is that it must be <b>falsifiable</b>: there has to be some possible observation that would show it's wrong.</p>
<p>His favourite example was Einstein's general relativity. It predicted that starlight passing the Sun would bend by a specific amount, about twice what Newton's theory gave. That could have been checked and found wrong. In 1919 Arthur Eddington's expedition photographed stars during a solar eclipse, and the light bent by roughly the amount Einstein predicted. The theory had stuck its neck out and survived.</p>
<h2>Claims that can't lose</h2>
<p>Compare a claim built so that nothing can ever count against it:</p>
<ul>
<li><b>"There's a dragon in my garage."</b> Can we see it? No, it's invisible. Hear it? No, it's silent. Spread flour to catch its footprints? No, it floats. Point a heat camera at its fire? No, its fire is cold. Every test is explained away in advance.</li>
<li><b>"My lucky socks help my team win, unless the other side has more luck."</b> A win proves the socks work. A loss proves the other side was luckier. No result could ever count against it.</li>
</ul>
<p>The astronomer Carl Sagan used the invisible dragon to make the point: a claim that rules nothing out tells us nothing. It isn't shown to be false; it just isn't saying anything about the world that we could check.</p>
<h2>Falsifiable doesn't mean false</h2>
<ul>
<li><b>Falsifiable claims can be true.</b> "Water boils at a lower temperature at the top of a mountain" could be shown wrong with a thermometer. It never has been, because it's true.</li>
<li><b>Unfalsifiable claims aren't necessarily false.</b> They're just outside what evidence can settle. "Everything happens for a reason" might be a comfort, but no experiment can test it.</li>
<li><b>Some claims are testable only in bulk.</b> "This coin is fair" can't be disproved by one flip, since any single flip is possible. But 1,000 flips with 700 heads would count heavily against it. Most real science works like this, with probabilities rather than a single black swan.</li>
</ul>
<h2>When rescuing a theory is fine</h2>
<p>Real scientists don't drop a theory at the first odd result, and sometimes they're right not to. In the 1840s the planet Uranus wasn't following the path Newton's laws predicted. Instead of abandoning Newton, the French mathematician Urbain Le Verrier proposed an unseen planet tugging on it, and worked out where it should be. In 1846 Johann Galle pointed a telescope there and found Neptune.</p>
<p>The difference from the invisible dragon is that this rescue made a <b>new, risky prediction</b> that could have failed. A rescue that only explains away the awkward result, and predicts nothing new, is a sign the claim has stopped being testable.</p>
<h2>The question to ask of any claim</h2>
<p>When you hear a confident claim, including one of your own, ask: <em>what would change my mind?</em> If there's a clear answer, the claim can be tested, and you can go and look. If the honest answer is "nothing could", then whatever else the claim is, it isn't a claim that evidence can support.</p>`,
  faq: [
    ['What does falsifiable mean?', 'A claim is falsifiable if some possible observation could show it to be false. "All swans are white" is falsifiable, because a single black swan would disprove it. It doesn\'t mean the claim is false, only that it could be tested.'],
    ['Who came up with falsifiability?', 'The philosopher Karl Popper, mainly in his 1934 book <em>Logik der Forschung</em>, later published in English as <em>The Logic of Scientific Discovery</em> (1959). He proposed it as the line between scientific claims and claims that can\'t be tested.'],
    ['What is an example of an unfalsifiable claim?', 'Carl Sagan\'s "invisible dragon in my garage" is the classic one: every possible test is explained away in advance (it\'s invisible, silent, floats and has cold fire), so no observation could ever count against it.'],
    ['Why are black swans linked to falsifiability?', '"All swans are white" was a standard European example of a certain truth until Willem de Vlamingh saw black swans in Western Australia in 1697. It shows that many confirming observations can\'t prove a general rule, while one counterexample can disprove it.'],
    ['Is falsifiability the only test of good science?', 'No. Philosophers have pointed out limits: one failed test may mean a faulty instrument rather than a wrong theory, and many scientific claims are about probabilities, so they\'re tested statistically. But "what result would prove this wrong?" remains one of the most useful questions in science.'],
  ],
  related: ['wason-2-4-6-task', 'gamblers-fallacy', 'false-positive-paradox'],
},

/* =============================== WASON 2-4-6 =============================== */
{
  slug: 'wason-2-4-6-task', category: 'Evidence and reasoning', icon: '🔢', short: 'Wason\'s 2-4-6 task',
  title: 'The 2-4-6 task: can you find the hidden rule?',
  metaTitle: 'Wason 2-4-6 Task — Guess the Hidden Rule (Interactive Test)',
  description: 'The numbers 2, 4, 6 follow a secret rule. Test your own triples to find it. Most people get it wrong, and the reason shows why trying to prove yourself wrong beats proving yourself right.',
  tagline: 'Three numbers, one hidden rule, and a trap almost everyone walks into.',
  teaser: '2, 4, 6 fits a secret rule. Test your own numbers and see if you can find it.',
  puzzle: `<p>The numbers <b>2, 4, 6</b> follow a rule that we're keeping secret. Your job is to work out the rule.</p>
<p>You can test any three numbers you like, and we'll tell you whether they fit. Test as many as you want. When you're confident, say what you think the rule is.</p>
<p>It sounds easy. In the original experiment, most people announced the wrong rule, and they were usually very sure of it.</p>`,
  lab: `<div data-sim="wason-2-4-6-task">
<section class="card lab google-auto-ads-ignore">
<h2>🔢 Find the hidden rule</h2>
<p class="msg" data-intro><b>2, 4, 6</b> fits the rule. Try your own three numbers.</p>
<form class="triple" data-form>
<input type="text" inputmode="decimal" name="a" aria-label="First number" autocomplete="off">
<input type="text" inputmode="decimal" name="b" aria-label="Second number" autocomplete="off">
<input type="text" inputmode="decimal" name="c" aria-label="Third number" autocomplete="off">
<button type="submit" class="btn">Test</button>
</form>
<p class="msg" data-msg aria-live="polite"></p>
<div class="stats" data-stats></div>
<div class="tablewrap"><table><thead><tr><th>Your numbers</th><th>Fits the rule?</th><th data-tellhead hidden>Could tell your guess apart?</th></tr></thead><tbody data-log><tr><td>2, 4, 6</td><td class="yes">✔ Yes</td><td data-tell hidden></td></tr></tbody></table></div>
<h3>I think I know the rule</h3>
<div class="row" data-guesses></div>
<p class="msg" data-verdict aria-live="polite"></p>
<div class="row"><button type="button" class="btn alt" data-new>Play again with a new hidden rule</button></div>
<p class="hint">Numbers can be whole numbers, decimals or negative. The first game always uses the rule from the original 1960 experiment.</p>
</section>
</div>`,
  explain: `<h2>The answer (first game)</h2>
<p>The rule was simply <b>any three numbers that go up</b>. 1, 2, 3 fits. So does 5, 50, 500.</p>
<p>Most people guess "numbers going up by 2", then test 8, 10, 12 and 20, 22, 24. Every answer comes back "yes", so they feel more and more sure. But every one of those tests fits <em>both</em> their guess and the real rule. None of them could ever have shown the guess was wrong.</p>
<p>The test that helps is one you expect to <b>fail</b>, such as 1, 2, 3 or 3, 2, 1. If 1, 2, 3 gets a "yes", your "up by 2" idea is dead and you've learned something real.</p>
<h2>Confirmation bias</h2>
<p>The British psychologist Peter Wason designed the task in 1960. Only about one in five of his participants announced the correct rule at their first attempt. Most only tested examples that fitted what they already believed, a habit now called <b>confirmation bias</b>.</p>
<p>It's not quite that people are foolish. Testing examples that fit your idea is often a sensible shortcut, and it works well when the real rule is narrower than your guess. The trap is when the real rule is <em>broader</em>: then confirming tests keep saying yes forever, and you never find out.</p>
<h2>Why "no" is worth more than "yes"</h2>
<p>The philosopher Karl Popper argued that no number of confirming examples can prove a general rule, but a single counterexample can disprove it. That's why the useful 2-4-6 tests are the ones that could prove your guess wrong. Popper built a whole idea of science on this, called <a href="/falsifiability/">falsifiability</a>: a good claim is one that some possible result could show to be false.</p>
<h2>How to beat the 2-4-6 trap</h2>
<ul>
<li><b>Test the boundaries.</b> Try numbers going down, equal numbers, negatives and decimals.</li>
<li><b>Aim for a "no".</b> Each test should be one where your guess predicts a different answer from at least one other possible rule.</li>
<li><b>Hold several ideas at once.</b> Before you test, write down two or three rules that would all fit what you've seen so far, then pick a test that splits them.</li>
</ul>`,
  faq: [
    ['What is the answer to the Wason 2-4-6 task?', 'In Peter Wason\'s original 1960 experiment, the hidden rule was any three numbers in increasing order. Most people guess a narrower rule such as "going up by 2" and only test examples that fit it.'],
    ['What does the 2-4-6 task show?', 'It shows confirmation bias: people tend to test ideas with examples that would confirm them, rather than examples that could prove them wrong. When the real rule is broader than the guess, confirming tests can never reveal the mistake.'],
    ['What is falsifiability?', 'A claim is falsifiable if some possible observation could show it to be false. Philosopher Karl Popper argued this is what separates scientific claims from claims that can\'t be tested.'],
    ['Is it wrong to test examples that fit your idea?', 'Not always. It\'s a reasonable strategy when the true rule may be narrower than your guess. The problem is relying on it alone: you also need tests that your idea predicts will fail.'],
  ],
  related: ['falsifiability', 'gamblers-fallacy', 'regression-to-the-mean'],
},
/* =============================== PRISONER'S DILEMMA =============================== */
{
  slug: 'prisoners-dilemma', category: 'Evidence and reasoning', icon: '🤝', short: 'Prisoner\'s dilemma',
  title: 'The prisoner\'s dilemma: why two sensible choices make a bad result',
  metaTitle: 'Prisoner\'s Dilemma Simulator — Play It and Run a Tournament',
  description: 'Play the prisoner\'s dilemma against six strategies, then run a tournament. Change the number of rounds and the rate of mistakes to see when cooperation wins.',
  tagline: 'Each of you makes the best choice, and you both end up worse off.',
  teaser: 'Cooperate or defect? Play ten rounds, then see which strategy wins a tournament.',
  puzzle: `<p>You and a partner are arrested and questioned in separate rooms. If you both stay silent, you each get 1 year in prison. If you both confess, you each get 3 years. If only one of you confesses, that person walks free and the other gets 5 years.</p>
<p>Whatever your partner does, you do better by confessing: free instead of 1 year, or 3 years instead of 5. Your partner reasons the same way. So two people each make the sensible choice, and <b>both get 3 years when they could have had 1</b>.</p>`,
  lab: `<section class="card lab google-auto-ads-ignore" data-play>
<h2>🤝 Play ten rounds</h2>
<p>Here you play for points, so more is better. Staying loyal to your partner is called <b>cooperating</b>; betraying them is <b>defecting</b>.</p>
<div class="tablewrap"><table><thead><tr><th></th><th>They cooperate</th><th>They defect</th></tr></thead><tbody><tr><th>You cooperate</th><td>You 3, them 3</td><td>You 0, them 5</td></tr><tr><th>You defect</th><td>You 5, them 0</td><td>You 1, them 1</td></tr></tbody></table></div>
<div class="controls"><label>Your opponent <select name="opp"><option value="mystery">Mystery opponent</option><option value="tft">Tit for Tat</option><option value="tf2t">Tit for Two Tats</option><option value="grim">Grudger</option><option value="coop">Always Cooperate</option><option value="def">Always Defect</option><option value="rand">Random</option></select></label></div>
<div class="row"><button type="button" class="btn" data-move="1">Cooperate</button><button type="button" class="btn alt" data-move="0">Defect</button><button type="button" class="chip" data-new>Start again</button></div>
<p class="msg" data-msg aria-live="polite"></p>
<div class="pdlog" data-log></div>
<div class="stats"><div class="stat s1"><small>Your points</small><b data-you>0</b></div><div class="stat s2"><small>Their points</small><b data-them>0</b></div></div>
</section>
<section class="card lab google-auto-ads-ignore" data-sim="prisoners-dilemma">
<h2>🏆 Run the tournament</h2>
<p>All six strategies play each other, and a copy of themselves. The bars show average points per round, from 0 to 5.</p>
<div class="controls sliders">
<label>Rounds in each game: <b data-roundsv></b><input type="range" name="rounds" min="0" max="7" step="1" value="7"></label>
<label>How often a move goes wrong: <b data-noisev></b><input type="range" name="noise" min="0" max="20" step="1" value="0"></label>
<button type="button" class="btn" data-run>Run again</button>
</div>
<div data-out></div>
<p class="verdict ok" data-msg aria-live="polite"></p>
<h3>Who scored what against whom</h3>
<div class="tablewrap" data-table></div>
<p class="hint">Each result is an average over many repeated tournaments. When a move goes wrong, a player who meant to cooperate defects, or the other way round.</p>
</section>`,
  explain: `<h2>Why defecting wins a single game</h2>
<p>Look down each column of the points table. If they cooperate, defecting gets you 5 instead of 3. If they defect, it gets you 1 instead of 0. Defecting is better in both cases, so game theorists call it the <b>dominant strategy</b>. When both players follow it, they get 1 point each and neither can do better by changing alone. That resting point is a <b>Nash equilibrium</b>.</p>
<p>The paradox is that both would rather be somewhere else. Mutual cooperation pays 3 each, but it isn't stable, because each player is tempted to grab the 5.</p>
<h2>What changes when you meet again</h2>
<p>Set the tournament to 1 round and Always Defect wins easily. Now slide it up to 200. The best scores go to strategies that start out friendly and hit back when crossed.</p>
<p>Tit for Tat never beats an opponent head to head: at best it draws. It does well because it keeps getting 3 points a round from everyone willing to cooperate. Always Defect wins or draws every single match and still finishes last, because almost nobody lets it exploit them for long.</p>
<h2>Axelrod's tournaments</h2>
<p>Around 1980, the political scientist Robert Axelrod invited experts to send in computer programs to play the repeated game. Fourteen entered, along with a program that moved at random, and Tit for Tat, one of the simplest, had the best average score. He published the results and ran it again with 62 entries. <a href="https://public.websites.umich.edu/~axe/research/Evolving.pdf" rel="noopener">Tit for Tat won again</a>. Its author was Anatol Rapoport.</p>
<p>The strategies that did well tended to share four habits:</p>
<ul>
<li><b>Nice:</b> never the first to defect.</li>
<li><b>Ready to hit back:</b> a defection gets an answer.</li>
<li><b>Forgiving:</b> once the other side cooperates again, so do they.</li>
<li><b>Clear:</b> others can work out what they're doing.</li>
</ul>
<h2>Is Tit for Tat the best strategy?</h2>
<p>No, and this simulator shows it. With no mistakes and 200 rounds, Grudger edges ahead of it, mostly because Grudger stops being kind to the Random player. The best strategy depends on who else is playing. A <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4520619" rel="noopener">2015 re-analysis</a> of Axelrod's data reached a similar conclusion: Tit for Tat's success depended on how the tournament was set up and scored.</p>
<p>Mistakes matter too. Set them to 1%. When two Tit for Tat players meet and one slips, they take turns punishing each other. Two Grudgers fall out for good. Tit for Two Tats lets a single slip pass, and usually takes the lead. With lots of mistakes, though, that patience gets exploited, and Always Defect climbs back up.</p>
<h2>Where you'll see it</h2>
<ul>
<li><b>Price wars.</b> Two shops would both earn more with steady prices, but each is tempted to undercut the other.</li>
<li><b>Shared resources.</b> Every fishing boat does better by catching a little more, until there are too few fish for anyone.</li>
<li><b>Traffic.</b> In <a href="/braess-paradox/">Braess's paradox</a>, each driver picks the quickest route and every trip gets slower.</li>
</ul>
<p>The usual ways out change the game rather than the people: meet repeatedly, make agreements that can be enforced, or make reputations count.</p>
<h2>Where it came from</h2>
<p>Merrill Flood and Melvin Dresher devised the game at the RAND Corporation in 1950. The mathematician Albert Tucker added the story about the prisoners, and the name stuck.</p>`,
  faq: [
    ['What is the prisoner\'s dilemma in simple terms?', 'Two people each choose whether to cooperate or defect. Defecting is better for each of them whatever the other does, but if both defect, both end up worse off than if they had both cooperated.'],
    ['What is the best strategy for the prisoner\'s dilemma?', 'In a single game, defecting always scores more. When the game is repeated many times there is no strategy that is best against everyone, but ones that start by cooperating, hit back when crossed and then forgive tend to do well.'],
    ['What is Tit for Tat?', 'A strategy that cooperates in the first round, then copies whatever the other player did in the previous round. It won both of Robert Axelrod\'s computer tournaments around 1980.'],
    ['Why is the prisoner\'s dilemma a paradox?', 'Because two people who each reason correctly about their own interests reach a result that both of them like less than another one that was available.'],
  ],
  related: ['braess-paradox', 'faster-is-slower', 'wason-2-4-6-task'],
},
];
