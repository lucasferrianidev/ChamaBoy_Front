import { createContext, useEffect, useState } from 'react'
import useTrampoContext from './useTramposContext'
import { format } from 'date-fns'

export const NewTrampoContext = createContext()

export function NewTrampoProvider({ children }) {
  const { addTrampo, editTrampo, trampo } = useTrampoContext()

  const [data, setData] = useState(null)
  const [horarioInicio, setHorarioInicio] = useState(null)
  const [horarioFim, setHorarioFim] = useState(null)
  const [diaria, setDiaria] = useState(0)
  const [taxaMinima, setTaxaMinima] = useState(0)
  const [taxaMaxima, setTaxaMaxima] = useState(0)
  const [local, setLocal] = useState('')
  const [cidade, setCidade] = useState('')
  const [codIbge, setCodIbge] = useState('')
  const [precisaBag, setPrecisaBag] = useState(false)
  const [precisaInternet, setPrecisaInternet] = useState(false)
  const [temJanta, setTemJanta] = useState(false)
  const [janta, setJanta] = useState('')

  useEffect(() => {
    if (!trampo.id) return

    const now = new Date()

    // data
    const [ano, mes, dia] = trampo.data.split('-').map(Number)
    const dataModificada = new Date(ano, mes - 1, dia)

    // hora inicial
    const [hora, minuto, segundo] = trampo.horarioInicio.split(':').map(Number)
    const horarioInicioModificada = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hora,
      minuto,
      segundo,
    )

    // hora final
    const [horaFim, minutoFim, segundoFim] = trampo.horarioFim
      .split(':')
      .map(Number)
    const horarioFimModificada = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      horaFim,
      minutoFim,
      segundoFim,
    )

    console.log('diaria: ', trampo.diaria)
    console.log('txmin: ', trampo.taxaMinima)
    console.log('txmax: ', trampo.taxaMaxima)

    setData(dataModificada)
    setHorarioInicio(horarioInicioModificada)
    setHorarioFim(horarioFimModificada)
    setDiaria(Number(trampo.diaria ?? 0))
    setTaxaMinima(Number(trampo.taxaMinima ?? 0))
    setTaxaMaxima(Number(trampo.taxaMaxima ?? 0))
    setLocal(trampo.local)
    setCidade(trampo.cidade)
    setCodIbge(trampo.codIbge)
    setPrecisaBag(trampo.precisaBag)
    setPrecisaInternet(trampo.precisaInternet)
    setTemJanta(trampo.jantaInclusa)
    setJanta(trampo.janta)
    setPrecisaBag(trampo.precisaBag)
    setPrecisaInternet(trampo.precisaInternet)
  }, [trampo.id])

  const criaNovoTrampo = () => {
    const dataFormatada = format(data, 'yyyy-MM-dd')
    const horarioInicioFormatado = format(horarioInicio, 'HH:mm')
    const horarioFimFormatado = format(horarioFim, 'HH:mm')

    console.log('diaria: ', diaria)
    console.log('txMin: ', taxaMinima)
    console.log('txMax: ', taxaMaxima)

    // const diariaFormatada = parseFloat(
    //   diaria.replace(/[R$\s.]/g, '').replace(',', '.'),
    // )
    // const taxaMinFormatada = parseFloat(
    //   taxaMinima.replace(/[R$\s.]/g, '').replace(',', '.'),
    // )
    // const taxaMaxFormatada = parseFloat(
    //   taxaMaxima.replace(/[R$\s.]/g, '').replace(',', '.'),
    // )

    return addTrampo({
      dataDoTrampo: dataFormatada,
      horarioInicio: horarioInicioFormatado,
      horarioFim: horarioFimFormatado,
      diaria,
      taxaMinima,
      taxaMaxima,
      local,
      cidade,
      codIbge,
      jantaInclusa: temJanta,
      janta,
      precisaBag,
      precisaInternet,
    })
  }

  const atualizarTrampo = () => {
    const dataFormatada = format(data, 'yyyy-MM-dd')
    console.log('dataFormatada', dataFormatada)

    const horarioInicioFormatado = format(horarioInicio, 'HH:mm')
    console.log('horaIFormatada', horarioInicio)
    console.log('horarioInicioFormatado', horarioInicioFormatado)

    const horarioFimFormatado = format(horarioFim, 'HH:mm')

    // const diariaFormatada = parseFloat(
    //   diaria.replace(/[R$\s.]/g, '').replace(',', '.'),
    // )
    // const taxaMinFormatada = parseFloat(
    //   taxaMinima.replace(/[R$\s.]/g, '').replace(',', '.'),
    // )
    // const taxaMaxFormatada = parseFloat(
    //   taxaMaxima.replace(/[R$\s.]/g, '').replace(',', '.'),
    // )

    return editTrampo({
      id: trampo.id,
      userId: trampo.userId,
      dataDoTrampo: dataFormatada,
      horarioInicio: horarioInicioFormatado,
      horarioFim: horarioFimFormatado,
      diaria,
      taxaMinima,
      taxaMaxima,
      local,
      cidade,
      codIbge,
      jantaInclusa: temJanta,
      janta,
      precisaBag,
      precisaInternet,
    })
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
        precisaBag,
        precisaInternet,
        temJanta,
        janta,
        setData,
        setHorarioInicio,
        setHorarioFim,
        setDiaria,
        setTaxaMinima,
        setTaxaMaxima,
        setLocal,
        setCidade,
        setCodIbge,
        setPrecisaBag,
        setPrecisaInternet,
        setTemJanta,
        setJanta,
        criaNovoTrampo,
        atualizarTrampo,
      }}
    >
      {children}
    </NewTrampoContext.Provider>
  )
}
