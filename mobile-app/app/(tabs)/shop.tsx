import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { ProductCard } from "../../src/components/ProductCard";
import { getActiveProducts } from "../../src/features/products/api";
import { isSupabaseConfigured } from "../../src/lib/supabase";
import type { Product } from "../../src/types/database";

export default function ShopScreen() {
  const router = useRouter();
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
  return <View style={styles.screen}>
    <View style={styles.heading}><View><Text style={styles.title}>البوتيك</Text><Text style={styles.caption}>اكتشفي مجموعة MISS VELVORIA</Text></View><Pressable onPress={() => router.push("/(tabs)/cart" as never)} style={styles.cart}><Text style={styles.cartText}>♡ السلة</Text></Pressable></View>
    {!isSupabaseConfigured ? <Text style={styles.message}>اتصال قاعدة البيانات ينتظر الإعداد.</Text>
      : loading ? <ActivityIndicator color="#B78A9C" style={{ marginTop: 40 }} />
      : error ? <Text style={styles.message}>{error}</Text>
      : <FlatList data={items} keyExtractor={(item) => item.id} numColumns={2} columnWrapperStyle={{ gap: 12 }} contentContainerStyle={{ padding: 16 }} renderItem={({ item }) => <ProductCard product={item} />} />}
  </View>;
}
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFF9F7", paddingTop: 55 },
  heading:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:18},
  title: { color: "#713B55", fontSize: 27, fontWeight: "600" },
  caption: { color: "#B28A9C", fontSize: 12, marginTop: 7 },
  cart:{backgroundColor:"#FCEAF0",paddingHorizontal:15,paddingVertical:10,borderRadius:18},
  cartText:{color:"#713B55",fontSize:13,fontWeight:"600"},
  message: { color: "#806B76", textAlign: "center", marginTop: 35, padding: 20 },
});
