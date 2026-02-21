export interface RoleData {
  slug: string;
  title: string;
  hook: string;
  icon: string;
  actOne: string;
  actTwoCards: { headline: string; body: string }[];
  actThreeWorkflows: {
    intro: string;
    workflows: string[];
    closer: string;
  };
  demoSetup: string;
  demoSystemPrompt: string;
}
