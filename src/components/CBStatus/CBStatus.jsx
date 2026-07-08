import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'

const CBStatus = ({ proprietario, status, cancelar, editar }) => {
  const StatusConfig = {
    Pendente: {
      label: 'Disponível',
      backgroundColor: '#faeb36',
      textColor: '#003366',
    },
    Aceito: {
      label: 'Aguardando Confirmação',
      backgroundColor: '#faeb36',
      textColor: '#003366',
    },
    Cancelado: {
      label: 'Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
    },
    AceiteConfirmado: {
      label: 'Trampo Confirmado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
    },
    AceiteRejeitado: {
      label: 'Trampo Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
    },
    EmAndamento: {
      label: 'Em Andamento',
      backgroundColor: '#ffa500',
      textColor: '#003366',
    },
    Terminado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
    },
    FinalizadoComProblema: {
      label: 'Trampo Finalizado',
      backgroundColor: '#ffa500',
      textColor: '#003366',
    },
    Finalizado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
    },
  }

  const StatusConfigProprietario = {
    Pendente: {
      label: 'Aguardando Boy',
      backgroundColor: '#faeb36',
      textColor: '#003366',
    },
    Aceito: {
      label: 'Confirmar Boy',
      backgroundColor: '#faeb36',
      textColor: '#003366',
    },
    Cancelado: {
      label: 'Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
    },
    AceiteConfirmado: {
      label: 'Trampo Confirmado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
    },
    AceiteRejeitado: {
      label: 'Trampo Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
    },
    EmAndamento: {
      label: 'Em Andamento',
      backgroundColor: '#ffa500',
      textColor: '#003366',
    },
    Terminado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
    },
    FinalizadoComProblema: {
      label: 'Finalizado Com Problema',
      backgroundColor: '#ffa500',
      textColor: '#003366',
    },
    Finalizado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
    },
  }

  const StatusConfigCancelamento = {
    Pendente: {
      label: 'Cancelar Trampo',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
    },
    Aceito: {
      label: 'Rejeitar Boy',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
    },
  }

  const StatusConfigEditar = {
    Pendente: {
      label: 'Editar',
      backgroundColor: '#faeb36',
      textColor: '#003366',
    },
  }

  let config = proprietario
    ? cancelar
      ? StatusConfigCancelamento
      : StatusConfigProprietario
    : StatusConfig

  config = editar ? StatusConfigEditar : config

  return (
    <View style={styles.rowStatus}>
      <Text style={styles.statusAtual}>{config[status].label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  statusAtual: {
    backgroundColor: '#d8d7d7',
    color: '#000000', // vermelho para destaque
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
    width: 'auto',
    paddingHorizontal: 20,
    borderRadius: 20,
    // borderColor: '#bbbbbb',
    // borderWidth: 2,
    paddingVertical: 7,
  },
  rowStatus: {
    flexDirection: 'row',
    marginBottom: 6,
    alignSelf: 'center',
    gap: 5,
  },
})

export default CBStatus
