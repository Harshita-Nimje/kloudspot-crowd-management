
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
    LayoutDashboard,
    Users,
    Bell,
    LogOut,
    Menu,
    X,
    Activity,
    ChevronDown
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'


const DashboardLayout = () => {
    const { logout } = useAuth()

    const navigate = useNavigate()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)



    const navigation = [
        { name: 'Overview', path: '/overview', icon: LayoutDashboard },
        { name: 'Crowd Entries', path: '/crowd-entries', icon: Users },
    ]

    const handleLogout = () => {
        logout()
        navigate('/login', { replace: true })
    }

    const navLinkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
            ? 'bg-[#A78BFA] text-[#17151F] shadow-lg shadow-[#A78BFA]/10'
            : 'text-[#BEB5CA] hover:bg-white/[0.06] hover:text-[#C4B5FD]'
        }`

    return (
        <div className="min-h-screen bg-[#17151F]">


            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}


            <aside
                className={`
                    fixed inset-y-0 left-0 z-50 w-[260px]
                    bg-[#17151F] text-[#F5F3FA]
                    border-r border-white/[0.07]
                    flex flex-col
                    transition-transform duration-300
                    ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:translate-x-0
                `}
            >


                <div className="h-[88px] px-7 flex items-center justify-between border-b border-white/[0.07]">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#A78BFA] text-[#17151F] flex items-center justify-center shadow-lg shadow-[#A78BFA]/20">
                            <Activity size={22} strokeWidth={2.5} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-tight text-[#F5F3FA]">
                                Kloudspot
                            </h1>
                            <p className="text-[10px] tracking-[0.15em] text-[#92899F] uppercase">
                                Crowd intelligence
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Close menu"
                        className="lg:hidden text-[#92899F] hover:text-[#C4B5FD] transition"
                    >
                        <X size={21} />
                    </button>
                </div>


                <div className="px-5 pt-8">
                    <p className="px-3 mb-4 text-[10px] font-bold tracking-[0.18em] text-[#766D83] uppercase">
                        Workspace
                    </p>

                    <nav className="space-y-2">
                        {navigation.map((item) => {
                            const Icon = item.icon

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={navLinkClass}
                                >
                                    <Icon size={19} />
                                    {item.name}
                                </NavLink>
                            )
                        })}
                    </nav>
                </div>


                <div className="mt-auto p-5">
                    <div className="rounded-xl bg-[#393044] border border-white/[0.07] p-4 mb-4">
                        <div className="flex items-center gap-2 text-xs text-[#D2CADB]">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
                            Workspace active
                        </div>

                        <p className="text-xs text-[#92899F] mt-2">
                            Crowd monitoring platform
                        </p>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-[#BEB5CA] hover:bg-rose-400/10 hover:text-rose-300 transition-all"
                    >
                        <LogOut size={18} />
                        Sign out
                    </button>
                </div>
            </aside>


            <div className="min-h-screen lg:ml-[260px]">


                <header className="h-[88px] bg-[#211E2B] border-b border-white/[0.07] px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label="Open menu"
                            className="lg:hidden text-[#C2BACF] p-2 rounded-lg hover:bg-[#393044] hover:text-[#C4B5FD] transition"
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <h2 className="text-lg font-bold text-[#F5F3FA]">
                                Crowd Management
                            </h2>
                            <p className="text-xs text-[#92899F] mt-1 hidden sm:block">
                                Monitor and understand your visitor activity
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-5">


                        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-[#C2BACF] bg-[#393044] border border-white/[0.06] px-3 py-2 rounded-full">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            Dashboard
                        </div>


                        <button
                            aria-label="Notifications"
                            className="relative w-10 h-10 rounded-xl border border-white/[0.08] flex items-center justify-center text-[#BEB5CA] hover:bg-[#393044] hover:text-[#C4B5FD] hover:border-[#A78BFA]/30 transition"
                        >
                            <Bell size={19} />

                            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#A78BFA] border-2 border-[#211E2B]" />
                        </button>


                        <div className="flex items-center gap-2 pl-3 border-l border-white/[0.10]">
                            <div className="w-9 h-9 rounded-full bg-[#A78BFA] text-[#17151F] flex items-center justify-center text-sm font-bold">
                                K
                            </div>

                            <div className="hidden sm:block">
                                <p className="text-xs font-semibold text-[#F5F3FA]">
                                    Workspace
                                </p>
                                <p className="text-[10px] text-[#92899F]">
                                    Administrator
                                </p>
                            </div>

                            <ChevronDown
                                size={15}
                                className="hidden sm:block text-[#92899F]"
                            />
                        </div>
                    </div>
                </header>


                <main className="min-h-[calc(100vh-88px)] bg-[#17151F] p-5 sm:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}

export default DashboardLayout
