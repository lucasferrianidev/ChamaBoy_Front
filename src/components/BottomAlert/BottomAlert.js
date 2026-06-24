import React, { forwardRef, useMemo, useRef } from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet'
import Ionicons from 'react-native-vector-icons/Ionicons'

const BottomAlert = forwardRef(({ config, onClose }, ref) => {
  // const snapPoints = useMemo(() => ['1%', '40%'], [])
  const snapPoints = useMemo(() => [300], [])

  if (!config) return null

  const {
    title,
    message,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    type = 'info',
    onConfirm,
    lock = false,
  } = config

  function handleConfirm() {
    onConfirm?.()
    onClose()
  }

  return (
    // <View style={{ flex: 1 }}>
    <BottomSheet
      ref={ref}
      snapPoints={snapPoints}
      index={-1}
      enablePanDownToClose={!lock}
      onChange={(index) => {
        if (index === -1) {
          onClose()
        }
      }}
      backdropComponent={(props) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
        />
      )}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>

          {!lock && (
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} />
            </TouchableOpacity>
          )}
        </View>

        {/* Mensagem */}
        <Text style={styles.message}>{message}</Text>

        {/* Botões */}
        <View style={styles.buttons}>
          {onConfirm && (
            <TouchableOpacity
              style={[styles.button, styles.cancel]}
              onPress={onClose}
            >
              <Text>{cancelText}</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[styles.button, styles[type] || styles.info]}
            onPress={handleConfirm}
          >
            <Text style={styles.confirmText}>{confirmText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BottomSheet>
    // </View>
  )
})

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  message: {
    marginTop: 15,
    fontSize: 16,
    color: '#555',
  },

  buttons: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  button: {
    padding: 12,
    borderRadius: 8,
    marginLeft: 10,
  },

  cancel: {
    backgroundColor: '#eee',
  },

  info: {
    backgroundColor: '#3498db',
  },

  success: {
    backgroundColor: '#2ecc71',
  },

  danger: {
    backgroundColor: '#e74c3c',
  },

  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
  },
})

export default BottomAlert
