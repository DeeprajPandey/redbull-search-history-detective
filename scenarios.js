// Search History Detective - Scenario Data
const scenarios = [
  {
    id: 'surprise-party',
    title: 'The Suspicious Sibling',
    searches: [
      { time: '2:34 PM', text: 'how to act natural around someone' },
      { time: '2:41 PM', text: 'party city near me' },
      { time: '2:45 PM', text: 'how many balloons for a living room' },
      { time: '2:52 PM', text: 'spotify birthday playlist' },
      { time: '3:01 PM', text: 'costco cake order online' },
      { time: '3:15 PM', text: 'how to keep a secret from family' },
      { time: '3:23 PM', text: 'what to say when someone almost catches you' },
      { time: '3:38 PM', text: 'banner ideas for 18th birthday' },
      { time: '3:45 PM', text: 'hide amazon order from shared account' },
      { time: '4:02 PM', text: 'best time to set up surprise party' },
    ],
    answers: [
      { key: 'A', text: 'Planning a heist' },
      { key: 'B', text: 'Planning a surprise birthday party' },
      { key: 'C', text: 'Hiding a new pet' },
      { key: 'D', text: 'Secret relationship' },
    ],
    correctAnswer: 'B',
    explanation: 'They were planning a surprise 18th birthday party for someone in their family!',
  },
  {
    id: 'secret-chef',
    title: 'The Midnight Chef',
    searches: [
      { time: '11:02 PM', text: 'is it weird to cook at midnight' },
      { time: '11:08 PM', text: 'easy pasta recipes for beginners' },
      { time: '11:15 PM', text: 'how to boil water without making noise' },
      { time: '11:23 PM', text: 'what does simmer mean' },
      { time: '11:31 PM', text: 'how to know when pasta is done' },
      { time: '11:42 PM', text: 'smoke alarm went off what do I do' },
      { time: '11:48 PM', text: 'how to get burnt smell out of kitchen' },
      { time: '11:55 PM', text: 'is slightly burnt food safe to eat' },
      { time: '12:03 AM', text: 'convincing lies for roommates' },
      { time: '12:15 AM', text: 'air freshener same day delivery' },
    ],
    answers: [
      { key: 'A', text: 'Hiding evidence of a crime' },
      { key: 'B', text: 'Secret late-night cooking experiment gone wrong' },
      { key: 'C', text: 'Covering up a small fire' },
      { key: 'D', text: 'Sleepwalking incident' },
    ],
    correctAnswer: 'B',
    explanation: 'They tried to secretly teach themselves to cook late at night and burned their pasta!',
  },
  {
    id: 'concert-quest',
    title: 'The Desperate Fan',
    searches: [
      { time: '9:15 AM', text: 'red bull moto jam 2026 tickets' },
      { time: '9:18 AM', text: 'why are tickets sold out so fast' },
      { time: '9:24 AM', text: 'red bull moto jam resale tickets' },
      { time: '9:32 AM', text: 'is stubhub legit' },
      { time: '9:45 AM', text: 'how to spot fake concert tickets' },
      { time: '10:01 AM', text: 'red bull moto jam volunteer application' },
      { time: '10:15 AM', text: 'do volunteers get to watch the show' },
      { time: '10:28 AM', text: 'volunteer positions with best view' },
      { time: '10:45 AM', text: 'red bull street style events near me' },
      { time: '11:02 AM', text: 'how to convince parents to let you volunteer' },
    ],
    answers: [
      { key: 'A', text: 'Scalping tickets for profit' },
      { key: 'B', text: 'Writing an article about ticket fraud' },
      { key: 'C', text: 'Desperately trying to attend Moto Jam' },
      { key: 'D', text: 'Planning to protest the event' },
    ],
    correctAnswer: 'C',
    explanation: 'They missed out on tickets and are now trying to volunteer just to see the show!',
  },
  {
    id: 'pet-adoption',
    title: 'The Secret Adopter',
    searches: [
      { time: '4:12 PM', text: 'can cats sense when you are looking at adoption sites' },
      { time: '4:20 PM', text: 'local animal shelter hours' },
      { time: '4:28 PM', text: 'how to tell if a cat likes you' },
      { time: '4:35 PM', text: 'pet deposit apartment California' },
      { time: '4:42 PM', text: 'how to ask landlord about pets' },
      { time: '4:55 PM', text: 'emotional support animal letter online' },
      { time: '5:08 PM', text: 'do ESA letters actually work' },
      { time: '5:22 PM', text: 'how to introduce cat to small apartment' },
      { time: '5:34 PM', text: 'hide cat litter box ideas' },
      { time: '5:48 PM', text: 'quiet cat breeds that dont meow much' },
    ],
    answers: [
      { key: 'A', text: 'Running an illegal pet breeding operation' },
      { key: 'B', text: 'Researching for a school project about pets' },
      { key: 'C', text: 'Trying to secretly adopt a cat in a no-pets apartment' },
      { key: 'D', text: 'Cat-sitting for a friend' },
    ],
    correctAnswer: 'C',
    explanation: 'They fell in love with a shelter cat and are scheming to adopt it despite their lease!',
  },
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = scenarios;
}
