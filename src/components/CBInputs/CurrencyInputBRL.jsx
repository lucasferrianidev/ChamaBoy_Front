import { useRef } from 'react'
import { TextInput } from 'react-native'

export default function CurrencyInputBRL({
  value,
  onChangeValue,
  style,
  onFocus,
  onBlur,
}) {
  const inputRef = useRef(null)

  function formatBRL(number) {
    return number.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
    })
  }

  function handleChange(text) {
    // remove tudo que não for número
    let digits = text.replace(/\D/g, '')

    if (!digits) {
      onChangeValue('R$ 0,00')
      return
    }

    // controla tamanho máximo (opcional)
    if (digits.length > 12) digits = digits.slice(0, 12)

    const number = parseFloat(digits) / 100
    const formatted = formatBRL(number)

    onChangeValue(formatted)

    // coloca cursor no final SEMPRE
    setTimeout(() => {
      inputRef.current?.setNativeProps({
        selection: { start: formatted.length, end: formatted.length },
      })
    }, 1)
  }

  return (
    <TextInput
      ref={inputRef}
      style={style}
      keyboardType="numeric"
      value={value}
      onFocus={onFocus}
      onBlur={onBlur}
      onChangeText={handleChange}
      //   onFocus={() => {
      //     setTimeout(() => {
      //       inputRef.current?.setNativeProps({
      //         selection: { start: value.length, end: value.length },
      //       })
      //     }, 10)
      //   }}
    />
  )
}
