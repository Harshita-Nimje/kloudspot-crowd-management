
import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react'

import { useAuth } from './AuthContext'
import {
    connectSocket,
    disconnectSocket,
} from '../services/socketService'

const SocketContext = createContext(null)

export const SocketProvider = ({ children }) => {
    const { token } = useAuth()

    const [connected, setConnected] = useState(false)
    const [simulationActive, setSimulationActive] = useState(false)

    const [liveOccupancy, setLiveOccupancy] = useState({})
    const [recentEvents, setRecentEvents] = useState([])
    const [alerts, setAlerts] = useState([])

    const simulationActiveRef = useRef(false)

    const startLiveSession = () => {
        simulationActiveRef.current = true
        setSimulationActive(true)

        setLiveOccupancy({})
        setRecentEvents([])
        setAlerts([])

        console.log('LIVE SESSION STARTED')
    }

    const stopLiveSession = () => {
        simulationActiveRef.current = false
        setSimulationActive(false)

        console.log('LIVE SESSION STOPPED')
    }

    useEffect(() => {
        if (!token) {
            simulationActiveRef.current = false
            setSimulationActive(false)
            setConnected(false)
            setLiveOccupancy({})
            setRecentEvents([])
            setAlerts([])
            return
        }

        const socket = connectSocket(token)

        const handleConnect = () => {
            console.log('SOCKET CONNECTED')
            setConnected(true)
        }

        const handleDisconnect = () => {
            console.log('SOCKET DISCONNECTED')
            setConnected(false)
        }

        const handleOccupancy = (data) => {
            console.log('LIVE OCCUPANCY EVENT RECEIVED:', data)

            if (!simulationActiveRef.current) {
                console.log('Occupancy ignored: live session inactive')
                return
            }

            if (!data?.siteId) return

            setLiveOccupancy((previous) => {
                const oldData = previous[data.siteId] || {}

                return {
                    ...previous,
                    [data.siteId]: {
                        ...oldData,
                        ...data,

                        siteOccupancy:
                            data.siteOccupancy ?? oldData.siteOccupancy,

                        zoneOccupancy:
                            data.zoneOccupancy ?? oldData.zoneOccupancy,

                        zoneId:
                            data.zoneId ?? oldData.zoneId,

                        zoneName:
                            data.zoneName ?? oldData.zoneName,

                        genderCount: {
                            ...oldData.genderCount,
                            ...Object.fromEntries(
                                Object.entries(data.genderCount || {})
                                    .filter(
                                        ([, value]) =>
                                            value !== null &&
                                            value !== undefined
                                    )
                            ),
                        },

                        ts: data.ts ?? oldData.ts,
                        receivedAt: Date.now(),
                    },
                }
            })
        }

        const handleEvent = (data) => {
            console.log('CROWD EVENT RECEIVED:', data)

            if (!simulationActiveRef.current) {
                console.log('Crowd event ignored: live session inactive')
                return
            }

            if (!data) return

            setRecentEvents((previous) => [
                data,
                ...previous,
            ].slice(0, 50))
        }

        const handleAlert = (data) => {
            console.log('ALERT RECEIVED:', data)

            if (!simulationActiveRef.current) {
                console.log('Alert ignored: live session inactive')
                return
            }

            if (!data) return

            setAlerts((previous) => [
                data,
                ...previous,
            ].slice(0, 50))
        }

        socket.on('connect', handleConnect)
        socket.on('disconnect', handleDisconnect)
        socket.on('live_occupancy', handleOccupancy)
        socket.on('sim:event', handleEvent)
        socket.on('alert', handleAlert)

        console.log('Socket event listeners registered')

        setConnected(socket.connected)

        return () => {
            socket.off('connect', handleConnect)
            socket.off('disconnect', handleDisconnect)
            socket.off('live_occupancy', handleOccupancy)
            socket.off('sim:event', handleEvent)
            socket.off('alert', handleAlert)

            disconnectSocket()
        }
    }, [token])

    return (
        <SocketContext.Provider
            value={{
                connected,
                simulationActive,
                liveOccupancy,
                recentEvents,
                alerts,
                startLiveSession,
                stopLiveSession,
            }}
        >
            {children}
        </SocketContext.Provider>
    )
}

export const useSocket = () => {
    const context = useContext(SocketContext)

    if (!context) {
        throw new Error(
            'useSocket must be used inside SocketProvider'
        )
    }

    return context
}
