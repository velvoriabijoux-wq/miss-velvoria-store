import { StyleSheet, Text, View } from "react-native";

export default function AccountScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.crown}>♛</Text>
      <Text style={styles.title}>حسابكِ في MISS VELVORIA</Text>
      <Text style={styles.description}>قريبًا، ستتمكنين من إنشاء حساب ومتابعة طلبياتكِ بكل سهولة.</Text>
      <Text style={styles.note}>نجهّز تجربة آمنة وخاصة بكِ.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5EAD8", alignItems: "center", justifyContent: "center", padding: 28 },
  crown: { color: "#C9A86A", fontSize: 42, marginBottom: 18 },
  title: { color: "#4A0E18", fontSize: 22, fontWeight: "600", textAlign: "center" },
  description: { color: "#625750", fontSize: 14, lineHeight: 24, textAlign: "center", marginTop: 16 },
  note: { color: "#9B7950", fontSize: 12, marginTop: 24 },
});
