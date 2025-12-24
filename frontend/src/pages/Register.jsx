
import "../styles/register.css"
import SignUpForm from '../components/SignUpForm.jsx'
import Header from '../components/Header.jsx'
import LogInForm from '../components/LogInForm.jsx'
import { useState } from "react";




function Register() {
    const [IsSignup, setIsSignup] = useState(true)


    const ChangeMethod = (regMethod) => {
        if (regMethod === "signup") {
            setIsSignup(true)

        } else if (regMethod === "login") {
            setIsSignup(false)

        }
    }

    return (
        <div>
            <Header method={"signup"} />


            <div className="row justify-content-end">
                <div className="col-md-6 d-flex  justify-content-center background-register">
                    <h1>Ready to start your adventure?</h1>

                </div>

                <div className="col-md-6 d-flex flex-column justify-content-start align-items-center" style={{ paddingTop: '50px' }}>
                    <div className="signup-login-btns d-grid gap-2 d-md-flex justify-content-md-center">
                        <button onClick={() => ChangeMethod("signup")} className="btn signup-btn" style={{
                            backgroundColor: IsSignup ? "#007bff" : "#EDEDED", 
                            color: IsSignup ? "white" : "black",         
                            border: "1px solid black",
                            borderRadius: "15px",
                            padding: '8px',
                            width: '100px'                 
                        }}>Sign Up</button>
                        <button onClick={() => ChangeMethod("login")} className="btn login-btn" style={{
                            backgroundColor: !IsSignup ? "#007bff" : "#EDEDED", 
                            color: !IsSignup ? "white" : "black",
                            border: "1px solid black",
                            borderRadius: "15px",
                            padding: '8px',
                            width: '100px'

                        }}>Log In</button>
                    </div>

                    {IsSignup ? (
                        <div className="w-100 d-flex flex-column align-items-center">
                            <h4>Sign Up</h4>
                            <SignUpForm />
                        </div>
                    ) : (
                        <div className="w-100 d-flex flex-column align-items-center background-login">
                            <h2>Already have an account?</h2>
                            <LogInForm />
                        </div>
                    )}
                </div>

            </div>

          



        </div >
    )

}

export default Register;