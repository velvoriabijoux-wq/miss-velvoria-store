import { useEffect, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import NetInfo, { type NetInfoState } from "@react-native-community/netinfo";
import { CartProvider } from "../src/features/cart/CartContext";
import { View, Text, StyleSheet } from "react-native";

function ConnectionNotice() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const update = (state: NetInfoState) => setOffline(state.isConnected === false || state.isInternetReachable === false);
    const unsubscribe = NetInfo.addEventListener(update);
    NetInfo.fetch().then(update).catch(() => {});
    return unsubscribe;
  }, []);
  if (!offline) return null;
  return <View style={styles.notice}><Text style={styles.noticeText}>أنتِ دون اتصال بالإنترنت — نعرض لكِ ما تم حفظه، وسنحاول الاتصال مجدداً تلقائياً.</Text></View>;
}

export default function RootLayout() {
  return (
    <CartProvider>
      <StatusBar style="dark" />
      <View style={styles.root}>
        <ConnectionNotice />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F5EAD8" } }} />
      </View>
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notice: { backgroundColor: "#713B55", paddingHorizontal: 14, paddingVertical: 9 },
  noticeText: { color: "#FFFFFF", textAlign: "center", fontSize: 11, lineHeight: 17 },
});
