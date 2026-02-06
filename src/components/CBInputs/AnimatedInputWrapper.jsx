// AnimatedInputWrapper.tsx
import { forwardRef, useEffect, useRef, useState } from 'react'
import { Animated, TouchableOpacity, StyleSheet } from 'react-native'

export const AnimatedInputWrapper = forwardRef(
  (
    {
      label,
      value,
      children,
      editable = true,
      onPress = () => {},
      containerStyle,
      inputStyle,
      touchable,
      touchableFlex,
      onFocus,
      onBlur,
      onChangeValue,
      reset,
      initialState,
      emptyState,
      onSelect,
      type = 'text',
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

    const animated = useRef(new Animated.Value(value ? 1 : 0)).current
    const localRef = useRef(null)
    const inputRef = ref ?? localRef

    useEffect(() => {
      if (value) animateTo(1)
      else if (!isFocused) animateTo(0)
    }, [value, isFocused])

    const animateTo = (toValue) => {
      Animated.timing(animated, {
        toValue,
        duration: 170,
        useNativeDriver: false,
      }).start()
    }

    function isEmptyText() {
      if (value === null || value === undefined) return true

      const normalized = String(value).trim()

      return normalized === ''
    }

    function isEmptyCurrency() {
      if (!value) return true

      return value === 0
    }

    const handleFocus = () => {
      setIsFocused(true)
      animateTo(1)

      if (type === 'date') {
        // setIsFocused(false)
        // onSelect(initialState)
        setIsVisible(true)
        return
      }

      if (isEmptyText() || isEmptyCurrency()) {
        setIsFocused(false)
        onSelect(initialState)
      }
    }

    const handleBlur = (data) => {
      setIsFocused(false)

      if (type === 'date') {
        setIsVisible(false)
        return
      }

      if (isEmptyText() || isEmptyCurrency()) {
        onSelect(emptyState)
        animateTo(0)
      }
    }

    const handleConfirm = (newValue) => {
      console.log('newValue', newValue)

      if (onChangeValue) onChangeValue(newValue)
      if (onSelect) onSelect(newValue)

      setIsVisible(false)
      setIsFocused(false)
      animateTo(1)
    }

    const INPUT_FONT_SIZE = 22
    const LABEL_FONT_SIZE = 22
    const TOP_PADDING = -20
    const LEFT_PADDING = 10

    const initialLabelY = 0
    const finalLabelY = TOP_PADDING - LABEL_FONT_SIZE / 2 - 2

    const labelY = animated.interpolate({
      inputRange: [0, 1],
      outputRange: [initialLabelY, finalLabelY],
    })

    const fontSize = animated.interpolate({
      inputRange: [0, 1],
      outputRange: [INPUT_FONT_SIZE, LABEL_FONT_SIZE],
    })

    const labelColor = animated.interpolate({
      inputRange: [0, 1],
      outputRange: ['#999', '#666'],
    })

    const borderColor = animated.interpolate({
      inputRange: [0, 1],
      outputRange: ['#35383920', '#35383990'],
    })

    const borderWidth = animated.interpolate({
      inputRange: [0, 1],
      outputRange: [1.5, 2.5],
    })

    return (
      <>
        {touchable ? (
          <TouchableOpacity
            onPress={handleFocus}
            activeOpacity={editable ? 0.7 : 1}
            style={{ flex: touchableFlex ? 1 : '' }}
          >
            <Animated.View
              style={[
                styles.container,
                {
                  containerStyle,
                  borderColor,
                  borderWidth,
                },
              ]}
            >
              <Animated.Text
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    transform: [{ translateY: labelY }],
                    fontSize,
                    color: labelColor,
                    left: LEFT_PADDING,
                    paddingHorizontal: 4,
                  },
                ]}
              >
                {label}
              </Animated.Text>
              {children({
                onFocus: handleFocus,
                onBlur: handleBlur,
                isVisible,
                onChangeValue,
                onConfirm: handleConfirm,
                ref: inputRef,
              })}
            </Animated.View>
          </TouchableOpacity>
        ) : (
          <Animated.View
            style={[
              styles.container,
              {
                containerStyle,
                borderColor,
                borderWidth,
              },
            ]}
          >
            <Animated.Text
              numberOfLines={1}
              style={[
                styles.label,
                {
                  transform: [{ translateY: labelY }],
                  fontSize,
                  color: labelColor,
                  left: LEFT_PADDING,
                  paddingHorizontal: 4,
                },
              ]}
            >
              {label}
            </Animated.Text>
            {children({
              onFocus: handleFocus,
              onBlur: handleBlur,
              onChangeValue,
              ref: inputRef,
            })}
          </Animated.View>
        )}
      </>
    )
  },
)

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    marginTop: 10,
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 6,
    backgroundColor: '#fff',
  },
  label: {
    position: 'absolute',
    zIndex: 10,
    backgroundColor: '#FFF',
    top: 15,
  },
})
