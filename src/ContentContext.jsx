import { createContext, useContext, useEffect, useState } from 'react'
import { defaults } from './content'
import { supabase } from './supabase'
const Ctx = createContext(null)
export const useContent = () => useContext(Ctx)
export function ContentProvider({ children }) {
  const [c, setC] = useState(defaults)
  useEffect(() => {
    if (!supabase) return
    supabase.from('site_content').select('data').eq('id', 1).maybeSingle().then(({ data }) => {
      if (data?.data) setC({ t: { ...defaults.t, ...data.data.t }, s: { ...defaults.s, ...data.data.s }, projects: data.data.projects || defaults.projects, team: data.data.team || defaults.team, testimonials: data.data.testimonials || defaults.testimonials })
    })
  }, [])
  return <Ctx.Provider value={{ c, setC }}>{children}</Ctx.Provider>
}
