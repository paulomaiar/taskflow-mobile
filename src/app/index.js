import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../api';
import CartaoTarefa from '../componentes/CartaoTarefa';

export default function Index() {
  const router = useRouter();
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');

  async function carregarTarefas() {
    try {
      setErro('');
      const resposta = await api.get('/tarefas');
      setTarefas(resposta.data);
    } catch (e) {
      setErro(mensagensDeErro(e).join('\n'));
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarTarefas();
    }, [])
  );

  function atualizar() {
    setAtualizando(true);
    carregarTarefas();
  }

  function tentarDeNovo() {
    setCarregando(true);
    carregarTarefas();
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  if (erro !== '') {
    return (
      <View style={styles.centro}>
        <Text style={styles.erro}>{erro}</Text>
        <Pressable
          onPress={tentarDeNovo}
          accessibilityRole="button"
          style={styles.botao}
        >
          <Text style={styles.textoBotao}>Tentar de novo</Text>
        </Pressable>
      </View>
    );
  }

  const pendentes = tarefas.filter(
    (tarefa) => !(tarefa.concluidoEm ?? tarefa.concluida_em),
  ).length;

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <FlatList
        data={tarefas}
        keyExtractor={(tarefa) => String(tarefa.id)}
        renderItem={({ item }) => (
          <CartaoTarefa
            tarefa={item}
            onPress={() => router.push(`/tarefa/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <Text style={styles.resumo}>
            {tarefas.length} tarefa(s), {pendentes} pendente(s)
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhuma tarefa por aqui. Puxe para baixo para atualizar.
          </Text>
        }
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        refreshing={atualizando}
        onRefresh={atualizar}
      />
      <Pressable
        onPress={() => router.push('/formulario')}
        accessibilityRole="button"
        accessibilityLabel="Nova tarefa"
        style={({ pressed }) => [styles.botaoFlutuante, pressed && styles.botaoFlutuantePressionado]}
      >
        <Text style={styles.textoBotaoFlutuante}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  lista: { padding: 16, paddingBottom: 88 },
  resumo: { fontSize: 15, color: '#64748B', marginBottom: 12 },
  separador: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 10 },
  vazio: { fontSize: 15, color: '#64748B', textAlign: 'center', marginTop: 40 },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC',
  },
  erro: { color: '#B91C1C', fontSize: 15, textAlign: 'center' },
  botao: {
    backgroundColor: '#1B5E9A',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 16,
  },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  botaoFlutuante: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1B5E9A',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  botaoFlutuantePressionado: { backgroundColor: '#164B79' },
  textoBotaoFlutuante: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 34,
  },
});
