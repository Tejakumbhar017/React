
import { useStudents } from "../Hooks/useStudents";

function StudentList() {

    const { students, dispatch } = useStudents();

    return (
        <div>

            <h2>Student List</h2>

            {students.map(student => (

                <div key={student.id}>

                    <h3>{student.name}</h3>

                    <p>
                        Attendance: {student.attendance}%
                    </p>

                    <p>
                        Status: {student.status}
                    </p>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "MARK_ATTENDANCE",
                                payload: student.id
                            })
                        }
                    >
                        Mark Attendance
                    </button>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "UPDATE_STATUS",
                                payload: {
                                    id: student.id,
                                    status: student.status === "Active"
                                        ? "Inactive"
                                        : "Active"
                                }
                            })
                        }
                    >
                        Change Status
                    </button>

                    <button
                        onClick={() =>
                            dispatch({
                                type: "REMOVE_STUDENT",
                                payload: student.id
                            })
                        }
                    >
                        Remove Student
                    </button>

                    <hr />

                </div>

            ))}

        </div>
    );
}

export default StudentList;
