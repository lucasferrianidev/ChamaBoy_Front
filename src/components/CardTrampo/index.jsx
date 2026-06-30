import { format, parse } from 'date-fns'
import { StyleSheet, Text, View } from 'react-native'
import CBButtonStatus from '../CBButtons/CBButtonStatus'
import IconDiaria from '../Ionicons/diariaIcon'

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
        {/*Estabelecimento*/}
        <View style={styles.row}>
          <Text style={[styles.value, styles.titulo]}>{trampo.local}</Text>
        </View>

        {/*Data e Horário*/}
        <View style={styles.row}>
          <IconDiaria name={'calendar-outline'} color={'black'} size={16} />

          <Text style={[styles.value, styles.dataEHorario]}>
            {format(
              parse(trampo.dataDoTrampo, 'yyyy-MM-dd', new Date()),
              'dd/MM/yyyy',
            )}
          </Text>
          <IconDiaria name={'time-outline'} color={'black'} size={16} />

          <Text style={[styles.value, styles.dataEHorario]}>
            {trampo.horarioInicio.slice(0, 5)} {' até '}
            {trampo.horarioFim.slice(0, 5)}
          </Text>
        </View>

        {/*DiariaETaxas*/}
        <View style={styles.row}>
          <IconDiaria name={'cash-outline'} color={'green'} size={16} />
          <Text style={[styles.value]}>R$ {trampo.diaria.toFixed(2)}</Text>
          <IconDiaria name={'trending-up-outline'} color={'black'} size={16} />
          <Text style={styles.value}>
            R$ {/* taxa minima */}
            {trampo.taxaMinima.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
          <Text>{' - '}</Text>
          <Text style={styles.value}>
            R$ {/* taxa máxima */}
            {trampo.taxaMaxima.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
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
    borderRadius: 16,
    padding: 16,
    width: '90%', // ocupa toda a largura
    alignSelf: 'center',
    elevation: 3,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
    alignSelf: 'flex-start',
    alignContent: 'center',
    alignItems: 'center',
    gap: 5,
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
  titulo: {
    color: '#111827', // vermelho para destaque
    fontWeight: '900',
    fontSize: 16,
  },
})

export default CardTrampo
