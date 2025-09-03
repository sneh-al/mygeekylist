"use client"

import { FireabseProvider } from "@/context/Firebase"



const Providers = ({children}: {children: React.ReactNode}) => {
  return (
    <FireabseProvider>{children}</FireabseProvider>
  )
}

export default Providers