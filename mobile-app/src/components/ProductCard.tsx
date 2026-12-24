import { Image, StyleSheet, Text, View } from "react-native";
import type { Product } from "../types/database";

const palette = { ivory: "#F5EAD8", bordeaux: "#4A0E18", gold: "#C9A86A", muted: "#766B63" };

export function ProductCard({ product }: { product: Product }) {
  return (
    <View style={styles.card}>
      {product.image_url ? (
        <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.imageFallback]}>
          <Text style={styles.fallbackMark}>V</Text>
        </View>
      )}
      <Text style={styles.name} numberOfLines={1}>{product.name_ar || product.name_fr || product.name_en}</Text>
      <Text style={styles.price}>
        {product.price_dzd == null ? "السعر عند الطلب" : `${product.price_dzd.toLocaleString("fr-DZ")} دج`}
      </Text>
      {product.stock_quantity <= 0 ? <Text style={styles.outOfStock}>غير متوفر حاليًا</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", marginBottom: 14, borderWidth: 1, borderColor: "#E9DDCB" },
  image: { width: "100%", aspectRatio: 0.88, backgroundColor: palette.ivory },
  imageFallback: { alignItems: "center", justifyContent: "center" },
  fallbackMark: { fontFamily: "serif", fontSize: 52, color: palette.gold },
  name: { color: palette.bordeaux, fontSize: 14, fontWeight: "600", textAlign: "right", paddingHorizontal: 10, paddingTop: 10 },
  price: { color: palette.bordeaux, fontSize: 13, textAlign: "right", paddingHorizontal: 10, paddingTop: 5, paddingBottom: 12 },
  outOfStock: { color: palette.muted, fontSize: 11, textAlign: "right", paddingHorizontal: 10, paddingBottom: 10 },
});
