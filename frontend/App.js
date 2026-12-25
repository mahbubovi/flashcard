import { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import CardForm from './src/CardForm';
import { getCards, saveCard, deleteCard } from './src/api';
import { s, C, Btn } from './src/ui';

export default function App() {
  const [cards, setCards] = useState(null);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [editing, setEditing] = useState(null); // null, {} for new, or a card
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setError('');
    getCards().then(setCards).catch(() => setError('Could not load your cards.'));
  };
  useEffect(load, []);

  const go = (i) => { setIndex(i); setShown(false); setConfirming(false); };

  const save = async (data) => {
    try {
      const saved = await saveCard(data);
      setError('');
      setCards((list) => (data.id ? list.map((c) => (c.id === saved.id ? saved : c)) : [...list, saved]));
      if (!data.id) go(cards.length);
      setShown(false);
      setEditing(null);
    } catch {
      setError('Could not save the card. Try again.');
    }
  };

  const remove = async (id) => {
    try {
      await deleteCard(id);
      setError('');
      setCards((list) => list.filter((c) => c.id !== id));
      go(Math.max(0, Math.min(index, cards.length - 2)));
    } catch {
      setError('Could not delete the card. Try again.');
    }
  };

  const card = cards?.[index];
  let content = null;
  if (!cards) {
    content = error ? <Btn title="Reload" onPress={load} /> : <Text style={s.soft}>Loading…</Text>;
  } else if (editing) {
    content = <CardForm card={editing} onSave={save} onCancel={() => setEditing(null)} />;
  } else if (!card) {
    content = (
      <>
        <Text style={s.soft}>No cards yet. Add your first one to start studying.</Text>
        <Btn title="Add card" onPress={() => setEditing({})} />
      </>
    );
  } else {
    content = (
      <>
        <Text style={s.soft}>Card {index + 1} of {cards.length}</Text>
        <View style={s.card}>
          <Text style={s.text}>{card.question}</Text>
          {shown && <Text style={s.answer}>{card.answer}</Text>}
        </View>
        <Btn title={shown ? 'Hide answer' : 'Show answer'} onPress={() => setShown(!shown)} />
        <View style={s.row}>
          <Btn style={s.flex} title="Previous" color={C.ink} disabled={index === 0} onPress={() => go(index - 1)} />
          <Btn style={s.flex} title="Next" color={C.ink} disabled={index === cards.length - 1} onPress={() => go(index + 1)} />
        </View>
        <View style={s.row}>
          <Btn style={s.flex} title="Add" color={C.soft} onPress={() => setEditing({})} />
          <Btn style={s.flex} title="Edit" color={C.soft} onPress={() => setEditing(card)} />
          <Btn style={s.flex} title={confirming ? 'Confirm delete' : 'Delete'} color={C.bad}
            onPress={() => (confirming ? remove(card.id) : setConfirming(true))} />
        </View>
      </>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={s.screen}>
        <ScrollView contentContainerStyle={s.body} keyboardShouldPersistTaps="handled">
          <Text style={s.h1}>Flashcards</Text>
          {!!error && <Text style={{ color: C.bad }}>{error}</Text>}
          {content}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
