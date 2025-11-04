import { createContext, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import SignalRService from '../services/signalRService';
import {
  acceptedTrampo,
  boyConfirmed,
  cancelTrampo,
  createTrampo,
  getAceitos,
  getMyTrampos,
  getTramposDisponiveis,
  rejectAccept,
} from '../services/tramposService';
import useLoginContext from './useLoginContext';
import useNotificationContext from './useNotificationContext';
import { UpdateStatusTrampoDto } from '../data/dtos/UpdateStatusTrampoDto';
export const TrampoContext = createContext();

export function TramposProvider({ children }) {
  const [appState, setAppState] = useState(AppState.currentState);
  const [tramposDisponiveis, setTramposDisponiveis] = useState([]);
  const [meusTrampos, setMeusTrampos] = useState([]);
  const [tramposAceitos, setTramposAceitos] = useState([]);

  const { user } = useLoginContext();
  console.log('User do contexto:', user);
  const { enviarNotificacao } = useNotificationContext();

  useEffect(() => {
    if (!user) return;

    async function start() {
      try {
        await SignalRService.connect();

        SignalRService.on('TrampoCriado', novoTrampo => {
          console.log('novoTrampo', novoTrampo);
          console.log('user logado===>: ', user);

          if (novoTrampo.userId === user) {
            setMeusTrampos(prev => {
              console.log('setMeusTrampos=====> ', user);

              return [novoTrampo, ...prev];
            });
            return;
          }
          setTramposDisponiveis(prev => [novoTrampo, ...prev]);
        });

        SignalRService.on('StatusTrampoAceitou', trampoAtualizado => {
          // se o trampo atualizado for do usuário logado entao atualiza meusTrampos
          console.log(
            'StatusTrampoAceitou trampoAtualizado: ',
            trampoAtualizado,
          );
          console.log('user logado: ', user);

          if (trampoAtualizado.userId === user) {
            setMeusTrampos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
            enviarNotificacao({
              userIdDestination: trampoAtualizado.userId,
              title: 'Chama Boy!!!',
              body: 'Seu trampo foi aceito',
            });
          } else if (trampoAtualizado.userIdAceitou === user) {
            setTramposAceitos(prev => [trampoAtualizado, ...prev]);
            setTramposDisponiveis(prev =>
              prev.filter(p => !(p.id === trampoAtualizado.id)),
            );
          } else {
            setTramposDisponiveis(prev =>
              prev
                .map(p =>
                  p.id === trampoAtualizado.id
                    ? {
                        ...p,
                        statusTrampo: trampoAtualizado.statusTrampo,
                        statusName: trampoAtualizado.statusName,
                        userIdAceitou: trampoAtualizado.userIdAceitou,
                      }
                    : p,
                )
                .filter(
                  p =>
                    !(p.id === trampoAtualizado.id && p.userIdAceitou !== user),
                ),
            );
          }
        });

        SignalRService.on('StatusTrampoConfirmado', trampoAtualizado => {
          if (trampoAtualizado.userId === user) {
            setMeusTrampos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
          } else if (trampoAtualizado.userIdAceitou === user) {
            setTramposAceitos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
            enviarNotificacao({
              userIdDestination: trampoAtualizado.userIdAceitou,
              title: 'Chama Boy!!!',
              body: 'O trampo foi confirmado!',
            });
          }
        });

        SignalRService.on('StatusTrampoCancelado', trampoAtualizado => {
          if (trampoAtualizado.userId === user) {
            setMeusTrampos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
          } else if (trampoAtualizado.userIdAceitou === user) {
            setTramposAceitos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
          } else {
            setTramposDisponiveis(prev =>
              prev.filter(p => !(p.id === trampoAtualizado.id)),
            );
          }
        });

        SignalRService.on('StatusTrampoRejeitado', trampoAtualizado => {
          if (trampoAtualizado.userId === user) {
            setMeusTrampos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
            enviarNotificacao({
              userIdDestination: trampoAtualizado.userIdAceitou,
              title: 'Chama Boy!!!',
              body: 'O boy rejeitou o trampo',
            });
          } else {
            setTramposAceitos(prev =>
              prev.map(p =>
                p.id === trampoAtualizado.id
                  ? {
                      ...p,
                      statusTrampo: trampoAtualizado.statusTrampo,
                      statusName: trampoAtualizado.statusName,
                      userIdAceitou: trampoAtualizado.userIdAceitou,
                    }
                  : p,
              ),
            );
          }
        });

        SignalRService.on(
          'StatusTrampoEmAndamentoTerminado',
          tramposAtualizados => {
            tramposAtualizados.map(trampoAtualizado => {
              if (trampoAtualizado.userId === user) {
                setMeusTrampos(prev =>
                  prev.map(p =>
                    p.id === trampoAtualizado.id
                      ? {
                          ...p,
                          statusTrampo: trampoAtualizado.statusTrampo,
                          statusName: trampoAtualizado.statusName,
                        }
                      : p,
                  ),
                );
              } else if (trampoAtualizado.userIdAceitou === user) {
                setTramposAceitos(prev =>
                  prev.map(p =>
                    p.id === trampoAtualizado.id
                      ? {
                          ...p,
                          statusTrampo: trampoAtualizado.statusTrampo,
                          statusName: trampoAtualizado.statusName,
                        }
                      : p,
                  ),
                );
              }
            });
          },
        );
      } catch (error) {
        // console.log('no start deu erro: ', error);
        throw error;
      }
    }

    start();

    const subscription = AppState.addEventListener('change', nextAppState => {
      // console.log('AppState mudou para:', nextAppState);
      setAppState(nextAppState);
    });

    return () => {
      SignalRService.off('TrampoCriado');
      SignalRService.off('StatusTrampoAceitou');
      SignalRService.off('StatusTrampoConfirmado');
      SignalRService.off('StatusTrampoCancelado');
      SignalRService.off('StatusTrampoRejeitado');
      SignalRService.off('StatusTrampoEmAndamentoTerminado');
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (appState === 'background') {
      // console.log('App foi para o background!');
    } else if (appState === 'active') {
      // console.log('App voltou para o foreground!');
      atualizaDados();
    }
  }, [appState]);

  const atualizaDados = async () => {
    // console.log('Atualizando dados...');

    await getTrampos();
    await getMeusTrampos();
    await getTramposAceitos();
  };

  const getTrampos = async () => {
    try {
      await getTramposDisponiveis().then(trampos => {
        setTramposDisponiveis(trampos.data ?? []);
      });
    } catch (error) {
      throw error;
    }
  };

  const getTramposAceitos = async () => {
    try {
      await getAceitos().then(trampos => {
        setTramposAceitos(trampos.data ?? []);
      });
    } catch (error) {
      throw error;
    }
  };

  const getMeusTrampos = async () => {
    try {
      await getMyTrampos().then(trampos => {
        // console.log('getMyTrampos: ', trampos.data);

        setMeusTrampos(trampos.data ?? []);
      });
    } catch (error) {
      throw error;
    }
  };

  const aceitouTrampo = trampo => {
    try {
      // console.log('acceptedTrampo: ', trampo);

      acceptedTrampo(trampo);
    } catch (error) {
      throw error;
    }
  };

  const confirmarBoy = async trampo => {
    try {
      boyConfirmed(trampo);
    } catch (error) {
      throw error;
    }
  };

  const cancelarTrampo = async trampo => {
    try {
      cancelTrampo(trampo.id, trampo);
    } catch (error) {
      throw error;
    }
  };

  const rejeitarTrampo = async trampo => {
    try {
      rejectAccept(trampo.id, trampo);
    } catch (error) {
      throw error;
    }
  };

  const addTrampo = trampo => {
    try {
      createTrampo(trampo);
      // setMeusTrampos((oldState) => {
      //   if (!oldState) {
      //     return [trampo];
      //   }
      //   return [...oldState, trampo];
      // });
    } catch (error) {
      throw error;
    }
  };

  const deleteTrampo = id => {
    setTramposDisponiveis(tramposDisponiveis.filter(t => t.id !== id));
  };

  return (
    <TrampoContext.Provider
      value={{
        tramposDisponiveis,
        meusTrampos,
        tramposAceitos,
        setTramposAceitos,
        setTramposDisponiveis,
        getTrampos,
        getMeusTrampos,
        addTrampo,
        deleteTrampo,
        aceitouTrampo,
        getTramposAceitos,
        confirmarBoy,
        cancelarTrampo,
        rejeitarTrampo,
      }}
    >
      {children}
    </TrampoContext.Provider>
  );
}
