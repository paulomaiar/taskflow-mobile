import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Sobre() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <View style={styles.conteudo}>
        <Text style={styles.titulo}>Sobre o app</Text>
        <Text style={styles.texto}>
          O TaskFlow Mobile ajuda no gerenciamento de tarefas integrado à API
          TaskFlow.
        </Text>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={styles.botao}
        >
          <Text style={styles.textoBotao}>Voltar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  conteudo: { flex: 1, padding: 24 },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E9A',
    marginBottom: 16,
  },
  texto: { fontSize: 16, color: '#1E293B', lineHeight: 24 },
  botao: { alignSelf: 'center', padding: 12, marginTop: 16 },
  textoBotao: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
