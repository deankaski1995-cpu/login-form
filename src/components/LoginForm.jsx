import { useState } from "react";

export function LoginForm () {
  const [isPassword, setIsPassword] = useState(true);

  function passwordToggle (){
    setIsPassword(!isPassword)
  }
  
  return(
    <div>
      <input type="text" placeholder="Email"
      className="login-input"
      />
      <div>
        <input type={isPassword ? 'password' : 'text'} placeholder="Password"
        className="login-input"
        />
        <button
        className = "toggle-password-button"
        onClick={passwordToggle}>
          {isPassword ? 'Show' : 'Hide'}
        </button>
      </div>
      <button
      className="login-button"
      >Login</button>
      <button
      className="login-button"
      >Sign up</button>
    </div>
  )
}