import { useState } from 'react'
import { Modal, Text, TouchableOpacity, View } from 'react-native'

export default function ModalMessage({ textoPrincipal, onPress }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <Modal transparent visible={showModal}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ backgroundColor: 'white', padding: 20 }}>
          <Text>{textoPrincipal}</Text>

          <TouchableOpacity onPress={onPress}>
            <Text>Sair</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setShowModal(false)}>
            <Text>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  )
}
