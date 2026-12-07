import React, { useState, useRef, useEffect } from "react";
import "./OTPVerification.css";

const OTPVerification = () => {

    // Store six OTP digits
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);

    // Store input references
    const inputRefs = useRef([]);

    // Check whether OTP is completed
    const [isComplete, setIsComplete] = useState(false);

    // Check OTP whenever it changes
    useEffect(() => {
        if (otp.every((digit) => digit !== "")) {
            setIsComplete(true);
        } else {
            setIsComplete(false);
        }
    }, [otp]);

    // Handle input change
    const handleChange = (e, index) => {

        const value = e.target.value;

        // Allow only numbers
        if (!/^\d$/.test(value)) {
            return;
        }

        const newOtp = [...otp];

        newOtp[index] = value;

        setOtp(newOtp);

        // Move to next input
        if (index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    // Handle Backspace and arrow keys
    const handleKeyDown = (e, index) => {

        if (e.key === "Backspace") {

            const newOtp = [...otp];

            if (otp[index] !== "") {
                newOtp[index] = "";
                setOtp(newOtp);
            } else if (index > 0) {
                inputRefs.current[index - 1].focus();
            }
        }

        // Move left
        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1].focus();
        }

        // Move right
        if (e.key === "ArrowRight" && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    // Handle paste
    const handlePaste = (e) => {

        e.preventDefault();

        const value = e.clipboardData.getData("text").trim();

        if (!/^\d{6}$/.test(value)) {
            return;
        }

        setOtp(value.split(""));

        inputRefs.current[5].focus();
    };

    // Reset OTP
    const handleReset = () => {

        setOtp(["", "", "", "", "", ""]);

        inputRefs.current[0].focus();
    };

    // Verify OTP
    const handleVerify = () => {
        alert("Your OTP is: " + otp.join(""));
    };

    return (
        <div className="otp-container">

            <h2>OTP Verification</h2>

            <p>Enter your 6-digit OTP</p>

            <div className="otp-inputs">

                {otp.map((digit, index) => (

                    <input
                        key={index}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        ref={(element) => {
                            inputRefs.current[index] = element;
                        }}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        onPaste={handlePaste}
                    />

                ))}

            </div>

            <div className="otp-buttons">

                <button
                    onClick={handleVerify}
                    disabled={!isComplete}
                >
                    Verify OTP
                </button>

                <button onClick={handleReset}>
                    Reset
                </button>

            </div>

        </div>
    );
};

export default OTPVerification;
