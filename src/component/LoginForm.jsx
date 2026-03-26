import { useRef, useState, useEffect } from 'react'

/**
 * LoginForm Component
 *
 * A React functional component that renders a login form with email and password fields.
 * Features real-time validation, form state management, and user feedback.
 */
function LoginForm() {
  // Refs for accessing DOM elements directly
  const emailRef    = useRef(null)    // Reference to email input field
  const passwordRef = useRef(null)    // Reference to password input field

  // State variables for managing component data
  const [submitted, setSubmitted] = useState(null)     // Stores submitted form data
  const [error, setError]         = useState('')       // General error message
  const [emailError, setEmailError] = useState('')     // Email-specific error message
  const [passwordError, setPasswordError] = useState('') // Password-specific error message
  const [isFormValid, setIsFormValid] = useState(false)  // Tracks overall form validity

  // useEffect hook to focus email input when component mounts
  useEffect(() => {
    emailRef.current.focus()  // Automatically focus the email field on page load
  }, [])  // Empty dependency array means this runs only once on mount

  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/  // Regular expression for email validation
    if (!email.trim()) {
      return 'Email address is required.'  // Check if email is empty
    }
    if (!emailRegex.test(email)) {
      return 'Please enter a valid email address.'  // Check if email format is valid
    }
    return ''  // Return empty string if validation passes
  }

  // Password validation function
  const validatePassword = (password) => {
    if (!password.trim()) {
      return 'Password is required.'  // Check if password is empty
    }
    if (password.length < 6) {
      return 'Password must be at least 6 characters long.'  // Check minimum length
    }
    if (password.length > 6) {
      return 'Password must not exceed 6 characters.'  // Check maximum length
    }
    return ''  // Return empty string if validation passes
  }

  // Handle email input change
  const handleEmailChange = () => {
    const email = emailRef.current.value  // Get current email input value
    const error = validateEmail(email)    // Validate the email
    setEmailError(error)                  // Update email error state
    updateFormValidity()                  // Check overall form validity
  }

  // Handle password input change
  const handlePasswordChange = () => {
    const password = passwordRef.current.value  // Get current password input value
    const error = validatePassword(password)    // Validate the password
    setPasswordError(error)                     // Update password error state
    updateFormValidity()                        // Check overall form validity
  }

  // Update form validity based on both fields
  const updateFormValidity = () => {
    const email = emailRef.current.value        // Get current email value
    const password = passwordRef.current.value  // Get current password value
    const emailValid = validateEmail(email) === ''      // Check if email is valid
    const passwordValid = validatePassword(password) === ''  // Check if password is valid
    setIsFormValid(emailValid && passwordValid)  // Form is valid only if both fields are valid
  }

  // Handle form submission
  function handleSubmit() {
    const email    = emailRef.current.value.trim()  // Get and trim email value
    const password = passwordRef.current.value.trim()  // Get and trim password value

    setError('')        // Clear any general errors
    setSubmitted(null)  // Clear any previous submission data

    const emailErr = validateEmail(email)      // Validate email
    const passwordErr = validatePassword(password)  // Validate password

    if (emailErr || passwordErr) {  // If either field has an error
      setEmailError(emailErr)       // Set email error
      setPasswordError(passwordErr) // Set password error
      return  // Stop form submission
    }

    setSubmitted({ email, password })  // Store successful submission data

    // Clear input fields and reset validation state after successful submit
    emailRef.current.value = ''
    passwordRef.current.value = ''
    setEmailError('')
    setPasswordError('')
    setIsFormValid(false)
    setError('')
  }

  return (
    <div className="page">
      <div className="card">

        <div className="card-header">
          {/* <div className="icon">⚛️</div> */}
          <h2>Welcome back</h2>
          <p>Sign in to your account</p>
        </div>

        {/* Email input field with validation */}
        <div className="form-group">
          <label>Email address</label>
          <input
            ref={emailRef}
            type="email"
            placeholder="you@example.com"
            className={emailError ? 'input-error' : ''}  // Apply error styling if there's an email error
            onChange={handleEmailChange}  // Validate email on every change
          />
          {emailError && <div className="field-error">{emailError}</div>}  {/* Show email error if exists */}
        </div>

        {/* Password input field with validation */}
        <div className="form-group">
          <label>Password</label>
          <input
            ref={passwordRef}
            type="password"
            placeholder="Enter your password"
            className={passwordError ? 'input-error' : ''}  // Apply error styling if there's a password error
            onChange={handlePasswordChange}  // Validate password on every change
            maxLength={6}  // Prevent entering more than 6 characters
          />
          {passwordError && <div className="field-error">{passwordError}</div>}  {/* Show password error if exists */}
        </div>

        {/* Submit button - disabled when form is invalid */}
        <button
          className={`btn-submit ${!isFormValid ? 'btn-disabled' : ''}`}  // Apply disabled styling when form is invalid
          onClick={handleSubmit}  // Handle form submission
          disabled={!isFormValid}  // Disable button when form is invalid
        >
          Sign in
        </button>

        {/* General error message display */}
        {error && (
          <div className="error-box">{error}</div>
        )}

        {/* Success message with submitted data */}
        {submitted && (
          <div className="success-box">
            <p>Email: <span>{submitted.email}</span></p>
            <p>Password: <span>{'*'.repeat(submitted.password.length)}</span></p>  {/* Mask password with asterisks */}
          </div>
        )}

        {/* We can also add a Sign up link here for users who don't have an account.  */}

      </div>
    </div>
  )
}

export default LoginForm