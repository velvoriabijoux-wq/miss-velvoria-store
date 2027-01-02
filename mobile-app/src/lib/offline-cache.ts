import AsyncStorage from "@react-native-async-storage/async-storage";
import NetInfo from "@react-native-community/netinfo";

const CACHE_PREFIX = "mv-cache-v1:";
const REQUEST_TIMEOUT_MS = 9000;

export async function cachedRequest<T>(
  key: string,
  request: () => Promise<T>,
  fallback: T,
): Promise<T> {
  const cacheKey = CACHE_PREFIX + key;
  let cached: T | undefined;
  try {
    const raw = await AsyncStorage.getItem(cacheKey);
    if (raw) cached = JSON.parse(raw) as T;
  } catch {
    // A damaged cache must never prevent the app from opening.
  }

  const state = await NetInfo.fetch().catch(() => null);
  const online = state?.isConnected !== false && state?.isInternetReachable !== false;
  if (!online) return cached ?? fallback;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const result = await Promise.race<T>([
        request(),
        new Promise<T>((_, reject) =>
          setTimeout(() => reject(new Error("Request timed out")), REQUEST_TIMEOUT_MS),
        ),
      ]);
      AsyncStorage.setItem(cacheKey, JSON.stringify(result)).catch(() => {});
      return result;
    } catch {
      if (attempt === 0) await new Promise(resolve => setTimeout(resolve, 450));
    }
  }
  return cached ?? fallback;
}
