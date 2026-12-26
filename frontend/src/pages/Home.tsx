
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Search,
  Ticket,
  Music2,
  Trophy,
  Palette,
  Mic2,
  Menu,
  X,
  CalendarPlus,
  Share2,
  Sparkles,
  Heart,
  PartyPopper,
  QrCode,
  Gift,
  CheckCircle2,
} from 'lucide-react'

const events = [
  {
    id: 1,
    title: 'Sunburn Arena',
    category: 'Music',
    date: 'JAN 18, 2027',
    location: 'Bengaluru, India',
    price: '₹1,499',
    tag: 'TRENDING',
    gradient: 'from-purple-900 via-violet-700 to-fuchsia-500',
    icon: Music2,
  },
  {
    id: 2,
    title: 'Champions League Night',
    category: 'Sports',
    date: 'JAN 24, 2027',
    location: 'Bengaluru, India',
    price: '₹799',
    tag: 'POPULAR',
    gradient: 'from-blue-950 via-blue-700 to-cyan-500',
    icon: Trophy,
  },
  {
    id: 3,
    title: 'The Art Experience',
    category: 'Arts & Culture',
    date: 'FEB 02, 2027',
    location: 'Hyderabad, India',
    price: '₹499',
    tag: 'NEW',
    gradient: 'from-orange-950 via-orange-700 to-amber-400',
    icon: Palette,
  },
]

const categories = [
  { name: 'Music', icon: Music2 },
  { name: 'Sports', icon: Trophy },
  { name: 'Arts', icon: Palette },
  { name: 'Comedy', icon: Mic2 },
]

