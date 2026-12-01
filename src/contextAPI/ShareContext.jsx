//instead of redux we can also use this context method for data sharing b/w components

import { useState, createContext } from 'react'

// Creating context
export const searchcontext = createContext("")  //{Provider,consumer} provider provides context in applicn

function ShareContext({ children }) {
    const [searchKey, setSearchkey] = useState("")

    return (
        <searchcontext.Provider value={{ searchKey, setSearchkey }}>
            {children}
        </searchcontext.Provider>
    )
}

export default ShareContext
