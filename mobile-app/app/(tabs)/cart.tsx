import { StyleSheet, Text, View } from "react-native";

export default function CartScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.icon}>♡</Text>
      <Text style={styles.title}>سلتكِ</Text>
      <Text style={styles.message}>لم تضيفي أي قطعة بعد.</Text>
      <Text style={styles.note}>اختاري قطعكِ المفضلة، وستجدينها هنا.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5EAD8", alignItems: "center", justifyContent: "center", padding: 28 },
  icon: { color: "#C9A86A", fontSize: 54, marginBottom: 14 },
  title: { color: "#4A0E18", fontSize: 26, fontWeight: "600" },
  message: { color: "#4A0E18", fontSize: 16, marginTop: 20 },
  note: { color: "#766B63", fontSize: 13, marginTop: 9, textAlign: "center" },
});
