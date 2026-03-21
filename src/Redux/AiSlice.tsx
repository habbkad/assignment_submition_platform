import { createSlice } from "@reduxjs/toolkit";

type PrecheckResult = {
  score: number;
  warnings: string[];
  suggestions: string[];
  ready: boolean;
} | null;

type ResourceAnswer = {
  answer: string;
  citations: Array<{
    id: string;
    title: string;
    module: string;
    week: number;
    resourceLink: string;
  }>;
} | null;

type FeedbackDraft = {
  summary: string;
  strengths: string[];
  improvements: string[];
  nextSteps: string[];
  rubric: Array<{
    criterion: string;
    score: number;
    rationale: string;
  }>;
  signals: {
    completeness: number;
    clarity: number;
    repoQuality: number;
    demoQuality: number;
    rubricConfidence: number;
    riskFlags: string[];
  };
} | null;

type AssignmentCoach = {
  answer: string;
  actionPlan: string[];
  citations: Array<{
    id: string;
    title: string;
    module: string;
    week: number;
    resourceLink: string;
  }>;
} | null;

type AiState = {
  precheck: PrecheckResult;
  resourceAnswer: ResourceAnswer;
  feedbackDraft: FeedbackDraft;
  assignmentCoach: AssignmentCoach;
};

const initialState: AiState = {
  precheck: null,
  resourceAnswer: null,
  feedbackDraft: null,
  assignmentCoach: null,
};

const aiSlice = createSlice({
  name: "ai",
  initialState,
  reducers: {
    setPrecheckResult: (state, action) => {
      state.precheck = action.payload;
    },
    setResourceAnswer: (state, action) => {
      state.resourceAnswer = action.payload;
    },
    setFeedbackDraft: (state, action) => {
      state.feedbackDraft = action.payload;
    },
    setAssignmentCoach: (state, action) => {
      state.assignmentCoach = action.payload;
    },
    resetAiState: () => initialState,
  },
});

export const {
  setPrecheckResult,
  setResourceAnswer,
  setFeedbackDraft,
  setAssignmentCoach,
  resetAiState,
} = aiSlice.actions;

export default aiSlice.reducer;
