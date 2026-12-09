import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router';

const maxLength = 6// Maximum length of the OTP

export default function OTPVerification() {

    const navigate = useNavigate();

    const [otp, setOtp] = useState(Array(maxLength).fill('')); // State to hold the OTP digits one array stores all the digits of the OTP
    const inputRefs = useRef([]); // Ref to hold references to the input fields for OTP digits


    // [...otp] is used to create a copy of the otp array, and then we update the value at the specified index with the new value.
    // updates the digit in the specific position of the otp array  
    // then updates the state with the new otp array using setOtp(updatedOtp), which triggers a re-render of the component.

    const handleChange = (value, index) => {

        if (value !== '' && !/^\d$/.test(value)) {
            return;                                   // Only allow digits (0-9) not the numeric values or any other characters.
        }

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < maxLength - 1) {
            inputRefs.current[index + 1]?.focus();  // Move focus to the next input field if the current field is filled
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus(); // Move focus to the previous input field if the current field is empty and backspace is pressed
        }
    }

    const isCompleted = otp.every((digit) => digit !== ''); // Check if all OTP digits are filled

    const handlePaste = (e) => {
        e.preventDefault(); // Prevent the default paste behavior

        const pastedData = e.clipboardData.getData('text').trim();

        if (!/^\d{6}$/.test(pastedData)) { // Check if the pasted data contains only digits
            return; // If not, ignore the paste action
        }

        const newOtp = pastedData.split(''); // Split the pasted data into individual digits and limit to maxLength

        setOtp(newOtp); // Update the OTP state with the pasted digits

        inputRefs.current[maxLength - 1]?.focus(); // Move focus to the last filled input field after pasting
    };

    const handleReset = () => {
        setOtp(Array(maxLength).fill('')); // Reset the OTP state to an array of empty strings || clears all six digits
        inputRefs.current[0]?.focus(); // Move focus back to the first input field 
    };

    const handleVerify = () => {
        if (isCompleted) {
            alert(`${otp.join('')} OTP entered successfully`); // Show an alert with the entered OTP
            navigate('/otp-verified')  // this navigates the user to the otp verified pages when this orperation is done 
        }
    };

    useEffect(() => {
        if (isCompleted) {
            console.log('OTP Entered:', otp.join(''));
        }
    }, [isCompleted, otp]);  // whenever their is changes in the otp or isCompleted state, the useEffect will run and log the entered OTP to the console.


    return (
        <div className="otp-verification">
            <div className="otp-container">
                <h2>OTP Verification</h2>
                <p>Please enter the OTP sent to your email/phone.</p>
            </div>

            {/* Dynamic OTP input fields using map */}

            <div className="otp-inputs">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onPaste={handlePaste}
                        ref={el => inputRefs.current[index] = el}
                        onChange={(e) => handleChange(e.target.value, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)} />
                ))}
            </div>

            {/* value={otp[0]} = connects the input field to the specific OTP digit in the array */}

            <div className="otp-actions">
                {/* onclick event calls the handleVerify function and !isCompleted makes the button disabled until all digits are entered */}
                <button className="verify-btn" disabled={!isCompleted} onClick={handleVerify}>
                    Verify
                </button>
                {/* onclick event calls the handleReset function */}
                <button className="reset-btn" onClick={handleReset}>
                    Reset
                </button>
            </div>
        </div>
    )
}
