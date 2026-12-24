import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { getActiveCategories } from "../../src/features/products/api";
import type { Category } from "../../src/types/database";

export default function CategoriesScreen() {
  const [items, setItems] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    getActiveCategories().then((data) => { if (active) setItems(data); }).catch(() => {}).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>الأقسام</Text>
      {loading ? <ActivityIndicator color="#C9A86A" style={{ marginTop: 40 }} /> : (
        <FlatList data={items} keyExtractor={(item) => item.id} contentContainerStyle={{ padding: 18 }} renderItem={({ item }) => (
          <View style={styles.item}><Text style={styles.name}>{item.name_ar || item.name_fr || item.name_en}</Text><Text style={styles.arrow}>‹</Text></View>
        )} ListEmptyComponent={<Text style={styles.empty}>ستظهر أقسام المتجر هنا.</Text>} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5EAD8", paddingTop: 58 },
  title: { color: "#4A0E18", fontSize: 27, fontWeight: "600", textAlign: "center" },
  item: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E9DDCB", borderRadius: 14, padding: 19, marginBottom: 10, flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center" },
  name: { color: "#4A0E18", fontSize: 15, fontWeight: "600" },
  arrow: { color: "#C9A86A", fontSize: 22 },
  empty: { color: "#766B63", textAlign: "center", marginTop: 35 },
});
