import { StyleSheet, Text, View } from 'react-native';

const Header = ({ title, style }) => {
  return (
    <>
      {title && (
        <View style={style}>
          <Text style={styles.title}>{title}</Text>
        </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  title: {
    color: '#111827',
    fontSize: 24,
    textAlign: 'center',
    paddingTop: 18,
    fontWeight: '600',
  },
})

export default Header;
