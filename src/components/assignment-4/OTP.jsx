import { useState, useRef, useEffect } from "react";


function OTP() {
    const [otp, setOtp] = useState(Array(6).fill(""));
    const inputRefs = useRef([]);
    const verifyButtonRef = useRef(null);

    const isOtpComplete = otp.every((digit) => digit !== "");

    useEffect(() => {
        if (isOtpComplete) {
            verifyButtonRef.current?.focus();
        }
    }, [otp, isOtpComplete]);

    const handleChange = (e, index) => {
        const value = e.target.value;

        if (!/^\d?$/.test(value)) return;

        const updatedOTP = [...otp];
        updatedOTP[index] = value;
        setOtp(updatedOTP);

        if (value !== "" && index < otp.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            if (otp[index] !== "") {
                const updatedOTP = [...otp];
                updatedOTP[index] = "";
                setOtp(updatedOTP);
            } else if (index > 0) {
                inputRefs.current[index - 1].focus();
            }
        }

        if (e.key === "ArrowLeft" && index > 0) {
            inputRefs.current[index - 1].focus();
        }

        if (e.key === "ArrowRight" && index < otp.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    }

    const handlePaste = (e) => {
        e.preventDefault();

        const pastedValue = e.clipboardData.getData("text").trim();

        if (!/^\d{6}$/.test(pastedValue)) return;

        setOtp(pastedValue.split(""));

        inputRefs.current[otp.length - 1].focus();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isOtpComplete) return;
        alert("OTP Verified Successfully!");
    }

    const handleReset = (e) => {
        e.preventDefault();

        setOtp(Array(6).fill(""));
        inputRefs.current[0].focus();
    }

    return (
        <div style={{ display: "flex", alignItems: "center", flexDirection: "column", gap: "10px", margin: "auto" }}>
            <h2>OTP Verification</h2>
            <p>Enter the 6-digit code sent to your email address</p>
            <div>
                <form onSubmit={handleSubmit}>
                    {otp.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            value={digit}
                            onChange={((e) => handleChange(e, index))}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            onPaste={handlePaste}
                            inputMode="numeric"
                            maxLength="1" />
                    ))}
                    <br />
                    <button ref={verifyButtonRef} disabled={!isOtpComplete} style={{ cursor: isOtpComplete ? "pointer" : "not-allowed" }}>Verify OTP</button>
                    <button onClick={handleReset} style={{ cursor: "pointer" }}>Reset</button>
                </form>
            </div>
        </div>
    );
}

export default OTP;