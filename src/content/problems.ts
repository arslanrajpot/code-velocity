/**
 * Business problems in plain words, each with how we help. Proof lives on the
 * matching solution, so these stay short.
 */
export type BusinessProblem = {
  title: string;
  /** What it looks like day to day. */
  pain: string;
  /** How we help, in one or two sentences. */
  help: string;
  /** Solution id on /solutions, where the matching proof lives. */
  solution: string;
};

export const problems: BusinessProblem[] = [
  {
    title: "Too much repetitive manual work",
    pain: "Copying data between tools, sorting requests, building the same report every week.",
    help: "We automate the routine steps, so people only handle what needs their judgment.",
    solution: "process-automation",
  },
  {
    title: "Customer questions eat up your team's day",
    pain: "The same questions arrive by email and chat, and someone has to answer every one.",
    help: "An AI assistant that answers common questions from your own information, and passes the rest to a person.",
    solution: "ai-customer-support",
  },
  {
    title: "Information is scattered everywhere",
    pain: "Policies in one place, customer details in another, and the answer is always in someone's inbox.",
    help: "One place to ask, with answers drawn from your own documents and systems.",
    solution: "ai-knowledge-assistants",
  },
  {
    title: "Slow, disconnected processes",
    pain: "Approvals stall, tools don't talk to each other, and your app slows down when it gets busy.",
    help: "We join up the steps and fix what's slow, so work moves without chasing.",
    solution: "internal-tools",
  },
  {
    title: "Operations getting harder as you grow",
    pain: "What worked with ten customers creaks with a hundred. Spreadsheets multiply and things get missed.",
    help: "A CRM or operations system shaped around how you work, with the right access for each person.",
    solution: "internal-tools",
  },
  {
    title: "An idea that needs to become a real product",
    pain: "You know what customers need, but not how to get from an idea to something they can sign up for.",
    help: "A focused first version you can launch, learn from and grow, without rebuilding it later.",
    solution: "saas-products",
  },
];
