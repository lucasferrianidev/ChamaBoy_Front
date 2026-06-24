import React, { createContext, useRef, useState } from 'react'
import BottomAlert from './BottomAlert'
import { BottomSheetModal } from '@gorhom/bottom-sheet'

export const BottomAlertContext = createContext({})

export function BottomAlertProvider({ children }) {
  const sheetRef = useRef(null)
  // const sheetRef = useRef < BottomSheetModal > null

  const [config, setConfig] = useState(null)

  function open(options) {
    console.log('open: ', options)

    setConfig(options)

    console.log('sheetRef.current', sheetRef.current)

    sheetRef.current?.present()
  }

  function close() {
    sheetRef.current?.close()

    setTimeout(() => {
      setConfig(null)
    }, 200)
  }

  return (
    <BottomAlertContext.Provider value={{ open, close }}>
      {children}

      <BottomAlert ref={sheetRef} config={config} onClose={close} />
    </BottomAlertContext.Provider>
  )
}
