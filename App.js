import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { makeAutoObservable } from 'mobx';
import { observer } from 'mobx-react-lite';

// 1. Camada de Dados (Store)
class CounterStore {
  count = 0; // Observable (Estado)

  constructor() {
    // Transforma propriedades em Observables, métodos em Actions e getters em Computed
    makeAutoObservable(this); 
  }

  // Action (Mutação controlada)
  increment() {
    this.count += 1;
  }

  // Computed Value (Valor derivado em cache)
  get isEven() {
    return this.count % 2 === 0 ? 'Par' : 'Ímpar';
  }
}

const counterStore = new CounterStore();

// 2. Camada de Apresentação (UI)
const CounterApp = observer(() => {
  return (
    <View style={styles.container}>
      {/* Reação automática da UI baseada no estado */}
      <Text style={styles.text}>Contagem: {counterStore.count}</Text>
      <Text style={styles.text}>Status: {counterStore.isEven}</Text>
      
      {/* Chamada estrita da Action */}
      <Button title="Aumentar" onPress={() => counterStore.increment()} />
    </View>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 24, marginBottom: 15 }
});

export default function App() {
  return <CounterApp />;
}