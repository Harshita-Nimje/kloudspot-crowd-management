
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    ArrowUpRight,
    Activity,
    Users,
    Clock3,
    ChartNoAxesCombined,
    ShieldCheck,
    Radio,
    MoveUpRight,
} from 'lucide-react'

function Home() {
    const features = [
        {
            icon: Radio,
            title: 'Live crowd monitoring',
            description:
                'Monitor occupancy changes and crowd movement through real-time updates across your venue.',
            detail: 'Real-time visibility',
        },
        {
            icon: ChartNoAxesCombined,
            title: 'Visitor analytics',
            description:
                'Explore footfall, dwell time, occupancy trends, and demographic patterns in one place.',
            detail: 'Understand the data',
        },
        {
            icon: Users,
            title: 'Entry & exit insights',
            description:
                'Examine individual visitor records, entry and exit details, and time spent at your venue.',
            detail: 'Detailed visitor records',
        },
    ]

    return (
        <main className="min-h-screen overflow-hidden bg-[#17151F] text-[#F5F1FA]">

            {/* Navigation */}
            <header className="border-b border-white/[0.07]">
                <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#A78BFA] text-[#17151F]">
                            <Activity size={21} strokeWidth={2.4} />
                        </div>
                        <div>
                            <p className="text-lg font-bold tracking-[-0.7px]">CrowdVision</p>
                            <p className="text-[9px] font-semibold uppercase tracking-[2.5px] text-[#91889F]">
                                Crowd intelligence
                            </p>
                        </div>
                    </Link>

                    {/* <div className="hidden items-center gap-10 text-sm font-medium text-[#A8A0B5] md:flex">
                        <a href="#platform" className="transition hover:text-[#A78BFA]">Platform</a>
                        <a href="#capabilities" className="transition hover:text-[#A78BFA]">Capabilities</a>
                        <a href="#about" className="transition hover:text-[#A78BFA]">About</a>
                    </div> */}

                    <Link
                        to="/login"
                        className="group flex items-center gap-2 rounded-xl bg-[#A78BFA] px-5 py-3 text-sm font-semibold text-[#17151F] transition hover:bg-[#BBA5FF]"
                    >
                        Login
                        <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </nav>
            </header>

            {/* Hero */}
            <section id="platform" className="relative">
                <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-28">

                    <div className="relative z-10">
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/20 bg-[#211E2D] px-4 py-2 text-xs font-semibold text-[#C4AEFF]">
                            <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
                            A clearer view of every crowd
                        </div>

                        <h1 className="max-w-[650px] text-[48px] font-semibold leading-[1.08] tracking-[-2.8px] sm:text-[60px] lg:text-[70px]">
                            Understand
                            <span className="block text-[#A78BFA]">the movement.</span>
                            <span className="block">Manage the moment.</span>
                        </h1>

                        <p className="mt-8 max-w-[480px] text-base leading-8 text-[#A49BAC] sm:text-lg">
                            One connected platform to monitor crowd occupancy, understand
                            visitor patterns, and make better decisions with real-time
                            crowd intelligence.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <Link
                                to="/login"
                                className="group flex items-center gap-3 rounded-xl bg-[#A78BFA] px-7 py-4 text-sm font-semibold text-[#17151F] transition hover:bg-[#BBA5FF]"
                            >
                                Explore dashboard
                                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                            </Link>

                            <a
                                href="#capabilities"
                                className="flex items-center gap-2 px-3 py-4 text-sm font-semibold text-[#B6ADC4] transition hover:text-[#A78BFA]"
                            >
                                Discover platform
                                <ArrowUpRight size={16} />
                            </a>
                        </div>

                        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/[0.08] pt-7">
                            <div className="flex items-center gap-2 text-xs font-medium text-[#A49BAC]">
                                <ShieldCheck size={17} className="text-[#A78BFA]" />
                                Secure access
                            </div>
                            <div className="flex items-center gap-2 text-xs font-medium text-[#A49BAC]">
                                <Radio size={17} className="text-[#A78BFA]" />
                                Live monitoring
                            </div>
                            <div className="flex items-center gap-2 text-xs font-medium text-[#A49BAC]">
                                <ChartNoAxesCombined size={17} className="text-[#A78BFA]" />
                                Visitor analytics
                            </div>
                        </div>
                    </div>

                    {/* Product preview */}

                    <div className="relative flex min-h-[520px] items-center justify-center">

                        {/* Background decoration */}
                        <div className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#A78BFA]/10" />
                        <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#A78BFA]/10" />

                        {/* Main venue panel */}
                        <div className="relative z-10 w-full max-w-[570px] rounded-[28px] border border-white/[0.09] bg-[#211E2D] p-5 shadow-[0_35px_100px_rgba(0,0,0,0.35)] sm:p-7">

                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[2px] text-[#A78BFA]">
                                        Venue intelligence
                                    </p>
                                    <h3 className="mt-2 text-xl font-semibold tracking-tight">
                                        Space activity
                                    </h3>
                                </div>

                                <div className="flex items-center gap-2 rounded-full border border-[#A78BFA]/20 bg-[#A78BFA]/10 px-3 py-2">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#A78BFA]" />
                                    <span className="text-[10px] font-bold tracking-wider text-[#C4AEFF]">
                                        LIVE
                                    </span>
                                </div>
                            </div>

                            {/* Venue map */}
                            <div className="relative mt-7 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#191722] p-5">

                                <div className="absolute inset-0 opacity-20"
                                    style={{
                                        backgroundImage:
                                            'linear-gradient(#76658F 1px, transparent 1px), linear-gradient(90deg, #76658F 1px, transparent 1px)',
                                        backgroundSize: '28px 28px',
                                    }}
                                />

                                <div className="relative">

                                    {/* Floor label */}
                                    <div className="mb-5 flex items-center justify-between">
                                        <span className="text-[10px] font-semibold tracking-[2px] text-[#91889F]">
                                            FLOOR PLAN / LEVEL 01
                                        </span>
                                        <span className="text-[10px] text-[#91889F]">
                                            Spatial view
                                        </span>
                                    </div>

                                    {/* Main floor layout */}
                                    <div className="grid grid-cols-[1fr_1.3fr_1fr] gap-2">

                                        {/* Left wing */}
                                        <div className="flex min-h-[130px] flex-col items-center justify-center rounded-xl border border-[#A78BFA]/25 bg-[#332941] p-3">
                                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#A78BFA]/15 text-[#C4AEFF]">
                                                <Users size={17} />
                                            </div>
                                            <span className="text-xs font-semibold text-[#E1D5F3]">Zone A</span>
                                            <span className="mt-1 text-[9px] text-[#A49BAC]">North wing</span>
                                        </div>

                                        {/* Central area */}
                                        <div className="flex min-h-[130px] flex-col items-center justify-center rounded-xl border border-[#A78BFA]/40 bg-[#40334F] p-3">
                                            <div className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15">
                                                <div className="absolute h-8 w-8 animate-ping rounded-full border border-[#A78BFA]/40" />
                                                <Activity size={20} className="relative text-[#D4C1FF]" />
                                            </div>
                                            <span className="text-xs font-semibold text-white">Main hall</span>
                                            <span className="mt-1 text-[9px] text-[#C0B1D3]">Central zone</span>
                                        </div>

                                        {/* Right wing */}
                                        <div className="flex min-h-[130px] flex-col items-center justify-center rounded-xl border border-[#A78BFA]/25 bg-[#332941] p-3">
                                            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#A78BFA]/15 text-[#C4AEFF]">
                                                <Users size={17} />
                                            </div>
                                            <span className="text-xs font-semibold text-[#E1D5F3]">Zone B</span>
                                            <span className="mt-1 text-[9px] text-[#A49BAC]">East wing</span>
                                        </div>

                                        {/* Connecting corridor */}
                                        <div className="col-span-3 flex h-12 items-center justify-center rounded-lg border border-dashed border-[#A78BFA]/25 bg-[#292334]">
                                            <span className="text-[9px] font-semibold tracking-[3px] text-[#A49BAC]">
                                                MAIN WALKWAY
                                            </span>
                                        </div>

                                        {/* Bottom zones */}
                                        {['Zone C', 'Zone D', 'Zone E'].map((zone) => (
                                            <div
                                                key={zone}
                                                className="flex h-24 flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#292536]"
                                            >
                                                <div className="mb-2 h-3 w-3 rounded-full border-2 border-[#A78BFA] bg-[#A78BFA]/20" />
                                                <span className="text-[10px] font-semibold text-[#D1C1F2]">
                                                    {zone}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Legend */}
                                    <div className="mt-5 flex flex-wrap gap-5 border-t border-white/[0.07] pt-4">
                                        <div className="flex items-center gap-2">
                                            <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
                                            <span className="text-[9px] text-[#A49BAC]">Monitoring zone</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="h-2 w-2 rounded-full border border-[#A78BFA]" />
                                            <span className="text-[9px] text-[#A49BAC]">Connected area</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom information strip */}
                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-xl border border-white/[0.07] bg-[#292536] p-4">
                                    <div className="flex items-center gap-2 text-[#A78BFA]">
                                        <Radio size={15} />
                                        <span className="text-[10px] font-semibold uppercase tracking-wider">
                                            Monitoring
                                        </span>
                                    </div>
                                    <p className="mt-3 text-xs font-medium text-[#D7D0E2]">
                                        Connected zones
                                    </p>
                                </div>

                                <div className="rounded-xl border border-white/[0.07] bg-[#292536] p-4">
                                    <div className="flex items-center gap-2 text-[#A78BFA]">
                                        <ChartNoAxesCombined size={15} />
                                        <span className="text-[10px] font-semibold uppercase tracking-wider">
                                            Analytics
                                        </span>
                                    </div>
                                    <p className="mt-3 text-xs font-medium text-[#D7D0E2]">
                                        Visitor patterns
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating label */}
                        <div className="absolute -bottom-3 -left-2 z-20 hidden items-center gap-3 rounded-xl border border-white/[0.09] bg-[#292536] px-4 py-3 shadow-xl sm:flex">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#A78BFA]/15 text-[#A78BFA]">
                                <Activity size={18} />
                            </div>
                            <div>
                                <p className="text-[11px] font-semibold">Crowd intelligence</p>
                                <p className="mt-1 text-[9px] text-[#91889F]">One connected workspace</p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Introduction */}
            <section id="about" className="border-y border-white/[0.07] bg-[#1D1A28]">
                <div className="mx-auto grid max-w-[1400px] gap-6 px-6 py-12 md:grid-cols-[1fr_1.5fr] md:items-center lg:px-12">
                    <p className="text-xs font-bold uppercase tracking-[2.5px] text-[#A78BFA]">
                        Clarity in every crowd
                    </p>
                    <p className="max-w-3xl text-xl font-medium leading-9 tracking-[-0.5px] text-[#D0C9DA] sm:text-2xl">
                        From real-time occupancy to visitor behaviour, bring your crowd
                        data together in one clear and accessible workspace.
                    </p>
                </div>
            </section>

            {/* Capabilities */}
            <section id="capabilities" className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-28">
                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="mb-4 text-xs font-bold uppercase tracking-[2.5px] text-[#A78BFA]">
                            Platform capabilities
                        </p>
                        <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-1.8px] sm:text-5xl">
                            Everything happening.
                            <span className="block text-[#A78BFA]">In one place.</span>
                        </h2>
                    </div>
                    <p className="max-w-sm text-sm leading-7 text-[#A49BAC]">
                        A unified view of crowd activity designed to make complex visitor
                        information easier to understand.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                    {features.map((feature) => {
                        const Icon = feature.icon
                        return (
                            <article
                                key={feature.title}
                                className="group rounded-2xl border border-white/[0.07] bg-[#211E2D] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A78BFA]/40 hover:bg-[#252131]"
                            >
                                <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-xl bg-[#A78BFA]/10 text-[#A78BFA]">
                                    <Icon size={23} />
                                </div>
                                <h3 className="text-xl font-semibold tracking-tight">{feature.title}</h3>
                                <p className="mt-4 text-sm leading-7 text-[#A49BAC]">
                                    {feature.description}
                                </p>
                                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#A78BFA]">
                                    {feature.detail} <MoveUpRight size={16} />
                                </div>
                            </article>
                        )
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 pb-24 lg:px-12">
                <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-[#A78BFA]/15 bg-[#211E2D] px-8 py-16 sm:px-14 lg:px-20">
                    <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-[#A78BFA]/10" />
                    <div className="absolute -right-5 -top-16 h-72 w-72 rounded-full border border-[#A78BFA]/10" />

                    <div className="relative z-10 max-w-2xl">
                        <p className="mb-5 text-xs font-bold uppercase tracking-[2.5px] text-[#A78BFA]">
                            Get started
                        </p>
                        <h2 className="text-4xl font-semibold leading-tight tracking-[-1.8px] sm:text-5xl">
                            See your space
                            <span className="block text-[#A78BFA]">in a new way.</span>
                        </h2>
                        <p className="mt-6 max-w-lg text-sm leading-7 text-[#A49BAC]">
                            Access your crowd monitoring workspace and explore the
                            information that helps you understand visitor activity.
                        </p>
                        <Link
                            to="/login"
                            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#A78BFA] px-6 py-4 text-sm font-bold text-[#17151F] transition hover:bg-[#BBA5FF]"
                        >
                            Go to login
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/[0.07] bg-[#1D1A28]">
                <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-5 px-6 py-8 sm:flex-row sm:items-center lg:px-12">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#A78BFA] text-[#17151F]">
                            <Activity size={18} />
                        </div>
                        <span className="text-sm font-bold">CrowdVision</span>
                    </div>

                    <p className="text-xs text-[#91889F]">
                        Crowd intelligence. Made clearer.
                    </p>

                    <Link to="/login" className="flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition hover:text-[#C4AEFF]">
                        Login <ArrowUpRight size={15} />
                    </Link>
                </div>
            </footer>

        </main>
    )
}

export default Home
