import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./Store";

export type CourseModule = {
  _id: string;
  module: string;
  resourceLink: string;
  resource_text?: string;
  stack: string;
  time: string;
  title: string;
  week: number;
  courseId?: string;
  courseSlug: string;
  courseName: string;
  topicSlug?: string;
  topicName?: string;
  topicDescription?: string;
  accentColor?: string;
};

export type Course = {
  _id?: string;
  slug: string;
  name: string;
  description: string;
  category?: string;
  stack?: string;
  level?: string;
  accentColor: string;
  moduleCount: number;
  weeks: number[];
  modules: CourseModule[];
};

export interface State {
  courses: Course[];
  subscriptions: string[];
}

const buildCourse = (
  slug: string,
  name: string,
  description: string,
  accentColor: string,
  modules: CourseModule[]
): Course => ({
  slug,
  name,
  description,
  accentColor,
  moduleCount: modules.length,
  weeks: Array.from(new Set(modules.map((module) => module.week))).sort((left, right) => left - right),
  modules,
});

export const normalizeResourcesState = (value: any): State => {
  if (Array.isArray(value?.courses)) {
    return {
      courses: value.courses,
      subscriptions: Array.isArray(value?.subscriptions) ? value.subscriptions : [],
    };
  }

  if (Array.isArray(value?.topics)) {
    return {
      courses: value.topics.map((topic: any) => ({
        ...topic,
        modules: (topic.modules || []).map((module: any) => ({
          ...module,
          courseSlug: module.courseSlug || module.topicSlug || topic.slug,
          courseName: module.courseName || module.topicName || topic.name,
        })),
      })),
      subscriptions: Array.isArray(value?.subscriptions) ? value.subscriptions : [],
    };
  }

  const legacyCourses: Course[] = [];
  const legacyBuckets = [
    {
      key: "html",
      slug: "frontend-foundations",
      name: "Frontend Foundations",
      description:
        "Core HTML, CSS, and layout fundamentals for building structured, accessible interfaces.",
      accentColor: "#2563eb",
    },
    {
      key: "css",
      slug: "responsive-ui-systems",
      name: "Responsive UI Systems",
      description:
        "Design mobile-first interfaces that scale across breakpoints without losing clarity or usability.",
      accentColor: "#06b6d4",
    },
    {
      key: "responsive",
      slug: "javascript-interactions",
      name: "JavaScript Interactions",
      description:
        "Build interactive browser experiences with maintainable events, state transitions, and user feedback.",
      accentColor: "#3b82f6",
    },
  ];

  legacyBuckets.forEach((bucket) => {
    if (Array.isArray(value?.[bucket.key]) && value[bucket.key].length) {
      legacyCourses.push(
        buildCourse(
          bucket.slug,
          bucket.name,
          bucket.description,
          bucket.accentColor,
          value[bucket.key].map((module: any) => ({
            ...module,
            courseSlug: module.courseSlug || bucket.slug,
            courseName: module.courseName || bucket.name,
            topicSlug: module.topicSlug || bucket.slug,
            topicName: module.topicName || bucket.name,
            topicDescription: module.topicDescription || bucket.description,
            accentColor: module.accentColor || bucket.accentColor,
          }))
        )
      );
    }
  });

  return {
    courses: legacyCourses,
    subscriptions: Array.isArray(value?.subscriptions) ? value.subscriptions : [],
  };
};

