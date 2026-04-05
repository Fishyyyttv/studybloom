export const landingMetrics = [
  {
    label: "Match quality",
    value: "93%",
    copy: "Compatibility previews surface overlap in pacing, scheduling, and course pressure.",
  },
  {
    label: "Room stack",
    value: "4-in-1",
    copy: "Voice, video, notes, and whiteboard live in one focused workspace.",
  },
  {
    label: "Recovery",
    value: "14d",
    copy: "Cooldown loops protect streaks instead of turning them into burnout bait.",
  },
] as const;

export const landingBeats = [
  {
    index: "01",
    title: "Find a circle that feels academically compatible.",
    copy: "The matching layer is meant to feel curated, not random. It takes course overlap, time windows, and learning pace seriously enough that sessions actually stick.",
    detail: "Match by schedule, pace, and shared pressure.",
  },
  {
    index: "02",
    title: "Stay inside a room built for studying, not meeting fatigue.",
    copy: "The product is designed around a single live environment where voice, video, notes, and the board reinforce each other instead of splitting attention.",
    detail: "One room. One workflow. Less tab chaos.",
  },
  {
    index: "03",
    title: "Recover on purpose so consistency does not collapse.",
    copy: "StudyBloom treats cooldown as part of the system: breathing resets, mini-games, and recovery rituals help students keep momentum without burning through it.",
    detail: "Retention through recovery, not pressure.",
  },
] as const;

export const landingStack = [
  {
    label: "Trust",
    title: "Verified Gmail beta access",
    copy: "Clerk gates access and the product only opens once the account is verified and ready for beta use.",
  },
  {
    label: "Fit",
    title: "Groq or Hugging Face matching intelligence",
    copy: "Matching is built to explain itself, so students understand why a group was surfaced in the first place.",
  },
  {
    label: "Live",
    title: "Native rooms with voice, notes, and board layers",
    copy: "LiveKit or WebRTC can slot straight into the room shell without changing the visual architecture.",
  },
  {
    label: "Loop",
    title: "Feedback, streaks, and sustainable recovery",
    copy: "After each session the platform gets smarter about fit, attendance, and how to keep students engaged.",
  },
] as const;

export const previewModes = [
  {
    id: "quiet",
    title: "Quiet Focus",
    groupName: "Organic Chem // Night Bloom",
    summary:
      "Great for students who want calm structure, shared summaries, and low-distraction sessions after class.",
    fit: "96%",
    schedule: "Mon / Wed / Sun",
    pace: "Methodical pace",
    room: "Voice + notes room",
    bars: [
      { label: "Course overlap", value: 92 },
      { label: "Schedule fit", value: 88 },
      { label: "Learning pace", value: 96 },
    ],
    nodes: [
      { label: "You", left: "47%", top: "46%" },
      { label: "Bio 220", left: "28%", top: "20%" },
      { label: "Mia", left: "70%", top: "23%" },
      { label: "Lab review", left: "78%", top: "62%" },
      { label: "Noah", left: "20%", top: "66%" },
    ],
  },
  {
    id: "sprint",
    title: "Exam Sprint",
    groupName: "Calc Finals // Sprint Arc",
    summary:
      "Built for high-intensity review windows, fast accountability checks, and aggressive whiteboard collaboration.",
    fit: "91%",
    schedule: "Tue / Thu / Sat",
    pace: "Fast iteration",
    room: "Video + whiteboard",
    bars: [
      { label: "Course overlap", value: 95 },
      { label: "Schedule fit", value: 81 },
      { label: "Learning pace", value: 91 },
    ],
    nodes: [
      { label: "You", left: "47%", top: "46%" },
      { label: "Calc II", left: "22%", top: "30%" },
      { label: "Ari", left: "68%", top: "18%" },
      { label: "Mock exam", left: "76%", top: "70%" },
      { label: "Lena", left: "17%", top: "72%" },
    ],
  },
  {
    id: "tutor",
    title: "Peer Tutoring",
    groupName: "Psych 101 // Peer Ladder",
    summary:
      "Ideal for students who learn by explaining concepts out loud and rotating through quick teaching turns.",
    fit: "94%",
    schedule: "Sun / Mon / Thu",
    pace: "Talk-through learning",
    room: "Voice + peer board",
    bars: [
      { label: "Course overlap", value: 89 },
      { label: "Schedule fit", value: 93 },
      { label: "Learning pace", value: 94 },
    ],
    nodes: [
      { label: "You", left: "47%", top: "46%" },
      { label: "Psych 101", left: "28%", top: "24%" },
      { label: "Eli", left: "73%", top: "24%" },
      { label: "Case study", left: "74%", top: "66%" },
      { label: "Sam", left: "19%", top: "66%" },
    ],
  },
] as const;

