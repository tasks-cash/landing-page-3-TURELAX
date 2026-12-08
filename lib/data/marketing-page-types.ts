export type MarketingSection =
  | {
      type: "cards";
      label?: string;
      title: string;
      description?: string;
      align?: "left" | "center";
      columns?: 2 | 3 | 4;
      items: { title: string; description: string; bullets?: string[] }[];
    }
  | {
      type: "timeline";
      label?: string;
      title: string;
      description?: string;
      align?: "left" | "center";
      items: { title: string; subtitle?: string; description?: string; status?: "completed" | "in-progress" | "planned" | "future" }[];
    }
  | {
      type: "list";
      label?: string;
      title: string;
      description?: string;
      align?: "left" | "center";
      items: { title: string; description: string }[];
    }
  | {
      type: "hub";
      label?: string;
      title: string;
      description?: string;
      align?: "left" | "center";
      items: { title: string; description: string; href: string }[];
    }
  | {
      type: "prose";
      label?: string;
      title: string;
      description?: string;
      align?: "left" | "center";
      paragraphs: string[];
    };

export type MarketingPageConfig = {
  slug: string;
  label: string;
  title: string;
  description: string;
  metaTitle?: string;
  stats?: { label: string; value: string; hint?: string }[];
  sections: MarketingSection[];
};
