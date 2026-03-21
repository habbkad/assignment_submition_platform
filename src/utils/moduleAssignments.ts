export type ModuleAssignment = {
  title: string;
  topic: string;
  week: string;
  brief: string;
  deliverables: string[];
};

const assignmentMap: Record<string, ModuleAssignment> = {
  html: {
    title: "Build a semantic landing page",
    topic: "Html & Css",
    week: "1",
    brief:
      "Create a structured landing page using semantic HTML, consistent spacing, and accessible heading hierarchy.",
    deliverables: [
      "Semantic HTML structure",
      "Clean section hierarchy",
      "Accessible navigation and footer",
    ],
  },
  css: {
    title: "Recreate a modern responsive section with Flexbox and Grid",
    topic: "Html & Css",
    week: "2",
    brief:
      "Use CSS layout systems to build a polished marketing section with strong spacing, alignment, and responsive behavior.",
    deliverables: [
      "Flexbox and Grid layout usage",
      "Responsive spacing system",
      "Consistent typography and card rhythm",
    ],
  },
  bootstrap: {
    title: "Ship a responsive product page",
    topic: "Responsive (Bootstrap)",
    week: "3",
    brief:
      "Design a responsive product or service page that adapts cleanly across mobile, tablet, and desktop breakpoints.",
    deliverables: [
      "Bootstrap-based responsive layout",
      "Mobile-first navigation treatment",
      "Live demo covering multiple breakpoints",
    ],
  },
  javascript: {
    title: "Create an interactive UI component flow",
    topic: "JavaScript",
    week: "4",
    brief:
      "Build an interface with meaningful interactions, clear event handling, and maintainable state updates.",
    deliverables: [
      "Interactive component behavior",
      "Readable JavaScript structure",
      "Demo showing the full user flow",
    ],
  },
};

export const getModuleAssignment = (moduleName = "", title = "", week?: number): ModuleAssignment => {
  const normalized = `${moduleName} ${title}`.toLowerCase();
  const withWeek = (assignment: ModuleAssignment): ModuleAssignment => ({
    ...assignment,
    week: week ? String(week) : assignment.week,
  });

  if (normalized.includes("javascript")) {
    return withWeek(assignmentMap.javascript);
  }
  if (normalized.includes("bootstrap") || normalized.includes("responsive")) {
    return withWeek(assignmentMap.bootstrap);
  }
  if (normalized.includes("css")) {
    return withWeek(assignmentMap.css);
  }

  return withWeek(assignmentMap.html);
};
