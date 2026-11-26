import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function Exercicio6() {
  const [senha, setSenha] = useState<string>('');
  const [confirmacao, setConfirmacao] = useState<string>('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Exercício 6 - Confirmação de senha</Text>
      <Text style={styles.rotulo}>Senha</Text>
      <TextInput
        value={senha}
        onChangeText={setSenha}
        secureTextEntry={true}
        style={styles.campo}
      />
      <Text style={styles.rotulo}>Confirme a senha</Text>
      <TextInput
        value={confirmacao}
        onChangeText={setConfirmacao}
        secureTextEntry={true}
        style={styles.campo}
      />
      {confirmacao !== '' && senha === confirmacao && (
        <Text style={styles.mensagem}>As senhas coincidem</Text>
      )}
      {confirmacao !== '' && senha !== confirmacao && (
        <Text style={styles.erro}>As senhas são diferentes</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 8,
    gap: 10,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  rotulo: {
    fontSize: 16,
  },
  campo: {
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 4,
    padding: 10,
  },
  mensagem: {
    color: 'green',
  },
  erro: {
    color: 'red',
  },
});
