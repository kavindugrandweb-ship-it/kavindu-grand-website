'use client'

import { createContext, useContext } from 'react'

// "ready" is false while the first-visit curtain is covering the page, so the hero entrance
// can wait for it. Provided by SiteShell.
const ReadyContext = createContext(true)
export const ReadyProvider = ReadyContext.Provider
export const useReady = () => useContext(ReadyContext)
