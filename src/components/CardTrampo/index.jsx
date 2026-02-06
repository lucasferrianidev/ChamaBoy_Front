import { format, parse } from 'date-fns'
import { StyleSheet, Text, View } from 'react-native'
import CBButtonStatus from '../CBButtons/CBButtonStatus'

const CardTrampo = ({
  trampo,
  proprietario,
  onPress,
  onPressCancelamento,
  onPressEditar,
}) => {
  return (
    <View style={{ flexGrow: 1 }}>
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Local:</Text>
          <Text style={styles.value}>{trampo.local}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Data:</Text>
          <Text style={[styles.value, styles.dataEHorario]}>
            {format(
              parse(trampo.dataDoTrampo, 'yyyy-MM-dd', new Date()),
              'dd/MM/yyyy',
            )}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Horário:</Text>
          <Text style={[styles.value, styles.dataEHorario]}>
            {trampo.horarioInicio} às {trampo.horarioFim}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Diária:</Text>
          <Text style={[styles.value]}>R$ {trampo.diaria.toFixed(2)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Janta:</Text>
          <Text style={styles.value}>
            {trampo.janta ? trampo.janta : 'Não inclusa'}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Taxa:</Text>
          <Text style={styles.value}>
            R$ {trampo.taxaMinima} - {trampo.taxaMaxima}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Cidade:</Text>
          <Text style={styles.value}>{trampo.cidade}</Text>
        </View>

        <CBButtonStatus
          proprietario={proprietario}
          status={trampo.statusName}
          onPress={onPress}
        />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {proprietario &&
            (trampo.statusName === 'Pendente' ||
              trampo.statusName === 'Aceito') && (
              <CBButtonStatus
                proprietario={proprietario}
                status={trampo.statusName}
                onPressCancelamento={onPressCancelamento}
                cancelar={true}
              />
            )}
          {proprietario && trampo.statusName === 'Pendente' && (
            <CBButtonStatus
              proprietario={proprietario}
              status={trampo.statusName}
              onPressEditar={onPressEditar}
              editar={true}
            />
          )}
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', // card branco sobre off-white
    // borderRadius: 16,
    padding: 16,
    width: '100%', // ocupa toda a largura
    alignSelf: 'stretch',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#6b7280', // cinza médio
    fontSize: 12,
    fontWeight: '500',
  },
  value: {
    color: '#111827', // preto suave
    fontSize: 14,
    fontWeight: '500',
  },
  dataEHorario: {
    color: '#111827', // vermelho para destaque
    fontWeight: '700',
    fontSize: 15,
  },
})

export default CardTrampo
