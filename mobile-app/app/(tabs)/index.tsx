import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { ProductCard } from "../../src/components/ProductCard";
import { getActiveProducts } from "../../src/features/products/api";
import { isSupabaseConfigured } from "../../src/lib/supabase";
import type { Product } from "../../src/types/database";

const burgundy = "#4A0E18";
const gold = "#C9A86A";

export default function HomeScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    getActiveProducts()
      .then((items) => { if (mounted) setProducts(items.filter((item) => item.is_featured).slice(0, 4)); })
      .catch(() => { if (mounted) setError("تعذر تحميل المجموعة حاليًا. حاولي مجددًا."); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.topline}><Text style={styles.toplineText}>التوصيل إلى 69 ولاية</Text></View>
      <View style={styles.brandBlock}>
        <Text style={styles.crown}>♛</Text>
        <Text style={styles.brand}>MISS VELVORIA</Text>
        <Text style={styles.subtitle}>MAISON DE JOAILLERIE</Text>
      </View>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>COLLECTION SIGNATURE</Text>
        <Text style={styles.heroTitle}>الأناقة في تفاصيلها</Text>
        <Text style={styles.heroText}>قطع مختارة لترافق لحظاتكِ الأجمل.</Text>
      </View>
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionTitle}>مختارات الدار</Text>
        <Text style={styles.sectionCaption}>THE SIGNATURE EDIT</Text>
      </View>
      {!isSupabaseConfigured ? (
        <Text style={styles.message}>سيتم عرض المجموعة هنا بعد إعداد اتصال قاعدة البيانات.</Text>
      ) : loading ? (
        <ActivityIndicator color={gold} style={{ margin: 30 }} />
      ) : error ? (
        <Text style={styles.message}>{error}</Text>
      ) : products.length ? (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ gap: 12 }}
          renderItem={({ item }) => <ProductCard product={item} />}
        />
      ) : (
        <Text style={styles.message}>ستظهر القطع المميزة هنا قريبًا.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5EAD8" },
  content: { paddingBottom: 28 },
  topline: { backgroundColor: burgundy, paddingVertical: 9, alignItems: "center" },
  toplineText: { color: "#F5EAD8", fontSize: 11, letterSpacing: 1 },
  brandBlock: { alignItems: "center", paddingTop: 26, paddingBottom: 24 },
  crown: { color: gold, fontSize: 28, marginBottom: 4 },
  brand: { color: burgundy, fontSize: 25, letterSpacing: 3, fontWeight: "600" },
  subtitle: { color: gold, fontSize: 10, letterSpacing: 3, marginTop: 7 },
  hero: { marginHorizontal: 18, borderWidth: 1, borderColor: gold, backgroundColor: "#FBF7F0", borderRadius: 18, padding: 22, minHeight: 170, justifyContent: "center", alignItems: "center" },
  eyebrow: { color: gold, letterSpacing: 2, fontSize: 10 },
  heroTitle: { color: burgundy, fontSize: 25, marginTop: 13, fontWeight: "600" },
  heroText: { color: "#625750", fontSize: 13, marginTop: 9, textAlign: "center" },
  sectionHeading: { paddingHorizontal: 20, paddingTop: 28, paddingBottom: 16, alignItems: "center" },
  sectionTitle: { color: burgundy, fontSize: 21, fontWeight: "600" },
  sectionCaption: { color: gold, fontSize: 9, letterSpacing: 2, marginTop: 5 },
  message: { color: "#766B63", textAlign: "center", padding: 24, fontSize: 13 },
});
