import { ScrollView, StyleSheet, Text } from 'react-native';
import Exercicio5 from './src/components/Exercicio5';
import Exercicio6 from './src/components/Exercicio6';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Exercícios de programação</Text>
      <Exercicio5 />
      <Exercicio6 />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 56,
    backgroundColor: '#f5f5f5',
    gap: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
