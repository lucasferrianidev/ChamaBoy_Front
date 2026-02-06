import { StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons'
import useLoginContext from '../../context/useLoginContext'

const Header = ({ title, style = { flex: 1 } }) => {
  const { forceLogout } = useLoginContext()

  return (
    <>
      {title && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            height: 56,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text
              style={{
                flex: 1,
              }}
            />
          </View>

          <View
            style={{
              flex: 2,
              alignItems: 'center',
            }}
          >
            <Text style={styles.text}>{title}</Text>
          </View>

          <View
            style={{
              flex: 1,
              alignItems: 'flex-end',
            }}
          >
            <Ionicons
              style={{ paddingRight: 15 }}
              name={'exit-outline'}
              color={'#555'}
              size={24}
              onPress={() => forceLogout(true)}
            />
          </View>
        </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  text: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '600',
  },
})

export default Header;
