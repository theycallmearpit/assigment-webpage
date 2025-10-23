import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = ["About Me", "Experiences", "Recommended"];

const content = {
  "About Me": "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years; my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...",
  "Experiences": "I have extensive experience in enterprise software sales, with a proven track record of exceeding targets and building lasting client relationships. My journey in tech sales began 8 years ago, and I've had the privilege of working with Fortune 500 companies across various industries.\n\nKey achievements include consistently ranking in the top 10% of sales representatives and leading successful implementations for major accounts.",
  "Recommended": "Based on my experience with clients in your industry, I'd recommend starting with our Enterprise package. It provides the scalability and features that align perfectly with your growth trajectory.\n\nI've seen similar companies achieve 40% efficiency gains within the first quarter of implementation. I'd be happy to arrange a demo tailored specifically to your use case."
};

export const TabbedWidget = () => {
  const [activeTab, setActiveTab] = useState("About Me");

  return (
    <div className="bg-card border border-widget-border rounded-[var(--radius)] p-6 shadow-lg">
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-6 py-2.5 rounded-lg font-medium transition-smooth text-sm",
              activeTab === tab
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="text-muted-foreground leading-relaxed whitespace-pre-line text-sm">
        {content[activeTab as keyof typeof content]}
      </div>
    </div>
  );
};
