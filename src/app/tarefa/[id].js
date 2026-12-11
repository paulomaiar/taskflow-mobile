import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../../api';

export default function DetalheTarefa() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [tarefa, setTarefa] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    async function carregarTarefa() {
      try {
        const resposta = await api.get(`/tarefas/${id}`);
        setTarefa(resposta.data);
      } catch (e) {
        setErro(mensagensDeErro(e).join('\n'));
      }
    }

    carregarTarefa();
  }, [id]);

  const tituloTarefa =
    tarefa?.texto || tarefa?.titulo || 'Tarefa sem título';

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <View style={styles.conteudo}>
        {tarefa !== null && (
          <Stack.Screen options={{ title: tituloTarefa }} />
        )}
        {tarefa === null && erro === '' && (
          <ActivityIndicator size="large" color="#1B5E9A" />
        )}
        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
        {tarefa !== null && (
          <View style={styles.card}>
            <View
              style={[
                styles.faixaTopo,
                { backgroundColor: tarefa.prioridade_cor || '#94A3B8' },
              ]}
            />
            <View style={styles.conteudoCard}>
              <Text style={styles.titulo}>{tituloTarefa}</Text>
              <Text style={styles.rotulo}>Prioridade</Text>
              <Text style={{ color: tarefa.prioridade_cor || '#1E293B' }}>
                • {tarefa.prioridade || 'Não definida'}
              </Text>
              <Text style={styles.rotulo}>Projeto</Text>
              <Text style={styles.valor}>
                {tarefa.projeto || 'Não informado'}
              </Text>
              <Text style={styles.rotulo}>Responsável</Text>
              <Text style={styles.valor}>
                {tarefa.usuario || 'Não informado'}
              </Text>
              <Text style={styles.rotulo}>Situação</Text>
              <Text style={styles.valor}>
                {tarefa.concluidoEm || tarefa.concluida_em
                  ? 'Concluída'
                  : 'Pendente'}
              </Text>
            </View>
          </View>
        )}
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={styles.botaoVoltar}
        >
          <Text style={styles.textoVoltar}>Voltar para a lista</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  conteudo: { flex: 1, padding: 16 },
  erro: { color: '#B91C1C' },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
  },
  faixaTopo: { height: 6 },
  conteudoCard: { padding: 16 },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
    marginTop: 12,
  },
  valor: { fontSize: 16, color: '#1E293B' },
  botaoVoltar: { alignSelf: 'center', padding: 12, marginTop: 16 },
  textoVoltar: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
