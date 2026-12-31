import { useStudents } from "../Hooks/useStudents";
import type { Student } from "../Models/Student";

import StudentList from "./StudentList";
export const initialStudents: Student[] = [
    {
        id: 1,
        name: "Amit",
        attendance: 80,
        status: "Active"
    },
    {
        id: 2,
        name: "Sneha",
        attendance: 90,
        status: "Active"
    }
];

function StudentDashboard() {

    const { dispatch } = useStudents();
    const addStudent = () => {

        const student: Student = {
            id: Date.now(),
            name: "Rahul",
            attendance: 0,
            status: "Active"
        };

        dispatch({
            type: "ADD_STUDENT",
            payload: student
        });
    };

    return (
        <div>
        <h2>Student Dashboard</h2>

        <button onClick={addStudent}>
            Add Student
        </button>

        <StudentList />


        </div>
    );
}

export default StudentDashboard;