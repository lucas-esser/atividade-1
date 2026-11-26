import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Exercicio5() {
  const [vagas, setVagas] = useState<number>(5);

  function reservarVaga() {
    if (vagas > 0) {
      setVagas(vagas - 1);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Exercício 1 - Controle de vagas</Text>
      <Text style={styles.texto}>Vagas disponíveis: {vagas}</Text>
      {vagas === 0 && <Text style={styles.mensagem}>Turma lotada</Text>}
      <Button title="Reservar vaga" onPress={reservarVaga} disabled={vagas === 0} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    gap: 12,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  texto: {
    fontSize: 18,
  },
  mensagem: {
    color: 'red',
    fontSize: 18,
  },
});
