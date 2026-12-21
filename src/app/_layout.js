import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../contextos/AuthContext';

function Rotas() {
  const { logado, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#1B5E9A" />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerTintColor: '#1B5E9A',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Protected guard={logado}>
        <Stack.Screen
          name="index"
          options={{
            title: 'Minhas tarefas',
            headerRight: () => (
              <Link href="/perfil" style={styles.linkPerfil}>
                Perfil
              </Link>
            ),
          }}
        />
        <Stack.Screen name="tarefa/[id]" options={{ title: 'Tarefa' }} />
        <Stack.Screen name="formulario" options={{ title: 'Tarefa' }} />
        <Stack.Screen name="perfil" options={{ title: 'Perfil' }} />
        <Stack.Screen name="sobre" options={{ title: 'Sobre o app' }} />
      </Stack.Protected>
      <Stack.Protected guard={!logado}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Rotas />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  linkPerfil: {
    color: '#1B5E9A',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
