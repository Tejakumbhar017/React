
import { useState } from "react";

function Register() {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [students, setStudents] = useState<string[]>([]);

    const handleRegister = (e: React.FormEvent) => {e.preventDefault();

        if (password !== confirmPassword) {
            alert("Password does not match!");
            return;
        }

        setStudents([...students, username + " - " + email]);

        setUsername("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    };

    return (
        <div>

            <h1>Student Registration</h1>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Enter Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">Register</button>

            </form>
            <br></br>
            <h2>Registered Students</h2>

            <ul>
                {students.map((student, index) => (<li key={index}>{student}</li>))}
            </ul>

        </div>
    );
}

export default Register;
