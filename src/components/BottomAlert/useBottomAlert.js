import { useContext } from 'react'
import { BottomAlertContext } from './BottomAlertProvider'

export function useBottomAlert() {
  return useContext(BottomAlertContext)
}
