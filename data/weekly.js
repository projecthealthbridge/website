/* The Weekly archive: MythBusters and the weekly quiz. Add the newest entry to the
   list. Every field is written by you; the page shows whatever is here, newest first.

   A finished entry looks like this (remove the // and fill it in):

   {
     date: '2026-11-11',                         // the day it was posted, year-month-day
     title: 'MythBuster: ...',
     author: 'Anirudh Shukla',                   // who wrote it (any name in data/members.js)
     topic: 'Neurology',                         // Neurology, Cardiology or Psychology (used by the topic filter)
     claim: 'The myth, as people usually say it.',
     verdict: 'Myth',                            // Myth, Fact, Partly true or Not proven (shown as a stamp, used by the verdict filter)
     points: [ 'Short point 1.', 'Short point 2.', 'Short point 3.' ],   // 2 or 3 short points (or use explanation: '...' for one paragraph)
     remember: 'The one thing to remember.',
     slides: [ 'assets/weekly/<post>/1.png', 'assets/weekly/<post>/2.png' ],   // the Instagram slides, shown as a swipeable gallery (optional)
     sources: [ { label: 'Author (year). Title.', url: 'https://doi.org/...' }, { label: '...', url: '...' } ],
     quiz: [ { q: 'A question', options: ['A', 'B', 'C', 'D'], answer: 2 } ]   // optional; answer counts from 0
   },
   Slide pictures: in the carousel maker, the MythBuster slides can be saved straight into assets/weekly/<post>/ while
   `npm start` is running (Claude does this), or download them and put them in that folder yourself.
*/
window.HB_WEEKLY = {
  entries: [
    {
      date: '2026-12-30',
      title: 'MythBuster: People are left-brained or right-brained',
      author: 'Anirudh Shukla',
      topic: 'Neurology',
      claim: 'People are left-brained or right-brained.',
      verdict: 'Myth',
      points: [
        'Researchers studied resting brain scans of 1,011 people aged 7 to 29. They found no sign that people have a stronger left or right brain network overall.',
        'In most people, language is handled mostly on the left, and some attention networks lean to the right. That still does not make a person left-brained or right-brained.',
      ],
      remember: 'You are not left-brained or right-brained. You use both sides of your brain.',
      slides: ['assets/weekly/left-brain/1.jpg', 'assets/weekly/left-brain/2.jpg', 'assets/weekly/left-brain/3.jpg', 'assets/weekly/left-brain/4.jpg', 'assets/weekly/left-brain/5.jpg', 'assets/weekly/left-brain/6.jpg', 'assets/weekly/left-brain/7.jpg', 'assets/weekly/left-brain/8.jpg'],
      sources: [
        { label: 'Nielsen JA et al., PLOS ONE (2013). An evaluation of the left-brain vs. right-brain hypothesis with resting state functional connectivity magnetic resonance imaging.', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0071275' },
        { label: 'University of Utah Health (2013). Think you are right-brained or left-brained? Think again.', url: 'https://uofuhealth.utah.edu/newsroom/news/2013/no-evidence-right-brained-vs-left-brained' },
        { label: 'OpenStax, Psychology 2e, section 3.4: The brain and spinal cord.', url: 'https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord' },
      ],
    },
    {
      date: '2026-12-23',
      title: 'MythBuster: Cramming the night before is a good way to learn',
      author: 'Anirudh Shukla',
      topic: 'Psychology',
      claim: 'Cramming the night before is a good way to learn.',
      verdict: 'Partly true',
      points: [
        'In flashcard experiments with university students, spreading study out beat cramming on the last day before the test. Spacing was better for 90% of the people in the study.',
        'After the first session, 72% of people believed cramming had worked better. In one experiment, spaced items scored 65% against 34% for crammed ones.',
      ],
      remember: 'Cramming is better than not studying, but the same hours spread across days work better.',
      slides: ['assets/weekly/cramming/1.jpg', 'assets/weekly/cramming/2.jpg', 'assets/weekly/cramming/3.jpg', 'assets/weekly/cramming/4.jpg', 'assets/weekly/cramming/5.jpg', 'assets/weekly/cramming/6.jpg', 'assets/weekly/cramming/7.jpg', 'assets/weekly/cramming/8.jpg'],
      sources: [
        { label: 'Kornell N, Applied Cognitive Psychology (2009). Optimising learning using flashcards: Spacing is more effective than cramming.', url: 'https://onlinelibrary.wiley.com/doi/10.1002/acp.1537' },
        { label: 'Dunlosky J et al., Psychological Science in the Public Interest (2013). Improving students\' learning with effective learning techniques.', url: 'https://pubmed.ncbi.nlm.nih.gov/26173288/' },
      ],
    },
    {
      date: '2026-12-16',
      title: 'MythBuster: Your brain cleans itself while you sleep',
      author: 'Anirudh Shukla',
      topic: 'Neurology',
      claim: 'Your brain cleans itself while you sleep.',
      verdict: 'Partly true',
      points: [
        'NIH reported a study of five volunteers having brain surgery. Scans showed the fluid flowing into brain tissue through channels around blood vessels.',
        'A 2020 review says the system is much more active in sleep than when awake. It also says most findings come from mice, with little evidence in humans.',
      ],
      remember: 'Sleep may help your brain clear waste, but scientists need more studies in people.',
      slides: ['assets/weekly/brain-sleep/1.jpg', 'assets/weekly/brain-sleep/2.jpg', 'assets/weekly/brain-sleep/3.jpg', 'assets/weekly/brain-sleep/4.jpg', 'assets/weekly/brain-sleep/5.jpg', 'assets/weekly/brain-sleep/6.jpg', 'assets/weekly/brain-sleep/7.jpg', 'assets/weekly/brain-sleep/8.jpg'],
      sources: [
        { label: 'Reynolds S, NIH Research Matters (2024). Brain waste-clearance system shown in people for first time.', url: 'https://www.nih.gov/news-events/nih-research-matters/brain-waste-clearance-system-shown-people-first-time' },
        { label: 'Reddy OC, van der Werf YD, Brain Sciences (2020). The Sleeping Brain: Harnessing the Power of the Glymphatic System through Lifestyle Choices.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7698404/' },
      ],
    },
    {
      date: '2026-12-09',
      title: 'MythBuster: You can make up for lost sleep at the weekend',
      author: 'Anirudh Shukla',
      topic: 'Neurology',
      claim: 'You can make up for lost sleep at the weekend.',
      verdict: 'Partly true',
      points: [
        'Sleeping in does not fully undo a week of short sleep. In a lab study of 36 healthy adults, those who slept in at weekends still got worse at handling blood sugar once short nights came back. Their insulin sensitivity fell by about 9% to 27%.',
        'In 1,877 teens (average age 13.5), those who slept in by up to 2 hours at weekends had fewer anxiety symptoms than those who did not, but sleeping in much longer was linked to more anxiety symptoms. This shows a link, not a cause, and it comes from a conference abstract, not a finished paper.',
        'The American Academy of Sleep Medicine advises 8 to 10 hours a night for ages 13 to 18, and CDC data show only 23% of high school students get enough sleep on a school night.',
      ],
      remember: 'Sleeping in is not a refund, so regular sleep on school nights matters most.',
      slides: ['assets/weekly/weekend-sleep/1.jpg', 'assets/weekly/weekend-sleep/2.jpg', 'assets/weekly/weekend-sleep/3.jpg', 'assets/weekly/weekend-sleep/4.jpg', 'assets/weekly/weekend-sleep/5.jpg', 'assets/weekly/weekend-sleep/6.jpg', 'assets/weekly/weekend-sleep/7.jpg', 'assets/weekly/weekend-sleep/8.jpg'],
      sources: [
        { label: 'Depner CM et al., Current Biology (2019). Ad libitum weekend recovery sleep fails to prevent metabolic dysregulation during a repeating pattern of insufficient sleep and weekend recovery sleep.', url: 'https://pubmed.ncbi.nlm.nih.gov/30827911/' },
        { label: 'American Academy of Sleep Medicine and Sleep Research Society (2025). Study identifies the "sweet spot" for catch-up sleep by teens on weekends.', url: 'https://www.sleepmeeting.org/study-identifies-the-sweet-spot-for-catch-up-sleep-by-teens-on-weekends/' },
      ],
    },
    {
      date: '2026-12-02',
      title: 'MythBuster: Heart attacks and cardiac arrests are the same thing',
      author: 'Anirudh Shukla',
      topic: 'Cardiology',
      claim: 'Heart attacks and cardiac arrests are the same thing.',
      verdict: 'Myth',
      points: [
        'A heart attack happens when blood flow to the heart is blocked, so it is a circulation problem. The heart usually keeps beating.',
        'Sudden cardiac arrest happens when an irregular heartbeat makes the heart suddenly stop beating, so it is an electrical problem.',
        'A heart attack is a common cause of cardiac arrest, but many heart attacks do not cause it right away, and cardiac arrest does not directly cause a heart attack.',
      ],
      remember: 'Heart attack: chest pain or pressure, so call emergency services, even if unsure. Cardiac arrest: the person collapses and has no pulse, so call, start CPR and use an AED if one is available.',
      slides: ['assets/weekly/heart-attack-vs-cardiac-arrest/1.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/2.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/3.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/4.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/5.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/6.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/7.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/8.png', 'assets/weekly/heart-attack-vs-cardiac-arrest/9.png'],
      sources: [
        { label: 'American Heart Association. Heart Attack and Sudden Cardiac Arrest: How Are They Different?', url: 'https://www.heart.org/en/health-topics/heart-attack/about-heart-attacks/heart-attack-or-sudden-cardiac-arrest-how-are-they-different' },
        { label: 'Cleveland Clinic Health Essentials (2026). What’s the difference between sudden cardiac arrest and a heart attack?', url: 'https://health.clevelandclinic.org/whats-the-difference-between-sudden-cardiac-arrest-and-a-heart-attack' },
      ],
    },
    {
      date: '2026-11-25',
      title: 'MythBuster: You can multitask',
      author: 'Anirudh Shukla',
      topic: 'Psychology',
      claim: 'You can multitask.',
      verdict: 'Myth',
      points: [
        'People cannot do two demanding tasks at once. They switch back and forth, and every switch costs time and causes mistakes.',
        'Each switch costs only a few tenths of a second, but the costs add up. Psychologist David Meyer says brief mental blocks from switching can cost as much as 40 percent of productive time.',
        'People almost always take longer and make more errors when they switch between tasks than when they stay on one. Even half a second matters when a driver is on the phone.',
      ],
      remember: 'Do one demanding task at a time. Easy tasks done together, like laundry while talking to a friend, are usually fine.',
      slides: ['assets/weekly/multitasking/1.png', 'assets/weekly/multitasking/2.png', 'assets/weekly/multitasking/3.png', 'assets/weekly/multitasking/4.png', 'assets/weekly/multitasking/5.png', 'assets/weekly/multitasking/6.png', 'assets/weekly/multitasking/7.png', 'assets/weekly/multitasking/8.png'],
      sources: [
        { label: 'American Psychological Association (2006). Multitasking: Switching costs.', url: 'https://www.apa.org/topics/research/multitasking' },
        { label: 'Madore KP, Wagner AD, Cerebrum (2019). Multicosts of Multitasking.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7075496/' },
      ],
    },
    {
      date: '2026-11-18',
      title: 'MythBuster: We only use 10% of our brain',
      author: 'Anirudh Shukla',
      topic: 'Neurology',
      claim: 'We only use 10% of our brain.',
      verdict: 'Myth',
      points: [
        'fMRI scans show that every part of the brain is active during different activities, though not all at once. Thousands of brain scans show activity moving through the whole brain, even when people try to think of nothing.',
        'Even small areas of damage can cause serious problems. During epilepsy surgery, surgeons stimulate the brain to avoid harming key areas. Some spots give no obvious response, but that does not mean they are unused.',
        'It is not clear how the myth started. Many writers trace it to Dale Carnegie’s 1936 book and a loose reading of William James, who never gave a 10% figure.',
      ],
      remember: 'You already use your whole brain. It can learn and adapt, but there is no hidden 90% waiting to be unlocked.',
      slides: ['assets/weekly/10-percent-brain/1.png', 'assets/weekly/10-percent-brain/2.png', 'assets/weekly/10-percent-brain/3.png', 'assets/weekly/10-percent-brain/4.png', 'assets/weekly/10-percent-brain/5.png', 'assets/weekly/10-percent-brain/6.png', 'assets/weekly/10-percent-brain/7.png', 'assets/weekly/10-percent-brain/8.png', 'assets/weekly/10-percent-brain/9.png'],
      sources: [
        { label: 'Avery Hurt, Discover Magazine (2021). The 10-Percent-of-Your-Brain Myth That Just Won’t Die.', url: 'https://www.discovermagazine.com/the-10-percent-of-your-brain-myth-that-just-wont-die-42817' },
        { label: 'Christian Jarrett, The Psychologist, British Psychological Society (2014). Great myths of the brain: We only use 10 per cent (book extract).', url: 'https://www.bps.org.uk/psychologist/great-myths-brain-we-only-use-10-cent' },
      ],
    },
  ],
}
