
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    Eye, EyeOff, Users, LockKeyhole, Mail,
    ArrowRight, Activity, ShieldCheck, Radio,
    TrendingUp, Zap
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Login = () => {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!email.trim() || !password) {
            setError('Please enter your email and password.')
            return
        }

        try {
            setIsSubmitting(true)
            await login(email.trim(), password)
            navigate('/overview', { replace: true })
        } catch (err) {
            setError(err.message || 'Unable to login. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="min-h-screen bg-[#17151F] flex items-center justify-center p-4 sm:p-6 lg:p-10">

            <div className="w-full max-w-[1180px] min-h-[680px] grid lg:grid-cols-2 bg-[#393044] rounded-[28px] overflow-hidden border border-white/[0.08] shadow-[0_30px_100px_rgba(0,0,0,0.4)]">

                {/* LEFT PANEL */}
                <section className="relative hidden lg:flex flex-col justify-between bg-[#17151F] px-12 xl:px-16 py-12 overflow-hidden">

                    {/* Background decoration */}
                    <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full border border-white/[0.06]" />
                    <div className="absolute -top-20 -right-12 w-[340px] h-[340px] rounded-full border border-white/[0.06]" />
                    <div className="absolute bottom-[-180px] left-[-130px] w-[450px] h-[450px] rounded-full bg-[#A78BFA]/15 blur-[90px]" />
                    <div className="absolute top-[35%] right-[-100px] w-[250px] h-[250px] rounded-full bg-[#A78BFA]/10 blur-[80px]" />

                    {/* Brand */}
                    <div className="relative z-10 flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#A78BFA] flex items-center justify-center shadow-lg shadow-[#A78BFA]/20">
                            <Users size={23} className="text-[#17151F]" />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold text-[#F5F3FA] tracking-tight">
                                Kloudspot
                            </h1>
                            <p className="text-[10px] tracking-[0.22em] text-[#92899F] uppercase mt-0.5">
                                Crowd intelligence
                            </p>
                        </div>
                    </div>

                    {/* Main content */}
                    <div className="relative z-10 my-12">

                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#A78BFA]/25 bg-[#A78BFA]/10 mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA] animate-pulse" />
                            <span className="text-[10px] font-semibold tracking-[0.15em] text-[#C4B5FD] uppercase">
                                Intelligent space management
                            </span>
                        </div>

                        <h2 className="text-[42px] xl:text-[52px] leading-[1.12] font-bold text-[#F5F3FA] tracking-tight">
                            Every movement
                            <span className="block text-[#A78BFA]">
                                tells a story.
                            </span>
                        </h2>

                        <p className="mt-6 text-[14px] leading-7 text-[#BEB5CA] max-w-[390px]">
                            Understand visitor behaviour, monitor crowd activity,
                            and make smarter decisions with real-time space intelligence.
                        </p>

                        {/* Dashboard preview */}
                        <div className="mt-12 max-w-[430px] rounded-2xl border border-white/[0.08] bg-[#393044]/70 backdrop-blur-xl p-5 shadow-2xl">

                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <p className="text-[11px] text-[#92899F]">
                                        WORKSPACE OVERVIEW
                                    </p>
                                    <h3 className="text-sm font-semibold text-[#F5F3FA] mt-1.5">
                                        Crowd activity
                                    </h3>
                                </div>

                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/15">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-[10px] font-bold tracking-wider text-emerald-300">
                                        LIVE
                                    </span>
                                </div>
                            </div>

                            {/* Chart */}
                            <div className="flex items-end gap-[7px] h-[105px] border-b border-white/10 pb-2">
                                {[35, 52, 42, 68, 48, 85, 58, 94, 65, 78, 50, 88, 62, 75].map((height, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 rounded-t-sm bg-[#A78BFA]"
                                        style={{
                                            height: `${height}%`,
                                            opacity: 0.35 + (i / 25)
                                        }}
                                    />
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-5">

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-[#A78BFA]/15 flex items-center justify-center">
                                        <Activity size={15} className="text-[#C4B5FD]" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#92899F]">Occupancy</p>
                                        <p className="text-xs font-semibold text-[#F5F3FA] mt-1">Live insights</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-blue-400/10 flex items-center justify-center">
                                        <TrendingUp size={15} className="text-blue-300" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#92899F]">Footfall</p>
                                        <p className="text-xs font-semibold text-[#F5F3FA] mt-1">Visitor trends</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Bottom features */}
                        <div className="flex items-center gap-6 mt-8 text-[11px] text-[#92899F]">
                            <span className="flex items-center gap-2">
                                <ShieldCheck size={14} className="text-[#A78BFA]" />
                                Secure access
                            </span>
                            <span className="flex items-center gap-2">
                                <Zap size={14} className="text-[#A78BFA]" />
                                Real-time insights
                            </span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="relative z-10 flex items-center justify-between text-[11px] text-[#756D81]">
                        <span>© 2026 Kloudspot</span>
                        <span>Smarter spaces. Better decisions.</span>
                    </div>
                </section>

                {/* RIGHT PANEL */}
                <section className="flex flex-col justify-center bg-[#393044] px-6 py-12 sm:px-12 lg:px-14 xl:px-[72px]">

                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-14">
                        <div className="w-11 h-11 rounded-xl bg-[#A78BFA] flex items-center justify-center">
                            <Users size={23} className="text-[#17151F]" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-[#F5F3FA]">Kloudspot</h1>
                            <p className="text-[10px] tracking-[0.2em] text-[#BEB5CA] uppercase">
                                Crowd intelligence
                            </p>
                        </div>
                    </div>

                    <div className="w-full max-w-[390px] mx-auto">

                        {/* Heading */}
                        <div className="mb-10">

                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#A78BFA]/15 text-[#C4B5FD] mb-6">
                                <ShieldCheck size={14} />
                                <span className="text-[10px] font-bold tracking-[0.12em]">
                                    SECURE SIGN IN
                                </span>
                            </div>

                            <h2 className="text-[34px] sm:text-[38px] font-bold text-[#F5F3FA] tracking-tight">
                                Welcome back<span className="text-[#A78BFA]">.</span>
                            </h2>

                            <p className="text-[14px] text-[#BEB5CA] mt-3 leading-6">
                                Sign in to access your crowd management workspace.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="block text-[13px] font-semibold text-[#F5F3FA] mb-2.5"
                                >
                                    Email address
                                </label>

                                <div className="relative group">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92899F] transition group-focus-within:text-[#A78BFA]"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@company.com"
                                        autoComplete="username"
                                        required
                                        className="w-full h-[54px] pl-12 pr-4 rounded-xl border border-white/10 bg-[#17151F] text-[#F5F3FA] text-sm placeholder:text-[#756D81] outline-none transition-all duration-200 focus:border-[#A78BFA] focus:ring-4 focus:ring-[#A78BFA]/10"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-2.5">
                                    <label
                                        htmlFor="password"
                                        className="text-[13px] font-semibold text-[#F5F3FA]"
                                    >
                                        Password
                                    </label>
                                </div>

                                <div className="relative group">
                                    <LockKeyhole
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#92899F] transition group-focus-within:text-[#A78BFA]"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                        className="w-full h-[54px] pl-12 pr-12 rounded-xl border border-white/10 bg-[#17151F] text-[#F5F3FA] text-sm placeholder:text-[#756D81] outline-none transition-all duration-200 focus:border-[#A78BFA] focus:ring-4 focus:ring-[#A78BFA]/10"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#92899F] hover:text-[#C4B5FD] transition-colors"
                                    >
                                        {showPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />
                                        }
                                    </button>
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <div
                                    role="alert"
                                    className="flex items-start gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-[13px] text-rose-300"
                                >
                                    <ShieldCheck size={16} className="shrink-0 mt-0.5" />
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-[54px] flex items-center justify-center gap-2 rounded-xl bg-[#A78BFA] text-[#17151F] text-[13px] font-bold shadow-lg shadow-[#A78BFA]/20 transition-all duration-200 hover:bg-[#C4B5FD] hover:shadow-xl hover:shadow-[#A78BFA]/25 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg"
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="w-4 h-4 border-2 border-[#17151F]/30 border-t-[#17151F] rounded-full animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        Sign in to dashboard
                                        <ArrowRight size={17} />
                                    </>
                                )}
                            </button>

                        </form>

                        {/* Security information */}
                        <div className="mt-10 pt-7 border-t border-white/[0.08]">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 shrink-0 rounded-xl bg-[#A78BFA]/15 flex items-center justify-center text-[#A78BFA]">
                                    <Radio size={18} />
                                </div>

                                <div>
                                    <p className="text-[12px] font-semibold text-[#F5F3FA]">
                                        Your workspace, securely connected
                                    </p>
                                    <p className="text-[11px] text-[#BEB5CA] mt-1.5 leading-5">
                                        Authorized access to crowd monitoring,
                                        occupancy insights, and analytics.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>
            </div>
        </main>
    )
}

export default Login
