import { useNavigate } from 'react-router';
import '../OtpVerified.css';

export default function OtpVerified() {

    const navigate = useNavigate();

    return (
        <div className="verified-container">

            <div className="verified-card">

                <div className="success-icon">
                    ✓
                </div>

                <h1>OTP Verified!</h1>

                <p className="success-message">
                    You now Redirect / Navigate to this page using useNavigate().
                </p>

                <p className="success-description">
                    once the handleVerify operation is done it navigates the user to this page
                </p>

                <button
                    className="home-button"
                    onClick={() => navigate('/')}
                >
                    Go to Home
                </button>

            </div>

        </div>
    );
}