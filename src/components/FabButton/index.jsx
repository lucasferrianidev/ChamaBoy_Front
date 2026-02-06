import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const FabButton = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.fab} onPress={onPress}>
      <Text style={styles.fabText}>Novo Trampo +</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    width: 260,
    height: 60,
    borderRadius: 30, // Makes it a circle
    backgroundColor: '#007AFF', // Example blue color
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 20, // Distance from the bottom
    right: 20, // Distance from the right
    elevation: 8, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    fontSize: 30,
    color: 'white',
  },
})

export default FabButton;
