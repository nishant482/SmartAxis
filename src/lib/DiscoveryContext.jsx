import { useState } from 'react'
import { DiscoveryContext } from './discovery'
export function DiscoveryProvider({children}) {
 const [query,setQuery]=useState('')
 const [category,setCategory]=useState('All games')
 function resetDiscovery(){setQuery('');setCategory('All games')}
 return <DiscoveryContext.Provider value={{query,setQuery,category,setCategory,resetDiscovery}}>{children}</DiscoveryContext.Provider>
}
