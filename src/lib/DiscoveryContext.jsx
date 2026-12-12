import { useState } from 'react'
import { DiscoveryContext } from './discovery'
export function DiscoveryProvider({children}) {
 const [query,setQuery]=useState('')
 function resetDiscovery(){setQuery('')}
 return <DiscoveryContext.Provider value={{query,setQuery,resetDiscovery}}>{children}</DiscoveryContext.Provider>
}
