import { createContext, useContext, useEffect, useState } from 'react'
import { defaults, mergeContent } from './content'
const Ctx = createContext(null)
export const useContent = () => useContext(Ctx)
// `initial` is the content the page was prerendered with (so the browser starts with exactly what the server drew).
// Fresh content is then fetched from Supabase so admin edits show without a redeploy.
export function ContentProvider({ children, initial }) {
  const [c, setC] = useState(initial || defaults)
  useEffect(() => {
    let off = false
    // Loaded on demand so the Supabase library is not part of the first page load.
    import('./supabase').then(({ supabase }) => {
      if (!supabase || off) return
      supabase.from('site_content').select('data').eq('id', 1).maybeSingle().then(({ data }) => { if (!off && data?.data) setC(mergeContent(data.data)) })
    })
    return () => { off = true }
  }, [])
  return <Ctx.Provider value={{ c, setC }}>{children}</Ctx.Provider>
}