const initialState: State = {
  courses: [
    {
      slug: "frontend-foundations",
      name: "Frontend Foundations",
      description:
        "Core HTML, CSS, and layout fundamentals for building structured, accessible interfaces.",
      category: "Web Development",
      stack: "Frontend",
      level: "Beginner",
      accentColor: "#2563eb",
      moduleCount: 2,
      weeks: [1, 2],
      modules: [
        {
          _id: "demo-html-1",
          module: "Semantic HTML",
          resourceLink: "https://www.youtube.com/watch?v=UB1O30fR-EE",
          resource_text:
            "Use landmarks, headings, forms, and clear document structure. The assignment should prove semantic layout decisions.",
          stack: "Frontend",
          time: "2026-03-01T09:00:00.000Z",
          title: "Build semantic page structure",
          week: 1,
          courseSlug: "frontend-foundations",
          courseName: "Frontend Foundations",
          topicSlug: "frontend-foundations",
          topicName: "Frontend Foundations",
          topicDescription:
            "Core HTML, CSS, and layout fundamentals for building structured, accessible interfaces.",
          accentColor: "#2563eb",
        },
        {
          _id: "demo-css-1",
          module: "CSS Layout Systems",
          resourceLink: "https://www.youtube.com/watch?v=yU7jY3NI1RQ",
          resource_text:
            "Focus on spacing systems, component rhythm, and choosing between one-dimensional and two-dimensional layout tools.",
          stack: "Frontend",
          time: "2026-03-08T09:00:00.000Z",
          title: "Compose layouts with Flexbox and Grid",
          week: 2,
          courseSlug: "frontend-foundations",
          courseName: "Frontend Foundations",
          topicSlug: "frontend-foundations",
          topicName: "Frontend Foundations",
          topicDescription:
            "Core HTML, CSS, and layout fundamentals for building structured, accessible interfaces.",
          accentColor: "#2563eb",
        },
      ],
    },
    {
      slug: "responsive-ui-systems",
      name: "Responsive UI Systems",
      description:
        "Design mobile-first interfaces that scale across breakpoints without losing clarity or usability.",
      category: "Web Development",
      stack: "Frontend",
      level: "Intermediate",
      accentColor: "#06b6d4",
      moduleCount: 2,
      weeks: [3, 4],
      modules: [
        {
          _id: "demo-responsive-1",
          module: "Breakpoint Strategy",
          resourceLink: "https://www.youtube.com/watch?v=1RnzAewLp78",
          resource_text:
            "Define breakpoint intent first, then adapt navigation, content density, and hierarchy across devices.",
          stack: "Frontend",
          time: "2026-03-15T09:00:00.000Z",
          title: "Plan and test responsive breakpoints",
          week: 3,
          courseSlug: "responsive-ui-systems",
          courseName: "Responsive UI Systems",
          topicSlug: "responsive-ui-systems",
          topicName: "Responsive UI Systems",
          topicDescription:
            "Design mobile-first interfaces that scale across breakpoints without losing clarity or usability.",
          accentColor: "#06b6d4",
        },
        {
          _id: "demo-responsive-2",
          module: "Adaptive Components",
          resourceLink: "https://www.youtube.com/watch?v=srvUrASNj0s",
          resource_text:
            "Refine reusable components that shift layout and interaction patterns correctly on small and large screens.",
          stack: "Frontend",
          time: "2026-03-22T09:00:00.000Z",
          title: "Create responsive navigation and cards",
          week: 4,
          courseSlug: "responsive-ui-systems",
          courseName: "Responsive UI Systems",
          topicSlug: "responsive-ui-systems",
          topicName: "Responsive UI Systems",
          topicDescription:
            "Design mobile-first interfaces that scale across breakpoints without losing clarity or usability.",
          accentColor: "#06b6d4",
        },
      ],
    },
    {
      slug: "javascript-interactions",
      name: "JavaScript Interactions",
      description:
        "Build interactive browser experiences with maintainable events, state transitions, and user feedback.",
      category: "Programming",
      stack: "Frontend",
      level: "Intermediate",
      accentColor: "#3b82f6",
      moduleCount: 2,
      weeks: [5, 6],
      modules: [
        {
          _id: "demo-js-1",
          module: "DOM Events",
          resourceLink: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
          resource_text:
            "Keep interactions explicit. Every event should have a clear effect in the UI and predictable state transitions.",
          stack: "Frontend",
          time: "2026-03-29T09:00:00.000Z",
          title: "Handle events and update UI state",
          week: 5,
          courseSlug: "javascript-interactions",
          courseName: "JavaScript Interactions",
          topicSlug: "javascript-interactions",
          topicName: "JavaScript Interactions",
          topicDescription:
            "Build interactive browser experiences with maintainable events, state transitions, and user feedback.",
          accentColor: "#3b82f6",
        },
        {
          _id: "demo-js-2",
          module: "Interactive Patterns",
          resourceLink: "https://www.youtube.com/watch?v=jS4aFq5-91M",
          resource_text:
            "Combine validation, feedback, and dynamic rendering into user-facing flows that are easy to reason about and debug.",
          stack: "Frontend",
          time: "2026-04-05T09:00:00.000Z",
          title: "Build task flows with JS logic",
          week: 6,
          courseSlug: "javascript-interactions",
          courseName: "JavaScript Interactions",
          topicSlug: "javascript-interactions",
          topicName: "JavaScript Interactions",
          topicDescription:
            "Build interactive browser experiences with maintainable events, state transitions, and user feedback.",
          accentColor: "#3b82f6",
        },
      ],
    },
  ],
  subscriptions: ["frontend-foundations", "responsive-ui-systems"],
};

export const resourcesSlice = createSlice({
  name: "resources",
  initialState,
  reducers: {
    addResources: (state, action) => {
      const normalized = normalizeResourcesState(action.payload);
      state.courses = normalized.courses;
      state.subscriptions = normalized.subscriptions;
    },
    setSubscriptions: (state, action) => {
      state.subscriptions = action.payload;
    },
  },
});

export const { addResources, setSubscriptions } = resourcesSlice.actions;
export const selectCount = (state: RootState) => state.resources;

export default resourcesSlice.reducer;
