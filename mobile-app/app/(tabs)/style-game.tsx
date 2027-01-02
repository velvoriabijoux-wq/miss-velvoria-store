import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { getActiveProducts } from "../../src/features/products/api";
import type { Product } from "../../src/types/database";

const palette = { bg:"#FFF8F5", ink:"#563344", plum:"#713B55", rose:"#FCEAF0", lilac:"#F1EAF8", cream:"#FFF0D9", gold:"#B78A65", muted:"#806B76", line:"#F0E1E7" };
const looks = [
 { id:"abaya", label:"عباية راقية", emoji:"🧕🏻", outfit:"👗", color:"#7C5265", desc:"أناقة هادئة للمناسبات واليوميات" },
 { id:"dress", label:"فستان طويل", emoji:"👩🏻", outfit:"👗", color:"#B98C9A", desc:"قصة طويلة بلمسة أنثوية" },
 { id:"set", label:"طقم واسع", emoji:"👩🏽", outfit:"🥻", color:"#8D9B8B", desc:"راحة وأناقة في إطلالة واحدة" },
 { id:"classic", label:"إطلالة كلاسيكية", emoji:"👩🏼", outfit:"🧥", color:"#80657B", desc:"طبقات أنيقة وألوان متناسقة" },
];
const scarves = ["بدون حجاب","حجاب عاجي","حجاب وردي","حجاب موف"];
const shoes = ["👠","👡","👟","🥾"];
const bags = ["👜","👝","🎒","🛍️"];
export default function StyleGameScreen() {
 const router=useRouter();
 const [products,setProducts]=useState<Product[]>([]);
 const [loading,setLoading]=useState(true);
 const [selectedLook,setSelectedLook]=useState(looks[0]);
 const [scarf,setScarf]=useState(scarves[1]);
 const [skinTone,setSkinTone]=useState("#E8BFA8");
 const [hairTone,setHairTone]=useState("#49343A");
 const [shoe,setShoe]=useState(shoes[1]);
 const [bag,setBag]=useState(bags[0]);
 const [selectedProduct,setSelectedProduct]=useState<Product|null>(null);
 const [saved,setSaved]=useState(false);
 const load=useCallback(()=>{let live=true;setLoading(true);getActiveProducts().then(v=>{if(live)setProducts(v)}).catch(()=>{if(live)setProducts([])}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[]);
 useFocusEffect(useCallback(()=>load(),[load]));
 const available=products.filter(p=>p.stock_quantity>0 && !!p.image_url);
 return <ScrollView style={s.page} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
  <View style={s.top}><Pressable onPress={()=>router.back()}><Text style={s.back}>رجوع ←</Text></Pressable><Text style={s.kicker}>THE VELVORIA STYLE ROOM</Text></View>
  <Text style={s.title}>غرفة أناقتكِ ♡</Text>
  <Text style={s.lead}>جرّبي تنسيقات محتشمة، واكتشفي كيف تكمل مجوهراتكِ إطلالتكِ.</Text>
  <View style={s.stage}>
   <View style={s.stageTop}><Text style={s.stageLabel}>إطلالتكِ الآن</Text><Text style={s.stageNote}>اختاري ما يشبه ذوقكِ</Text></View>
   <View style={s.avatarStage}>
    <View style={[s.avatarHead,{backgroundColor:skinTone}]}>
      <View style={[s.hairCap,{backgroundColor:hairTone}]} />
      <View style={s.faceEyes}><View style={s.eye}/><View style={s.eye}/></View>
      <View style={s.faceSmile}/>
    </View>
    <View style={[s.avatarBody,{backgroundColor:selectedLook.color}]}>
      <View style={s.neckline}/>
      <View style={s.garmentSeam}/>
      <Text style={s.garmentCharm}>✧</Text>
    </View>
    {scarf!=="بدون حجاب" ? <View style={s.scarf}><Text style={s.scarfText}>✦</Text></View> : null}
    {selectedProduct?.image_url ? <View style={s.jewel}><Image source={{uri:selectedProduct.image_url}} style={s.jewelImage} resizeMode="contain"/></View> : <View style={s.jewelPlaceholder}><Text>♢</Text></View>}
    <View style={s.avatarExtras}><Text style={s.extra}>{shoe}</Text><Text style={s.extra}>{bag}</Text></View>
   </View>
   <Text style={s.lookName}>{selectedLook.label}</Text><Text style={s.lookDesc}>{selectedLook.desc}</Text>
   <View style={s.actions}><Pressable style={s.saveButton} onPress={()=>setSaved(v=>!v)}><Text style={s.saveText}>{saved?"♥ تم حفظ الإطلالة":"♡ احفظي الإطلالة"}</Text></Pressable><Pressable style={s.resetButton} onPress={()=>{setSelectedProduct(null);setSaved(false);setSelectedLook(looks[0]);setScarf(scarves[1]);setSkinTone("#E8BFA8");setHairTone("#49343A");setShoe(shoes[1]);setBag(bags[0])}}><Text style={s.resetText}>إعادة التنسيق</Text></Pressable></View>
  </View>
  <Text style={s.section}>اختاري أسلوبكِ</Text>
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.horizontal}>{looks.map(item=><Pressable key={item.id} onPress={()=>setSelectedLook(item)} style={[s.choice,{borderColor:selectedLook.id===item.id?palette.plum:palette.line,backgroundColor:selectedLook.id===item.id?palette.rose:"#FFFFFF"}]}><Text style={s.choiceEmoji}>{item.outfit}</Text><Text style={s.choiceText}>{item.label}</Text></Pressable>)}</ScrollView>
  <Text style={s.section}>لمساتكِ الشخصية</Text>
  <View style={s.optionCard}><Text style={s.optionTitle}>لون البشرة</Text><View style={s.optionRow}>{["#E8BFA8","#C98F70","#A96F50","#704633","#F1D7C5"].map(v=><Pressable key={v} onPress={()=>setSkinTone(v)} style={[s.skinSwatch,{backgroundColor:v,borderColor:skinTone===v?palette.plum:"#E8D8D2"}]}/>)}</View><Text style={s.optionTitle}>لون الشعر</Text><View style={s.optionRow}>{["#49343A","#2B2427","#8B5E42","#B58A5A","#6E6577"].map(v=><Pressable key={v} onPress={()=>setHairTone(v)} style={[s.skinSwatch,{backgroundColor:v,borderColor:hairTone===v?palette.plum:"#E8D8D2"}]}/>)}</View><Text style={s.optionTitle}>الحجاب</Text><View style={s.optionRow}>{scarves.map(v=><Pressable key={v} onPress={()=>setScarf(v)} style={[s.pill,scarf===v&&s.pillActive]}><Text style={[s.pillText,scarf===v&&s.pillTextActive]}>{v}</Text></Pressable>)}</View><Text style={s.optionTitle}>الحذاء</Text><View style={s.optionRow}>{shoes.map(v=><Pressable key={v} onPress={()=>setShoe(v)} style={[s.iconPill,shoe===v&&s.pillActive]}><Text style={s.iconText}>{v}</Text></Pressable>)}</View><Text style={s.optionTitle}>الحقيبة</Text><View style={s.optionRow}>{bags.map(v=><Pressable key={v} onPress={()=>setBag(v)} style={[s.iconPill,bag===v&&s.pillActive]}><Text style={s.iconText}>{v}</Text></Pressable>)}</View></View>
  <View style={s.productsHead}><View><Text style={s.section}>أضيفي لمسة VELVORIA</Text><Text style={s.productSub}>مجوهرات حقيقية من البوتيك</Text></View><Text style={s.sparkle}>✧</Text></View>
  {loading?<ActivityIndicator color={palette.plum} style={{margin:25}}/>:available.length===0?<Text style={s.empty}>ستظهر هنا القطع المنشورة والمتوفرة في البوتيك عند ربط المنتجات.</Text>:<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.horizontal}>{available.map(p=><Pressable key={p.id} onPress={()=>setSelectedProduct(p)} style={[s.productCard,selectedProduct?.id===p.id&&s.productSelected]}><Image source={{uri:p.image_url!}} style={s.productImage} resizeMode="cover"/><Text style={s.productName} numberOfLines={1}>{p.name_ar||p.name_fr||p.name_en}</Text><Text style={s.productAction}>{selectedProduct?.id===p.id?"تم اختيارها ✓":"جرّبيها مع الإطلالة"}</Text></Pressable>)}</ScrollView>}
  {selectedProduct?<View style={s.selectedBox}><Text style={s.selectedText}>اخترتِ: {selectedProduct.name_ar||selectedProduct.name_fr||selectedProduct.name_en}</Text><Pressable onPress={()=>router.push(("/product/"+selectedProduct.id) as never)} style={s.shopButton}><Text style={s.shopButtonText}>اكتشفيها في المتجر ←</Text></Pressable></View>:null}
  <View style={s.footerCard}><Text style={s.footerTitle}>ذوقكِ هو الحكاية</Text><Text style={s.footerText}>جرّبي بحرية، احفظي ما تحبين، ولا توجد إطلالة صحيحة واحدة. هذه مساحتكِ لتكتشفي أسلوبكِ.</Text></View>
 </ScrollView>;
}
const s=StyleSheet.create({
 page:{flex:1,backgroundColor:palette.bg},content:{padding:17,paddingTop:24,paddingBottom:42},top:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},back:{color:palette.plum,fontSize:12,fontWeight:"700"},kicker:{fontSize:8,letterSpacing:1.4,color:"#B28A9C"},title:{fontSize:27,color:palette.plum,fontWeight:"700",textAlign:"center",marginTop:17},lead:{fontSize:12,lineHeight:22,color:palette.muted,textAlign:"center",marginTop:7,marginBottom:17},
 stage:{backgroundColor:"#F8EAF0",borderRadius:26,padding:15,borderWidth:1,borderColor:"#EEDBE4"},stageTop:{flexDirection:"row",justifyContent:"space-between"},stageLabel:{fontSize:13,color:palette.ink,fontWeight:"700"},stageNote:{fontSize:10,color:palette.muted},avatarStage:{height:265,marginTop:12,backgroundColor:"#FFF9F7",borderRadius:22,alignItems:"center",justifyContent:"center",overflow:"hidden"},avatarHead:{width:78,height:88,borderTopLeftRadius:40,borderTopRightRadius:40,borderBottomLeftRadius:34,borderBottomRightRadius:34,alignItems:"center",justifyContent:"center",zIndex:2,borderWidth:3,borderColor:"#FFFFFF",overflow:"hidden"},hairCap:{position:"absolute",top:0,left:0,right:0,height:29,borderBottomLeftRadius:22,borderBottomRightRadius:22},faceEyes:{flexDirection:"row",gap:19,marginTop:13},eye:{width:4,height:5,borderRadius:3,backgroundColor:"#49343A"},faceSmile:{width:13,height:6,borderBottomWidth:1.5,borderColor:"#A96F70",borderRadius:8,marginTop:5},avatarBody:{width:164,height:151,borderTopLeftRadius:34,borderTopRightRadius:34,borderBottomLeftRadius:18,borderBottomRightRadius:18,marginTop:-5,alignItems:"center",justifyContent:"center"},neckline:{width:43,height:19,borderBottomLeftRadius:24,borderBottomRightRadius:24,borderWidth:2,borderColor:"#EAD8C9",borderTopWidth:0,marginTop:-1},garmentSeam:{position:"absolute",top:35,width:1,height:105,backgroundColor:"rgba(255,255,255,0.28)"},garmentCharm:{fontSize:19,color:"#E7C995",marginTop:8},skinSwatch:{width:29,height:29,borderRadius:16,borderWidth:3},avatarOutfit:{fontSize:60},scarf:{position:"absolute",top:42,right:"29%",width:55,height:70,borderRadius:28,backgroundColor:"#E9D8C8",borderWidth:3,borderColor:"#FFFFFF",alignItems:"center",justifyContent:"center",zIndex:3},scarfText:{color:"#B78A65",fontSize:24},jewel:{position:"absolute",top:125,width:56,height:50,zIndex:4},jewelImage:{width:"100%",height:"100%"},jewelPlaceholder:{position:"absolute",top:137,width:38,height:38,borderRadius:20,backgroundColor:"#FFFFFF",alignItems:"center",justifyContent:"center",zIndex:4},avatarExtras:{position:"absolute",bottom:10,right:20,left:20,flexDirection:"row",justifyContent:"space-between"},extra:{fontSize:27},lookName:{fontSize:16,color:palette.ink,fontWeight:"700",textAlign:"center",marginTop:12},lookDesc:{fontSize:11,color:palette.muted,textAlign:"center",marginTop:4},actions:{flexDirection:"row",justifyContent:"center",gap:9,marginTop:13},saveButton:{backgroundColor:palette.plum,paddingHorizontal:17,paddingVertical:10,borderRadius:18},saveText:{fontSize:11,color:"#FFFFFF",fontWeight:"700"},resetButton:{backgroundColor:"#FFFFFF",paddingHorizontal:15,paddingVertical:10,borderRadius:18},resetText:{fontSize:11,color:palette.plum,fontWeight:"600"},
 section:{fontSize:17,color:palette.ink,fontWeight:"700",textAlign:"right",marginTop:23,marginBottom:11},horizontal:{gap:10,paddingBottom:3},choice:{width:112,borderWidth:1.5,borderRadius:17,padding:12,alignItems:"center",backgroundColor:"#FFFFFF"},choiceEmoji:{fontSize:32},choiceText:{fontSize:11,color:palette.ink,marginTop:6,fontWeight:"600"},optionCard:{backgroundColor:"#FFFFFF",borderRadius:20,padding:15,borderWidth:1,borderColor:palette.line},optionTitle:{fontSize:12,color:palette.ink,fontWeight:"700",textAlign:"right",marginBottom:9,marginTop:4},optionRow:{flexDirection:"row",justifyContent:"flex-end",flexWrap:"wrap",gap:7,marginBottom:12},pill:{paddingHorizontal:11,paddingVertical:8,borderRadius:15,backgroundColor:"#FFF8F5",borderWidth:1,borderColor:palette.line},pillActive:{backgroundColor:palette.rose,borderColor:palette.plum},pillText:{fontSize:10,color:palette.muted},pillTextActive:{color:palette.plum,fontWeight:"700"},iconPill:{width:43,height:40,borderRadius:13,backgroundColor:"#FFF8F5",alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:palette.line},iconText:{fontSize:21},
 productsHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},productSub:{fontSize:10,color:palette.muted,textAlign:"right",marginTop:-5},sparkle:{fontSize:25,color:palette.gold},productCard:{width:137,backgroundColor:"#FFFFFF",borderRadius:17,borderWidth:1,borderColor:palette.line,padding:8},productSelected:{borderColor:palette.plum,borderWidth:2},productImage:{width:"100%",height:118,borderRadius:12,backgroundColor:"#F5EAD8"},productName:{fontSize:11,color:palette.ink,fontWeight:"700",textAlign:"right",marginTop:8},productAction:{fontSize:9,color:palette.plum,textAlign:"right",marginTop:5},empty:{backgroundColor:"#FFFFFF",padding:18,borderRadius:17,color:palette.muted,textAlign:"center",fontSize:12,lineHeight:22},selectedBox:{backgroundColor:"#F7EAF3",borderRadius:18,padding:14,marginTop:14},selectedText:{fontSize:12,color:palette.ink,textAlign:"right",fontWeight:"700"},shopButton:{backgroundColor:palette.plum,padding:13,borderRadius:15,marginTop:10,alignItems:"center"},shopButtonText:{color:"#FFFFFF",fontSize:12,fontWeight:"700"},footerCard:{backgroundColor:palette.cream,padding:17,borderRadius:19,marginTop:22},footerTitle:{fontSize:15,color:palette.ink,fontWeight:"700",textAlign:"center"},footerText:{fontSize:11,color:palette.muted,lineHeight:21,textAlign:"center",marginTop:7}
});