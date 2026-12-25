// All data access. Uses the backend when EXPO_PUBLIC_API_URL is set, otherwise device storage.
import AsyncStorage from '@react-native-async-storage/async-storage';

const API = (process.env.EXPO_PUBLIC_API_URL || '').replace(/\/$/, '');
const KEY = 'flashcards';

async function deviceId() {
  let id = await AsyncStorage.getItem('flash-device');
  if (!id) {
    const part = () => Math.random().toString(36).slice(2, 12);
    id = `${part()}-${part()}`;
    await AsyncStorage.setItem('flash-device', id);
  }
  return id;
}

async function request(path, method = 'GET', body) {
  const res = await fetch(`${API}/api/cards/${await deviceId()}${path}`, {
    method, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Server error ${res.status}`);
  return res.status === 204 ? null : res.json();
}

const read = async () => JSON.parse((await AsyncStorage.getItem(KEY)) || '[]');
const write = (cards) => AsyncStorage.setItem(KEY, JSON.stringify(cards));

export const getCards = () => (API ? request('') : read());

// Creates a card, or updates it when it already has an id.
export async function saveCard({ id, question, answer }) {
  if (API) return request(id ? `/${id}` : '', id ? 'PUT' : 'POST', { question, answer });
  const cards = await read();
  const card = { id: id || Date.now(), question, answer };
  await write(id ? cards.map((c) => (c.id === id ? card : c)) : [...cards, card]);
  return card;
}

export async function deleteCard(id) {
  if (API) return request(`/${id}`, 'DELETE');
  return write((await read()).filter((c) => c.id !== id));
}
