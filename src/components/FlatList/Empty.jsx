import { StyleSheet, Text, View } from 'react-native';

const Empty = ({ text }) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        width: '70%',
        alignSelf: 'center',
      }}
    >
      <Text style={styles.text}>{text}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  text: {
    color: '#111827',
    fontSize: 22,
    textAlign: 'center',
    paddingTop: 30,
  },
})

export default Empty;
