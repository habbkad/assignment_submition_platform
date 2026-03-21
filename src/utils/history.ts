import { Course } from "../Redux/ResourcesSlice";
import { getModuleAssignment } from "./moduleAssignments";

type AssignmentItem = {
  _id?: string;
  approved?: boolean;
  courseName?: string;
  courseSlug?: string;
  date?: string;
  moduleName?: string;
  title?: string;
  topic?: string;
  week?: string;
};

export type AssignmentHistoryEntry = {
  key: string;
  title: string;
  topic: string;
  week: string;
  date?: string;
  courseName?: string;
  courseSlug?: string;
  moduleName?: string;
  status: "submitted" | "reviewed" | "missed";
  source: "submission" | "module";
};

const normalizeText = (value = "") => value.toLowerCase().trim();

const createSubmittedLookup = (assignments: AssignmentItem[]) =>
  new Set(
    assignments.flatMap((assignment) => {
      const keys = [];
      const week = String(assignment.week || "");
      const courseSlug = normalizeText(assignment.courseSlug);
      const moduleName = normalizeText(assignment.moduleName);
      const topic = normalizeText(assignment.topic);

      if (courseSlug && moduleName) {
        keys.push(`module:${courseSlug}|${moduleName}`);
      }
      if (courseSlug && week) {
        keys.push(`course-week:${courseSlug}|${week}`);
      }
      if (topic && week) {
        keys.push(`topic-week:${topic}|${week}`);
      }
      if (week) {
        keys.push(`week:${week}`);
      }

      return keys;
    })
  );

export const deriveStudentHistory = (
  courses: Course[],
  subscriptions: string[],
  assignments: AssignmentItem[]
) => {
  const takenCourses = courses.filter((course) => subscriptions.includes(course.slug));
  const submittedLookup = createSubmittedLookup(assignments);

  const submittedAssignments: AssignmentHistoryEntry[] = [...assignments]
    .sort((left, right) => {
      const leftTime = left.date ? new Date(left.date).getTime() : 0;
      const rightTime = right.date ? new Date(right.date).getTime() : 0;
      return rightTime - leftTime;
    })
    .map((assignment) => ({
      key: assignment._id || `${assignment.topic}-${assignment.week}-${assignment.title}`,
      title: assignment.title || "Untitled assignment",
      topic: assignment.courseName || assignment.topic || "Unknown topic",
      week: assignment.week || "-",
      date: assignment.date,
      courseName: assignment.courseName || assignment.topic || "",
      courseSlug: assignment.courseSlug || "",
      moduleName: assignment.moduleName || "",
      status: assignment.approved ? "reviewed" : "submitted",
      source: "submission",
    }));

  const missedAssignments: AssignmentHistoryEntry[] = takenCourses
    .flatMap((course) =>
      course.modules.map((module) => {
        const assignment = getModuleAssignment(module.module, module.title, module.week);
        return {
          key: `${course.slug}|${module._id}`,
          title: assignment.title,
          topic: course.name,
          week: String(module.week || assignment.week),
          courseName: course.name,
          courseSlug: course.slug,
          moduleName: module.module,
          status: "missed" as const,
          source: "module" as const,
        };
      })
    )
    .filter((entry) => {
      const moduleKey = `module:${normalizeText(entry.courseSlug)}|${normalizeText(entry.moduleName)}`;
      const courseWeekKey = `course-week:${normalizeText(entry.courseSlug)}|${String(entry.week)}`;
      const topicWeekKey = `topic-week:${normalizeText(entry.topic)}|${String(entry.week)}`;
      const weekKey = `week:${String(entry.week)}`;

      return !(
        submittedLookup.has(moduleKey) ||
        submittedLookup.has(courseWeekKey) ||
        submittedLookup.has(topicWeekKey) ||
        submittedLookup.has(weekKey)
      );
    });

  return {
    takenCourses,
    submittedAssignments,
    missedAssignments,
  };
};
