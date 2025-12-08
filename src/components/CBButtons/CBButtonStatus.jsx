import { StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-paper";

const CBButtonStatus = ({
  proprietario,
  status,
  cancelar,
  onPress,
  onPressCancelamento,
}) => {
  const StatusConfig = {
    Pendente: {
      label: "Aceitar",
      backgroundColor: "#faeb36",
      textColor: "#003366",
    },
    Aceito: {
      label: "Aguardando Confirmação",
      backgroundColor: "#faeb36",
      textColor: "#003366",
    },
    Cancelado: {
      label: "Cancelado",
      backgroundColor: "#e81416",
      textColor: "#FFFAFA",
    },
    AceiteConfirmado: {
      label: "Trampo Confirmado",
      backgroundColor: "#79c314",
      textColor: "#FFFAFA",
    },
    AceiteRejeitado: {
      label: "Trampo Cancelado",
      backgroundColor: "#e81416",
      textColor: "#FFFAFA",
    },
    EmAndamento: {
      label: "Em Andamento",
      backgroundColor: "#faeb36",
      textColor: "#003366",
    },
    Terminado: {
      label: "Trampo Finalizado",
      backgroundColor: "#79c314",
      textColor: "#FFFAFA",
    },
    FinalizadoComProblema: {
      label: "Trampo Finalizado",
      backgroundColor: "#ffa500",
      textColor: "#003366",
    },
    Finalizado: {
      label: "Trampo Finalizado",
      backgroundColor: "#79c314",
      textColor: "#FFFAFA",
    },
  };

  const StatusConfigProprietario = {
    Pendente: {
      label: "Aguardando Boy",
      backgroundColor: "#faeb36",
      textColor: "#003366",
    },
    Aceito: {
      label: "Confirmar Boy",
      backgroundColor: "#faeb36",
      textColor: "#003366",
    },
    Cancelado: {
      label: "Cancelado",
      backgroundColor: "#e81416",
      textColor: "#FFFAFA",
    },
    AceiteConfirmado: {
      label: "Trampo Confirmado",
      backgroundColor: "#79c314",
      textColor: "#FFFAFA",
    },
    AceiteRejeitado: {
      label: "Trampo Cancelado",
      backgroundColor: "#e81416",
      textColor: "#FFFAFA",
    },
    EmAndamento: {
      label: "Em Andamento",
      backgroundColor: "#ffa500",
      textColor: "#003366",
    },
    Terminado: {
      label: "Trampo Finalizado",
      backgroundColor: "#79c314",
      textColor: "#FFFAFA",
    },
    FinalizadoComProblema: {
      label: "Finalizado Com Problema",
      backgroundColor: "#ffa500",
      textColor: "#003366",
    },
    Finalizado: {
      label: "Trampo Finalizado",
      backgroundColor: "#79c314",
      textColor: "#FFFAFA",
    },
  };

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

  const config = proprietario
    ? cancelar
      ? StatusConfigCancelamento
      : StatusConfigProprietario
    : StatusConfig;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: config[status].backgroundColor },
      ]}
      onPress={cancelar ? onPressCancelamento : onPress}
      disabled={status === "Terminado"}
    >
      <Text style={[styles.text, { color: config[status].textColor }]}>
        {config[status].label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default CBButtonStatus;
