import { createContext, useEffect, useState } from 'react';
import { AppState } from 'react-native'
import SignalRService from '../services/signalRService'
import {
  acceptedTrampo,
  boyConfirmed,
  cancelTrampo,
  createTrampo,
  updateTrampo,
  getAceitos,
  getCities,
  getMyTrampos,
  getTramposDisponiveis,
  rejectAccept,
  getTrampo,
} from '../services/tramposService'
import useLoginContext from './useLoginContext'
import useNotificationContext from './useNotificationContext'
export const TrampoContext = createContext()

export function TramposProvider({ children }) {
  const [appState, setAppState] = useState(AppState.currentState)
  const [tramposDisponiveis, setTramposDisponiveis] = useState([])
  const [meusTrampos, setMeusTrampos] = useState([])
  const [tramposAceitos, setTramposAceitos] = useState([])
  const [todasCidades, setTodasCidades] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [trampo, setTrampo] = useState({})

  const { user, ufDispositivo } = useLoginContext()
  const { enviarNotificacao } = useNotificationContext()

  useEffect(() => {
    getCidades()

    const onTrampoCriado = (novoTrampo) => {
      if (novoTrampo.userId === user) {
        setMeusTrampos((prev) => {
          return [novoTrampo, ...prev]
        })
        return
      }
      setTramposDisponiveis((prev) => [novoTrampo, ...prev])
      setIsLoading(false)
    }

    const onTrampoAtualizado = (trampoAtualizado) => {
      console.log(`trampoAtualizado`, trampoAtualizado)

      if (trampoAtualizado.userId === user) {
        setMeusTrampos((prev) => {
          return prev.map((item) =>
            item.id === trampoAtualizado.id ? trampoAtualizado : item,
          )
        })
        return
      }
      setTramposDisponiveis((prev) =>
        prev.map((item) =>
          item.id === trampoAtualizado.id ? trampoAtualizado : item,
        ),
      )
      setIsLoading(false)
    }

    const onStatusTrampoAceitou = (trampoAtualizado) => {
      console.log(
        'onStatusTrampoAceitou = (trampoAtualizado) ==>',
        trampoAtualizado,
      )
      if (trampoAtualizado.userId === user) {
        setMeusTrampos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
        enviarNotificacao({
          userIdDestination: trampoAtualizado.userId,
          title: 'Chama Boy!!!',
          body: 'Seu trampo foi aceito',
        })
      } else if (trampoAtualizado.userIdAceitou === user) {
        setTramposAceitos((prev) => [trampoAtualizado, ...prev])
        setTramposDisponiveis((prev) =>
          prev.filter((p) => !(p.id === trampoAtualizado.id)),
        )
      } else {
        setTramposDisponiveis((prev) =>
          prev
            .map((p) =>
              p.id === trampoAtualizado.id
                ? {
                    ...p,
                    statusTrampo: trampoAtualizado.statusTrampo,
                    statusName: trampoAtualizado.statusName,
                    userIdAceitou: trampoAtualizado.userIdAceitou,
                    userNameAceitou: trampoAtualizado.userNameAceitou,
                  }
                : p,
            )
            .filter(
              (p) =>
                !(p.id === trampoAtualizado.id && p.userIdAceitou !== user),
            ),
        )
      }
    }

    const onStatusTrampoConfirmado = (trampoAtualizado) => {
      if (trampoAtualizado.userId === user) {
        setMeusTrampos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
      } else if (trampoAtualizado.userIdAceitou === user) {
        setTramposAceitos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
        enviarNotificacao({
          userIdDestination: trampoAtualizado.userIdAceitou,
          title: 'Chama Boy!!!',
          body: 'O trampo foi confirmado!',
        })
      }
    }

    const onStatusTrampoCancelado = (trampoAtualizado) => {
      if (trampoAtualizado.userId === user) {
        setMeusTrampos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
      } else if (trampoAtualizado.userIdAceitou === user) {
        setTramposAceitos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
      } else {
        setTramposDisponiveis((prev) =>
          prev.filter((p) => !(p.id === trampoAtualizado.id)),
        )
      }
    }

    const onStatusTrampoRejeitado = (trampoAtualizado) => {
      if (trampoAtualizado.userId === user) {
        setMeusTrampos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
        enviarNotificacao({
          userIdDestination: trampoAtualizado.userIdAceitou,
          title: 'Chama Boy!!!',
          body: 'O boy rejeitou o trampo',
        })
      } else {
        setTramposAceitos((prev) =>
          prev.map((p) =>
            p.id === trampoAtualizado.id
              ? {
                  ...p,
                  statusTrampo: trampoAtualizado.statusTrampo,
                  statusName: trampoAtualizado.statusName,
                  userIdAceitou: trampoAtualizado.userIdAceitou,
                  userNameAceitou: trampoAtualizado.userNameAceitou,
                }
              : p,
          ),
        )
      }
    }

    const onStatusTrampoEmAndamentoTerminado = (tramposAtualizados) => {
      tramposAtualizados.map((trampoAtualizado) => {
        if (trampoAtualizado.userId === user) {
          setMeusTrampos((prev) =>
            prev.map((p) =>
              p.id === trampoAtualizado.id
                ? {
                    ...p,
                    statusTrampo: trampoAtualizado.statusTrampo,
                    statusName: trampoAtualizado.statusName,
                  }
                : p,
            ),
          )
        } else if (trampoAtualizado.userIdAceitou === user) {
          setTramposAceitos((prev) =>
            prev.map((p) =>
              p.id === trampoAtualizado.id
                ? {
                    ...p,
                    statusTrampo: trampoAtualizado.statusTrampo,
                    statusName: trampoAtualizado.statusName,
                  }
                : p,
            ),
          )
        }
      })
    }

    async function start() {
      try {
        SignalRService.on('TrampoCriado', onTrampoCriado)

        SignalRService.on('TrampoAtualizado', onTrampoAtualizado)

        SignalRService.on('StatusTrampoAceitou', onStatusTrampoAceitou)

        SignalRService.on('StatusTrampoConfirmado', onStatusTrampoConfirmado)

        SignalRService.on('StatusTrampoCancelado', onStatusTrampoCancelado)

        SignalRService.on('StatusTrampoRejeitado', onStatusTrampoRejeitado)

        SignalRService.on(
          'StatusTrampoEmAndamentoTerminado',
          onStatusTrampoEmAndamentoTerminado,
        )
        await SignalRService.connect()
      } catch (error) {
        throw error
      }
    }

    start()

    const subscription = AppState.addEventListener('change', (nextAppState) => {
      setAppState(nextAppState)
    })

    return () => {
      SignalRService.off('TrampoCriado', onTrampoCriado)
      SignalRService.off('TrampoAtualizado', onTrampoAtualizado)
      SignalRService.off('StatusTrampoAceitou', onStatusTrampoAceitou)
      SignalRService.off('StatusTrampoConfirmado', onStatusTrampoConfirmado)
      SignalRService.off('StatusTrampoCancelado', onStatusTrampoCancelado)
      SignalRService.off('StatusTrampoRejeitado', onStatusTrampoRejeitado)
      SignalRService.off(
        'StatusTrampoEmAndamentoTerminado',
        onStatusTrampoEmAndamentoTerminado,
      )
      subscription.remove()
    }
  }, [])

  useEffect(() => {
    console.log('useEffect [trampo]: ', trampo)
  }, [trampo])

  useEffect(() => {
    if (appState === 'active') {
      atualizaDados()
    }
  }, [appState])

  const atualizaDados = async () => {
    await getTrampos()
    await getMeusTrampos()
    await getTramposAceitos()
  }

  const getCidades = async () => {
    try {
      console.log('ufDispositivo: ', ufDispositivo)

      await getCities(ufDispositivo).then((municipios) => {
        setTodasCidades(municipios.data ?? [])
        console.log('municipios.data', municipios.data)
      })
    } catch (error) {
      throw error
    }
  }

  const getTrampos = async () => {
    try {
      await getTramposDisponiveis().then((trampos) => {
        setTramposDisponiveis(trampos.data ?? [])
      })
    } catch (error) {
      throw error
    }
  }

  const getTrampoById = async (id) => {
    try {
      await getTrampo(id).then((res) => {
        console.log('getTrampoById: ', res.data)

        setTrampo(res.data ?? {})
        return res.data
      })
    } catch (error) {
      throw error
    }
  }

  const getTramposAceitos = async () => {
    try {
      await getAceitos().then((trampos) => {
        setTramposAceitos(trampos.data ?? [])
      })
    } catch (error) {
      throw error
    }
  }

  const getMeusTrampos = async () => {
    try {
      setIsLoading(true)
      await getMyTrampos().then((trampos) => {
        // console.log('getMyTrampos: ', trampos.data);

        setMeusTrampos(trampos.data ?? [])
      })
    } catch (error) {
      throw error
    }
  }

  const aceitouTrampo = (trampo) => {
    try {
      // console.log('acceptedTrampo: ', trampo);

      acceptedTrampo(trampo)
    } catch (error) {
      throw error
    }
  }

  const confirmarBoy = async (trampo) => {
    try {
      boyConfirmed(trampo)
    } catch (error) {
      throw error
    }
  }

  const cancelarTrampo = async (trampo) => {
    try {
      cancelTrampo(trampo.id, trampo)
    } catch (error) {
      throw error
    }
  }

  const rejeitarTrampo = async (trampo) => {
    try {
      rejectAccept(trampo.id, trampo)
    } catch (error) {
      throw error
    }
  }

  const addTrampo = (trampo) => {
    try {
      return createTrampo(trampo)
    } catch (error) {
      console.log('addTrampo', error)
      throw error
    }
  }

  const editTrampo = (trampo) => {
    try {
      return updateTrampo(trampo)
    } catch (error) {
      throw error
    }
  }

  const deleteTrampo = (id) => {
    setTramposDisponiveis(tramposDisponiveis.filter((t) => t.id !== id))
  }

  const carregarTrampo = (id) => {
    getTrampoById(id).then((res) => {
      console.log('res ==>', res)
    })
  }

  return (
    <TrampoContext.Provider
      value={{
        tramposDisponiveis,
        meusTrampos,
        tramposAceitos,
        trampo,
        todasCidades,
        isLoading,
        setTramposAceitos,
        setTramposDisponiveis,
        setTodasCidades,
        getTrampos,
        getTrampoById,
        getMeusTrampos,
        addTrampo,
        editTrampo,
        deleteTrampo,
        aceitouTrampo,
        getTramposAceitos,
        confirmarBoy,
        cancelarTrampo,
        rejeitarTrampo,
        setIsLoading,
        carregarTrampo,
      }}
    >
      {children}
    </TrampoContext.Provider>
  )
}
