import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../api';
import { useAuth } from '../contextos/AuthContext';

export default function Tarefas() {
  const { usuario, logout } = useAuth();
  const [total, setTotal] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function contarTarefas() {
      try {
        const resposta = await api.get('/tarefas');
        setTotal(resposta.data.length);
      } catch (e) {
        setErro(mensagensDeErro(e).join('\n'));
      }
    }

    contarTarefas();
  }, []);

  function confirmarSaida() {
    Alert.alert('Sair', 'Deseja mesmo sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', onPress: logout },
    ]);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Minhas tarefas</Text>
        <Text style={styles.texto}>Olá, {usuario?.nome}!</Text>
        {total === null && erro === '' && (
          <Text style={styles.texto}>Carregando...</Text>
        )}
        {total !== null && (
          <Text style={styles.texto}>
            Você tem {total} tarefa(s) na API.
          </Text>
        )}
        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
        <Pressable
          onPress={confirmarSaida}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Sair</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  conteudo: { flex: 1, justifyContent: 'center', padding: 24 },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E9A',
    marginBottom: 16,
  },
  texto: { fontSize: 16, color: '#1E293B', marginBottom: 8 },
  erro: { color: '#B91C1C', marginTop: 8 },
  botao: {
    backgroundColor: '#B91C1C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 32,
  },
  botaoPressionado: { backgroundColor: '#7F1D1D' },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
