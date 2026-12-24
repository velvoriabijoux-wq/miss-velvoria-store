import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useCart } from "../../src/features/cart/CartContext";

export default function CartScreen() {
  const { lines, subtotal, changeQuantity, remove } = useCart();
  if (!lines.length) return <View style={styles.empty}>
    <Text style={styles.icon}>♡</Text><Text style={styles.title}>سلتكِ</Text>
    <Text style={styles.message}>لم تضيفي أي قطعة بعد.</Text>
    <Text style={styles.note}>اختاري قطعكِ المفضلة، وستجدينها هنا.</Text>
  </View>;
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <Text style={styles.title}>سلتكِ</Text>
    {lines.map(({ product, quantity }) => <View key={product.id} style={styles.line}>
      {product.image_url ? <Image source={{ uri: product.image_url }} style={styles.thumb} /> : <View style={styles.thumb} />}
      <View style={styles.details}>
        <Text style={styles.name}>{product.name_ar || product.name_fr || product.name_en}</Text>
        <Text style={styles.price}>{((product.price_dzd ?? 0) * quantity).toLocaleString("fr-DZ")} دج</Text>
        <View style={styles.actions}>
          <Pressable onPress={() => changeQuantity(product.id, quantity - 1)} style={styles.step}><Text>−</Text></Pressable>
          <Text style={styles.qty}>{quantity}</Text>
          <Pressable onPress={() => changeQuantity(product.id, quantity + 1)} style={styles.step}><Text>+</Text></Pressable>
          <Pressable onPress={() => remove(product.id)}><Text style={styles.remove}>حذف</Text></Pressable>
        </View>
      </View>
    </View>)}
    <View style={styles.total}><Text style={styles.totalLabel}>المجموع الجزئي</Text><Text style={styles.totalPrice}>{subtotal.toLocaleString("fr-DZ")} دج</Text></View>
    <Text style={styles.notice}>يُحتسب التوصيل عند تأكيد الطلب.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
 screen:{flex:1,backgroundColor:"#F5EAD8"},content:{padding:18,paddingTop:58,paddingBottom:32},empty:{flex:1,backgroundColor:"#F5EAD8",alignItems:"center",justifyContent:"center",padding:28},
 icon:{color:"#C9A86A",fontSize:54,marginBottom:14},title:{color:"#4A0E18",fontSize:26,fontWeight:"600",textAlign:"right"},message:{color:"#4A0E18",fontSize:16,marginTop:20},note:{color:"#766B63",fontSize:13,marginTop:9,textAlign:"center"},
 line:{flexDirection:"row-reverse",backgroundColor:"#FFFFFF",borderRadius:14,padding:10,marginTop:16,gap:12,borderWidth:1,borderColor:"#E9DDCB"},thumb:{width:92,height:104,borderRadius:9,backgroundColor:"#F5EAD8"},details:{flex:1,alignItems:"flex-end",justifyContent:"center"},name:{color:"#4A0E18",fontSize:14,fontWeight:"600"},price:{color:"#4A0E18",fontSize:13,marginTop:8},actions:{flexDirection:"row-reverse",alignItems:"center",gap:12,marginTop:12},step:{width:28,height:28,borderRadius:14,borderWidth:1,borderColor:"#C9A86A",alignItems:"center",justifyContent:"center"},qty:{color:"#4A0E18"},remove:{color:"#9B5555",fontSize:12,marginRight:8},total:{flexDirection:"row",justifyContent:"space-between",borderTopWidth:1,borderColor:"#D9C9B4",paddingTop:18,marginTop:24},totalLabel:{color:"#766B63"},totalPrice:{color:"#4A0E18",fontWeight:"700"},notice:{color:"#8B6B4A",textAlign:"right",fontSize:12,marginTop:12}
});
