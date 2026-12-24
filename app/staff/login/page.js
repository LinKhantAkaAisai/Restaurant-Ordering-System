'use client'
import { useActionState } from 'react'
import { login } from '../../actions'

export default function StaffLogin() {
  const [state, action, pending] = useActionState(login, {})
  return (
    <div className="staff-login">
      <form className="staff-login__card" action={action}>
        <span className="chip staff-login__chip">Staff access</span>
        <h1 className="staff-login__title">Sign in to the counter</h1>
        <p className="staff-login__sub">Enter your name and counter PIN.</p>
        <label className="field"><span className="field__label">Name</span><input className="field__input" name="name" /></label>
        <label className="field"><span className="field__label">PIN</span><input className="field__input" name="pin" type="password" inputMode="numeric" required /></label>
        {state.error && <p className="staff-login__error">{state.error}</p>}
        <button className="btn btn-primary staff-login__submit" disabled={pending}>Sign in</button>
      </form>
    </div>
  )
}