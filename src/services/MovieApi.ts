import Api from 'services/BaseService'
import { IGetListPayload, IDetailPayload } from '@/interfaces/IPayloads'

// 🔥 Trending
export const getTrending = async (type: string, payload: object) => {
  return Api().get(`/trending`, { params: { type, ...payload } })
}

// 🔥 Popular
export const getPopular = async (type: string, payload: IGetListPayload) => {
  return Api().get(`/popular`, { params: { type, ...payload } })
}

// 🔥 Top Rated
export const getTopRated = async (type: string, payload: IGetListPayload) => {
  return Api().get(`/topRated`, { params: { type, ...payload } })
}

// 🔥 Detail
export const getDetail = async (type: string, id: string, payload: IDetailPayload) => {
  return Api().get(`/detail`, { params: { type, id, ...payload } })
}

// 🔥 Credits
export const getCredits = async (type: string, id: string, payload: IDetailPayload) => {
  return Api().get(`/credits`, { params: { type, id, ...payload } })
}

// 🔥 Trailers
export const getTrailers = async (type: string, id: string, payload: IDetailPayload) => {
  return Api().get(`/trailers`, { params: { type, id, ...payload } })
}

// 🔥 Reviews
export const getReviews = async (type: string, id: string, payload: IDetailPayload) => {
  return Api().get(`/reviews`, { params: { type, id, ...payload } })
}

// 🔥 Recommendations
export const getRecommendation = async (type: string, id: string, payload: IDetailPayload) => {
  return Api().get(`/recommendations`, { params: { type, id, ...payload } })
}

// 🔍 Search Movies
export const searchFilm = async (payload: object) => {
  return Api().get(`/searchMovie`, { params: payload })
}

// 🔍 Search TV
export const searchTv = async (payload: object) => {
  return Api().get(`/searchTv`, { params: payload })
}

// 🔥 Seasons + Episodes (TV)
export const getSeasonsAndEpisodes = async (tvId: number) => {
  return Api().get(`/seasons`, { params: { tvId } })
}
