import { supabase } from '../pool.js'

export async function getDetailsByPlace(touristPlaceId) {
  const { data, error } = await supabase.from('tourist_place_details').select('*').eq('tourist_place_id', touristPlaceId)
  if (error) throw error
  return data
}

export async function getDetailById(id) {
  const { data, error } = await supabase.from('tourist_place_details').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function createDetail(detail) {
  const { data, error } = await supabase.from('tourist_place_details').insert(detail).select().single()
  if (error) throw error
  return data
}

export async function updateDetail(id, updates) {
  const { data, error } = await supabase.from('tourist_place_details').update(updates).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteDetail(id) {
  const { error } = await supabase.from('tourist_place_details').delete().eq('id', id)
  if (error) throw error
}
