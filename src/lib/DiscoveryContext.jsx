import { useState } from 'react'
import { DiscoveryContext } from './discovery'
export function DiscoveryProvider({children}) {
 const [query,setQuery]=useState('')
 const [playRequest,setPlayRequest]=useState(null)
 function resetDiscovery(){setQuery('');setPlayRequest(null)}
 return <DiscoveryContext.Provider value={{query,setQuery,playRequest,setPlayRequest,resetDiscovery}}>{children}</DiscoveryContext.Provider>
}
