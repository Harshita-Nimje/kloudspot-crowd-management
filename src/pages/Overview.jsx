
import { useEffect, useState } from 'react'

import {
    getSites,
    getFootfall,
    getDwell,
    getOccupancy,
    getDemographics,
    startSimulation,
    stopSimulation,
} from '../services/dashboardService'

import { useSocket } from '../context/SocketContext'

import {
    MapPin,
    RefreshCw,
    AlertCircle,
    Activity,
    Users,
    Clock3,
    Footprints,
    ChevronDown,
    Radio,
    ArrowUpRight,
    Wifi,
    WifiOff,
    UserRound,
    UserRoundCheck,
    ShieldAlert,
    Clock,
    Play,
    Square,
    ShieldCheck,
    Loader2,
} from 'lucide-react'

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from 'recharts'

const Overview = () => {
    const {
        connected,
        liveOccupancy,
        recentEvents,
        alerts,
        startLiveSession,
    } = useSocket()

    const [sites, setSites] = useState([])
    const [selectedSite, setSelectedSite] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [footfall, setFootfall] = useState(null)
    const [dwell, setDwell] = useState(null)
    const [occupancy, setOccupancy] = useState(null)
    const [demographics, setDemographics] = useState(null)

    // Simulation controls
    const [simulationLoading, setSimulationLoading] = useState(false)
    const [simulationStatus, setSimulationStatus] = useState('idle')
    const [simulationError, setSimulationError] = useState('')
    const [simulationSuccess, setSimulationSuccess] = useState('')

    // ========================================
    // AUTOMATIC LIVE SESSION
    // ========================================

    useEffect(() => {
        // Enable live event processing automatically.
        // This does not call the backend simulation API.
        startLiveSession()
    }, [])

    // ========================================
    // SIMULATION CONTROLS
    // ========================================

    const handleStartSimulation = async () => {
        try {
            setSimulationLoading(true)
            setSimulationError('')
            setSimulationSuccess('')

            const response = await startSimulation()

            setSimulationStatus('running')
            setSimulationSuccess(
                response?.message || 'Simulation started successfully.'
            )
        } catch (err) {
            console.error('Start simulation error:', err)

            const statusCode = err.response?.status
            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                'Unable to start simulation.'

            setSimulationStatus('idle')
            setSimulationError(
                statusCode === 403
                    ? 'You are not authorised to run simulation.'
                    : message
            )
        } finally {
            setSimulationLoading(false)
        }
    }

    const handleStopSimulation = async () => {
        try {
            setSimulationLoading(true)
            setSimulationError('')
            setSimulationSuccess('')

            const response = await stopSimulation()

            setSimulationStatus('stopped')
            setSimulationSuccess(
                response?.message || 'Simulation stopped successfully.'
            )
        } catch (err) {
            console.error('Stop simulation error:', err)

            const statusCode = err.response?.status
            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                'Unable to stop simulation.'

            setSimulationError(
                statusCode === 403
                    ? 'You are not authorised to stop simulation.'
                    : message
            )
        } finally {
            setSimulationLoading(false)
        }
    }

    // ========================================
    // LOAD SITES
    // ========================================

    const fetchSites = async () => {
        try {
            setLoading(true)
            setError('')

            const response = await getSites()
            const siteList = Array.isArray(response) ? response : []

            setSites(siteList)

            if (siteList.length > 0) {
                setSelectedSite((current) => {
                    const stillExists = siteList.some(
                        site => String(site.siteId) === current
                    )

                    return stillExists
                        ? current
                        : String(siteList[0].siteId)
                })
            }
        } catch (err) {
            console.error('Sites API Error:', err)

            setError(
                err.response?.data?.message ||
                err.message ||
                'Unable to load sites.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchSites()
    }, [])

    // ========================================
    // FOOTFALL ANALYTICS
    // ========================================

    useEffect(() => {
        if (!selectedSite) return

        const fetchFootfall = async () => {
            try {
                const toUtc = Date.now()
                const fromUtc = toUtc - (24 * 60 * 60 * 1000)

                const response = await getFootfall({
                    siteId: selectedSite,
                    fromUtc,
                    toUtc,
                })

                setFootfall(response)
            } catch (error) {
                console.error('Error fetching footfall:', error)
                setFootfall(null)
            }
        }

        fetchFootfall()
    }, [selectedSite])

    // ========================================
    // DWELL ANALYTICS
    // ========================================

    useEffect(() => {
        if (!selectedSite) return

        const fetchDwell = async () => {
            try {
                const toUtc = Date.now()
                const fromUtc = toUtc - (24 * 60 * 60 * 1000)

                const response = await getDwell({
                    siteId: selectedSite,
                    fromUtc,
                    toUtc,
                })

                setDwell(response)
            } catch (error) {
                console.error('Error fetching dwell:', error)
                setDwell(null)
            }
        }

        fetchDwell()
    }, [selectedSite])

    // ========================================
    // HISTORICAL OCCUPANCY
    // ========================================

    useEffect(() => {
        if (!selectedSite) return

        const fetchOccupancy = async () => {
            try {
                const toUtc = Date.now()
                const fromUtc = toUtc - (24 * 60 * 60 * 1000)

                const response = await getOccupancy({
                    siteId: selectedSite,
                    fromUtc,
                    toUtc,
                })

                setOccupancy(response)
            } catch (error) {
                console.error('Error fetching occupancy:', error)
                setOccupancy(null)
            }
        }

        fetchOccupancy()
    }, [selectedSite])

    // ========================================
    // DEMOGRAPHICS ANALYTICS
    // ========================================

    useEffect(() => {
        if (!selectedSite) return

        const fetchDemographics = async () => {
            try {
                const toUtc = Date.now()
                const fromUtc = toUtc - (24 * 60 * 60 * 1000)

                const response = await getDemographics({
                    siteId: selectedSite,
                    fromUtc,
                    toUtc,
                })

                setDemographics(response)
            } catch (error) {
                console.error('Failed to fetch demographics:', error)
                setDemographics(null)
            }
        }

        fetchDemographics()
    }, [selectedSite])

    // ========================================
    // SELECTED SITE
    // ========================================

    const selectedSiteData = sites.find(
        site => String(site.siteId) === selectedSite
    )

    // ========================================
    // LIVE OCCUPANCY
    // ========================================

    const currentLiveOccupancy = selectedSite
        ? liveOccupancy?.[selectedSite] || null
        : null

    const historicalOccupancy = occupancy?.buckets?.length
        ? Math.round(
            occupancy.buckets[occupancy.buckets.length - 1].avg
        )
        : null

    const currentOccupancy =
        currentLiveOccupancy?.siteOccupancy ??
        historicalOccupancy

    // ========================================
    // FILTER EVENTS BY SELECTED SITE
    // ========================================

    const selectedSiteEvents = recentEvents.filter(
        event => String(event.siteId) === String(selectedSite)
    )

    const selectedSiteAlerts = alerts.filter(
        alert => String(alert.siteId) === String(selectedSite)
    )

    // ========================================
    // ALERT HELPERS
    // ========================================

    const getAlertSeverityStyle = (severity) => {
        const level = String(severity || '').toUpperCase()

        if (
            level === 'CRITICAL' ||
            level === 'HIGH' ||
            level === 'SEV-1'
        ) {
            return 'bg-rose-500/10 text-rose-400 border-rose-500/20'
        }

        if (level === 'MEDIUM' || level === 'SEV-2') {
            return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
        }

        return 'bg-[#A78BFA]/10 text-[#C4B5FD] border-[#A78BFA]/20'
    }

    const formatAlertTime = (timestamp) => {
        if (!timestamp) return 'Time unavailable'

        return new Date(Number(timestamp)).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        })
    }

    // ========================================
    // HISTORICAL CHART DATA
    // ========================================

    const occupancyChartData = occupancy?.buckets?.map((bucket) => ({
        time: bucket.local,
        occupancy: Number(bucket.avg.toFixed(1)),
    })) || []

    const demographicsChartData = demographics?.buckets?.map((bucket) => ({
        time: bucket.local,
        male: Number(bucket.male || 0),
        female: Number(bucket.female || 0),
    })) || []

    // ========================================
    // DASHBOARD METRICS
    // ========================================

    const metrics = [
        {
            title: 'Current Occupancy',
            subtitle: 'People currently present',
            icon: Users,
            color: 'purple',
        },
        {
            title: 'Total Footfall',
            subtitle: 'Visitors during selected period',
            icon: Footprints,
            color: 'blue',
        },
        {
            title: 'Average Dwell Time',
            subtitle: 'Average visitor duration',
            icon: Clock3,
            color: 'pink',
        },
        {
            title: 'Crowd Activity',
            subtitle: 'Live visitor events received',
            icon: Activity,
            color: 'green',
        },
    ]

    const iconColors = {
        purple: 'bg-[#A78BFA]/15 text-[#C4B5FD]',
        blue: 'bg-blue-400/10 text-blue-400',
        pink: 'bg-pink-400/10 text-pink-400',
        green: 'bg-emerald-400/10 text-emerald-400',
    }

    const getMetricValue = (title) => {
        if (title === 'Current Occupancy') {
            return currentOccupancy !== null &&
                currentOccupancy !== undefined
                ? Number(currentOccupancy).toLocaleString('en-IN')
                : '—'
        }

        if (title === 'Total Footfall') {
            return footfall !== null
                ? Number(footfall.footfall).toLocaleString('en-IN')
                : '—'
        }

        if (title === 'Average Dwell Time') {
            return dwell !== null
                ? `${Number(dwell.avgDwellMinutes).toFixed(2)} min`
                : '—'
        }

        if (title === 'Crowd Activity') {
            return selectedSiteEvents.length.toLocaleString('en-IN')
        }

        return '—'
    }

    const getMetricDescription = (title) => {
        if (title === 'Current Occupancy') {
            return currentLiveOccupancy
                ? 'Updated through live connection'
                : 'Latest historical occupancy'
        }

        if (title === 'Total Footfall') {
            return 'Previous 24 hours'
        }

        if (title === 'Average Dwell Time') {
            return dwell !== null
                ? `${Number(dwell.dwellRecords).toLocaleString('en-IN')} dwell records`
                : 'Previous 24 hours'
        }

        if (title === 'Crowd Activity') {
            return connected
                ? 'Live events received for this site'
                : 'Waiting for socket connection'
        }

        return ''
    }

    // ========================================
    // RENDER
    // ========================================

    return (
        <div className="space-y-7 pb-8">

            {/* Page heading */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#92899F] mb-2">
                        <span>Workspace</span>
                        <span>/</span>
                        <span className="text-[#A78BFA]">Overview</span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F3FA]">
                        Dashboard Overview
                    </h1>

                    <p className="text-sm text-[#BEB5CA] mt-2">
                        Your crowd intelligence, all in one place.
                    </p>
                </div>

                <button
                    onClick={fetchSites}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#393044] border border-white/[0.08] text-sm font-semibold text-[#F5F3FA] shadow-sm hover:shadow-md hover:border-[#A78BFA]/50 transition disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={loading ? 'animate-spin' : ''}
                    />
                    Refresh data
                </button>
            </div>

            {/* Welcome banner */}
            <section className="relative overflow-hidden rounded-2xl bg-[#393044] border border-[#A78BFA]/20 p-6 sm:p-8 text-white shadow-lg">
                <div className="absolute -right-16 -top-24 w-72 h-72 rounded-full border border-white/10" />
                <div className="absolute -right-4 -top-12 w-48 h-48 rounded-full border border-white/10" />
                <div className="absolute right-16 -bottom-24 w-56 h-56 rounded-full bg-[#A78BFA]/20 blur-2xl" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
                    <div className="max-w-xl">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C4B5FD] uppercase mb-4">
                            <Activity size={15} />
                            Crowd intelligence platform
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[#F5F3FA]">
                            Understand your space.
                            <span className="block text-[#A78BFA]">
                                Stay ahead of the crowd.
                            </span>
                        </h2>

                        <p className="text-sm text-[#C2BACF] mt-4 leading-6 max-w-lg">
                            Monitor visitor movement, understand occupancy patterns,
                            and make smarter decisions with your crowd analytics.
                        </p>
                    </div>

                    <div className="relative z-10 min-w-[190px] rounded-xl border border-white/10 bg-[#17151F]/40 p-5 backdrop-blur-sm">
                        <div className="flex items-center gap-2 text-xs text-[#C2BACF]">
                            {connected ? (
                                <>
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    Live connection
                                </>
                            ) : (
                                <>
                                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                                    Disconnected
                                </>
                            )}
                        </div>

                        <p className="text-lg font-bold mt-3 text-[#F5F3FA]">
                            {selectedSiteData?.name || 'Overview'}
                        </p>

                        <p className="text-xs text-[#92899F] mt-1">
                            {connected
                                ? 'Receiving live updates'
                                : 'Waiting for connection'}
                        </p>
                    </div>
                </div>
            </section>

            {/* Site selector */}
            <section className="bg-[#393044] rounded-2xl border border-white/[0.07] shadow-sm p-5 sm:p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="flex items-start gap-3">
                        <div className="w-11 h-11 shrink-0 rounded-xl bg-[#A78BFA]/15 flex items-center justify-center text-[#A78BFA]">
                            <MapPin size={21} />
                        </div>

                        <div>
                            <h3 className="text-base font-bold text-[#F5F3FA]">
                                Location overview
                            </h3>
                            <p className="text-xs text-[#BEB5CA] mt-1">
                                Choose a site to explore its crowd activity.
                            </p>
                        </div>
                    </div>

                    <div className="w-full md:w-[280px]">
                        <label
                            htmlFor="site"
                            className="block text-xs font-semibold text-[#BEB5CA] mb-2"
                        >
                            SELECT LOCATION
                        </label>

                        <div className="relative">
                            <select
                                id="site"
                                value={selectedSite}
                                onChange={(e) => setSelectedSite(e.target.value)}
                                disabled={loading || sites.length === 0}
                                className="appearance-none w-full h-12 pl-4 pr-10 rounded-xl border border-white/10 bg-[#17151F] text-sm font-medium text-[#F5F3FA] outline-none focus:border-[#A78BFA] focus:ring-4 focus:ring-[#A78BFA]/10 disabled:opacity-60"
                            >
                                {loading && (
                                    <option value="">Loading locations...</option>
                                )}

                                {!loading && sites.length === 0 && (
                                    <option value="">No locations available</option>
                                )}

                                {sites.map((site, index) => (
                                    <option
                                        key={site.siteId ?? index}
                                        value={String(site.siteId ?? '')}
                                    >
                                        {site.name}
                                    </option>
                                ))}
                            </select>

                            <ChevronDown
                                size={17}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A78BFA] pointer-events-none"
                            />
                        </div>
                    </div>
                </div>

                {selectedSiteData && (
                    <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#BEB5CA]">
                            <MapPin size={14} className="text-[#A78BFA]" />
                            {selectedSiteData.name}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-[#BEB5CA]">
                            <Radio size={14} className="text-[#A78BFA]" />
                            {selectedSiteData.city}, {selectedSiteData.country}
                        </div>

                        <div className="flex items-center gap-2 text-xs">
                            {connected ? (
                                <>
                                    <Wifi size={14} className="text-emerald-400" />
                                    <span className="text-emerald-400">
                                        Socket connected
                                    </span>
                                </>
                            ) : (
                                <>
                                    <WifiOff size={14} className="text-rose-400" />
                                    <span className="text-rose-400">
                                        Socket disconnected
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                )}

                {error && (
                    <div className="mt-5 flex items-start gap-3 rounded-xl border border-rose-400/20 bg-rose-400/10 p-4 text-sm text-rose-300">
                        <AlertCircle size={18} className="shrink-0 mt-0.5" />
                        <div>
                            <p className="font-semibold">
                                Unable to load locations
                            </p>
                            <p className="mt-1">{error}</p>
                        </div>
                    </div>
                )}
            </section>

            {/* Metric cards */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-lg font-bold text-[#F5F3FA]">
                            Crowd at a glance
                        </h3>
                        <p className="text-xs text-[#BEB5CA] mt-1">
                            Key performance indicators
                        </p>
                    </div>

                    <span className="text-[10px] font-bold tracking-wider text-[#C4B5FD] bg-[#A78BFA]/10 px-3 py-2 rounded-lg border border-[#A78BFA]/20">
                        {connected ? 'LIVE MONITORING' : 'RECONNECTING'}
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {metrics.map((metric) => {
                        const Icon = metric.icon

                        return (
                            <div
                                key={metric.title}
                                className="bg-[#393044] rounded-2xl p-5 border border-white/[0.07] shadow-sm hover:shadow-lg hover:border-[#A78BFA]/30 hover:-translate-y-0.5 transition-all"
                            >
                                <div className="flex items-center justify-between">
                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconColors[metric.color]}`}>
                                        <Icon size={21} />
                                    </div>

                                    <ArrowUpRight
                                        size={17}
                                        className="text-[#92899F]"
                                    />
                                </div>

                                <p className="text-sm font-semibold text-[#F5F3FA] mt-5">
                                    {metric.title}
                                </p>

                                <p className="text-xs text-[#BEB5CA] mt-1">
                                    {metric.subtitle}
                                </p>

                                <div className="mt-5 h-2 rounded-full bg-[#17151F] overflow-hidden">
                                    <div className="h-full w-1/3 rounded-full bg-[#A78BFA]/60" />
                                </div>

                                <p className="text-2xl font-bold text-[#F5F3FA] mt-3">
                                    {getMetricValue(metric.title)}
                                </p>

                                <p className="text-xs text-[#92899F] mt-2">
                                    {getMetricDescription(metric.title)}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Live occupancy details */}
            <section className="bg-[#393044] rounded-2xl border border-[#A78BFA]/20 shadow-sm p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-[#F5F3FA]">
                                Live occupancy details
                            </h3>

                            {connected && (
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            )}
                        </div>

                        <p className="text-xs text-[#BEB5CA] mt-1">
                            Real-time visitor distribution for the selected site
                        </p>
                    </div>

                    <span className="text-xs text-[#A78BFA] bg-[#A78BFA]/10 border border-[#A78BFA]/20 rounded-lg px-3 py-2">
                        {currentLiveOccupancy
                            ? 'Live data received'
                            : connected
                                ? 'Waiting for site data'
                                : 'Socket disconnected'}
                    </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-xl bg-[#17151F]/70 border border-white/[0.06] p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-[#BEB5CA]">
                                Latest zone occupancy
                            </p>
                            <MapPin size={18} className="text-[#A78BFA]" />
                        </div>

                        <p className="text-3xl font-bold text-[#F5F3FA] mt-4">
                            {currentLiveOccupancy?.zoneOccupancy ?? '—'}
                        </p>

                        <p className="text-xs text-[#92899F] mt-2">
                            {currentLiveOccupancy?.zoneName || 'Waiting for zone update'}
                        </p>
                    </div>

                    <div className="rounded-xl bg-[#17151F]/70 border border-white/[0.06] p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-[#BEB5CA]">
                                Male visitors
                            </p>
                            <UserRound size={18} className="text-[#A78BFA]" />
                        </div>

                        <p className="text-3xl font-bold text-[#F5F3FA] mt-4">
                            {currentLiveOccupancy?.genderCount?.male ?? '—'}
                        </p>

                        <p className="text-xs text-[#92899F] mt-2">
                            Live gender count
                        </p>
                    </div>

                    <div className="rounded-xl bg-[#17151F]/70 border border-white/[0.06] p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-xs text-[#BEB5CA]">
                                Female visitors
                            </p>
                            <UserRoundCheck size={18} className="text-[#C4B5FD]" />
                        </div>

                        <p className="text-3xl font-bold text-[#F5F3FA] mt-4">
                            {currentLiveOccupancy?.genderCount?.female ?? '—'}
                        </p>

                        <p className="text-xs text-[#92899F] mt-2">
                            Live gender count
                        </p>
                    </div>
                </div>

                {currentLiveOccupancy?.ts && (
                    <p className="text-[11px] text-[#92899F] mt-4">
                        Last update:{' '}
                        {new Date(currentLiveOccupancy.ts).toLocaleTimeString()}
                    </p>
                )}
            </section>

            {/* Analytics charts */}
            <section className="grid grid-cols-1 xl:grid-cols-2 gap-5">

                {/* Occupancy trends */}
                <div className="bg-[#393044] rounded-2xl border border-white/[0.07] shadow-sm p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-[#F5F3FA]">
                                Occupancy trends
                            </h3>

                            <p className="text-xs text-[#BEB5CA] mt-1">
                                Historical crowd movement over time
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-xl bg-[#A78BFA]/15 flex items-center justify-center text-[#A78BFA]">
                            <Activity size={19} />
                        </div>
                    </div>

                    <div className="h-64 mt-6 w-full">
                        {occupancyChartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={occupancyChartData}
                                    margin={{
                                        top: 10,
                                        right: 10,
                                        left: -20,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="rgba(255,255,255,0.08)"
                                    />

                                    <XAxis
                                        dataKey="time"
                                        tick={{
                                            fill: '#BEB5CA',
                                            fontSize: 10,
                                        }}
                                        tickLine={false}
                                        axisLine={false}
                                    />

                                    <YAxis
                                        tick={{
                                            fill: '#BEB5CA',
                                            fontSize: 11,
                                        }}
                                        tickLine={false}
                                        axisLine={false}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#17151F',
                                            border: '1px solid rgba(167,139,250,0.3)',
                                            borderRadius: '12px',
                                            color: '#F5F3FA',
                                        }}
                                        formatter={(value) => [
                                            `${value} people`,
                                            'Occupancy',
                                        ]}
                                    />

                                    <Line
                                        type="monotone"
                                        dataKey="occupancy"
                                        stroke="#A78BFA"
                                        strokeWidth={3}
                                        dot={false}
                                        activeDot={{
                                            r: 5,
                                            fill: '#C4B5FD',
                                        }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-sm text-[#92899F]">
                                No occupancy data available.
                            </div>
                        )}
                    </div>
                </div>

                {/* Demographics */}
                <div className="bg-[#393044] rounded-2xl border border-white/[0.07] shadow-sm p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-[#F5F3FA]">
                                Visitor demographics
                            </h3>

                            <p className="text-xs text-[#BEB5CA] mt-1">
                                Historical male and female visitor distribution
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-xl bg-[#A78BFA]/15 flex items-center justify-center text-[#A78BFA]">
                            <Users size={19} />
                        </div>
                    </div>

                    <div className="h-64 mt-6">
                        {demographicsChartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={demographicsChartData}
                                    margin={{
                                        top: 10,
                                        right: 10,
                                        left: -20,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        stroke="#ffffff15"
                                    />

                                    <XAxis
                                        dataKey="time"
                                        tick={{
                                            fill: '#BEB5CA',
                                            fontSize: 10,
                                        }}
                                        tickFormatter={(value) => value.split(' ')[1]}
                                        minTickGap={30}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <YAxis
                                        tick={{
                                            fill: '#BEB5CA',
                                            fontSize: 11,
                                        }}
                                        axisLine={false}
                                        tickLine={false}
                                    />

                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#17151F',
                                            border: '1px solid #ffffff20',
                                            borderRadius: '12px',
                                            color: '#F5F3FA',
                                        }}
                                        labelStyle={{
                                            color: '#C4B5FD',
                                        }}
                                    />

                                    <Line
                                        type="monotone"
                                        dataKey="male"
                                        name="Male"
                                        stroke="#A78BFA"
                                        strokeWidth={2.5}
                                        dot={false}
                                        activeDot={{ r: 5 }}
                                    />

                                    <Line
                                        type="monotone"
                                        dataKey="female"
                                        name="Female"
                                        stroke="#C4B5FD"
                                        strokeWidth={2.5}
                                        dot={false}
                                        activeDot={{ r: 5 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-sm text-[#92899F]">
                                No demographics data available.
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-center gap-6 mt-3">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]" />
                            <span className="text-xs text-[#BEB5CA]">
                                Male
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#C4B5FD]" />
                            <span className="text-xs text-[#BEB5CA]">
                                Female
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========================================
                SIMULATION CONTROLS
            ======================================== */}

            <section className="relative overflow-hidden rounded-2xl border border-[#A78BFA]/20 bg-[#393044] shadow-lg">
                <div className="absolute -right-20 -top-24 w-64 h-64 rounded-full bg-[#A78BFA]/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 p-5 sm:p-7">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 shrink-0 rounded-xl bg-[#A78BFA]/15 border border-[#A78BFA]/20 flex items-center justify-center text-[#C4B5FD]">
                                <Activity size={23} />
                            </div>

                            <div>
                                <h3 className="text-lg font-bold text-[#F5F3FA]">
                                    Simulation controls
                                </h3>

                                <p className="text-xs text-[#BEB5CA] mt-2 max-w-xl leading-5">
                                    Start or stop the backend crowd simulation.
                                    Live alert monitoring continues independently
                                    of these controls.
                                </p>

                                <div className="flex items-center gap-2 mt-3">
                                    <span className={`w-2 h-2 rounded-full ${simulationStatus === 'running'
                                            ? 'bg-emerald-400 animate-pulse'
                                            : 'bg-[#92899F]'
                                        }`} />

                                    <span className="text-xs text-[#C4B5FD]">
                                        {simulationStatus === 'running'
                                            ? 'Simulation running'
                                            : simulationStatus === 'stopped'
                                                ? 'Simulation stopped'
                                                : 'Simulation not started'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                            <button
                                onClick={handleStartSimulation}
                                disabled={simulationLoading || simulationStatus === 'running'}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#A78BFA] text-[#17151F] text-sm font-bold shadow-lg shadow-[#A78BFA]/10 hover:bg-[#B9A2FC] transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {simulationLoading ? (
                                    <Loader2 size={17} className="animate-spin" />
                                ) : (
                                    <Play size={17} />
                                )}

                                {simulationLoading
                                    ? 'Processing...'
                                    : 'Start Simulation'}
                            </button>

                            <button
                                onClick={handleStopSimulation}
                                disabled={simulationLoading || simulationStatus !== 'running'}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#17151F] border border-white/10 text-[#F5F3FA] text-sm font-bold hover:border-rose-400/40 hover:text-rose-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <Square size={15} />

                                Stop Simulation
                            </button>
                        </div>
                    </div>

                    {/* Unauthorized / error message */}
                    {simulationError && (
                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-rose-400/30 bg-rose-400/10 p-4">
                            <AlertCircle
                                size={20}
                                className="shrink-0 text-rose-400 mt-0.5"
                            />

                            <div>
                                <p className="text-sm font-bold text-rose-300">
                                    Simulation could not be started
                                </p>

                                <p className="text-xs text-rose-200/90 mt-1 leading-5">
                                    {simulationError}
                                </p>

                                <p className="text-[11px] text-rose-200/60 mt-2">
                                    Your account may not have permission to
                                    control the backend simulation.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Success message */}
                    {simulationSuccess && (
                        <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4">
                            <ShieldCheck
                                size={19}
                                className="shrink-0 text-emerald-400 mt-0.5"
                            />

                            <p className="text-sm text-emerald-300">
                                {simulationSuccess}
                            </p>
                        </div>
                    )}

                    <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[11px] text-[#92899F]">
                            Simulation access is controlled by the backend.
                        </p>

                        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                            <Radio size={13} />
                            Independent live monitoring
                        </span>
                    </div>
                </div>
            </section>

            {/* LIVE ALERT INTELLIGENCE - AUTOMATIC */}
            <section className="relative overflow-hidden rounded-2xl border border-[#A78BFA]/20 bg-gradient-to-br from-[#393044] via-[#292433] to-[#17151F] shadow-xl">

                <div className="absolute -top-28 -right-20 w-72 h-72 rounded-full bg-[#A78BFA]/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 p-5 sm:p-7">

                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-7">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-8 h-8 rounded-lg bg-[#A78BFA]/15 flex items-center justify-center text-[#C4B5FD]">
                                    <ShieldAlert size={17} />
                                </div>

                                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#A78BFA]">
                                    Security monitoring
                                </span>
                            </div>

                            <h3 className="text-xl sm:text-2xl font-bold text-[#F5F3FA]">
                                Live alert intelligence
                            </h3>

                            <p className="text-xs text-[#BEB5CA] mt-2">
                                Automatically monitoring unusual crowd activity and visitor alerts.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 self-start sm:self-center">
                            <div className="px-4 py-3 rounded-xl border border-white/[0.08] bg-[#17151F]/60">
                                <p className="text-[10px] uppercase tracking-wider text-[#92899F]">
                                    Total alerts
                                </p>

                                <p className="text-2xl font-bold text-[#F5F3FA] mt-1 tabular-nums">
                                    {selectedSiteAlerts.length}
                                </p>
                            </div>

                            <div className={`px-4 py-3 rounded-xl border ${connected
                                    ? 'border-emerald-400/20 bg-emerald-400/[0.06]'
                                    : 'border-rose-400/20 bg-rose-400/[0.06]'
                                }`}>
                                <div className="flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${connected
                                            ? 'bg-emerald-400 animate-pulse'
                                            : 'bg-rose-400'
                                        }`} />

                                    <span className="text-xs font-semibold text-[#F5F3FA]">
                                        {connected ? 'Monitoring' : 'Offline'}
                                    </span>
                                </div>

                                <p className="text-[10px] text-[#92899F] mt-2">
                                    Socket connection
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Alert feed */}
                    {selectedSiteAlerts.length > 0 ? (
                        <div className="space-y-3">
                            {selectedSiteAlerts.slice(0, 8).map((alert, index) => (
                                <div
                                    key={alert.eventId || `${alert.ts}-${index}`}
                                    className="group relative flex gap-4 p-4 sm:p-5 rounded-xl border border-white/[0.06] bg-[#17151F]/55 hover:bg-[#17151F]/85 hover:border-[#A78BFA]/30 transition-all duration-300"
                                >
                                    <div className="flex flex-col items-center">
                                        <div className="w-10 h-10 shrink-0 rounded-xl bg-[#A78BFA]/10 border border-[#A78BFA]/20 flex items-center justify-center text-[#C4B5FD] group-hover:bg-[#A78BFA]/20 transition">
                                            <ShieldAlert size={19} />
                                        </div>

                                        {index !== Math.min(selectedSiteAlerts.length, 8) - 1 && (
                                            <div className="w-px flex-1 min-h-4 bg-gradient-to-b from-[#A78BFA]/40 to-transparent mt-2" />
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h4 className="text-sm font-bold text-[#F5F3FA]">
                                                {alert.personName || 'Visitor alert'}
                                            </h4>

                                            <span className={`text-[9px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md border ${getAlertSeverityStyle(alert.severity)}`}>
                                                {alert.severity || 'Alert'}
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3">
                                            <span className="inline-flex items-center gap-1.5 text-xs text-[#BEB5CA]">
                                                <MapPin size={13} className="text-[#A78BFA]" />
                                                {alert.zoneName || 'Unknown zone'}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5 text-xs text-[#BEB5CA]">
                                                <Users size={13} className="text-[#A78BFA]" />
                                                {alert.siteName || selectedSiteData?.name || 'Unknown site'}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5 text-xs text-[#BEB5CA]">
                                                <Activity size={13} className="text-[#A78BFA]" />
                                                {alert.direction
                                                    ? String(alert.direction).toUpperCase()
                                                    : 'Activity detected'}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 mt-3 text-[11px] text-[#92899F]">
                                            <Clock size={12} />
                                            {formatAlertTime(alert.ts)}

                                            {alert.personId && (
                                                <>
                                                    <span className="text-white/20">·</span>
                                                    <span>
                                                        Visitor ID: {alert.personId}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <div className="hidden sm:flex items-center self-center">
                                        <ArrowUpRight
                                            size={17}
                                            className="text-[#92899F] group-hover:text-[#C4B5FD] transition"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="relative overflow-hidden rounded-xl border border-dashed border-[#A78BFA]/20 bg-[#17151F]/40 py-12 px-5 text-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#A78BFA]/[0.04] to-transparent" />

                            <div className="relative">
                                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#A78BFA]/10 border border-[#A78BFA]/20 flex items-center justify-center text-[#C4B5FD]">
                                    <ShieldAlert size={28} />
                                </div>

                                <h4 className="text-base font-bold text-[#F5F3FA] mt-5">
                                    {connected
                                        ? 'All quiet for now'
                                        : 'Connecting to live monitoring'}
                                </h4>

                                <p className="text-xs text-[#92899F] mt-2 max-w-sm mx-auto leading-5">
                                    {connected
                                        ? 'No alerts have been received for this location yet. New activity will appear here automatically.'
                                        : 'Waiting for the live socket connection. Alerts will appear automatically once events are received.'}
                                </p>

                                <div className={`inline-flex items-center gap-2 mt-5 px-3 py-2 rounded-lg border ${connected
                                        ? 'bg-emerald-400/[0.07] border-emerald-400/15'
                                        : 'bg-amber-400/[0.07] border-amber-400/15'
                                    }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${connected
                                            ? 'bg-emerald-400 animate-pulse'
                                            : 'bg-amber-400'
                                        }`} />

                                    <span className={`text-[10px] font-semibold ${connected
                                            ? 'text-emerald-400'
                                            : 'text-amber-400'
                                        }`}>
                                        {connected
                                            ? 'Automatic monitoring active'
                                            : 'Waiting for connection'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between gap-3 mt-5 pt-4 border-t border-white/[0.07]">
                        <p className="text-[10px] text-[#92899F]">
                            Showing latest 8 alerts for selected location
                        </p>

                        <span className="text-[10px] font-semibold tracking-wider text-[#A78BFA] uppercase">
                            Automatic real-time feed
                        </span>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Overview
