import { useContext } from 'react'
import { NewTrampoContext } from './NewTrampoProvider'

export default function useNewTrampoContext() {
  const context = useContext(NewTrampoContext)
  if (!context) {
    throw new Error('Tentando acessar o contexto fora do NewTrampoContext')
  }
  return context
}
