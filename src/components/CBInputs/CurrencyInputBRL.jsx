import { forwardRef, useEffect, useRef, useState } from 'react'
import { TextInput } from 'react-native'

const CurrencyInputBRL = forwardRef(
  ({ value, onChangeValue, style, onFocus, onBlur }, ref) => {
    const [selection, setSelection] = useState(null)

    useEffect(() => {
      if (value !== null && value !== undefined) {
        const length = formatBRL(value).length

        setSelection({
          start: length,
          end: length,
        })
      }
    }, [value])

    function handleFocus(e) {
      const length = formatBRL(value).length

      setSelection({
        start: length,
        end: length,
      })

      onFocus?.(e)
    }

    function formatBRL(number) {
      return number.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    }

    function handleChange(text) {
      const digits = text.replace(/\D/g, '')
      const number = Number(digits) / 100
      onChangeValue(number)
    }

    return (
      <TextInput
        ref={ref}
        style={style}
        keyboardType="numeric"
        selection={selection}
        value={formatBRL(value)}
        onFocus={handleFocus}
        onBlur={onBlur}
        onChangeText={handleChange}
      />
    )
  },
)

export default CurrencyInputBRL
