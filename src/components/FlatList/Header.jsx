import { Animated, Pressable, StyleSheet, Text, View } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons'
import useLoginContext from '../../context/useLoginContext'
import { useEffect, useRef } from 'react'
import ModalMessage from '../CBModal/ModalMessage'
import { useFocusEffect } from '@react-navigation/native'

const Header = ({ title, style = { flex: 1 } }) => {
  const { forceLogout } = useLoginContext()

  const scale = useRef(new Animated.Value(1)).current

  const pulse = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.5,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1.3,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start()
  }

  useFocusEffect(() => {
    pulse() // anima ao ganhar foco
  })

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
          {/* esquerda */}
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
            }}
          >
            {/* <Text/> */}
          </View>

          {/* meio */}
          <View
            style={{
              flex: 2,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Animated.Text
              style={[
                styles.text,
                {
                  fontSize: 22,
                  fontWeight: 'bold',
                  transform: [{ scale }],
                },
              ]}
            >
              {title}
            </Animated.Text>
          </View>

          {/* direita */}
          <View
            style={{
              flex: 1,
              alignItems: 'flex-end',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              style={{ paddingRight: 15 }}
              onPress={() => forceLogout(true)}
              name={'exit-outline'}
              color={'#555'}
              size={24}
            />
            <ModalMessage
              textoPrincipal={'Deseja realmente sair do aplicativo?'}
              onPress={() => forceLogout(true)}
            ></ModalMessage>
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

export default Header
