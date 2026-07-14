import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  emailChanged,
  passwordChanged,
  rememberMeToggled,
  showPasswordToggled,
  validationFailed,
  submitLogin,
  validate
} from './authSlice'
import './Login.css'

function Login() {
  const dispatch = useAppDispatch()
  const { email, password, rememberMe, showPassword, status, errors, formError } =
    useAppSelector((state) => state.auth)

  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({})
  const emailRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    emailRef.current?.focus()
  }, [])

  const liveErrors = validate(email, password)
  const emailError = touched.email ? errors.email ?? liveErrors.email : undefined
  const passwordError = touched.password ? errors.password ?? liveErrors.password : undefined

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setTouched({ email: true, password: true })
    const foundErrors = validate(email, password)
    if (foundErrors.email || foundErrors.password) {
      dispatch(validationFailed())
      return
    }
    dispatch(submitLogin())
  }

  const isLoading = status === 'loading'
  const isSuccess = status === 'succeeded'

  return (
    <div className="scene">
      <div className="card" role="main">
        <div className="crest" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="crest-svg">
            <circle className="ring ring-outer" cx="60" cy="60" r="52" />
            <circle className="ring ring-inner" cx="60" cy="60" r="40" />
            <circle className="keyhole-cap" cx="60" cy="52" r="11" />
            <path className="keyhole-stem" d="M53 60 L67 60 L62 78 L58 78 Z" />
          </svg>
        </div>

        <h1 className="headline">Welcome back</h1>
        <p className="subline">Sign in to access your vault.</p>

        {isSuccess ? (
          <div className="success-panel" role="status">
            <p className="success-title">You&rsquo;re in.</p>
            <p className="success-text">Signed in as {email}. (UI demo only &mdash; no backend attached.)</p>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit} noValidate>
            {formError && (
              <div className="form-error" role="alert">
                {formError}
              </div>
            )}

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                ref={emailRef}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => dispatch(emailChanged(e.target.value))}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'email-error' : undefined}
                placeholder="you@example.com"
              />
              {emailError && (
                <span className="field-error" id="email-error">
                  {emailError}
                </span>
              )}
            </div>

            <div className="field">
              <div className="field-label-row">
                <label htmlFor="password">Password</label>
                <button
                  type="button"
                  className="link-button"
                  onClick={() => dispatch(showPasswordToggled())}
                  aria-pressed={showPassword}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => dispatch(passwordChanged(e.target.value))}
                onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={passwordError ? 'password-error' : undefined}
                placeholder="Enter your password"
              />
              {passwordError && (
                <span className="field-error" id="password-error">
                  {passwordError}
                </span>
              )}
            </div>

            <div className="row-between">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => dispatch(rememberMeToggled())}
                />
                <span>Remember me</span>
              </label>
              <a className="text-link" href="#forgot">
                Forgot password?
              </a>
            </div>

            <button className="submit-button" type="submit" disabled={isLoading}>
              {isLoading ? <span className="spinner" aria-hidden="true" /> : null}
              {isLoading ? 'Signing in' : 'Sign in'}
            </button>

            <p className="footer-text">
              No account? <a href="#create">Create one</a>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default Login