export const rhythmSteps = [
  {
    title: "Verify the account",
    copy: "Clerk handles sign-in, but access to the real app only opens once the primary email is verified and uses Gmail for the beta.",
    tag: "Trust layer",
  },
  {
    title: "Find the right circle",
    copy: "Matching uses actual study context instead of random discovery: classes, schedules, session energy, and pace alignment.",
    tag: "Relevance",
  },
  {
    title: "Stay inside one room",
    copy: "Native sessions keep group work coherent, so the toolchain does not sabotage the session before it starts.",
    tag: "Execution",
  },
  {
    title: "Recover and come back sharp",
    copy: "Cooldown rituals, badge loops, and reflection cues help consistency stay healthy over time.",
    tag: "Retention",
  },
] as const;

export const appNavigation = [
  { href: "/app", label: "Overview", description: "Pulse and session control" },
  {
    href: "/app/matchmaker",
    label: "Matchmaker",
    description: "Compatibility studio",
  },
  { href: "/app/rooms", label: "Rooms", description: "Live collaboration" },
  {
    href: "/app/community",
    label: "Community",
    description: "Feed and group signals",
  },
  { href: "/app/cooldown", label: "Cooldown", description: "Decompress well" },
] as const;

export const overviewMetrics = [
  { label: "Focus streak", value: "14 days", tone: "Emerald" },
  { label: "Match confidence", value: "High", tone: "Vivid" },
  { label: "Rooms this week", value: "6", tone: "Steady" },
] as const;

export const roomCards = [
  {
    title: "Bio 220 Lab Review",
    status: "Live in 14 min",
    copy: "Voice room with notes pinned and board ready for pathways.",
  },
  {
    title: "Calc Sprint Board",
    status: "3 seats active",
    copy: "Fast whiteboard problem rounds with timer-based checkpoints.",
  },
  {
    title: "Quiet Library Loop",
    status: "Open drop-in",
    copy: "Silent accountability room with shared timer and summary notes.",
  },
] as const;

export const matchmakerDeck = [
  {
    title: "Night Bloom",
    fit: 96,
    pace: "Structured",
    courses: ["Bio 220", "Chem 110"],
    window: "Mon 7:30 PM",
    vibe: "Low-noise focus",
  },
  {
    title: "Sprint Arc",
    fit: 91,
    pace: "Fast",
    courses: ["Calc II", "Physics 1"],
    window: "Thu 8:00 PM",
    vibe: "Exam pressure mode",
  },
  {
    title: "Peer Ladder",
    fit: 94,
    pace: "Talk-through",
    courses: ["Psych 101", "Soc 120"],
    window: "Sun 4:30 PM",
    vibe: "Explain to learn",
  },
] as const;

export const communityFeed = [
  {
    title: "Need one more person for a Molecular Bio deep-work room tonight",
    tag: "Room request",
    author: "Ava M.",
  },
  {
    title: "Our circle switched to post-session recap notes and it changed everything",
    tag: "Study tip",
    author: "Jordan L.",
  },
  {
    title: "Best cooldown routine after two-hour whiteboard sessions?",
    tag: "Cooldown",
    author: "Noah R.",
  },
] as const;

export const cooldownModes = [
  {
    title: "Breathing reset",
    copy: "A gentle visual rhythm to bring your nervous system back down after a dense room.",
  },
  {
    title: "Micro reflection",
    copy: "Capture one thing you learned, one thing you missed, and one thing to start next time.",
  },
  {
    title: "Badge chase",
    copy: "Collect sustainability badges for taking breaks before you fully crash.",
  },
] as const;
