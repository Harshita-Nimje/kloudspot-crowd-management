
import api from './api'


export const getSites = async () => {
    const response = await api.get('/api/sites')
    return response.data
}


export const getSiteDetails = async (siteId) => {
    const response = await api.get(`/api/sites/${siteId}`)
    return response.data
}


export const getFootfall = async (payload) => {
    const response = await api.post('/api/analytics/footfall', payload)
    return response.data
}


export const getDwell = async (payload) => {
    const response = await api.post('/api/analytics/dwell', payload)
    return response.data
}


export const getOccupancy = async (payload) => {
    const response = await api.post('/api/analytics/occupancy', payload)
    return response.data
}


export const getDemographics = async (payload) => {
    const response = await api.post('/api/analytics/demographics', payload)
    return response.data
}


export const getEntryExit = async (payload) => {
    const response = await api.post('/api/analytics/entry-exit', payload)
    return response.data
}


export const startSimulation = async () => {
    const response = await api.get('/api/sim/start')
    return response.data
}

export const stopSimulation = async () => {
    const response = await api.get('/api/sim/stop')
    return response.data
}