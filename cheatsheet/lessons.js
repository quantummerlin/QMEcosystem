const lessons = [
  {
    "id": "s1",
    "group": "Learn and think",
    "title": "Remember what you read",
    "goal": "Use a closed-book test to find what you still need to learn.",
    "idea": "The page looks familiar because you can see the answer. Take it away and you find out what you can bring back on your own. This is called recall.",
    "scene": "You need four things for a picnic. Read the list once. Then go to the next step without looking back.",
    "example": "Apples, cups, bread and a rug.",
    "task": "Say the four things aloud. Which one did you miss? Check the list, then try it again from memory.",
    "model": "You might remember the food and forget the rug. Now you know which item needs another try.",
    "question": "You have five minutes to learn a poem. Which step shows you what you still need to practise?",
    "answers": [
      {
        "text": "Mark the hardest words in colour",
        "why": "Marking a word tells you where it is. Can you say it with the page closed?",
        "correct": false
      },
      {
        "text": "Cover a verse, say it and check",
        "why": "Saying the verse without help shows exactly where you get stuck.",
        "correct": true
      },
      {
        "text": "Read the whole poem twice",
        "why": "Reading can make a line feel familiar while the page is open.",
        "correct": false
      }
    ],
    "later": "Tomorrow, name the four picnic items before opening these notes."
  },
  {
    "id": "s2",
    "group": "Learn and think",
    "title": "Know when to change your plan",
    "goal": "Make a choice based on what happens next.",
    "idea": "Time or money you have already spent and cannot get back is called a sunk cost. Set it aside for a moment. Compare what each choice will cost you from now on.",
    "scene": "You have waited 20 minutes for a ride. The queue will take another hour. You have 45 minutes left at the fair.",
    "example": "Staying means missing every other ride. Leaving gives you time to try two short ones.",
    "task": "Think of a book you stopped enjoying. If you picked it up for the first time today, would you read the next chapter? Why?",
    "model": "“I will try a new book because I want to enjoy the next half hour.” Finishing is fine too if you want to know the ending.",
    "question": "You paid for a film. Halfway through you feel bored. You can leave, but there is no refund. Which question helps most?",
    "answers": [
      {
        "text": "How much did I pay for my ticket?",
        "why": "The price stays the same either way. What changes now?",
        "correct": false
      },
      {
        "text": "How long have I already sat here?",
        "why": "You cannot get that time back by staying longer.",
        "correct": false
      },
      {
        "text": "Would I enjoy the next hour more here or elsewhere?",
        "why": "You still control the next hour. Compare the choices you have left.",
        "correct": true
      }
    ],
    "later": "Before a big choice, ask “Would I still start today?”"
  },
  {
    "id": "s6",
    "group": "Learn and think",
    "title": "Name a feeling before you act",
    "goal": "Separate an event, a feeling and a guess.",
    "idea": "What happened is the part a camera could record. A feeling is what you notice inside. A guess is the story you tell yourself about why it happened.",
    "scene": "You waved at a friend. They walked on. You felt hurt and thought they were angry.",
    "example": "You saw them walk on. You felt hurt. You do not yet know whether they saw you.",
    "task": "A friend has not replied to a message. Name the event, one possible feeling and two possible reasons.",
    "model": "No reply yet. I feel worried. They might be busy or their phone might be flat. I can check later.",
    "question": "Your team starts a game while you are inside. Which part could a camera show?",
    "answers": [
      {
        "text": "The team started playing",
        "why": "You could watch the game start. A camera cannot tell you their reasons.",
        "correct": true
      },
      {
        "text": "They wanted to leave me out",
        "why": "That is a guess about what they wanted. Ask before you decide.",
        "correct": false
      },
      {
        "text": "I felt unwanted",
        "why": "That feeling matters. It tells you about your experience, while the question asks what happened.",
        "correct": false
      }
    ],
    "later": "Next time you feel upset, try “I saw … I felt … I wonder …”"
  },
  {
    "id": "s3",
    "group": "People and health",
    "title": "Help someone feel heard",
    "goal": "Check what a friend means before offering advice.",
    "idea": "Say what you think you heard. Give the other person a chance to correct you. Then ask if they want help or just want you to listen.",
    "scene": "A friend says “I did all that work and nobody even looked at it.”",
    "example": "“That sounds disappointing. Did you want someone to notice how hard you worked?”",
    "task": "Someone says “I always get picked last.” Think of one reply that leaves room for them to explain.",
    "model": "“It sounds like you feel left out. Have I got that right?” Pause and let them answer.",
    "question": "A friend says the new class is hard. What would help you learn what they mean?",
    "answers": [
      {
        "text": "“My last class was harder.”",
        "why": "Your story may be useful later. Give your friend a chance to finish first.",
        "correct": false
      },
      {
        "text": "“Which part has been hard for you?”",
        "why": "This lets your friend explain whether the problem is the work, the people or something else.",
        "correct": true
      },
      {
        "text": "“You should study longer.”",
        "why": "More study might help with homework. It may miss a different problem.",
        "correct": false
      }
    ],
    "later": "Try one follow-up question today. What did you learn by waiting?"
  },
  {
    "id": "core",
    "group": "People and health",
    "title": "Make a habit easier to start",
    "goal": "Link one small action to something you already do.",
    "idea": "A cue is a reminder. Choose something you already do. Put the first step of your new habit right after it. Make that step small enough for a busy day.",
    "scene": "You want to read more. Every night you put your phone down to charge.",
    "example": "Leave a book by the charger. When the phone goes down, read one page.",
    "task": "Finish this sentence. “After I ___, I will ___.” What could you put nearby to help?",
    "model": "“After I put my bowl away, I will pack one thing for tomorrow.” My bag goes by the door.",
    "question": "Which plan gives you both a reminder and a small first step?",
    "answers": [
      {
        "text": "I will write whenever I am free",
        "why": "Free time is easy to miss. Choose a clear event to start from.",
        "correct": false
      },
      {
        "text": "I will be a better writer",
        "why": "That is a goal. What small action could you take today?",
        "correct": false
      },
      {
        "text": "After breakfast I will write one sentence",
        "why": "Breakfast tells you when to start. One sentence tells you what to do.",
        "correct": true
      }
    ],
    "later": "Try your plan tomorrow. If you forget, move the reminder."
  },
  {
    "id": "s4",
    "group": "People and health",
    "title": "Keep track of strength practice",
    "goal": "Read a simple training note and spot when to ask for help.",
    "idea": "A rep means doing a move once. A set is a group of reps. Write how the move felt too. Ask a coach you trust for help with new moves. Stop if a move hurts.",
    "scene": "A coach writes “2 sets of 4”. A learner finishes four moves, rests, then does four more.",
    "example": "That makes eight moves in two groups. The learner also writes “The last one felt shaky.”",
    "task": "Read “3 sets of 2, with a rest between sets”. How many moves is that? What else would you record?",
    "model": "Six moves. I would write whether I could control them and how I felt afterwards.",
    "question": "A learner loses control of a move before the end of a set. What is the best next step?",
    "answers": [
      {
        "text": "Stop and ask the coach to check the move",
        "why": "A coach can help pick an easier version or more rest.",
        "correct": true
      },
      {
        "text": "Speed up to finish the set",
        "why": "Speed makes it harder to see what went wrong.",
        "correct": false
      },
      {
        "text": "Add another set to make up for it",
        "why": "Doing more of a move you cannot control misses the problem.",
        "correct": false
      }
    ],
    "later": "Explain the difference between a rep and a set to a friend."
  },
  {
    "id": "s9b",
    "group": "People and health",
    "title": "Disagree without starting a fight",
    "goal": "Turn a complaint into a request that both people can answer.",
    "idea": "Name the shared goal. Say what happened without a label like lazy. Ask for one clear next step. If someone scares you, step away and get help.",
    "scene": "Two friends need to tidy their stall. One is tired. The other wants to go home.",
    "example": "“We both want to finish. There are two boxes left. Can we do one each?”",
    "task": "Rewrite “You never help with the dishes” as a fair request.",
    "model": "“I want us both to have time to play. Will you dry while I wash?”",
    "question": "Two people need the same desk. Which reply offers a plan and leaves room to say no?",
    "answers": [
      {
        "text": "“You can use it later.”",
        "why": "Later means different things to each person. Offer a time.",
        "correct": false
      },
      {
        "text": "“Could I use it now and swap in ten minutes?”",
        "why": "There is a clear time and a chance to agree on a different plan.",
        "correct": true
      },
      {
        "text": "“I had it first.”",
        "why": "That may be true. It still leaves the other person waiting.",
        "correct": false
      }
    ],
    "later": "When you next disagree, ask what you both want."
  },
  {
    "id": "game",
    "group": "Learn and think",
    "title": "Spot a game in everyday life",
    "goal": "Find the players, their choices and how one choice affects the other.",
    "idea": "Game theory looks at choices that depend on what other people do. Start with three questions. Who is choosing? What can each person do? What happens when their choices meet?",
    "scene": "Two friends at a fair lose sight of each other. They can each wait at the gate or the ice cream van. Their phones are flat. They both want to meet.",
    "example": "If both pick the gate, they meet. If both pick the van, they meet. If they split, they miss each other. A shared plan helps them match.",
    "task": "Two friends can each call back or wait after a call drops. Imagine that if both call at once the line is busy. What plan could they agree on?",
    "model": "The person who made the first call calls back. The other waits. This time the two choices need to be different.",
    "question": "Two people carry a table. Each can lift now or wait. They need to lift together. Which change helps them most?",
    "answers": [
      {
        "text": "Each secretly picks a time",
        "why": "A private plan gives neither person a clue about the other.",
        "correct": false
      },
      {
        "text": "Only one person decides to lift early",
        "why": "One person choosing early could leave them lifting alone.",
        "correct": false
      },
      {
        "text": "Agree to lift on the count of three",
        "why": "A shared signal helps both people choose the same moment.",
        "correct": true
      }
    ],
    "later": "Find a choice at home that depends on someone else. What signal would help you both?"
  },
  {
    "id": "s5",
    "group": "Work and money",
    "title": "Work out what you really earned",
    "goal": "Take costs away from sales to find what is left.",
    "idea": "Sales are the money buyers pay. Profit is what stays after you take away all the costs. Start by listing every cost you know.",
    "scene": "A fruit stall sells ten tubs for $4 each. Fruit costs $22. Tubs cost $5. The stall costs $3. In this example those are all the costs.",
    "example": "Sales are $40. Costs are $30. That leaves $10 in profit.",
    "task": "Try eight tubs at $5 each. The fruit costs $19 and all the other costs add up to $9. What is left?",
    "model": "Eight times $5 gives $40. Take away $28 and you have $12.",
    "question": "You sell $30 of fruit. The fruit cost $18 and bags cost $2. There are no other costs. How much profit did you make?",
    "answers": [
      {
        "text": "$10",
        "why": "The two costs add up to $20. Subtract that from $30.",
        "correct": true
      },
      {
        "text": "$12",
        "why": "You took away the fruit cost. Remember the bags too.",
        "correct": false
      },
      {
        "text": "$30",
        "why": "That is the sales total. What did you spend to get it?",
        "correct": false
      }
    ],
    "later": "Look at a pretend stall and list three costs that are easy to miss."
  },
  {
    "id": "s9a",
    "group": "Work and money",
    "title": "Compare prices fairly",
    "goal": "Work out the cost of the same amount in two different packs.",
    "idea": "A price per kilo tells you what one kilogram would cost. One kilo is 1,000 grams. If a bag is half a kilo, double its price to compare it with a whole kilo.",
    "scene": "One bag of rice costs $3 for 500 grams. A second costs $5 for a kilo.",
    "example": "Two little bags make a kilo and cost $6. The big bag saves $1 if you use it all.",
    "task": "Which costs less per kilo, 250 grams for $2 or 500 grams for $3?",
    "model": "Four small packs cost $8 per kilo. Two larger packs cost $6 per kilo.",
    "question": "A shop wants a simple price tool. Which two facts must a buyer enter for each bag to compare the price per kilo?",
    "answers": [
      {
        "text": "Colour and weight",
        "why": "The size helps, but you still need a price.",
        "correct": false
      },
      {
        "text": "Price and weight",
        "why": "The tool needs the cost and the amount it buys. Check the unit too.",
        "correct": true
      },
      {
        "text": "Brand and price",
        "why": "The name alone cannot tell you how much is inside.",
        "correct": false
      }
    ],
    "later": "Draw your own calculator. Where will it show grams and dollars?"
  },
  {
    "id": "s8",
    "group": "Work and money",
    "title": "Check a bold prediction",
    "goal": "Separate a fact you can check from a guess about the future.",
    "idea": "A fact can be checked now. A prediction tells us what someone thinks will happen. A number can sound certain even when it is a guess.",
    "scene": "A shop sold 40 boxes last week. Someone says “We will sell 80 next week because it is a holiday.”",
    "example": "Receipts can show last week's sales. Next week's sales are still a guess. Look at past holidays for clues.",
    "task": "A video says a new tool will do half of all jobs next year. Write two questions to ask before you share it.",
    "model": "“Which jobs did they count? Did they test whole jobs or just a few tasks?”",
    "question": "Which statement can you check today using last month's records?",
    "answers": [
      {
        "text": "Sales will double next month",
        "why": "Double is a clear number, but the month has not happened yet.",
        "correct": false
      },
      {
        "text": "Every other shop will close soon",
        "why": "This is about other shops and a future event. Your past sales cannot prove it.",
        "correct": false
      },
      {
        "text": "We sold 32 boxes last month",
        "why": "The records can show the number of boxes already sold.",
        "correct": true
      }
    ],
    "later": "Find a headline. Name one thing you can check and one thing you cannot yet know."
  },
  {
    "id": "s7",
    "group": "Building with AI",
    "title": "Test whether AI saves time",
    "goal": "Count the whole job, including fixing errors.",
    "idea": "AI is software that learns patterns from examples. A fast first answer can still leave a slow job. Time each step and check that the result works.",
    "scene": "You sort a pretend order by hand in ten minutes. AI takes two minutes. You spend five more checking and fixing it.",
    "example": "Two plus five makes seven. You saved three minutes if the orders are equally accurate.",
    "task": "A reply takes eight minutes by hand. An AI draft takes one minute and fixing it takes nine. Which was faster?",
    "model": "By hand was two minutes faster. The draft took ten minutes in all.",
    "question": "An AI list takes three minutes plus four to check. A correct hand list takes six. Which method wins on time?",
    "answers": [
      {
        "text": "By hand, by one minute",
        "why": "The AI job took seven minutes in all. The hand list took six.",
        "correct": true
      },
      {
        "text": "AI, by three minutes",
        "why": "Count the four minutes spent checking too.",
        "correct": false
      },
      {
        "text": "They take the same time",
        "why": "Add three and four, then compare that number with six.",
        "correct": false
      }
    ],
    "later": "Use pretend details to time one job. Keep real customer details private."
  },
  {
    "id": "s9c",
    "group": "Building with AI",
    "title": "Test a small app",
    "goal": "Make a test that says what you will do and what should happen.",
    "idea": "Before trying an app, decide what a good result looks like. Try an ordinary case, a missing detail and a tricky case. Write what actually happened.",
    "scene": "Imagine a list of books. You add a book called Sky and tick it off. Then you add a second book.",
    "example": "The second book should start unticked. Sky should still have its tick. One new item should not change an old one.",
    "task": "What should happen if someone taps Add without typing a title? Write your test.",
    "model": "Leave the title blank. Tap Add. Expect a friendly reminder and no new book.",
    "question": "Which note would help a friend find a bug?",
    "answers": [
      {
        "text": "“Make the list better.”",
        "why": "What would better look like? Describe a result you can check.",
        "correct": false
      },
      {
        "text": "“When I add Rain, Sky loses its tick. I expected it to stay ticked.”",
        "why": "Your friend can repeat the steps and see what should have happened.",
        "correct": true
      },
      {
        "text": "“It is broken.”",
        "why": "What did you do just before it went wrong?",
        "correct": false
      }
    ],
    "later": "Test a very long book title on a small screen. Can you still find the tick?"
  },
  {
    "id": "s9d",
    "group": "Building with AI",
    "title": "Build a library you can trust",
    "goal": "Save an idea so you can find where it came from.",
    "idea": "Give each idea a short name. Keep the speaker, a link, the time in the video if you have it and the idea in your own words. Keep your own guesses separate.",
    "scene": "A speaker explains how to remember names. You think it could help you meet new teammates.",
    "example": "The memory trick came from the speaker. Using it at training is your idea. Keep both under different labels.",
    "task": "Write a note about a tip you heard. If you do not know who said it, what could you put there?",
    "model": "Write “source still needed”. Look for the original before sharing the claim as true.",
    "question": "Three channels show the same clip of one guest. How many separate sources for that claim have you found?",
    "answers": [
      {
        "text": "Three separate tests",
        "why": "Sharing a clip is different from testing an idea.",
        "correct": false
      },
      {
        "text": "Four experts",
        "why": "The people sharing a video may have done no tests of their own.",
        "correct": false
      },
      {
        "text": "One speaker repeated three times",
        "why": "The copies lead back to one speaker. Look for someone who checked the claim another way.",
        "correct": true
      }
    ],
    "later": "Find one note tomorrow. Can you get back to the exact part of the original talk?"
  },
  {
    "id": "sources",
    "group": "Learn and think",
    "title": "Trace a claim to its source",
    "goal": "Tell the difference between three copies and three separate checks.",
    "idea": "A source is where an idea came from. If three clips use the same interview, you still have just one person’s story. Look for someone who checked it a different way.",
    "scene": "Three videos say a school garden doubled its crop. They all show the same teacher talking. A student finds the garden log.",
    "example": "The teacher gave one account. The log is a way to check it. Compare the same crop over the same length of time.",
    "task": "You see a claim that a song helps everyone study. Two channels share the same clip. What would you ask for next?",
    "model": "Look for the original test. Who took part? What did they do without music? Did another group try it too?",
    "question": "Five posts link to one interview. What gives you a fresh way to check the claim?",
    "answers": [
      {
        "text": "A sixth post that quotes it",
        "correct": false,
        "why": "A new post can still repeat the same story."
      },
      {
        "text": "Notes from a separate test",
        "correct": true,
        "why": "A separate test gives you new evidence. Check how it was done."
      },
      {
        "text": "The same clip with subtitles",
        "correct": false,
        "why": "Subtitles may help you follow the words. They add no new test."
      }
    ],
    "later": "Pick two headlines on one topic. Do they lead back to the same person?"
  },
  {
    "id": "fair",
    "group": "Learn and think",
    "title": "Plan a fair test",
    "goal": "Change one thing at a time so you can explain what you saw.",
    "idea": "When two things change together, either could explain the result. Keep the rest as similar as you can. Try again to see if the result lasts.",
    "scene": "You want to find out if a paper plane flies farther with wide wings. You throw the wide one outside in the wind and the narrow one indoors.",
    "example": "The wind changed too. Use the same room, paper, thrower and starting line. Change just the wings. Try each plane several times.",
    "task": "Two stalls try different signs. One sells on Monday and one on Saturday. What else could affect sales?",
    "model": "More people may visit on Saturday. Try both signs at the same stall in similar time slots. Swap their order on another day.",
    "question": "You want to test a new shop sign. Which comparison is fairest?",
    "answers": [
      {
        "text": "New sign and half-price fruit",
        "correct": false,
        "why": "The lower price could explain the sales."
      },
      {
        "text": "New sign on a busy holiday only",
        "correct": false,
        "why": "Extra visitors could explain the sales."
      },
      {
        "text": "Swap signs in similar time slots with the same price",
        "correct": true,
        "why": "This changes less at once. Count visitors too and repeat the test."
      }
    ],
    "later": "Choose a claim from a video. Name one thing to change and two to keep the same."
  },
  {
    "id": "cover",
    "group": "Work and money",
    "title": "How many packs cover the cost?",
    "goal": "Work out how many whole packs you need to sell to get your money back.",
    "idea": "Start with all the money you paid up front. Divide that by the price per pack. If you get part of a pack, go up to the next whole one. This works when all costs are already counted.",
    "scene": "You pay $27 for fruit and $3 for all the bags. You make ten bags and charge $4 each. There are no other costs.",
    "example": "Seven sales bring in $28. You spent $30. Eight sales bring in $32. Eight is the first number that covers the cost.",
    "task": "You spend $36 in all. Each bag sells for $5. Are seven sales enough? Show why.",
    "model": "Seven bags bring in $35. That leaves you $1 short. Eight bags bring in $40.",
    "question": "You spend $41 on all the stock and tubs. Each tub sells for $6. How many tubs cover that cost?",
    "answers": [
      {
        "text": "Six",
        "correct": false,
        "why": "Six brings in $36. You still need $5."
      },
      {
        "text": "Seven",
        "correct": true,
        "why": "Seven brings in $42. That is the first total at or above $41."
      },
      {
        "text": "Eight",
        "correct": false,
        "why": "Eight covers the cost, but you reached it one sale earlier."
      }
    ],
    "later": "Make up a price for a fruit box. Can you make enough packs to cover the full cost?"
  }
];
