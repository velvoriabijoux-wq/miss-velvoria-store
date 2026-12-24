import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";
import { ProductCard } from "../../src/components/ProductCard";
import { getActiveProducts } from "../../src/features/products/api";
import { isSupabaseConfigured } from "../../src/lib/supabase";
import type { Product } from "../../src/types/database";

export default function ShopScreen() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getActiveProducts().then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError("تعذر تحميل المنتجات. تحققي من الاتصال."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>المتجر</Text>
      <Text style={styles.caption}>اكتشفي مجموعة MISS VELVORIA</Text>
      {!isSupabaseConfigured ? <Text style={styles.message}>اتصال قاعدة البيانات ينتظر الإعداد.</Text>
        : loading ? <ActivityIndicator color="#C9A86A" style={{ marginTop: 40 }} />
        : error ? <Text style={styles.message}>{error}</Text>
        : <FlatList data={items} keyExtractor={(item) => item.id} numColumns={2} columnWrapperStyle={{ gap: 12 }} contentContainerStyle={{ padding: 16 }} renderItem={({ item }) => <ProductCard product={item} />} />}
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5EAD8", paddingTop: 58 },
  title: { color: "#4A0E18", fontSize: 27, fontWeight: "600", textAlign: "center" },
  caption: { color: "#9B7950", textAlign: "center", fontSize: 12, marginTop: 7 },
  message: { color: "#766B63", textAlign: "center", marginTop: 35, padding: 20 },
});
