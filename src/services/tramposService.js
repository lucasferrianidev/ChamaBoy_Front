import api from './api'

export const getTramposDisponiveis = () => {
  try {
    return api
      .get('/trampo')
      .then((tramposDisponiveis) => {
        return tramposDisponiveis
      })
      .catch((error) => {
        return []
      })
  } catch (error) {
    throw error
  }
}

export const getTrampo = (id) => {
  try {
    return api
      .get(`/trampo/${id}`)
      .then((trampo) => {
        console.log('no service, o retorno: ', trampo)

        return trampo
      })
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const getAceitos = () => {
  try {
    return api
      .get('/trampo/tramposAceitos')
      .then((tramposDisponiveis) => {
        return tramposDisponiveis
      })
      .catch((error) => {
        return []
      })
  } catch (error) {
    throw error
  }
}

export const getMyTrampos = () => {
  try {
    return api
      .get('/trampo/meusTrampos')
      .then((tramposDisponiveis) => {
        return tramposDisponiveis
      })
      .catch((error) => {
        return []
      })
  } catch (error) {
    throw error
  }
}

export const acceptedTrampo = (trampo) => {
  try {
    api
      .put(`trampo/aceitouTrampo/${trampo.id}`, {
        statusTrampo: trampo.statusTrampo,
      })
      .then((res) => res)
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const boyConfirmed = (trampo) => {
  try {
    api
      .put(`trampo/boyConfirmed/${trampo.id}`, {
        statusTrampo: trampo.statusTrampo,
      })
      .then((res) => res)
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const createTrampo = (trampo) => {
  try {
    return api
      .post('/trampo', trampo)
      .then((res) => res)
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const updateTrampo = (trampo) => {
  try {
    console.log('updateTrampo: ', trampo)

    return api
      .put(`/trampo/${trampo.id}`, trampo)
      .then((res) => res)
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const cancelTrampo = (id, trampo) => {
  try {
    api
      .put(`trampo/cancelTrampo/${id}`, trampo)
      .then((res) => res)
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const rejectAccept = (id, trampo) => {
  try {
    api
      .put(`trampo/rejectAccept/${id}`, trampo)
      .then((res) => res)
      .catch((error) => {
        throw error
      })
  } catch (error) {
    throw error
  }
}

export const getCities = (ufDispositivo) => {
  try {
    return api
      .get(`/trampo/cidades/${ufDispositivo}`)
      .then((cidades) => {
        return cidades
      })
      .catch((error) => {
        console.log('erro ao obter cidades: ', error)
        return []
      })
  } catch (error) {
    throw error
  }
}
