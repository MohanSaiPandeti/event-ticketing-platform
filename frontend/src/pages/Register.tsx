
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Ticket,
  Eye,
  EyeOff,
  User,
  Mail,
  Phone,
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react'

import weddingBoy from '../assets/event_boy.png'

function Register() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (!acceptedTerms) {
      setError('Please accept the Terms and Conditions.')
      return
    }

    alert('Registration UI is ready. Backend integration will come later.')
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FBEAF7] via-[#FDFBFF] to-[#E9E0FF] px-4 py-6 sm:px-6 lg:py-12">

      {/* BACK BUTTON */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-[#EAE6F2] bg-white px-4 py-2 text-sm font-semibold text-[#6845D9] shadow-sm transition hover:bg-[#F8F7FC] hover:shadow-md sm:left-6 sm:top-6"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* MAIN REGISTRATION CARD */}
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl shadow-violet-200/40 md:grid-cols-2">

        {/* MOBILE IMAGE BANNER */}
        <section className="relative h-48 overflow-hidden md:hidden">
          <img
            src={weddingBoy}
            alt="Guest enjoying an Indian wedding celebration"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#241638]/85 via-[#5A327B]/20 to-transparent" />

          <div className="relative z-10 flex h-full flex-col justify-between p-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6845D9] text-white shadow-lg">
                <Ticket size={22} />
              </div>

              <div className="leading-tight">
                <span className="block text-lg font-extrabold text-white">
                  Event Ticketing
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E8D9FF]">
                  Platform
                </span>
              </div>
            </Link>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F3D6B5]">
                Celebrate every moment
              </p>

              <h2 className="mt-1 text-2xl font-extrabold leading-tight text-white">
                Make memories.
                <span className="block text-[#F5D8B8]">
                  Celebrate together.
                </span>
              </h2>
            </div>
          </div>
        </section>

        {/* DESKTOP IMAGE PANEL */}
        <section className="relative hidden min-h-[800px] overflow-hidden md:flex">
          <img
            src={weddingBoy}
            alt="Guest enjoying an Indian wedding celebration"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#241638]/85 via-[#5A327B]/20 to-transparent" />

          <div className="relative z-10 flex w-full flex-col justify-between p-10 lg:p-12">

            {/* BRAND LOGO */}
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6845D9] text-white shadow-lg">
                <Ticket size={24} />
              </div>

              <div className="leading-tight">
                <span className="block text-xl font-extrabold text-white">
                  Event Ticketing
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8D9FF]">
                  Platform
                </span>
              </div>
            </Link>

            {/* BRAND MESSAGE */}
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#F3D6B5]">
                Celebrate every moment
              </p>

              <h1 className="text-4xl font-extrabold leading-tight text-white lg:text-5xl">
                Make memories.
                <br />
                Celebrate together.
                <br />
                <span className="text-[#F5D8B8]">
                  Experience more.
                </span>
              </h1>

              <p className="mt-6 max-w-sm leading-7 text-white/90">
                From beautiful weddings to unforgettable celebrations,
                discover experiences worth remembering.
              </p>
            </div>

            <p className="text-sm text-white/80">
              Your next unforgettable experience awaits.
            </p>

          </div>
        </section>

        {/* RIGHT REGISTRATION FORM */}
        <section className="flex flex-col justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-12">

          {/* FORM HEADING */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EADCF9] bg-[#F8F0FF] px-3 py-1.5 text-xs font-semibold text-[#6845D9]">
              <Sparkles size={14} />
              Get started
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#272333] sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#777184]">
              Join us and discover amazing events.
            </p>
          </div>

          {/* REGISTRATION FORM */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* FULL NAME */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-semibold text-[#383344]"
              >
                Full name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <User size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label
                htmlFor="registerEmail"
                className="mb-2 block text-sm font-semibold text-[#383344]"
              >
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <Mail size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="registerEmail"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />
              </div>
            </div>

            {/* PHONE */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-semibold text-[#383344]"
              >
                Phone number
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <Phone size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label
                htmlFor="registerPassword"
                className="mb-2 block text-sm font-semibold text-[#383344]"
              >
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <LockKeyhole size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="registerPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-[#927DBB] transition hover:text-[#6845D9]"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-[#383344]"
              >
                Confirm password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <LockKeyhole size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  className="text-[#927DBB] transition hover:text-[#6845D9]"
                >
                  {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* TERMS */}
            <label className="flex cursor-pointer items-start gap-3 text-sm text-[#777184]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#6845D9]"
              />

              <span>
                I agree to the{' '}
                <a
                  href="#terms"
                  className="font-semibold text-[#6845D9] hover:text-[#5635C2]"
                >
                  Terms and Conditions
                </a>{' '}
                and{' '}
                <a
                  href="#privacy"
                  className="font-semibold text-[#6845D9] hover:text-[#5635C2]"
                >
                  Privacy Policy
                </a>.
              </span>
            </label>

            {/* ERROR MESSAGE */}
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600"
              >
                {error}
              </p>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#6845D9] py-4 font-semibold text-white shadow-lg shadow-violet-200 transition duration-200 hover:-translate-y-0.5 hover:bg-[#5635C2] hover:shadow-xl"
            >
              Register
              <ArrowRight size={19} />
            </button>

          </form>

          {/* LOGIN LINK */}
          <p className="mt-7 text-center text-sm text-[#777184]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-[#6845D9] transition hover:text-[#5635C2]"
            >
              Log In
            </Link>
          </p>

          {/* BACK TO HOME */}
          <Link
            to="/"
            className="mt-8 text-center text-xs font-medium text-[#918A9D] transition hover:text-[#6845D9]"
          >
            ← Back
          </Link>

        </section>
      </div>
    </main>
  )
}

export default Register
