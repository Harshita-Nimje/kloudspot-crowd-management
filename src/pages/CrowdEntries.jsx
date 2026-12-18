
import { useEffect, useState } from 'react'
import {
    getSites,
    getEntryExit,
} from '../services/dashboardService'

import {
    Users,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    MapPin,
    Clock3,
    Activity,
    Search,
    CalendarDays,
    ArrowDownLeft,
    ArrowUpRight,
    UserRound,
} from 'lucide-react'

const CrowdEntries = () => {
    const [sites, setSites] = useState([])
    const [selectedSite, setSelectedSite] = useState('')
    const [records, setRecords] = useState([])
    const [totalRecords, setTotalRecords] = useState(0)
    const [totalPages, setTotalPages] = useState(0)
    const [pageNumber, setPageNumber] = useState(1)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)
    const [search, setSearch] = useState('')

    const pageSize = 10

    useEffect(() => {
        const fetchSites = async () => {
            try {
                const response = await getSites()
                const siteList = Array.isArray(response)
                    ? response
                    : response?.sites || []

                setSites(siteList)

                if (siteList.length > 0) {
                    setSelectedSite(String(siteList[0].siteId))
                }
            } catch (error) {
                console.error('Failed to fetch sites:', error)
                setError('Unable to load sites.')
                setLoading(false)
            }
        }

        fetchSites()
    }, [])

    useEffect(() => {
        if (!selectedSite) return

        const fetchEntries = async () => {
            try {
                setLoading(true)
                setError('')

                const toUtc = Date.now()
                const fromUtc = toUtc - 7 * 24 * 60 * 60 * 1000

                const response = await getEntryExit({
                    siteId: selectedSite,
                    fromUtc,
                    toUtc,
                    pageSize,
                    pageNumber,
                })

                setRecords(response.records || [])
                setTotalRecords(response.totalRecords || 0)
                setTotalPages(response.totalPages || 0)
            } catch (error) {
                console.error('Failed to fetch visitor records:', error)
                setError('Unable to load visitor records.')
            } finally {
                setLoading(false)
            }
        }

        fetchEntries()
    }, [selectedSite, pageNumber, refreshKey])

    const handleSiteChange = (event) => {
        setSelectedSite(event.target.value)
        setPageNumber(1)
    }

    const filteredRecords = records.filter((record) =>
        `${record.personName || ''} ${record.personId || ''} ${record.zoneName || ''}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    const getInitials = (name) => {
        return name
            ? name.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()
            : 'NA'
    }

    const getSeverityStyle = (severity) => {
        const value = String(severity || '').toLowerCase()

        if (value.includes('high') || value.includes('critical') || value.includes('severe')) {
            return 'bg-red-400/10 text-red-300 border-red-400/20'
        }

        if (value.includes('medium') || value.includes('moderate')) {
            return 'bg-amber-400/10 text-amber-300 border-amber-400/20'
        }

        if (value.includes('low')) {
            return 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
        }

        return 'bg-white/[0.06] text-[#BEB5CA] border-white/10'
    }

    const stats = [
        {
            label: 'Total Visitors',
            value: totalRecords.toLocaleString('en-IN'),
            description: 'Recorded in the last 7 days',
            icon: Users,
            accent: '#A78BFA',
            bg: 'bg-[#A78BFA]/10',
        },
        {
            label: 'Total Pages',
            value: totalPages.toLocaleString('en-IN'),
            description: `${pageSize} records per page`,
            icon: CalendarDays,
            accent: '#60A5FA',
            bg: 'bg-blue-400/10',
        },
        {
            label: 'Current Page',
            value: `${pageNumber} / ${totalPages || 1}`,
            description: 'Visitor records pagination',
            icon: Activity,
            accent: '#34D399',
            bg: 'bg-emerald-400/10',
        },
    ]

    return (
        <div className="space-y-7 pb-8">

            {/* PAGE HEADER */}
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#393044] p-6 sm:p-8">
                <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#A78BFA]/10 blur-3xl" />
                <div className="absolute right-40 -bottom-32 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

                <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C4B5FD] mb-3">
                            <Activity size={14} />
                            Crowd intelligence
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F3FA]">
                            Crowd Entries
                        </h1>

                        <p className="text-sm text-[#BEB5CA] mt-3 max-w-lg leading-6">
                            Track visitor movement, monitor entry and exit
                            activity, and explore visitor records across your sites.
                        </p>

                        <div className="flex items-center gap-2 mt-5">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                            </span>
                            <span className="text-xs text-emerald-300 font-medium">
                                Analytics connected
                            </span>
                            <span className="text-xs text-[#92899F]">
                                · Last 7 days
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#17151F]/60 px-4 py-3">
                            <MapPin size={17} className="text-[#A78BFA]" />
                            <select
                                value={selectedSite}
                                onChange={handleSiteChange}
                                className="bg-transparent text-sm text-[#F5F3FA] outline-none min-w-0 sm:min-w-[160px]"
                            >
                                {sites.map((site) => (
                                    <option
                                        key={site.siteId}
                                        value={site.siteId}
                                        className="bg-[#393044]"
                                    >
                                        {site.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            onClick={() => setRefreshKey((key) => key + 1)}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl bg-[#A78BFA] px-5 py-3 text-sm font-semibold text-[#17151F] hover:bg-[#C4B5FD] transition-all disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? 'animate-spin' : ''}
                            />
                            Refresh
                        </button>
                    </div>
                </div>
            </div>

            {/* STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {stats.map((stat) => {
                    const Icon = stat.icon

                    return (
                        <div
                            key={stat.label}
                            className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#393044] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A78BFA]/30"
                        >
                            <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#A78BFA]/[0.05] blur-2xl group-hover:bg-[#A78BFA]/10 transition-all" />

                            <div className="relative flex items-center justify-between">
                                <p className="text-sm font-medium text-[#BEB5CA]">
                                    {stat.label}
                                </p>

                                <div className={`h-11 w-11 rounded-xl ${stat.bg} flex items-center justify-center`}>
                                    <Icon size={21} style={{ color: stat.accent }} />
                                </div>
                            </div>

                            <div className="relative mt-5">
                                <h2 className="text-3xl font-bold tracking-tight text-[#F5F3FA] tabular-nums">
                                    {stat.value}
                                </h2>
                                <p className="text-xs text-[#92899F] mt-2">
                                    {stat.description}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* TABLE PANEL */}
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#393044] shadow-xl shadow-black/10">

                {/* TABLE HEADER */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-5 sm:p-6 border-b border-white/[0.07]">
                    <div>
                        <h2 className="text-lg font-bold text-[#F5F3FA]">
                            Visitor activity
                        </h2>
                        <p className="text-xs text-[#92899F] mt-1">
                            Detailed entry and exit information
                        </p>
                    </div>

                    <div className="relative w-full lg:w-72">
                        <Search
                            size={17}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#92899F]"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search visitors or zones..."
                            className="w-full rounded-xl border border-white/10 bg-[#17151F]/60 py-3 pl-10 pr-4 text-sm text-[#F5F3FA] placeholder:text-[#92899F] outline-none transition-all focus:border-[#A78BFA]/60 focus:ring-2 focus:ring-[#A78BFA]/10"
                        />
                    </div>
                </div>

                {/* TABLE */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <RefreshCw size={28} className="animate-spin text-[#A78BFA] mb-4" />
                        <p className="text-sm font-medium text-[#F5F3FA]">
                            Loading visitor activity
                        </p>
                        <p className="text-xs text-[#92899F] mt-2">
                            Fetching the latest records...
                        </p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Activity size={32} className="text-red-400 mb-3" />
                        <p className="text-sm text-red-300">{error}</p>
                        <button
                            onClick={() => setRefreshKey((key) => key + 1)}
                            className="mt-4 text-xs text-[#C4B5FD] hover:underline"
                        >
                            Try again
                        </button>
                    </div>
                ) : filteredRecords.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 px-5">
                        <div className="h-14 w-14 rounded-2xl bg-[#A78BFA]/10 flex items-center justify-center mb-4">
                            <Users size={25} className="text-[#A78BFA]" />
                        </div>
                        <p className="text-sm font-semibold text-[#F5F3FA]">
                            No visitor records found
                        </p>
                        <p className="text-xs text-[#92899F] mt-2 text-center">
                            {search
                                ? 'Try searching with another visitor name or zone.'
                                : 'There are no records available for this selection.'}
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1050px] text-left">
                            <thead>
                                <tr className="bg-[#17151F]/50 text-[11px] uppercase tracking-wider text-[#92899F]">
                                    <th className="px-6 py-4 font-semibold">Visitor</th>
                                    <th className="px-5 py-4 font-semibold">Gender</th>
                                    <th className="px-5 py-4 font-semibold">Zone</th>
                                    <th className="px-5 py-4 font-semibold">Severity</th>
                                    <th className="px-5 py-4 font-semibold">Entry time</th>
                                    <th className="px-5 py-4 font-semibold">Exit time</th>
                                    <th className="px-5 py-4 font-semibold">Dwell time</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/[0.06]">
                                {filteredRecords.map((record, index) => (
                                    <tr
                                        key={`${record.personId}-${record.entryUtc}-${index}`}
                                        className="group transition-colors hover:bg-[#A78BFA]/[0.045]"
                                    >
                                        {/* VISITOR */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-[#A78BFA]/25 to-[#393044] border border-[#A78BFA]/20 flex items-center justify-center text-xs font-bold text-[#D8CBFF]">
                                                    {getInitials(record.personName)}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-[#F5F3FA] truncate max-w-[180px]">
                                                        {record.personName || 'Unknown visitor'}
                                                    </p>
                                                    <p className="text-[10px] text-[#92899F] mt-1">
                                                        ID: {record.personId?.slice(0, 8) || '—'}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        {/* GENDER */}
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center gap-2 text-xs text-[#BEB5CA] capitalize">
                                                <UserRound size={14} className="text-[#A78BFA]" />
                                                {record.gender || '—'}
                                            </span>
                                        </td>

                                        {/* ZONE */}
                                        <td className="px-5 py-4">
                                            <span className="inline-flex items-center gap-2 text-xs text-[#BEB5CA]">
                                                <MapPin size={14} className="text-[#A78BFA]" />
                                                {record.zoneName || 'Unknown zone'}
                                            </span>
                                        </td>

                                        {/* SEVERITY */}
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[10px] font-semibold capitalize ${getSeverityStyle(record.severity)}`}>
                                                {record.severity || '—'}
                                            </span>
                                        </td>

                                        {/* ENTRY */}
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2 text-xs text-[#BEB5CA]">
                                                <ArrowDownLeft size={14} className="text-emerald-400" />
                                                {record.entryLocal || '—'}
                                            </div>
                                        </td>

                                        {/* EXIT */}
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2 text-xs text-[#BEB5CA]">
                                                <ArrowUpRight size={14} className="text-orange-300" />
                                                {record.exitLocal || 'Still inside'}
                                            </div>
                                        </td>

                                        {/* DWELL */}
                                        <td className="px-5 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F3FA]">
                                                <Clock3 size={14} className="text-[#A78BFA]" />
                                                {record.dwellMinutes != null
                                                    ? `${record.dwellMinutes} min`
                                                    : '—'}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* PAGINATION */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.07] bg-[#17151F]/30 px-5 sm:px-6 py-5">
                    <div>
                        <p className="text-xs text-[#BEB5CA]">
                            Page <span className="font-semibold text-[#F5F3FA]">{pageNumber}</span>
                            {' '}of{' '}
                            <span className="font-semibold text-[#F5F3FA]">{totalPages}</span>
                        </p>
                        <p className="text-[11px] text-[#92899F] mt-1">
                            {filteredRecords.length} shown on this page · {totalRecords.toLocaleString('en-IN')} total records
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            disabled={loading || pageNumber <= 1}
                            onClick={() => setPageNumber((page) => page - 1)}
                            className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#393044] px-4 py-2.5 text-xs font-medium text-[#F5F3FA] hover:border-[#A78BFA]/40 hover:bg-[#A78BFA]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft size={15} />
                            Previous
                        </button>

                        <button
                            disabled={loading || pageNumber >= totalPages}
                            onClick={() => setPageNumber((page) => page + 1)}
                            className="flex items-center gap-2 rounded-xl bg-[#A78BFA] px-4 py-2.5 text-xs font-bold text-[#17151F] hover:bg-[#C4B5FD] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            Next
                            <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            </div>

            <p className="text-center text-[11px] text-[#92899F]">
                Crowd Intelligence Dashboard · Visitor Analytics
            </p>
        </div>
    )
}

export default CrowdEntries
