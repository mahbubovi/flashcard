import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { s, C, Btn } from './ui';

export default function CardForm({ card, onSave, onCancel }) {
  const [question, setQuestion] = useState(card.question || '');
  const [answer, setAnswer] = useState(card.answer || '');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    await onSave({ id: card.id, question: question.trim(), answer: answer.trim() });
    setBusy(false);
  };

  return (
    <View style={{ gap: 12 }}>
      <Text style={s.soft}>{card.id ? 'Edit card' : 'New card'}</Text>
      <TextInput style={s.input} multiline maxLength={500} placeholder="Question" placeholderTextColor={C.soft} value={question} onChangeText={setQuestion} />
      <TextInput style={s.input} multiline maxLength={500} placeholder="Answer" placeholderTextColor={C.soft} value={answer} onChangeText={setAnswer} />
      <Btn title={busy ? 'Saving…' : 'Save card'} disabled={busy || !question.trim() || !answer.trim()} onPress={submit} />
      <Btn title="Cancel" color={C.soft} onPress={onCancel} />
    </View>
  );
}
