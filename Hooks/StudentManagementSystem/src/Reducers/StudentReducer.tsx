import type { Student } from "../Models/Student";

import type { StudentAction } from "../Models/StudentAction";

function StudentReducer(
    state: Student[],
    action: StudentAction
): Student[] {

    switch (action.type) {

        case "ADD_STUDENT":
            return [...state, action.payload];

        case "REMOVE_STUDENT":
            return state.filter(
                student => student.id !== action.payload
            );

        case "MARK_ATTENDANCE":
            return state.map(student =>
                student.id === action.payload
                    ? {
                        ...student,
                        attendance: student.attendance + 1
                    }
                    : student
            );

        case "UPDATE_STATUS":
            return state.map(student =>
                student.id === action.payload.id
                    ? {
                        ...student,
                        status: action.payload.status
                    }
                    : student
            );

        default:
            return state;
    }
}
export default StudentReducer;