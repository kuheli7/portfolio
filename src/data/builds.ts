// The stamp IDs also identify the public preview files and build routes.
// Copy comes from projects.ts and the READMEs linked by each project.
export type BuildStep = [label: string, title: string, text: string];

type BuildStory = {
  occasion?: string;
  lead: string;
  problem: string;
  photo: [width: number, height: number, caption: string, alt: string];
  steps: [BuildStep, BuildStep, BuildStep];
  noteTitle: string;
  note: string;
};

export const buildStories: Record<string, BuildStory> = {
  huh: {
    occasion: "ConstructEd 2026",
    lead: "A student can tell the teacher “I’m lost” with one quiet tap. The teacher sees how many people need a pause, and the student gets a way back to that moment.",
    problem: "It’s hard to ask a question when you’ve only just lost the thread. By the time you find the words, the class may have moved on.",
    photo: [1280, 3207, "The classroom demo", "Huh’s red button, the teacher’s count and a timeline from a simulated class."],
    steps: [
      ["Tap", "Save the moment", "Join with a class code and tap “I’m lost”. Your phone saves the topic and time. You can add a reason, like “Too fast” or “The example”."],
      ["Pause", "Give the teacher a signal", "The teacher sees a rolling two-minute count. A spike brings up a suggestion. If the teacher goes over the topic again, the students who tapped get a follow-up question."],
      ["Revisit", "Come back to the example", "A classmate can explain the topic after class. The teacher can verify the explanation, and a practice question returns at spaced intervals."],
    ],
    noteTitle: "Keeping a tap private",
    note: "When only one or two students tap, the teacher sees “A few” and the reasons stay hidden. Students can also save a moment for themselves and leave it out of the count entirely.",
  },
  campushelp: {
    occasion: "Cosmo Hacks 2026",
    lead: "CampusHelp pairs students for a step-free walk to class. A volunteer walks with you, carries your bag and still gets to their own class on time.",
    problem: "Meera is on crutches. She needs to get from the Library to Block C for an 11 am class. Who has time to walk there with her without taking the stairs?",
    photo: [1280, 1350, "The simulated campus", "Meera’s walk request beside the Three.js campus map, with paths between the Library and Block C."],
    steps: [
      ["Ask", "“Carry my bag to class”", "At 10:15 am the simulation is paused. As Meera, pick a request or write your own, then check where to meet and when to leave. Her route always skips the stairs."],
      ["Match", "Why Fatima?", "The app checks both timetables. Fatima has class in Block C too. She can meet Meera at 10:43 and arrive at 10:50, adding just three minutes to her own walk."],
      ["Replan", "What if the ramp closes?", "When Fatima cancels, Yash can take over. Close the ramp to Block C and the walk takes nine minutes instead of seven. Arjun can leave earlier and walk the new route with Meera."],
    ],
    noteTitle: "What the simulation showed",
    note: "With 10 volunteers per 100 students over 30 simulated days, CampusHelp filled 249 of 346 ordinary step-free walk requests. A greedy matcher filled 248. Asking the nearest person filled 222, partly because it waited three minutes for each reply.",
  },
  secondear: {
    lead: "SecondEar checks a suspicious message, screenshot or call. It gives a plain-language verdict and suggests words you can use to end the conversation.",
    problem: "A caller claiming to be a police officer wants you to act immediately. How do you get a second opinion while the caller is still talking?",
    photo: [1280, 5151, "The call and message checker", "SecondEar’s language choices, call and message controls, and examples of scam scripts."],
    steps: [
      ["Share", "Bring the conversation in", "Paste a message, add a screenshot or voice note, or put the call on speaker and tap “Listen to the call”."],
      ["Check", "Look for warning signs", "Local rules give the first verdict. Gemini then reads the context. A request for a one-time password keeps its warning even if the model disagrees."],
      ["Respond", "See what might come next", "SecondEar suggests what to say and flags the caller’s likely next demand. A stage indicator follows the conversation as the pressure changes."],
    ],
    noteTitle: "Try the scripted call",
    note: "The demo plays out a fake police call one line at a time. Watch the warning change as the script unfolds. You can try it without using a microphone.",
  },
  "model-switch": {
    lead: "A command for Nasiko that compares two AI models and gives a verdict on switching to the cheaper one.",
    problem: "A lower price is easy to see. A difference in test results is harder to interpret. Is there enough evidence to make the switch?",
    photo: [1280, 960, "The Nasiko pull request", "The model-switch verdict proposal on GitHub, with its three possible outcomes and CI exit codes."],
    steps: [
      ["Pair", "Compare paired results", "The evaluation compares the two models on paired results so the verdict can account for how their outcomes differ."],
      ["Judge", "Allow for uncertainty", "The command uses a 95% range to give one of three answers. It can report SAFE, NOT SAFE or NOT ENOUGH DATA."],
      ["Gate", "Use the answer in CI", "The command returns an exit code alongside the verdict. A continuous integration check can use it to block a bad switch."],
    ],
    noteTitle: "The contribution",
    note: "Saurabh and I built this for the Talk-N-Ops buildathon, where it placed joint fourth. The code link opens our pull request to Nasiko.",
  },
  "sketch-to-play": {
    lead: "Draw a level on paper, take a photo and play it in a browser. You can also describe a game by typing or speaking.",
    problem: "A maze can look complete on paper even when a single misplaced wall blocks the path to the finish. How can you check the level before you play?",
    photo: [960, 600, "A playable maze", "A kitten in a purple tile maze with stars, ghosts and a finish flag."],
    steps: [
      ["Draw", "Start with a sketch", "Photograph a drawing, pick one from the gallery or sketch directly on the built-in pad."],
      ["Check", "Find a way through", "Gemini reads the drawing into a grid. A solver checks whether the level can be finished."],
      ["Play", "Fix a tile and try it", "Review the grid against the drawing and tap any tile you want to correct. Then play the level in the browser."],
    ],
    noteTitle: "From paper to play",
    note: "The preview shows a maze. A race track is another starting point, and the printable guide sheets give you a grid to draw on.",
  },
  "hubspot-etl": {
    lead: "A Python service that copies HubSpot deals into PostgreSQL. A long import can pause, resume or recover after a crash.",
    problem: "If a scan stops between reading a page of deals and saving it, where should the next run begin? Moving the checkpoint too early could skip records.",
    photo: [861, 1050, "The pipeline README", "The repository README describing the HubSpot source, PostgreSQL destination and scan checkpoints."],
    steps: [
      ["Read", "Fetch a page of deals", "The service follows HubSpot’s pagination cursor and limits the request rate. It retries temporary failures with a delay."],
      ["Load", "Merge by deal ID", "dlt converts the deal properties into typed columns and merges records by ID. Each tenant has a separate PostgreSQL schema."],
      ["Resume", "Save the checkpoint last", "Only after a batch has loaded does the service commit its cursor. A paused or interrupted scan can pick up from that saved position."],
    ],
    noteTitle: "Testing interruptions",
    note: "I tested the pipeline against a local mock of the HubSpot API. It reproduces pagination, rate limits and error responses so tests can interrupt a scan and exercise recovery.",
  },
  "sales-pulse": {
    lead: "Sales Pulse lets you explore orders by month, product line and country, then compare each year with the one before it.",
    problem: "The last year in the sample ends early. Comparing it with a full year would make the change in sales hard to read.",
    photo: [1280, 1294, "The sales dashboard", "Sales Pulse showing the 2024 totals, year selector, minimum sales control and orange charts."],
    steps: [
      ["Choose", "Pick a year", "Select 2022, 2023 or 2024. An API route groups the order lines by month, product line and country and returns the totals."],
      ["Filter", "Focus on larger sales", "Set a minimum sales value to hide chart points below it. Switch between bar, line and donut charts to see the same data from a different angle."],
      ["Compare", "Match the months", "The summary cards show the change from the previous year. For a partial year, they compare only the months available in both years."],
    ],
    noteTitle: "Where the dates come from",
    note: "The Kaggle sample contains 2,823 order lines from 2003 to 2005. I moved the dates forward 19 years for the dashboard and kept the other values unchanged.",
  },
  dsa: {
    lead: "A place to keep track of daily data structures and algorithms practice, solved problems and revision progress.",
    problem: "Solving a problem today is one part of practice. When you come back to revise, you also need to know which problems you’ve already worked through.",
    photo: [1280, 988, "The tracker sign-in screen", "DSA Revision Tracker’s username and password fields with login and registration options."],
    steps: [
      ["Track", "Record daily practice", "Use the tracker to keep a record of your daily data structures and algorithms practice."],
      ["Review", "Look back at solved problems", "Use the record of problems you’ve solved to choose what to revisit."],
      ["Revise", "Follow revision progress", "Track revision alongside your daily practice so you can see how your review is going."],
    ],
    noteTitle: "Behind the tracker",
    note: "The browser interface uses HTML, CSS and JavaScript. The backend runs on Node.js with Express and stores the practice data in MongoDB.",
  },
  mindcare: {
    lead: "MindCare helps students check in on stress, anxiety, depression, burnout and sleep through a set of assessments.",
    problem: "A student may want to check in without knowing which assessment to start with. MindCare begins with a general questionnaire and uses the answers to suggest a follow-up.",
    photo: [1280, 3596, "The student home page", "MindCare’s assessment entry point, overview of the student flow and resource cards."],
    steps: [
      ["Start", "Take a general assessment", "After registering, a student can answer a general set of questions covering several areas of well-being."],
      ["Score", "Group the answers", "The app totals the scores for each area. Rules assign each score to a low, medium or high category."],
      ["Follow up", "Explore a specific area", "Depending on the scores, MindCare can suggest a more focused assessment, such as one about sleep or stress."],
    ],
    noteTitle: "My part in the team",
    note: "I worked on the assessment flows, REST APIs and sign-in system, including JWT authentication and password hashing with bcrypt. The project has separate views for students and administrators.",
  },
};
