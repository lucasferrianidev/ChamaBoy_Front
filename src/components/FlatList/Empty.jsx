import { StyleSheet, Text, View } from 'react-native';

const Empty = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={styles.text}>Não há trampos disponíveis no momento</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    color: '#111827',
    fontSize: 22,
    textAlign: 'center',
    paddingTop: 30,
  },
});

export default Empty;
