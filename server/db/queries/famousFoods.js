import { supabase } from '../pool.js'

export async function getFoodsByCity(cityId) {
  const { data, error } = await supabase.from('famous_foods').select('*').eq('city_id', cityId)
  if (error) throw error
  return data
}

export async function getFoodById(id) {
  const { data, error } = await supabase.from('famous_foods').select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export async function createFood(food) {
  const { data, error } = await supabase.from('famous_foods').insert(food).select().single()
  if (error) throw error
  return data
}

export async function updateFood(id, updates) {
  const { data, error } = await supabase.from('famous_foods').update(updates).eq('id', id).select().single()
  if (error) throw error
  return data
}

export async function deleteFood(id) {
  const { error } = await supabase.from('famous_foods').delete().eq('id', id)
  if (error) throw error
}
