import { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarLogin() {
      try {
        const tokenSalvo = await SecureStore.getItemAsync('token');
        const usuarioSalvo = await SecureStore.getItemAsync('usuario');
        let tokenCarregado = tokenSalvo;
        let usuarioCarregado = null;

        if (usuarioSalvo) {
          try {
            usuarioCarregado = JSON.parse(usuarioSalvo);
          } catch (erro) {
            console.error('Não foi possível recuperar o usuário salvo.', erro);
            await SecureStore.deleteItemAsync('token');
            await SecureStore.deleteItemAsync('usuario');
            tokenCarregado = null;
          }
        }

        setToken(tokenCarregado);
        setUsuario(usuarioCarregado);
      } catch (erro) {
        console.error('Não foi possível carregar a sessão salva.', erro);
        setToken(null);
        setUsuario(null);
      } finally {
        setCarregando(false);
      }
    }

    carregarLogin();
  }, []);

  async function login(dadosUsuario, novoToken) {
    await SecureStore.setItemAsync('token', novoToken);
    await SecureStore.setItemAsync('usuario', JSON.stringify(dadosUsuario));
    setUsuario(dadosUsuario);
    setToken(novoToken);
  }

  async function logout() {
    await SecureStore.deleteItemAsync('token');
    await SecureStore.deleteItemAsync('usuario');
    setUsuario(null);
    setToken(null);
  }

  const logado = !!token;

  return (
    <AuthContext.Provider
      value={{ token, usuario, logado, carregando, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error('useAuth deve ser usado dentro do AuthProvider');
  }
  return contexto;
}
