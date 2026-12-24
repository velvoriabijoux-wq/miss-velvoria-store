import { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { getProductById } from "../../src/features/products/api";
import { useCart } from "../../src/features/cart/CartContext";
import type { Product } from "../../src/types/database";

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    if (id) getProductById(id).then((item) => { if (active) setProduct(item); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  if (loading) return <View style={styles.center}><ActivityIndicator color="#C9A86A" /></View>;
  if (!product) return <View style={styles.center}><Text style={styles.title}>هذه القطعة غير متاحة حاليًا</Text><Pressable onPress={() => router.back()}><Text style={styles.link}>العودة</Text></Pressable></View>;
  const unavailable = product.stock_quantity <= 0 || product.price_dzd == null;
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <Pressable onPress={() => router.back()}><Text style={styles.back}>‹ العودة إلى المجموعة</Text></Pressable>
    {product.image_url ? <Image source={{ uri: product.image_url }} style={styles.image} resizeMode="cover" /> : <View style={[styles.image, styles.placeholder]}><Text style={styles.mark}>V</Text></View>}
    <Text style={styles.name}>{product.name_ar || product.name_fr || product.name_en}</Text>
    <Text style={styles.price}>{product.price_dzd == null ? "السعر عند الطلب" : `${product.price_dzd.toLocaleString("fr-DZ")} دج`}</Text>
    {product.description_ar ? <Text style={styles.description}>{product.description_ar}</Text> : null}
    <Text style={styles.stock}>{unavailable ? "غير متوفر حاليًا" : `متوفر — ${product.stock_quantity} قطعة`}</Text>
    <Pressable disabled={unavailable} onPress={() => { add(product); router.push("/(tabs)/cart"); }} style={[styles.button, unavailable && styles.disabled]}><Text style={styles.buttonText}>{unavailable ? "غير متوفر" : "أضيفي إلى السلة"}</Text></Pressable>
  </ScrollView>;
}
const styles = StyleSheet.create({
 screen:{flex:1,backgroundColor:"#F5EAD8"},content:{padding:18,paddingTop:56,paddingBottom:36},center:{flex:1,backgroundColor:"#F5EAD8",alignItems:"center",justifyContent:"center",padding:24},
 back:{color:"#8B6B4A",textAlign:"right",marginBottom:16,fontSize:13},image:{width:"100%",aspectRatio:0.9,borderRadius:18,backgroundColor:"#EDE0CE"},placeholder:{alignItems:"center",justifyContent:"center"},mark:{fontSize:64,color:"#C9A86A"},
 name:{color:"#4A0E18",fontSize:24,textAlign:"right",fontWeight:"600",marginTop:22},price:{color:"#4A0E18",fontSize:18,textAlign:"right",marginTop:10},description:{color:"#6E625A",fontSize:14,lineHeight:24,textAlign:"right",marginTop:18},stock:{color:"#8B6B4A",textAlign:"right",marginTop:18,fontSize:12},button:{backgroundColor:"#4A0E18",padding:16,borderRadius:12,alignItems:"center",marginTop:24},disabled:{opacity:0.45},buttonText:{color:"#F5EAD8",fontSize:15,fontWeight:"600"},title:{color:"#4A0E18",fontSize:18},link:{color:"#9B7950",marginTop:16}
});
