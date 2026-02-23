import type { Product } from "../types/product"
import { instance } from "./axios"

const URL = 'api/v1/product'

export type TFilter = {
  name?: string,
  minPrice?: number,
  maxPrice?: number,
  categoryId?: number
}

export const getAllProduct = async (filter?: TFilter) => {
  const result = await instance.post(URL + '/search', filter ? {filter: filter} : undefined)
  return result.data
}

export const addProduct = async (data: Product) => {
  const result = await instance.post(URL, data)
  return result.data
}

export const deleteProduct = async (id: number) => {
  const result = await instance.delete(URL + `/${id}`)
  return result.data
}