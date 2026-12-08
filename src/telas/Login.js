import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const camposVazios = email.trim() === '' || senha === '';

  function entrar() {
    if (email.trim() === '' || senha === '') {
      setErro('Preencha o e-mail e a senha.');
      return;
    }

    setErro('');
    console.log('Entrando com', email);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
        <Image
          source={require('../../assets/icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.titulo}>TaskFlow</Text>
        <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>

        <Text style={styles.rotulo}>E-mail</Text>
        <TextInput
          style={styles.campo}
          placeholder="seu@email.com"
          value={email}
          onChangeText={(texto) => {
            setEmail(texto);
            setErro('');
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />

        <Text style={styles.rotulo}>Senha</Text>
        <View style={styles.linhaSenha}>
          <TextInput
            style={[styles.campo, styles.campoSenha]}
            placeholder="Sua senha"
            value={senha}
            onChangeText={(texto) => {
              setSenha(texto);
              setErro('');
            }}
            secureTextEntry={!mostrarSenha}
            autoCapitalize="none"
          />
          <Pressable
            onPress={() => setMostrarSenha(!mostrarSenha)}
            accessibilityRole="button"
            style={styles.botaoOlho}
          >
            <Text style={styles.textoOlho}>
              {mostrarSenha ? 'Ocultar' : 'Mostrar'}
            </Text>
          </Pressable>
        </View>

        {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

        <Pressable
          onPress={entrar}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botao,
            camposVazios && styles.botaoIncompleto,
            pressed && styles.botaoPressionado,
          ]}
        >
          <Text style={styles.textoBotao}>Entrar</Text>
        </Pressable>

        <Pressable
          onPress={() => console.log('Esqueci minha senha:', email)}
          accessibilityRole="button"
          style={styles.botaoEsqueci}
        >
          <Text style={styles.textoEsqueci}>Esqueci minha senha</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: '#F8FAFC' },
  conteudo: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: {
    width: 88,
    height: 88,
    alignSelf: 'center',
    marginBottom: 12,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1B5E9A',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 16,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 6,
  },
  campo: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  linhaSenha: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  campoSenha: { flex: 1 },
  botaoOlho: { paddingHorizontal: 8, paddingVertical: 12 },
  textoOlho: { color: '#1B5E9A', fontWeight: 'bold' },
  erro: { color: '#B91C1C', marginTop: 12 },
  botao: {
    backgroundColor: '#1B5E9A',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoIncompleto: { opacity: 0.5 },
  botaoPressionado: { backgroundColor: '#164A7A' },
  textoBotao: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  botaoEsqueci: { alignItems: 'center', paddingVertical: 12, marginTop: 8 },
  textoEsqueci: {
    color: '#1B5E9A',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
