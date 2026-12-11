import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CartaoTarefa({ tarefa, onPress }) {
  const concluida = !!(tarefa.concluidoEm ?? tarefa.concluida_em);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.cartao,
        pressed && styles.cartaoPressionado,
      ]}
    >
      <View
        style={[
          styles.faixa,
          { backgroundColor: tarefa.prioridade_cor || '#94A3B8' },
        ]}
      />
      <View style={styles.conteudo}>
        <Text
          style={[styles.texto, concluida && styles.textoConcluido]}
          numberOfLines={2}
        >
          {tarefa.texto}
        </Text>
        <Text style={styles.detalhe} numberOfLines={1}>
          {tarefa.projeto} · {tarefa.usuario}
        </Text>
        <View style={styles.rodape}>
          <Text
            style={[
              styles.prioridade,
              { color: tarefa.prioridade_cor || '#64748B' },
            ]}
          >
            • {tarefa.prioridade}
          </Text>
          {concluida && <Text style={styles.selo}>Concluída</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    overflow: 'hidden',
  },
  cartaoPressionado: { backgroundColor: '#EFF6FF' },
  faixa: { width: 6 },
  conteudo: { flex: 1, padding: 14, gap: 6 },
  texto: { fontSize: 16, fontWeight: 'bold', color: '#1E293B' },
  textoConcluido: { color: '#94A3B8', textDecorationLine: 'line-through' },
  detalhe: { fontSize: 13, color: '#64748B' },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prioridade: { fontSize: 13, fontWeight: 'bold' },
  selo: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#15803D',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
});
