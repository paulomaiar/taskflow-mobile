import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contextos/AuthContext';

export default function Perfil() {
  const { usuario, logout } = useAuth();
  const router = useRouter();

  function confirmarSaida() {
    Alert.alert('Sair', 'Deseja mesmo sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', onPress: logout },
    ]);
  }

  return (
    <SafeAreaView style={styles.tela} edges={['bottom']}>
      <View style={styles.conteudo}>
        <Text style={styles.rotulo}>Nome</Text>
        <Text style={styles.valor}>{usuario?.nome}</Text>
        <Text style={styles.rotulo}>E-mail</Text>
        <Text style={styles.valor}>{usuario?.email}</Text>

        <Link href="/sobre" style={styles.linkSecundario}>
          Sobre o app
        </Link>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          style={styles.botaoSecundario}
        >
          <Text style={styles.textoSecundario}>Minhas tarefas</Text>
        </Pressable>
        <Pressable
          onPress={confirmarSaida}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botaoSair,
            pressed && styles.botaoSairPressionado,
          ]}
        >
          <Text style={styles.textoSair}>Sair</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  conteudo: { flex: 1, padding: 24 },
  rotulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
    marginTop: 12,
  },
  valor: { fontSize: 16, color: '#1E293B' },
  linkSecundario: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 24,
  },
  botaoSecundario: { marginTop: 16, paddingVertical: 12 },
  textoSecundario: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoSair: {
    backgroundColor: '#B91C1C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 32,
  },
  botaoSairPressionado: { backgroundColor: '#7F1D1D' },
  textoSair: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});