const steps = [
  {
    number: '01',
    title: 'Create your event',
    description:
      'Add your event name, date, venue and details. Turn your special occasion into an event.',
    icon: CalendarPlus,
  },
  {
    number: '02',
    title: 'Generate your tickets',
    description:
      'Create beautiful digital tickets for your guests, complete with event details and ticket information.',
    icon: Ticket,
  },
  {
    number: '03',
    title: 'Share with everyone',
    description:
      'Share your event and tickets with friends, family and guests. Bring everyone together.',
    icon: Share2,
  },
]

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [city, setCity] = useState('')

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    document.getElementById('events')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const handleCategory = (category: string) => {
    setSearchText(category)
    document.getElementById('events')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#272333]">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-[#EAE6F2] bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-6">

          {/* LOGO */}
          <Link to="/" className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6845D9] text-white shadow-lg shadow-violet-200">
              <Ticket size={21} />
            </div>

            <div className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap text-sm font-extrabold tracking-tight text-[#272333] sm:text-base">
                Event Ticketing
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#6845D9] sm:text-[10px]">
                Platform
              </span>
            </div>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden items-center gap-9 lg:flex">
            <a href="#create-event" className="text-sm font-semibold text-[#6845D9]">
              Create Event
            </a>

            <a href="#how-it-works" className="text-sm font-medium text-[#777184] transition hover:text-[#6845D9]">
              How It Works
            </a>

            <a href="#events" className="text-sm font-medium text-[#777184] transition hover:text-[#6845D9]">
              Discover
            </a>

            <a href="#organizers" className="text-sm font-medium text-[#777184] transition hover:text-[#6845D9]">
              For Organizers
            </a>
          </div>

          {/* NAV ACTIONS */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* LOCATION */}
            <button
              type="button"
              className="hidden items-center gap-2 rounded-lg border border-[#EAE6F2] px-3 py-2.5 text-sm text-[#555568] transition hover:border-[#B9A5F0] hover:bg-[#F8F7FC] xl:flex"
            >
              <MapPin size={17} className="text-[#6845D9]" />
              Bengaluru
            </button>

            {/* LOGIN */}
            <Link
              to="/login"
              className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-[#6845D9] px-2.5 py-2.5 text-xs font-semibold text-[#6845D9] transition hover:bg-[#F0EAFE] sm:px-4 sm:text-sm"
            >
              Log in
            </Link>

            {/* REGISTER */}
            <Link
              to="/register"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#6845D9] px-2.5 py-3 text-xs font-semibold text-white shadow-md shadow-violet-200 transition duration-200 hover:-translate-y-0.5 hover:bg-[#5635C2] sm:gap-2 sm:px-5 sm:text-sm"
            >
              Register
              <ArrowRight size={15} />
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="ml-0.5 shrink-0 p-1.5 text-[#6845D9] transition hover:bg-[#F0EAFE] sm:ml-1"
            >
              {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="border-t border-[#EAE6F2] bg-white px-6 py-5 lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col gap-5">

              <a href="#create-event" onClick={closeMobileMenu} className="text-sm font-semibold text-[#6845D9]">
                Create Event
              </a>

              <a href="#how-it-works" onClick={closeMobileMenu} className="text-sm font-medium text-[#777184]">
                How It Works
              </a>

              <a href="#events" onClick={closeMobileMenu} className="text-sm font-medium text-[#777184]">
                Discover
              </a>

              <a href="#organizers" onClick={closeMobileMenu} className="text-sm font-medium text-[#777184]">
                For Organizers
              </a>

              <Link to="/login" onClick={closeMobileMenu} className="text-sm font-medium text-[#6845D9]">
                Log in
              </Link>

              <Link to="/register" onClick={closeMobileMenu} className="text-sm font-semibold text-[#6845D9]">
                Register
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="create-event"
        className="relative isolate overflow-hidden bg-gradient-to-br from-[#FBE1F5] via-[#FDFBFF] to-[#DCCFFF] px-6 pb-20 pt-20 md:pb-28 md:pt-28"
      >
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#F5B9E8]/40 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#BDA6FF]/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          {/* HERO TEXT */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-2 text-sm font-semibold text-[#6845D9] shadow-sm backdrop-blur-md">
              <Sparkles size={16} />
              CREATE · INVITE · CELEBRATE
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-[#272333] md:text-6xl">
              Your event.
              <br />
              Your tickets.
              <br />
              <span className="text-[#6845D9]">
                Your memories.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#6F687D] md:text-lg lg:mx-0">
              Create your own events, generate beautiful digital tickets
              and share the joy with your friends, family and loved ones.
              Every celebration deserves an invitation.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Link
                to="/register"
                className="flex items-center justify-center gap-3 rounded-xl bg-[#6845D9] px-7 py-4 font-semibold text-white shadow-lg shadow-violet-300/30 transition hover:-translate-y-0.5 hover:bg-[#5635C2]"
              >
                Create Your Event
                <ArrowRight size={19} />
              </Link>

              <a
                href="#events"
                className="flex items-center justify-center gap-3 rounded-xl border border-white bg-white/80 px-7 py-4 font-semibold text-[#6845D9] transition hover:bg-white"
              >
                Explore Events
              </a>
            </div>

            <div className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-[#777184] lg:justify-start">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#6845D9]" />
                Easy event creation
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#6845D9]" />
                Digital tickets
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#6845D9]" />
                Easy sharing
              </span>
            </div>
          </div>

          {/* TICKET PREVIEW */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="absolute -right-5 -top-7 h-32 w-32 rounded-full bg-[#F5B9E8]/50 blur-3xl" />
            <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-[#BDA6FF]/50 blur-3xl" />

            <div className="relative rotate-1 rounded-3xl border border-white/80 bg-white p-5 shadow-2xl shadow-violet-300/30 sm:p-7">

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#6845D9]">
                    Your invitation
                  </p>
                  <p className="mt-1 text-sm text-[#918A9D]">
                    A little something to celebrate
                  </p>
                </div>

                <div className="rounded-xl bg-[#F0EAFE] p-3 text-[#6845D9]">
                  <Ticket size={25} />
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#6845D9] via-[#8E68DF] to-[#E5A8D9] p-7 text-white sm:p-9">

                <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />
                <div className="absolute -bottom-20 -left-10 h-52 w-52 rounded-full border border-white/20" />

                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">
                    You're invited to
                  </p>

                  <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                    The Celebration
                  </h2>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/85">
                    Good people. Great moments. Memories that last forever.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/25 pt-6">
                    <div>
                      <p className="text-xs text-white/70">DATE</p>
                      <p className="mt-1 font-bold">Your special day</p>
                    </div>

                    <div>
                      <p className="text-xs text-white/70">LOCATION</p>
                      <p className="mt-1 font-bold">Your venue</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 border-t border-dashed border-[#D9D2E6]" />

                <span className="text-xs font-semibold uppercase tracking-widest text-[#A39BAD]">
                  Digital invitation
                </span>

                <div className="h-px flex-1 border-t border-dashed border-[#D9D2E6]" />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-[#272333]">
                    Made to be shared
                  </p>
                  <p className="mt-1 text-xs text-[#918A9D]">
                    Invite the people who matter.
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0EAFE] text-[#6845D9]">
                  <QrCode size={28} />
                </div>
              </div>
            </div>

            {/* FLOATING INVITATION STICKER */}
            <div className="absolute -bottom-5 right-2 z-10 flex rotate-[-5deg] items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl shadow-violet-200/50 transition-transform duration-300 hover:rotate-0 sm:-right-5">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FBE1F5] to-[#E9E0FF] text-[#6845D9]">
                <Heart size={21} />
              </div>

              <div>
                <p className="whitespace-nowrap text-sm font-bold text-[#272333]">
                  Made with love
                </p>
                <p className="whitespace-nowrap text-xs text-[#918A9D]">
                  Every invite tells a story
                </p>
              </div>

              <Sparkles size={17} className="ml-1 shrink-0 text-[#A58AEF]" />
            </div>

          </div>
          {/* END TICKET PREVIEW */}

        </div>
        {/* END HERO GRID */}

      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#6845D9]">
              Simple as that
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#272333] md:text-4xl">
              From your idea to an invitation.
            </h2>

            <p className="mt-4 leading-7 text-[#777184]">
              Turn any occasion into an experience worth sharing.
              Creating and sharing your event should be simple.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-[#EAE6F2] bg-[#FCFAFF] p-7 transition hover:-translate-y-1 hover:border-[#B9A5F0] hover:shadow-xl hover:shadow-violet-100"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0EAFE] text-[#6845D9]">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-[#E5DDF5]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#272333]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#777184]">
                    {step.description}
                  </p>
                </article>
              )
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/register"
              className="inline-flex items-center gap-3 rounded-xl bg-[#6845D9] px-7 py-4 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#5635C2]"
            >
              Start Creating
              <ArrowRight size={19} />
            </Link>
          </div>

        </div>
      </section>

      {/* TICKET SHOWCASE */}
      <section className="bg-[#FCFAFF] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#6845D9]">
              Your moments, your style
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#272333] md:text-4xl">
              Every occasion deserves a ticket.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#777184]">
              From intimate celebrations to exciting gatherings,
              make your invitations feel special.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {/* BIRTHDAY TICKET */}
            <article className="overflow-hidden rounded-2xl border border-[#EAE6F2] bg-white shadow-sm">
              <div className="bg-gradient-to-br from-[#FAD7E8] to-[#F5B8D5] p-7 text-[#713B65]">
                <Gift size={32} />
                <p className="mt-7 text-xs font-bold uppercase tracking-widest">
                  Birthday celebration
                </p>
                <h3 className="mt-2 text-3xl font-extrabold">
                  Let's Party!
                </h3>
                <p className="mt-3 text-sm">
                  Another year, another reason to celebrate.
                </p>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#272333]">
                    Birthday Invitation
                  </span>
                  <span className="text-[#6845D9]">01</span>
                </div>
              </div>
            </article>

            {/* WEDDING TICKET */}
            <article className="overflow-hidden rounded-2xl border border-[#EAE6F2] bg-white shadow-sm">
              <div className="bg-gradient-to-br from-[#F9E8CA] to-[#E9C69B] p-7 text-[#75502E]">
                <Heart size={32} />
                <p className="mt-7 text-xs font-bold uppercase tracking-widest">
                  Wedding celebration
                </p>
                <h3 className="mt-2 text-3xl font-extrabold">
                  Together Forever
                </h3>
                <p className="mt-3 text-sm">
                  Join us as we begin a beautiful journey.
                </p>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#272333]">
                    Wedding Invitation
                  </span>
                  <span className="text-[#6845D9]">02</span>
                </div>
              </div>
            </article>

            {/* PARTY TICKET */}
            <article className="overflow-hidden rounded-2xl border border-[#EAE6F2] bg-white shadow-sm">
              <div className="bg-gradient-to-br from-[#DCD0FF] to-[#BCA8F0] p-7 text-[#49377D]">
                <PartyPopper size={32} />
                <p className="mt-7 text-xs font-bold uppercase tracking-widest">
                  Private party
                </p>
                <h3 className="mt-2 text-3xl font-extrabold">
                  Good Vibes Only
                </h3>
                <p className="mt-3 text-sm">
                  Great music, great people and great memories.
                </p>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#272333]">
                    Party Invitation
                  </span>
                  <span className="text-[#6845D9]">03</span>
                </div>
              </div>
            </article>

          </div>

          <p className="mt-6 text-center text-xs text-[#918A9D]">
            Illustrative ticket designs. Actual ticket customization will be available through the event creation feature.
          </p>

        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-9">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#6845D9]">
              Find your vibe
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#272333]">
              Explore categories
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => handleCategory(category.name)}
                  className="group flex items-center gap-4 rounded-2xl border border-[#EAE6F2] bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#B9A5F0] hover:shadow-lg hover:shadow-violet-100"
                >
                  <div className="rounded-xl bg-[#F0EAFE] p-3 text-[#6845D9] transition group-hover:bg-[#6845D9] group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <span className="font-semibold text-[#272333]">
                    {category.name}
                  </span>

                  <ArrowRight size={17} className="ml-auto text-[#AAA4B5] transition group-hover:text-[#6845D9]" />
                </button>
              )
            })}
          </div>

        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section id="events" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#6845D9]">
                Don't miss out
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#272333]">
                Discover events
              </h2>

              <p className="mt-2 text-sm text-[#777184]">
                Explore experiences and find something worth attending.
              </p>
            </div>

            <a href="#events" className="hidden items-center gap-2 text-sm font-semibold text-[#6845D9] hover:text-[#5635C2] sm:flex">
              View all <ArrowRight size={17} />
            </a>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => {
              const Icon = event.icon

              return (
                <article
                  key={event.id}
                  className="group overflow-hidden rounded-2xl border border-[#EAE6F2] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100"
                >
                  <div className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${event.gradient}`}>
                    <Icon size={90} strokeWidth={1} className="text-white/80 transition duration-500 group-hover:scale-110" />

                    <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/25 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                      {event.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#6845D9]">
                      {event.category}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-[#272333] transition group-hover:text-[#6845D9]">
                      {event.title}
                    </h3>

                    <div className="mt-5 space-y-3 text-sm text-[#777184]">
                      <div className="flex items-center gap-3">
                        <CalendarDays size={17} className="text-[#6845D9]" />
                        {event.date}
                      </div>

                      <div className="flex items-center gap-3">
                        <MapPin size={17} className="text-[#6845D9]" />
                        {event.location}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#EAE6F2] pt-5">
                      <div>
                        <p className="text-xs text-[#918A9D]">Starting from</p>
                        <p className="mt-1 text-xl font-bold text-[#272333]">
                          {event.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        className="flex items-center gap-2 rounded-lg bg-[#F0EAFE] px-4 py-2.5 text-sm font-semibold text-[#6845D9] transition hover:bg-[#6845D9] hover:text-white"
                      >
                        Explore <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

        </div>
      </section>

      {/* ORGANIZER CTA */}
      <section
        id="organizers"
        className="relative isolate mx-6 mb-20 overflow-hidden rounded-3xl border border-[#EADCF9] bg-gradient-to-r from-[#F9DDF3] via-[#F8F2FF] to-[#DCD0FF] px-6 py-16 md:mx-auto md:max-w-7xl md:px-16"
      >
        <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-[#C5ADFF]/50 blur-3xl" />

        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#6845D9]">
              Have something to celebrate?
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#272333] md:text-4xl">
              Bring your people together.
              <br />
              We'll help you get started.
            </h2>

            <p className="mt-4 leading-7 text-[#6F687D]">
              Create your event, invite your guests and make every
              celebration a little more special.
            </p>
          </div>

          <Link
            to="/register"
            className="flex shrink-0 items-center gap-3 rounded-xl bg-[#6845D9] px-7 py-4 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-[#5635C2]"
          >
            Create Your Event
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#EAE6F2] bg-[#FAF9FC] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-[#777184] md:flex-row">

          <Link to="/" className="font-bold text-[#6845D9]">
            Event Ticketing Platform
          </Link>

          <p>
            © 2026 Event Ticketing Platform. Built for experiences that matter.
          </p>

          <div className="flex gap-6">
            <Link to="/login" className="transition hover:text-[#6845D9]">
              Login
            </Link>

            <Link to="/register" className="transition hover:text-[#6845D9]">
              Register
            </Link>
          </div>
        </div>
        <div className="mt-6 border-t border-[#EAE6F2] pt-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#777184]">
            <span>Made with</span>
            <Heart size={14} className="fill-pink-500 text-pink-500" />
            <span>by</span>

            <span className="font-semibold text-[#272333]">
              Mohan Sai Pandeti
            </span>

            <span className="mx-1 text-[#C5BED1]">·</span>

            <a
              href="https://www.linkedin.com/in/mohansaipandeti/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mohan Sai Pandeti on LinkedIn"
              className="inline-flex items-center gap-1.5 transition hover:text-[#6845D9]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
              </svg>
              LinkedIn
            </a>

            <span className="text-[#C5BED1]">·</span>

            <a
              href="https://github.com/MohanSaiPandeti"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mohan Sai Pandeti on GitHub"
              className="inline-flex items-center gap-1.5 transition hover:text-[#6845D9]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.28 1.2-3.08-.12-.3-.52-1.46.12-3.04 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.18 3.2-1.18.64 1.58.24 2.74.12 3.04.75.8 1.2 1.82 1.2 3.08 0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

<div className="mt-8 border-t border-[#EAE6F2] pt-8 text-center">
  <div className="mx-auto max-w-xl">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF1E5] text-2xl">
      ☕
    </div>

    <h3 className="mt-4 text-lg font-bold text-[#272333]">
      Enjoying this project?
    </h3>

    <p className="mt-2 text-sm leading-7 text-[#777184]">
      If you find this platform useful, consider supporting its development.
      Your contribution helps me build, maintain and improve more free,
      open-source applications that everyone can use.
    </p>

    <a
      href="https://buymeacoffee.com/mohansaip7c"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFDD00] px-6 py-3 text-sm font-bold text-[#272333] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="text-lg">☕</span>
      Buy Me a Coffee
      <ArrowRight size={16} />
    </a>

    <p className="mt-3 text-xs text-[#A39BAD]">
      Every contribution, big or small, makes a difference. Thank you for supporting open source!
    </p>
  </div>
</div>

      </footer>

    </main>
  )
}




export default Home
