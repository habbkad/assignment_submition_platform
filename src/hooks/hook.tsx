import { useEffect, useState } from "react";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../Redux/Store";
import { addStudent, addTutor } from "../Redux/StudentSlice";
import { addResources, setSubscriptions } from "../Redux/ResourcesSlice";
import {
  addStudentAssignments,
  addAssignmentDetails,
  addUnapprovedAssignment,
} from "../Redux/AssignmentsSlice";
import {
  setFeedbackDraft,
  setAssignmentCoach,
  setPrecheckResult,
  setResourceAnswer,
} from "../Redux/AiSlice";
import api, { buildAuthHeaders } from "../services/api";

const studentURL = "/api/v1/students";
const assignmentURL = "/api/v1/assignments";
const videosURL = "/api/v1/resources";
const coursesURL = "/api/v1/courses";
const tutorURL = "/api/v1/tutor";
const aiURL = "/api/v1/ai";

export const useStudent = (id: string) => {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);

  useEffect(() => {
    if (!id || !token) return;

    const getStudent = async () => {
      try {
        const { data } = await api.get(`${studentURL}/${id}`, {
          headers: buildAuthHeaders(token),
        });
        dispatch(addStudent(data.student));
      } catch (err) {
        console.log(err);
      }
    };

    getStudent();
  }, [dispatch, id, token]);
};

export const useTutor = (id: string) => {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);

  useEffect(() => {
    if (!id || !token) return;

    const getTutor = async () => {
      try {
        const { data } = await api.get(`${tutorURL}/${id}`, {
          headers: buildAuthHeaders(token),
        });
        dispatch(addTutor(data.tutor));
      } catch (err) {
        console.log(err);
      }
    };

    getTutor();
  }, [dispatch, id, token]);
};

export const useVideos = () => {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);

  useEffect(() => {
    if (!token) return;

    const getVideos = async () => {
      try {
        const data = await fetchCourses(token);
        dispatch(addResources(data));
      } catch (err) {
        console.log(err);
      }
    };

    getVideos();
  }, [dispatch, token]);
};

export const fetchCourses = async (token: string) => {
  const { data } = await api.get(coursesURL, {
    headers: buildAuthHeaders(token),
  });

  return data;
};

export const useStudentAssignments = (id: string) => {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);

  useEffect(() => {
    if (!id || !token) return;

    const getAssignments = async () => {
      try {
        const { data } = await api.get(`${assignmentURL}/${id}`, {
          headers: buildAuthHeaders(token),
        });
        dispatch(addStudentAssignments(data.assignment));
      } catch (err) {
        console.log(err);
      }
    };

    getAssignments();
  }, [dispatch, id, token]);
};

export const useAssignmentDetails = (id: string | undefined) => {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);
  const [loading, setLoading] = useState(Boolean(id && token));

  useEffect(() => {
    let active = true;
    if (!id || !token) {
      setLoading(false);
      return () => {
        active = false;
      };
    }

    const getAssignment = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`${assignmentURL}/single/${id}`, {
          headers: buildAuthHeaders(token),
        });
        dispatch(addAssignmentDetails(data.assignment));
      } catch (err) {
        console.log(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    getAssignment();
    return () => {
      active = false;
    };
  }, [dispatch, id, token]);

  return loading;
};

export const useUnapprovedAssignments = () => {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.user.user);

  useEffect(() => {
    if (!token) return;

    const getAssignments = async () => {
      try {
        const { data } = await api.get(`${assignmentURL}/unapproved`, {
          headers: buildAuthHeaders(token),
        });
        dispatch(addUnapprovedAssignment(data.unapproved));
      } catch (err) {
        console.log(err);
      }
    };

    getAssignments();
  }, [dispatch, token]);
};

export const signOutUser = async () => {
  try {
    await api.get("/api/v1/auth/signout");
  } catch (error) {
    console.log(error);
  }
};

export const createResource = async (
  payload: {
    courseId?: string;
    courseSlug?: string;
    courseName?: string;
    topicSlug?: string;
    topicName?: string;
    topicDescription?: string;
    module: string;
    title: string;
    week: number;
    resourceLink: string;
    stack: string;
    resource_text?: string;
    accentColor?: string;
  },
  token: string
) => {
  const { data } = await api.post(videosURL, payload, {
    headers: buildAuthHeaders(token),
  });

  return data;
};

export const createCourse = async (
  payload: {
    name: string;
    slug?: string;
    description: string;
    category?: string;
    stack?: string;
    level?: string;
    accentColor?: string;
  },
  token: string
) => {
  const { data } = await api.post(coursesURL, payload, {
    headers: buildAuthHeaders(token),
  });

  return data.course;
};

export const createCourseModule = async (
  courseId: string,
  payload: {
    module: string;
    title: string;
    week: number;
    resourceLink: string;
    resource_text?: string;
    stack?: string;
  },
  token: string
) => {
  const { data } = await api.post(`${coursesURL}/${courseId}/modules`, payload, {
    headers: buildAuthHeaders(token),
  });

  return data.module;
};

export const subscribeToTopic = async (
  topicSlug: string,
  token: string,
  dispatch?: AppDispatch
) => {
  const { data } = await api.post(
    `${studentURL}/subscriptions`,
    { topicSlug },
    {
      headers: buildAuthHeaders(token),
    }
  );

  if (dispatch) {
    dispatch(setSubscriptions(data.courses));
  }

  return data.courses;
};

export const unsubscribeFromTopic = async (
  topicSlug: string,
  token: string,
  dispatch?: AppDispatch
) => {
  const { data } = await api.delete(`${studentURL}/subscriptions`, {
    headers: buildAuthHeaders(token),
    data: { topicSlug },
  });

  if (dispatch) {
    dispatch(setSubscriptions(data.courses));
  }

  return data.courses;
};

export const approveAssignment = async (update: any, token: string) => {
  const { data } = await api.put(`${assignmentURL}/${update._id}`, update, {
    headers: buildAuthHeaders(token),
  });

  return data;
};

export const requestAssignmentPrecheck = async (
  payload: any,
  token: string,
  dispatch?: AppDispatch
) => {
  const { data } = await api.post(`${aiURL}/assignments/precheck`, payload, {
    headers: buildAuthHeaders(token),
  });

  if (dispatch) {
    dispatch(setPrecheckResult(data.result));
  }

  return data.result;
};

export const requestAssignmentFeedbackDraft = async (
  assignmentId: string,
  token: string,
  dispatch?: AppDispatch
) => {
  const { data } = await api.post(
    `${aiURL}/assignments/${assignmentId}/feedback-draft`,
    {},
    {
      headers: buildAuthHeaders(token),
    }
  );

  if (dispatch) {
    dispatch(setFeedbackDraft(data.draft));
  }

  return data.draft;
};

export const askResourcesQuestion = async (
  question: string,
  token: string,
  dispatch?: AppDispatch
) => {
  const { data } = await api.post(
    `${aiURL}/resources/ask`,
    { question },
    {
      headers: buildAuthHeaders(token),
    }
  );

  if (dispatch) {
    dispatch(setResourceAnswer(data.result));
  }

  return data.result;
};

export const askAssignmentCoach = async (
  payload: {
    question: string;
    topic: string;
    week: string;
  },
  token: string,
  dispatch?: AppDispatch
) => {
  const { data } = await api.post(`${aiURL}/assignments/coach`, payload, {
    headers: buildAuthHeaders(token),
  });

  if (dispatch) {
    dispatch(setAssignmentCoach(data.result));
  }

  return data.result;
};

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
