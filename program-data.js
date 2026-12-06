/* Content for each program's dedicated page.
   Keyed by the "slug" used in program.html?slug=... */
const PROGRAM_DATA = {
  "alcohol-addiction-treatment": {
    icon: `<path d="M29 24 H45 L42 34 V50 C42 52 40 53 37 53 C34 53 32 52 32 50 V34 Z" fill="none" stroke="#e8cc6b" stroke-width="2.4" stroke-linejoin="round"/><path d="M33 40 H41 V50 C41 51.5 39.5 52.5 37 52.5 C34.5 52.5 33 51.5 33 50 Z" fill="#e8cc6b"/>`,
    eyebrow: "Alcohol Recovery",
    title: "Alcohol Addiction Treatment",
    tagline: "Medically guided care that helps you safely stop drinking, and stay stopped.",
    overview: "Our alcohol addiction treatment program combines supervised medical detoxification with structured counselling to help residents move through withdrawal safely and begin building a sober foundation. Every plan is designed around the individual their health history, the severity of dependency, and the life they're returning to so recovery is steady rather than rushed.",
    whoFor: [
      "Anyone struggling to control or stop alcohol use on their own",
      "Individuals who have experienced withdrawal symptoms when they try to stop",
      "Families seeking a structured, supervised environment for a loved one",
      "People who have relapsed after previous attempts at recovery"
    ],
    includes: [
      "Medical assessment and supervised detoxification",
      "Round-the-clock monitoring during the withdrawal period",
      "One-on-one counselling sessions with our clinical team",
      "Group therapy and peer support circles",
      "Nutrition support and physical wellness routines",
      "A personalised relapse-prevention plan before discharge"
    ],
    approach: [
      { title: "Assessment", text: "A full medical and psychological evaluation to understand dependency level, health risks, and personal history." },
      { title: "Detoxification", text: "Safe, supervised withdrawal management with medical staff monitoring vitals and comfort around the clock." },
      { title: "Structured Recovery", text: "Daily counselling, group sessions, and routine designed to rebuild discipline and emotional stability." },
      { title: "Long-Term Planning", text: "Relapse-prevention strategies and family involvement to support the transition back to daily life." }
    ],
    duration: "Typically 4–8 weeks residential, adjusted to individual progress.",
    format: "Residential, with continued outpatient follow-up available."
  },

  "drug-dependency-rehabilitation": {
    icon: `<rect x="24" y="30" width="26" height="14" rx="7" fill="none" stroke="#e8cc6b" stroke-width="2.4" transform="rotate(-30 37 37)"/><line x1="34" y1="30" x2="40" y2="44" stroke="#e8cc6b" stroke-width="2.4" transform="rotate(-30 37 37)"/>`,
    eyebrow: "Drug Recovery",
    title: "Drug Dependency Rehabilitation",
    tagline: "Comprehensive, medically supported rehabilitation from dependency on drugs.",
    overview: "This program supports individuals working to break free from dependency on narcotics or other substances. It combines medical detoxification, structured therapy, and life-skills rebuilding recognising that dependency affects the whole person, not just their physical health, and that lasting recovery requires addressing both.",
    whoFor: [
      "Individuals dependent on narcotics, opioids, or other controlled substances",
      "People who need a supervised environment away from triggers",
      "Those who have tried to quit unsupervised and experienced severe withdrawal",
      "Families seeking a residential program with full clinical support"
    ],
    includes: [
      "Medical detoxification with continuous monitoring",
      "Individual counselling addressing the roots of dependency",
      "Group therapy for shared accountability and support",
      "Life-skills and routine-building sessions",
      "Family counselling to rebuild trust and communication",
      "Structured aftercare and relapse-prevention planning"
    ],
    approach: [
      { title: "Intake & Assessment", text: "Full medical history review and substance-use assessment to build a safe, individualised plan." },
      { title: "Supervised Detox", text: "Withdrawal is managed by our clinical team with attention to physical safety and comfort." },
      { title: "Therapeutic Rebuilding", text: "Counselling and group work to address underlying causes and build coping skills for daily life." },
      { title: "Reintegration", text: "Gradual reintroduction to responsibilities, with continued support and family involvement." }
    ],
    duration: "Typically 6–12 weeks residential, based on clinical assessment.",
    format: "Residential, with structured outpatient aftercare."
  },

  "prescription-medication-support": {
    icon: `<rect x="25" y="23" width="24" height="30" rx="2" fill="none" stroke="#e8cc6b" stroke-width="2.2"/><path d="M32 34 H42 M37 29 V39" stroke="#e8cc6b" stroke-width="2.4" stroke-linecap="round"/><line x1="30" y1="45" x2="44" y2="45" stroke="#e8cc6b" stroke-width="2.2" stroke-linecap="round"/>`,
    eyebrow: "Medication Management",
    title: "Prescription Medication Support",
    tagline: "Guided, professionally supervised support for tapering prescription medication.",
    overview: "Some residents come to us dependent on prescription medication sedatives, painkillers, or other controlled drugs originally prescribed for a legitimate condition. This program provides a safe, professionally supervised path to reduce and eventually stop reliance on these medications, without compromising the underlying condition they were treating.",
    whoFor: [
      "Individuals who have become dependent on prescribed medication",
      "People needing a supervised tapering schedule rather than sudden discontinuation",
      "Those whose medication use has escalated beyond prescribed doses",
      "Individuals wanting to transition to non-dependent management of their condition"
    ],
    includes: [
      "Review of current prescriptions with our medical team",
      "A safe, gradual tapering schedule",
      "Monitoring for withdrawal and rebound symptoms",
      "Counselling to address any underlying pain, anxiety, or sleep issues",
      "Coordination with the resident's existing physician where relevant",
      "A sustainable, non-dependent management plan going forward"
    ],
    approach: [
      { title: "Medical Review", text: "Our team reviews current medications, dosages, and the original condition being treated." },
      { title: "Tapering Plan", text: "A gradual, supervised reduction schedule designed to minimise withdrawal risk." },
      { title: "Supportive Therapy", text: "Counselling to manage any underlying pain, anxiety, or sleep issues without relying on medication." },
      { title: "Sustainable Management", text: "A long-term plan for managing the original condition safely, without dependency." }
    ],
    duration: "Varies by medication and dosage; typically 3–6 weeks.",
    format: "Residential or closely monitored outpatient, depending on severity."
  },

  "individual-counseling": {
    icon: `<circle cx="34" cy="30" r="7" fill="#e8cc6b"/><path d="M22 52 C22 41 27 37 34 37 C41 37 46 41 46 52 Z" fill="#e8cc6b"/><path d="M46 32 C49 32 51 34 51 37 C51 39.5 49.5 41 48 41.5 L50 46 L46 43.5" fill="none" stroke="#e8cc6b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    eyebrow: "One-on-One Care",
    title: "Specialized Individual Counseling",
    tagline: "Private, one-on-one sessions tailored to each person's history, goals, and pace.",
    overview: "Not every part of recovery can happen in a group setting. Our individual counselling sessions give residents a private, confidential space to work through the personal history, relationships, and emotional patterns connected to their addiction at a pace that respects where they actually are, not where a program timeline says they should be.",
    whoFor: [
      "Residents wanting a private space to process personal history and trauma",
      "Individuals whose recovery is tied to specific relationships or life events",
      "Anyone who processes more effectively one-on-one than in a group",
      "Residents preparing for difficult conversations with family before discharge"
    ],
    includes: [
      "Regular private sessions with a dedicated counsellor",
      "A confidential space to explore personal history and triggers",
      "Goal-setting tailored to the individual's own recovery pace",
      "Coordination with the wider clinical and group therapy team",
      "Support preparing for family conversations and reintegration",
      "Ongoing progress reviews adjusted as needs change"
    ],
    approach: [
      { title: "Building Trust", text: "Early sessions focus on establishing safety and confidentiality before deeper work begins." },
      { title: "Personal History", text: "Working through the events, relationships, and patterns connected to substance use." },
      { title: "Goal Setting", text: "Defining what recovery and stability actually look like for this individual, specifically." },
      { title: "Ongoing Support", text: "Regular check-ins that adjust the approach as the resident's needs evolve." }
    ],
    duration: "Ongoing throughout residential stay; continues on request post-discharge.",
    format: "Private, one-on-one sessions, scheduled around the resident's other care."
  },

  "group-therapy": {
    icon: `<circle cx="28" cy="29" r="5.5" fill="#e8cc6b" opacity=".6"/><circle cx="46" cy="29" r="5.5" fill="#e8cc6b" opacity=".6"/><circle cx="37" cy="30" r="6.5" fill="#e8cc6b"/><path d="M18 51 C18 42 23 38 28 38 C31 38 33.5 39.5 35 42 C31 44 28.5 48 28.5 51 Z" fill="#e8cc6b" opacity=".6"/><path d="M56 51 C56 42 51 38 46 38 C43 38 40.5 39.5 39 42 C43 44 45.5 48 45.5 51 Z" fill="#e8cc6b" opacity=".6"/><path d="M27 51 C27 43 31 39 37 39 C43 39 47 43 47 51 Z" fill="#e8cc6b"/>`,
    eyebrow: "Peer Support",
    title: "Supportive Group Therapy",
    tagline: "Peer-led sessions that build community, accountability, and shared strength.",
    overview: "Recovery is rarely a solitary process. Our group therapy sessions bring residents together in a structured, facilitated setting where they can share experiences, hold each other accountable, and learn from people further along in their own recovery journey. It's one of the most powerful tools we have against the isolation that addiction often creates.",
    whoFor: [
      "Residents who benefit from shared experience and peer accountability",
      "Individuals feeling isolated by their addiction",
      "Anyone wanting to practice honesty and vulnerability in a safe setting",
      "Residents preparing for the social and community side of long-term recovery"
    ],
    includes: [
      "Regular facilitated group sessions with trained counsellors",
      "A structured, confidential space to share and listen",
      "Peer accountability partnerships",
      "Practical exercises in communication and boundary-setting",
      "Exposure to others at different stages of recovery",
      "A supportive community that continues beyond individual sessions"
    ],
    approach: [
      { title: "Establishing Trust", text: "Ground rules for confidentiality and respect are set before deeper sharing begins." },
      { title: "Shared Experience", text: "Residents share their own stories and listen to others, reducing isolation and shame." },
      { title: "Accountability", text: "Peer check-ins and honest feedback help reinforce commitments made in individual counselling." },
      { title: "Community Building", text: "Relationships formed in group sessions often continue as informal support after discharge." }
    ],
    duration: "Ongoing weekly sessions throughout the residential program.",
    format: "Small facilitated groups, typically 6–10 residents per session."
  },

  "anxiety-stress-management": {
    icon: `<path d="M20 32 Q26 22 32 32 T44 32 T56 32" fill="none" stroke="#e8cc6b" stroke-width="2.4" stroke-linecap="round"/><path d="M20 44 Q26 38 32 44 T44 44 T56 44" fill="none" stroke="#e8cc6b" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>`,
    eyebrow: "Mental Wellness",
    title: "Anxiety & Stress Management",
    tagline: "Practical techniques and steady support for managing anxiety and everyday pressure.",
    overview: "Anxiety and chronic stress are common companions to addiction sometimes a cause, sometimes a consequence, often both. This program teaches practical, sustainable techniques for managing anxious thoughts and physical stress responses, so residents leave with tools they can actually use, not just an explanation of what's happening to them.",
    whoFor: [
      "Residents experiencing anxiety alongside their recovery",
      "Individuals whose substance use began as a way to manage stress",
      "Anyone wanting practical coping tools rather than only talk therapy",
      "People preparing to return to high-stress environments after treatment"
    ],
    includes: [
      "One-on-one sessions to identify personal anxiety triggers",
      "Breathing and grounding techniques for acute anxiety",
      "Structured routines to reduce chronic stress load",
      "Sleep and lifestyle adjustments that support a calmer nervous system",
      "Group sessions on stress management in daily life",
      "A personalised toolkit to use after leaving the program"
    ],
    approach: [
      { title: "Identifying Triggers", text: "Understanding the specific situations and thoughts that drive anxiety for this individual." },
      { title: "Practical Techniques", text: "Learning breathing, grounding, and cognitive techniques that work in the moment." },
      { title: "Routine & Lifestyle", text: "Building daily habits — sleep, movement, structure — that lower baseline stress." },
      { title: "Sustaining the Toolkit", text: "Practicing techniques repeatedly so they're reliable under real-world pressure." }
    ],
    duration: "Typically integrated across 4–6 weeks alongside the primary program.",
    format: "Combination of individual sessions and group workshops."
  },

  "depression-treatment": {
    icon: `<circle cx="37" cy="36" r="11" fill="#e8cc6b"/><g stroke="#e8cc6b" stroke-width="2.2" stroke-linecap="round"><line x1="37" y1="18" x2="37" y2="22"/><line x1="53" y1="36" x2="49" y2="36"/><line x1="47.3" y1="25.7" x2="44.5" y2="28.5"/><line x1="26.7" y1="25.7" x2="29.5" y2="28.5"/></g>`,
    eyebrow: "Mental Wellness",
    title: "Depression Treatment",
    tagline: "Structured, professionally guided care that addresses depression alongside recovery.",
    overview: "Depression and addiction frequently reinforce each other, which is why we treat them together rather than treating one and hoping the other resolves on its own. This program pairs clinical assessment with structured therapeutic support, helping residents rebuild a sense of purpose and stability alongside their physical recovery.",
    whoFor: [
      "Residents experiencing low mood, hopelessness, or loss of motivation",
      "Individuals whose depression predates or has deepened their substance use",
      "Anyone needing structured daily routine to counter depressive withdrawal",
      "Families concerned about a loved one's mental state alongside addiction"
    ],
    includes: [
      "Clinical assessment of mood and mental health history",
      "Regular one-on-one therapeutic sessions",
      "Structured daily routine to rebuild motivation and purpose",
      "Group sessions that reduce isolation and build connection",
      "Physical wellness activities known to support mood",
      "A continued care plan for after discharge"
    ],
    approach: [
      { title: "Assessment", text: "Understanding the history and severity of depressive symptoms alongside substance use." },
      { title: "Structured Days", text: "A daily routine that counters the inertia and withdrawal that often come with depression." },
      { title: "Therapeutic Support", text: "Regular counselling focused on rebuilding a sense of purpose and self-worth." },
      { title: "Continued Care", text: "A follow-up plan so support doesn't stop the moment residential treatment ends." }
    ],
    duration: "Ongoing throughout residential stay; length depends on clinical progress.",
    format: "Integrated individual and group support alongside the primary program."
  },

  "relapse-prevention": {
    icon: `<path d="M37 21 L52 27 V37 C52 47 45.5 53 37 56 C28.5 53 22 47 22 37 V27 Z" fill="none" stroke="#e8cc6b" stroke-width="2.4" stroke-linejoin="round"/><path d="M30 37 L35 42 L45 30" fill="none" stroke="#e8cc6b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    eyebrow: "Long-Term Recovery",
    title: "Relapse Prevention",
    tagline: "Long-term planning and coping strategies that help sustain recovery after treatment ends.",
    overview: "Treatment doesn't end when a resident leaves Amritha the hardest part of recovery is often sustaining it back in ordinary life. This program focuses specifically on identifying personal relapse risks, building a concrete plan for high-risk situations, and setting up the ongoing support a person needs long after residential care is over.",
    whoFor: [
      "Residents nearing the end of their primary treatment program",
      "Individuals who have relapsed before and want a stronger plan this time",
      "Anyone returning to environments with known triggers or pressures",
      "Families wanting to understand how to support long-term recovery at home"
    ],
    includes: [
      "Identification of personal relapse triggers and warning signs",
      "A written, practical relapse-prevention plan",
      "Family sessions on how to support recovery at home",
      "Connections to ongoing support groups and outpatient check-ins",
      "Planning for high-risk situations before they arise",
      "A clear plan for what to do if a lapse occurs"
    ],
    approach: [
      { title: "Risk Mapping", text: "Identifying the specific people, places, and situations most likely to trigger relapse." },
      { title: "Prevention Plan", text: "Building a concrete, written plan for handling high-risk moments before they happen." },
      { title: "Family Involvement", text: "Preparing the resident's support network to recognise warning signs and respond well." },
      { title: "Ongoing Connection", text: "Linking residents to outpatient check-ins and support groups after discharge." }
    ],
    duration: "Introduced in the final weeks of residential care; reviewed in follow-up visits.",
    format: "Individual planning sessions plus family involvement."
  }
};
