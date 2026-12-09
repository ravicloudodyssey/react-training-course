import { Link } from "react-router"

export default function Home() {
    return (
        <div className="home-container">
            <h1>Welcome To My React Application</h1>
            <p>All React Training Tasks</p>

            <div className="home-actions">
                <Link to="/props">Props (data's from parent to child)</Link>

                <Link to="/to-do-app">To-Do List</Link>

                <Link to="/otp-validation">OTP Validation</Link>

                <Link to="/context-api">Counter App useState and Context API</Link>

                <Link to="/weather-api">Weather App using API</Link>

                <Link to="/axios">User Management using Axios</Link>
            </div>
        </div>
    )
}
