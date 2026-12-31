import type { Student } from "./Student";

export type StudentAction =
    | {
        type: "ADD_STUDENT";
        payload: Student;
      }
    | {
        type: "REMOVE_STUDENT";
        payload: number;
      }
    | {
        type: "MARK_ATTENDANCE";
        payload: number;
      }
    | {
        type: "UPDATE_STATUS";
        payload: {
            id: number;
            status: "Active" | "Inactive";
        };
      };