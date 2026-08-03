import { supabase } from '../pool.js'

export async function getPlacesByCity(cityId) {
  const { data, error } = await supabase.from('tourist_places').select('*').eq('city_id', cityId)
  if (error) throw error
  return data
}

export async function getPlaceById(id) {
  const { data, error } = await supabase.from('tourist_places').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function createPlace(place) {
  const { data, error } = await supabase.from('tourist_places').insert(place).select().single()
  if (error) throw error
  return data
}

export async function updatePlace(id, updates) {
  const { data, error } = await supabase.from('tourist_places').update(updates).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deletePlace(id) {
  const { error } = await supabase.from('tourist_places').delete().eq('id', id)
  if (error) throw error
}
