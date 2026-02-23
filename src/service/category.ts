import type { Category } from "../types/category"
import { instance } from "./axios"

const URL = 'api/v1/category'

export const getAllCategory = async () => {
  const result = await instance.get(URL)
  return result.data
}

export const addCategory = async (data: Omit<Category, 'id'>) => {
  const result = await instance.post(URL, data)
  return result.data
}

export const deleteCategoty = async (id: number) => {
  const result = await instance.delete(URL + `/${id}`)
  return result.data
}