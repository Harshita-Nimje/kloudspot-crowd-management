
import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_BASE_URL

let socket = null

export const connectSocket = (token) => {
    if (socket?.connected) return socket

    socket = io(SOCKET_URL, {
        transports: ['websocket'],
        auth: {
            token,
        },
        autoConnect: true,
    })

    return socket
}

export const getSocket = () => socket

export const disconnectSocket = () => {
    if (socket) {
        socket.disconnect()
        socket = null
    }
}
