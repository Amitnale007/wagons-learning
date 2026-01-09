import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "completed_tasks";

export async function getCompletedIds(): Promise<number[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function toggleCompleted(id: number) {
  const list = await getCompletedIds();

  const updated = list.includes(id)
    ? list.filter((x) => x !== id)
    : [...list, id];

  await AsyncStorage.setItem(KEY, JSON.stringify(updated));

  return updated;
}
