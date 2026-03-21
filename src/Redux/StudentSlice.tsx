import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  student: {
    firstName: "Ava",
    middleName: "M.",
    lastName: "Mensah",
    indexNumber: 230184,
    phone: "+49 151 5555 0101",
    assignments: [
      {
        _id: "demo-a1",
        topic: "Html & Css",
        approved: true,
        week: "1",
        github_link: "https://github.com/demo/student-html",
        demo_link: "https://student-html-demo.vercel.app",
      },
      {
        _id: "demo-a2",
        topic: "Responsive (Bootstrap)",
        approved: false,
        week: "3",
        github_link: "https://github.com/demo/student-responsive",
        demo_link: "",
      },
    ],
    courses: ["frontend-foundations", "responsive-ui-systems"],
    email: "ava.demo@studenthub.dev",
    gen: "2026",
    gender: "Female",
    gardianEmail: "guardian.demo@studenthub.dev",
    profileUrl: "",
    _id: "demo-student",
    dayOfBirth: "2004-08-11",
  },
  tutor: {
    firstName: "Noah",
    middleName: "",
    lastName: "Addison",
    staffId: 8042,
    phone: "+49 151 5555 0202",
    email: "noah.demo@tutorhub.dev",
    gen: "",
    gender: "Male",
    profileUrl: "",
    _id: "demo-tutor",
  },
};

export const StudentSlice = createSlice({
  name: "Student",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.student = action.payload;
    },
    addTutor: (state, action) => {
      state.tutor = action.payload;
    },
    setStudentCourses: (state, action) => {
      state.student.courses = action.payload;
    },
  },
});

export const { addStudent, addTutor, setStudentCourses } = StudentSlice.actions;

export default StudentSlice.reducer;
