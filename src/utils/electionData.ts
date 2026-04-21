export interface ElectionStep {
  id: string;
  title: string;
  date: string;
  description: string;
  details: string[];
}

export const genericElectionData: ElectionStep[] = [
  {
    id: "step-1",
    title: "Voter Registration Deadline",
    date: "T-30 Days",
    description: "The last day to register to vote or update your voter registration information.",
    details: [
      "Check your current registration status.",
      "Register online, by mail, or in person.",
      "Update your address if you have moved recently."
    ]
  },
  {
    id: "step-2",
    title: "Early Voting Begins",
    date: "T-15 Days",
    description: "In-person early voting locations open for registered voters.",
    details: [
      "Find your nearest early voting location.",
      "Bring acceptable forms of identification.",
      "Avoid Election Day lines by voting early."
    ]
  },
  {
    id: "step-3",
    title: "Mail-in Ballot Request Deadline",
    date: "T-7 Days",
    description: "The final day to request an absentee or mail-in ballot.",
    details: [
      "Submit your request application.",
      "Ensure your mailing address is correct.",
      "Track your ballot status online."
    ]
  },
  {
    id: "step-4",
    title: "Election Day",
    date: "T-0 Days",
    description: "The primary day for casting ballots in person.",
    details: [
      "Polls generally open early morning and close in the evening.",
      "If you are in line before polls close, you have the right to vote.",
      "Bring required ID as mandated by local laws."
    ]
  },
  {
    id: "step-5",
    title: "Certification of Results",
    date: "T+14 Days",
    description: "Official verification and certification of all cast ballots.",
    details: [
      "All provisional and mail-in ballots are counted.",
      "Audits may be conducted to ensure accuracy.",
      "Final results are officially declared."
    ]
  }
];
