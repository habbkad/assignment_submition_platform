import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "./Store";
type Data = {
  approved: boolean;
  courseName?: string;
  courseSlug?: string;
  date: string;
  gen: number;
  github_link: string;
  demo_link?: string;
  indexNumber: number;
  pdfUrl: string;
  student: string;
  moduleName?: string;
  title: string;
  topic: string;
  user: string;
  week: string;
  _id: string;
};
type AssignmentData = {
  _id?: string;
  approved: boolean;
  courseName?: string;
  courseSlug?: string;
  date: string;
  gen: number;
  github_link: string;
  demo_link?: string;
  indexNumber: number;
  pdfUrl: string;
  student: string;
  moduleName?: string;
  title: string;
  topic: string;
  user: string;
  week: string;
  finalFeedback?: string;
  aiFeedbackDraft?: string;
  aiSignals?: {
    completeness: number;
    clarity: number;
    repoQuality: number;
    demoQuality: number;
    rubricConfidence: number;
    riskFlags: string[];
  };
  rubricScores?: Array<{
    criterion: string;
    score: number;
    rationale: string;
  }>;
};
// Define a type for the slice state
export interface State {
  studentAssignments: Data[];
  assignmentDetails: AssignmentData;
  unapprovedAssignments: Data[];
}

// Define the initial state using that type
const initialState: State = {
  studentAssignments: [
    {
      _id: "demo-a1",
      approved: true,
      date: "2026-03-10T10:00:00.000Z",
      gen: 2026,
      github_link: "github.com/demo/student-html",
      demo_link: "student-html-demo.vercel.app",
      indexNumber: 230184,
      pdfUrl: "photo_demo-a1.png",
      student: "demo-student",
      courseSlug: "frontend-foundations",
      courseName: "Frontend Foundations",
      moduleName: "Semantic HTML",
      title: "Week 1 semantic landing page",
      topic: "Html & Css",
      user: "demo-user",
      week: "1",
    },
    {
      _id: "demo-a2",
      approved: false,
      date: "2026-03-17T10:00:00.000Z",
      gen: 2026,
      github_link: "github.com/demo/student-responsive",
      demo_link: "",
      indexNumber: 230184,
      pdfUrl: "photo_demo-a2.png",
      student: "demo-student",
      courseSlug: "responsive-ui-systems",
      courseName: "Responsive UI Systems",
      moduleName: "Breakpoint Strategy",
      title: "Week 3 responsive marketing page",
      topic: "Responsive (Bootstrap)",
      user: "demo-user",
      week: "3",
    },
    {
      _id: "demo-a3",
      approved: false,
      date: "2026-03-18T10:00:00.000Z",
      gen: 2026,
      github_link: "github.com/demo/student-js",
      demo_link: "student-js-demo.vercel.app",
      indexNumber: 230184,
      pdfUrl: "photo_demo-a3.png",
      student: "demo-student",
      courseSlug: "responsive-ui-systems",
      courseName: "Responsive UI Systems",
      moduleName: "Adaptive Components",
      title: "Week 4 JavaScript interaction kit",
      topic: "JavaScript",
      user: "demo-user",
      week: "4",
    },
  ],
  unapprovedAssignments: [
    {
      _id: "demo-r1",
      approved: false,
      date: "2026-03-18T15:00:00.000Z",
      gen: 2026,
      github_link: "github.com/demo/review-1",
      demo_link: "",
      indexNumber: 230184,
      pdfUrl: "photo_demo-r1.png",
      student: "demo-student",
      courseSlug: "responsive-ui-systems",
      courseName: "Responsive UI Systems",
      moduleName: "Breakpoint Strategy",
      title: "Responsive components sprint",
      topic: "Responsive (Bootstrap)",
      user: "demo-user",
      week: "3",
    },
    {
      _id: "demo-r2",
      approved: false,
      date: "2026-03-19T09:00:00.000Z",
      gen: 2026,
      github_link: "github.com/demo/review-2",
      demo_link: "demo-js-flow.vercel.app",
      indexNumber: 240018,
      pdfUrl: "photo_demo-r2.png",
      student: "demo-student-2",
      courseSlug: "javascript-interactions",
      courseName: "JavaScript Interactions",
      moduleName: "DOM Events",
      title: "Interactive FAQ widget",
      topic: "JavaScript",
      user: "demo-user-2",
      week: "4",
    },
  ],
  assignmentDetails: {
    _id: "demo-a2",
    approved: false,
    date: "2026-03-17T10:00:00.000Z",
    gen: 2026,
    github_link: "github.com/demo/student-responsive",
    demo_link: "",
    indexNumber: 230184,
    pdfUrl: "photo_demo-a2.png",
    student: "demo-student",
    courseSlug: "responsive-ui-systems",
    courseName: "Responsive UI Systems",
    moduleName: "Breakpoint Strategy",
    title: "Week 3 responsive marketing page",
    topic: "Responsive (Bootstrap)",
    user: "demo-user",
    week: "3",
    finalFeedback: "Good structure and component breakdown. Add a live deployment and tighten mobile spacing in the hero section.",
    aiFeedbackDraft: "Submission is mostly complete, but a live demo link is still missing before review can close cleanly.",
    aiSignals: {
      completeness: 82,
      clarity: 88,
      repoQuality: 76,
      demoQuality: 35,
      rubricConfidence: 72,
      riskFlags: ["Missing live demo link", "Tutor should verify mobile spacing consistency"],
    },
    rubricScores: [
      {
        criterion: "Submission completeness",
        score: 4,
        rationale: "Repository and screenshot are present, but deployment evidence is missing.",
      },
      {
        criterion: "Review readiness",
        score: 4,
        rationale: "The tutor has enough context to review the code and provide final guidance.",
      },
    ],
  },
};

export const assignmentsSlice = createSlice({
  name: "assignments",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    addStudentAssignments: (state, action) => {
      state.studentAssignments = action.payload;
    },
    addAssignmentDetails: (state, action) => {
      state.assignmentDetails = action.payload;
    },
    addUnapprovedAssignment: (state, action) => {
      state.unapprovedAssignments = [...action.payload];
    },
  },
});

export const {
  addStudentAssignments,
  addAssignmentDetails,
  addUnapprovedAssignment,
} = assignmentsSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectCount = (state: RootState) => state.assignments;

export default assignmentsSlice.reducer;
