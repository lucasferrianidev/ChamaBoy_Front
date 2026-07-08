import { StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-paper";

const CBButtonStatus = ({
  proprietario,
  status,
  cancelar,
  editar,
  onPress,
  onPressCancelamento,
  onPressEditar,
}) => {
  const StatusConfig = {
    Pendente: {
      label: 'Aceitar',
      backgroundColor: '#faeb36',
      textColor: '#003366',
      visible: true,
    },
    Aceito: {
      label: 'Aguardando Confirmação',
      backgroundColor: '#faeb36',
      textColor: '#003366',
      visible: false,
    },
    Cancelado: {
      label: 'Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
      visible: false,
    },
    AceiteConfirmado: {
      label: 'Trampo Confirmado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
      visible: false,
    },
    AceiteRejeitado: {
      label: 'Trampo Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
      visible: false,
    },
    EmAndamento: {
      label: 'Em Andamento',
      backgroundColor: '#ffa500',
      textColor: '#003366',
      visible: false,
    },
    Terminado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
      visible: false,
    },
    FinalizadoComProblema: {
      label: 'Trampo Finalizado',
      backgroundColor: '#ffa500',
      textColor: '#003366',
      visible: false,
    },
    Finalizado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
      visible: false,
    },
  }

  const StatusConfigProprietario = {
    Pendente: {
      label: 'Aguardando Boy',
      backgroundColor: '#faeb36',
      textColor: '#003366',
      visible: false,
    },
    Aceito: {
      label: 'Confirmar Boy',
      backgroundColor: '#faeb36',
      textColor: '#003366',
      visible: true,
    },
    Cancelado: {
      label: 'Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
      visible: false,
    },
    AceiteConfirmado: {
      label: 'Trampo Confirmado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
      visible: false,
    },
    AceiteRejeitado: {
      label: 'Trampo Cancelado',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
      visible: false,
    },
    EmAndamento: {
      label: 'Em Andamento',
      backgroundColor: '#ffa500',
      textColor: '#003366',
      visible: false,
    },
    Terminado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
      visible: false,
    },
    FinalizadoComProblema: {
      label: 'Finalizado Com Problema',
      backgroundColor: '#ffa500',
      textColor: '#003366',
      visible: false,
    },
    Finalizado: {
      label: 'Trampo Finalizado',
      backgroundColor: '#79c314',
      textColor: '#FFFAFA',
      visible: false,
    },
  }

  const StatusConfigCancelamento = {
    Pendente: {
      label: 'Cancelar Trampo',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
      visible: true,
    },
    Aceito: {
      label: 'Rejeitar Boy',
      backgroundColor: '#e81416',
      textColor: '#FFFAFA',
      visible: true,
    },
  }

  const StatusConfigEditar = {
    Pendente: {
      label: 'Editar',
      backgroundColor: '#faeb36',
      textColor: '#003366',
      visible: true,
    },
  }

  let config = proprietario
    ? cancelar
      ? StatusConfigCancelamento
      : StatusConfigProprietario
    : StatusConfig

  config = editar ? StatusConfigEditar : config

  return (
    config[status].visible && (
      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: config[status].backgroundColor },
        ]}
        onPress={
          editar ? onPressEditar : cancelar ? onPressCancelamento : onPress
        }
        disabled={status === 'Terminado'}
      >
        <Text style={[styles.text, { color: config[status].textColor }]}>
          {config[status].label}
        </Text>
      </TouchableOpacity>
    )
  )
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
})

export default CBButtonStatus;
