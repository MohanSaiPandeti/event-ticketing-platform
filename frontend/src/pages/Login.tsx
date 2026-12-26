
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Ticket,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react'
import partyGirl from '../assets/party-girl.png'

function Login() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert('Login UI is ready. Backend authentication will be connected later.')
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

      {/* MAIN LOGIN CARD */}
      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/80 bg-white shadow-2xl shadow-violet-200/40 md:min-h-[700px] md:grid-cols-2">

        {/* MOBILE IMAGE BANNER */}
        <section className="relative h-48 overflow-hidden md:hidden">
          <img
            src={partyGirl}
            alt="Woman enjoying a live music festival"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#241638]/90 via-[#5A327B]/35 to-[#E8A8DF]/20" />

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
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F3C7F0]">
                More than just events
              </p>

              <h2 className="mt-1 text-2xl font-extrabold leading-tight text-white">
                Feel the music.
                <span className="block text-[#E7C6FF]">
                  Make memories.
                </span>
              </h2>
            </div>
          </div>
        </section>

        {/* DESKTOP IMAGE PANEL */}
        <section className="relative hidden overflow-hidden md:flex">
          <img
            src={partyGirl}
            alt="Woman enjoying a live music festival"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#241638]/90 via-[#5A327B]/30 to-[#E8A8DF]/20" />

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
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#F3C7F0]">
                More than just events
              </p>

              <h1 className="text-4xl font-extrabold leading-tight text-white lg:text-5xl">
                Feel the music.
                <br />
                Live the moment.
                <br />
                <span className="text-[#E7C6FF]">
                  Make memories.
                </span>
              </h1>

              <p className="mt-6 max-w-sm leading-7 text-white/85">
                Discover unforgettable experiences, connect with people
                and find your next favourite event.
              </p>
            </div>

            <p className="text-sm text-white/75">
              Your next unforgettable experience awaits.
            </p>
          </div>
        </section>

        {/* RIGHT LOGIN PANEL */}
        <section className="flex flex-col justify-center px-6 py-9 sm:px-12 sm:py-12 lg:px-16">

          {/* FORM HEADING */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#EADCF9] bg-[#F8F0FF] px-3 py-1.5 text-xs font-semibold text-[#6845D9]">
              <Sparkles size={14} />
              Welcome back
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-[#272333] sm:text-4xl">
              Log in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#777184]">
              Enter your details to log in to your Event Ticketing Platform account.
            </p>
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">

            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#383344]"
              >
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <Mail size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent py-4 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-[#383344]"
                >
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs font-semibold text-[#6845D9] transition hover:text-[#5635C2]"
                >
                  Forgot password?
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#EAE6F2] bg-[#FAF9FC] px-4 transition focus-within:border-[#A78BFA] focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100">
                <LockKeyhole size={19} className="shrink-0 text-[#927DBB]" />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent py-4 text-sm text-[#272333] outline-none placeholder:text-[#AAA4B5]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#927DBB] transition hover:text-[#6845D9]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}
            <label className="flex cursor-pointer items-center gap-3 text-sm text-[#777184]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-[#6845D9]"
              />
              Remember me
            </label>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#6845D9] py-4 font-semibold text-white shadow-lg shadow-violet-200 transition duration-200 hover:-translate-y-0.5 hover:bg-[#5635C2] hover:shadow-xl"
            >
              Log In
              <ArrowRight size={19} />
            </button>

          </form>

          {/* REGISTER LINK */}
          <p className="mt-8 text-center text-sm text-[#777184]">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-bold text-[#6845D9] transition hover:text-[#5635C2]"
            >
              Register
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

export default Login
