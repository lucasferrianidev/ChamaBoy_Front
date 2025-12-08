import { createContext, useEffect, useState } from 'react'
import useTrampoContext from './useTramposContext'
import { format } from 'date-fns'
import { PermissionsAndroid, Platform } from 'react-native'
import Geolocation from 'react-native-geolocation-service'
import { getCities } from '../services/tramposService'
import useLoginContext from './useLoginContext'

export const NewTrampoContext = createContext()

export function NewTrampoProvider({ children }) {
  const [data, setData] = useState(null)
  const [horarioInicio, setHorarioInicio] = useState(null)
  const [horarioFim, setHorarioFim] = useState(null)
  const [diaria, setDiaria] = useState('')
  const [taxaMinima, setTaxaMin] = useState('')
  const [taxaMaxima, setTaxaMax] = useState('')
  const [local, setLocal] = useState('')
  const [cidade, setCidade] = useState('')
  const [codIbge, setCodIbge] = useState('')
  const [todasCidades, setTodasCidades] = useState([])

  const { addTrampo } = useTrampoContext()
  const { ufDispositivo } = useLoginContext()

  useEffect(() => {
    getCidades()
  }, [])

  const criaNovoTrampo = () => {
    const dataFormatada = format(data, 'yyyy-MM-dd')
    console.log('dataFormatada', dataFormatada)

    const horarioInicioFormatado = format(horarioInicio, 'HH:mm')
    const horarioFimFormatado = format(horarioFim, 'HH:mm')
    const diariaFormatada = parseFloat(
      diaria.replace(/[R$\s.]/g, '').replace(',', '.'),
    )
    const taxaMinFormatada = parseFloat(
      taxaMinima.replace(/[R$\s.]/g, '').replace(',', '.'),
    )
    const taxaMaxFormatada = parseFloat(
      taxaMaxima.replace(/[R$\s.]/g, '').replace(',', '.'),
    )
    const janta = 'pizza'

    return addTrampo({
      dataDoTrampo: dataFormatada,
      horarioInicio: horarioInicioFormatado,
      horarioFim: horarioFimFormatado,
      diaria: diariaFormatada,
      taxaMinima: taxaMinFormatada,
      taxaMaxima: taxaMaxFormatada,
      local,
      cidade,
      codIbge,
      janta,
    })
  }

  const getCidades = async () => {
    try {
      await getCities(ufDispositivo).then((municipios) => {
        setTodasCidades(municipios.data ?? [])
      })
    } catch (error) {
      throw error
    }
  }

  return (
    <NewTrampoContext.Provider
      value={{
        data,
        horarioInicio,
        horarioFim,
        diaria,
        taxaMinima,
        taxaMaxima,
        local,
        cidade,
        codIbge,
        todasCidades,
        setData,
        setHorarioInicio,
        setHorarioFim,
        setDiaria,
        setTaxaMin,
        setTaxaMax,
        setLocal,
        setCidade,
        setCodIbge,
        setTodasCidades,
        criaNovoTrampo,
      }}
    >
      {children}
    </NewTrampoContext.Provider>
  )
}
