import {createContext,useReducer,type ReactNode} from "react";
import type { Student } from "../Models/Student";
import type { StudentAction } from "../Models/StudentAction";
import StudentReducer from "../Reducers/StudentReducer";
import { initialStudents } from "../Components/StudentDashboard";
interface StudentContextType {
    students: Student[];
    dispatch: React.Dispatch<StudentAction>;
}

export const StudentContext =
    createContext<StudentContextType | undefined>(undefined);

interface StudentProviderProps {
    children: ReactNode;
}

export function StudentProvider({
    children
}: StudentProviderProps) {

    const [students, dispatch] = useReducer(
        StudentReducer,initialStudents);

    return (
        <StudentContext.Provider
            value={{ students, dispatch }}
        >
            {children}
        </StudentContext.Provider>
    );
}