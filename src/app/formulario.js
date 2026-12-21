import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import api, { mensagensDeErro } from '../api';
import { useAuth } from '../contextos/AuthContext';
import SeletorOpcoes from '../componentes/SeletorOpcoes';

const SITUACOES = [
  { valor: 'afazer', texto: 'A fazer' },
  { valor: 'andamento', texto: 'Em andamento' },
  { valor: 'concluido', texto: 'Concluída' },
];

export default function FormularioTarefa() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { usuario } = useAuth();
  const editando = !!id;

  const [texto, setTexto] = useState('');
  const [idPrioridade, setIdPrioridade] = useState(2);
  const [usuarioId, setUsuarioId] = useState(usuario?.id);
  const [projetoId, setProjetoId] = useState(null);
  const [coluna, setColuna] = useState('afazer');
  const [prioridades, setPrioridades] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erros, setErros] = useState([]);

  useEffect(() => {
    async function carregarDados() {
      try {
        const [rPrioridades, rUsuarios, rProjetos] = await Promise.all([
          api.get('/prioridades'),
          api.get('/usuarios'),
          api.get('/projetos'),
        ]);
        setPrioridades(rPrioridades.data);
        setUsuarios(rUsuarios.data);
        setProjetos(rProjetos.data);
        setUsuarioId(usuario?.id ?? rUsuarios.data[0]?.id ?? null);
        setProjetoId(rProjetos.data[0]?.id ?? null);

        if (editando) {
          const resposta = await api.get(`/tarefas/${id}`);
          const tarefa = resposta.data;
          setTexto(tarefa.texto ?? tarefa.titulo ?? '');
          setIdPrioridade(tarefa.idprioridade ?? tarefa.idPrioridade ?? 2);
          setUsuarioId(tarefa.usuarioId ?? tarefa.usuario_id ?? usuario?.id ?? null);
          setProjetoId(tarefa.projetoId ?? tarefa.projeto_id ?? rProjetos.data[0]?.id ?? null);
          setColuna(tarefa.coluna ?? 'afazer');
        }
      } catch (e) {
        setErros(mensagensDeErro(e));
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, [id]);

  async function salvar() {
    setErros([]);
    setSalvando(true);
    const dados = {
      texto: texto.trim(),
      coluna,
      idprioridade: idPrioridade,
      usuario_id: usuarioId,
      projeto_id: projetoId,
    };

    try {
      if (editando) {
        await api.put(`/tarefas/${id}`, dados);
      } else {
        await api.post('/tarefas', dados);
      }
      router.back();
    } catch (e) {
      setErros(mensagensDeErro(e));
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  const botaoDesabilitado = salvando || texto.trim() === '';

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <Stack.Screen options={{ title: editando ? 'Editar tarefa' : 'Nova tarefa' }} />
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={styles.rotulo}>Tarefa</Text>
        <TextInput
          style={styles.campoTexto}
          value={texto}
          onChangeText={setTexto}
          placeholder="Descreva a tarefa"
          multiline
        />
        <Text style={styles.contador}>{texto.length} caractere(s)</Text>

        <Text style={styles.rotulo}>Responsável</Text>
        <View style={styles.caixaPicker}>
          <Picker
            selectedValue={usuarioId}
            onValueChange={setUsuarioId}
          >
            {usuarios.map((item) => (
              <Picker.Item key={item.id} label={item.nome} value={item.id} />
            ))}
          </Picker>
        </View>

        <Text style={styles.rotulo}>Projeto</Text>
        <View style={styles.caixaPicker}>
          <Picker
            selectedValue={projetoId}
            onValueChange={setProjetoId}
          >
            {projetos.map((item) => (
              <Picker.Item key={item.id} label={item.nome} value={item.id} />
            ))}
          </Picker>
        </View>

        <SeletorOpcoes
          rotulo="Prioridade"
          opcoes={prioridades.map((item) => ({
            valor: item.id,
            texto: item.descricao,
          }))}
          valor={idPrioridade}
          onMudar={setIdPrioridade}
        />
        <SeletorOpcoes
          rotulo="Situação"
          opcoes={SITUACOES}
          valor={coluna}
          onMudar={setColuna}
        />

        {erros.length > 0 && (
          <View style={styles.caixaErros}>
            {erros.map((mensagem, i) => (
              <Text key={i} style={styles.erro}>• {mensagem}</Text>
            ))}
          </View>
        )}

        <Pressable
          onPress={salvar}
          disabled={botaoDesabilitado}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            botaoDesabilitado && styles.botaoDesabilitado,
            pressed && !botaoDesabilitado && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>
            {salvando ? 'Salvando...' : 'Salvar'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  conteudo: { padding: 16, paddingBottom: 32 },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  rotulo: { fontSize: 14, fontWeight: 'bold', color: '#1E293B', marginBottom: 8 },
  campoTexto: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    padding: 12,
    textAlignVertical: 'top',
    color: '#1E293B',
  },
  contador: { color: '#64748B', fontSize: 12, marginTop: 4, marginBottom: 12 },
  caixaPicker: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  caixaErros: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  erro: { color: '#B91C1C', marginBottom: 4 },
  botao: {
    backgroundColor: '#1B5E9A',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  botaoDesabilitado: { opacity: 0.5 },
  botaoPressionado: { backgroundColor: '#164B79' },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
