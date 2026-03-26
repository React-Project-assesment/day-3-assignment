import { useRef, useState, useEffect } from 'react'

function LoginForm() {
  const emailRef    = useRef(null)
  const passwordRef = useRef(null)
  const [submitted, setSubmitted] = useState(null)
  const [error, setError]         = useState('')

  useEffect(() => {
    emailRef.current.focus()
  }, [])

  function handleSubmit() {
    const email    = emailRef.current.value.trim()
    const password = passwordRef.current.value.trim()

    setError('')
    setSubmitted(null)

    if (!email && !password) return setError('Please enter email and password.')
    if (!email)              return setError('Email address is required.')
    if (!password)           return setError('Password is required.')

    setSubmitted({ email, password })
  }

  return (
    <div className="page">
      <div className="card">

        <div className="card-header">
          {/* <div className="icon">⚛️</div> */}
          <h2>Welcome back</h2>
          <p>Sign in to your account</p>
        </div>

        <div className="form-group">
          <label>Email address</label>
          <input
            ref={emailRef}
            type="email"
            placeholder="you@example.com"
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            ref={passwordRef}
            type="password"
            placeholder="Enter your password"
          />
        </div>

        <button className="btn-submit" onClick={handleSubmit}>
          Sign in
        </button>

        {error && (
          <div className="error-box">{error}</div>
        )}

        {submitted && (
          <div className="success-box">
            <p>Email: <span>{submitted.email}</span></p>
            <p>Password: <span>{'*'.repeat(submitted.password.length)}</span></p>
          </div>
        )}

        {/* We can also add a Sign up link here for users who don't have an account.  */}
        {/* <div className="card-footer">
          Don't have an account? <a>Sign up</a>
        </div> */}

      </div>
    </div>
  )
}

export default LoginForm