// Edition copy, independent of the calendar and chart engines.
const journeys = [
  [
    "Single and discovering myself",
    "Take yourself somewhere you usually save for a date.",
    "What feels good about my own company?",
  ],
  [
    "Interested in someone",
    "Write down one thing you know from their words and one thing you are imagining.",
    "What would I like to ask instead of guessing?",
  ],
  [
    "Newly dating",
    "Choose a short walk with an easy finish and room for either person to head home.",
    "What pace feels comfortable this week?",
  ],
  [
    "Established relationship",
    "Take turns choosing a favourite place from the early days and visit one together.",
    "Which little ritual would you bring back?",
  ],
  [
    "Married",
    "Put the household list away for ten minutes and share a story from before you met.",
    "What part of your life would you love me to know better?",
  ],
  [
    "Long distance",
    "Watch the sunset from each end of the day and exchange a photo when convenient.",
    "Which kind of message feels close without needing an instant reply?",
  ],
  [
    "Rebuilding trust",
    "Choose one small commitment you can keep and agree when to revisit it.",
    "What can wait until there is more trust?",
  ],
  [
    "Navigating separation",
    "Keep one part of your evening free from decisions about the relationship.",
    "Which boundary would make tomorrow simpler?",
  ],
  [
    "Rediscovering myself",
    "Make a meal just the way you like it and give it your full attention.",
    "What preference am I glad to reclaim?",
  ],
];
const themes = [
  null,
  [
    "Initiative",
    "Name one thing you would like to start.",
    "What would I choose if I could ask freely?",
    "Offer an invitation with an easy way to decline.",
    "Leave room for a different answer.",
  ],
  [
    "Listening",
    "Pause before offering a solution.",
    "When did I last feel properly heard?",
    "Repeat one detail you remember from a recent conversation.",
    "Check what you heard before drawing conclusions.",
  ],
  [
    "Expression",
    "Find a more precise word for how you feel.",
    "What have I been trying to say with humour?",
    "Send a sentence about a moment that still makes you smile.",
    "Give quieter thoughts time to surface.",
  ],
  [
    "Reliability",
    "Choose a promise small enough to keep today.",
    "Which ordinary task makes my day easier?",
    "Finish a task you agreed to do without a reminder.",
    "Ask before reorganising a shared routine.",
  ],
  [
    "Freedom",
    "Leave a little space in the plan.",
    "Where would a change of scene help me breathe?",
    "Suggest two different ways to spend an hour.",
    "Agree before changing plans that affect someone else.",
  ],
  [
    "Care",
    "Notice the effort behind an ordinary kindness.",
    "What help would I welcome today?",
    "Thank someone for a specific thing they made easier.",
    "Check how much energy you have before offering help.",
  ],
  [
    "Quiet",
    "Give yourself ten minutes without a screen.",
    "What becomes clearer in silence?",
    "Offer quiet company without filling every pause.",
    "Say when you would like to pick up a paused conversation.",
  ],
  [
    "Fairness",
    "Notice who makes the small decisions.",
    "Where would I like a more equal say?",
    "Invite the other person to choose the next shared activity.",
    "Make sure a quick decision leaves both voices heard.",
  ],
  [
    "Release",
    "Put down one expectation that has outlived its purpose.",
    "What unfinished thought can I leave for another day?",
    "Acknowledge a change you have noticed and appreciated.",
    "Let forgiveness take its own time.",
  ],
];
const reflections = [
  [
    "Affection",
    "How do you usually show care?",
    "Words",
    "Shared time",
    "Practical help",
    "Try asking which gesture actually reached the other person.",
  ],
  [
    "Emotional needs",
    "What helps after a difficult day?",
    "Quiet company",
    "Space alone",
    "Being heard",
    "Turn the answer into a request you could make in ten words.",
  ],
  [
    "Communication",
    "How do you like to start a difficult conversation?",
    "In writing",
    "Face to face",
    "On a walk",
    "Agree on a time and a way to pause.",
  ],
  [
    "Attraction",
    "What draws your attention first?",
    "Playfulness",
    "Steadiness",
    "Curiosity",
    "Recall a time that first impression changed as you got closer.",
  ],
  [
    "Intimacy",
    "What makes it easier to be vulnerable?",
    "Privacy",
    "A slow pace",
    "Clear reassurance",
    "Choose what you are comfortable sharing today and keep the rest private.",
  ],
  [
    "Independence",
    "What restores your sense of self?",
    "Solo time",
    "Friends",
    "A creative project",
    "Reserve a small space for this in your week.",
  ],
  [
    "Strengths",
    "What do you bring to a relationship?",
    "Patience",
    "Honesty",
    "Warmth",
    "Remember the last time you used this strength without exhausting yourself.",
  ],
  [
    "Patterns",
    "What sometimes happens under pressure?",
    "I go quiet",
    "I rush to fix",
    "I overcommit",
    "Notice the earliest sign and prepare a gentler next move.",
  ],
  [
    "Boundaries",
    "Where would you like a clearer limit?",
    "Time",
    "Touch",
    "Availability",
    "Practise saying “I’m comfortable with this much today.”",
  ],
  [
    "Appreciation",
    "What helps you feel valued?",
    "Specific thanks",
    "Undivided attention",
    "Someone following through",
    "Describe one real example so the gesture is easy to recognise.",
  ],
];
const topics = {
  Sun: "Where do you each want room to be yourself?",
  Moon: "What helps each of you settle after a hard day?",
  Venus: "How would you like affection to be offered?",
  Mars: "How do you signal enthusiasm or a need to stop?",
  Mercury: "How do you check that a message landed as intended?",
  Lilith: "Which personal boundary deserves more room?",
};
const invitations = [
  [
    "Tell the story of a small kindness you still remember.",
    "What made that kindness memorable?",
  ],
  [
    "Choose a photograph that captures a moment of ease.",
    "What was missing from that day that made it feel lighter?",
  ],
  [
    "Set aside ten minutes to listen without solving anything.",
    "What would feel good to say out loud?",
  ],
  [
    "Write a thank-you note that names one ordinary detail.",
    "What effort often goes unseen?",
  ],
  [
    "Draw a map of three places that feel like home.",
    "What makes a place feel welcoming?",
  ],
  [
    "Make a list of little luxuries that cost nothing.",
    "Which one could fit into tomorrow morning?",
  ],
  [
    "Think of a time someone respected a small no.",
    "What helped you feel comfortable saying it?",
  ],
  [
    "Revisit a favourite childhood game.",
    "Where could there be more play in your week?",
  ],
  [
    "Choose one routine to simplify for a day.",
    "What would you do with the time you saved?",
  ],
  [
    "Look for a familiar view from a different angle.",
    "What surprised you when you slowed down?",
  ],
  [
    "Name a quality in yourself that took time to appreciate.",
    "Who helped you recognise it?",
  ],
  [
    "Choose an object that reminds you of a turning point.",
    "What changed in the way you ask for care?",
  ],
  [
    "Let tonight end with one good detail from the day.",
    "Which moment would you like to keep?",
  ],
];
