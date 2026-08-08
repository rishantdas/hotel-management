import { createClient } from '@/utils/supabase/server'
import HeaderClient from './HeaderClient'

interface HeaderProps {
  transparent?: boolean
}

export default async function Header({ transparent = false }: HeaderProps) {
  const supabase = await createClient()
  
  // Safe user fetch on server side
  const { data: { user } } = await supabase.auth.getUser()

  return <HeaderClient user={user} transparent={transparent} />
}
