import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Pressable, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import { getPublishedChallenges } from "../../src/features/content/api";
import type { Challenge } from "../../src/types/database";

export default function ChallengesScreen(){
 const [items,setItems]=useState<Challenge[]>([]);const [joined,setJoined]=useState<string[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState(false);
 const load=()=>{setLoading(true);setError(false);getPublishedChallenges().then(setItems).catch(()=>setError(true)).finally(()=>setLoading(false))};
 useEffect(()=>{load();SecureStore.getItemAsync("velvoria-active-challenges").then(v=>{if(v)setJoined(JSON.parse(v))}).catch(()=>{})},[]);
 const toggle=async(id:string)=>{const next=joined.includes(id)?joined.filter(x=>x!==id):[...joined,id];setJoined(next);try{await SecureStore.setItemAsync("velvoria-active-challenges",JSON.stringify(next))}catch{Alert.alert("تعذّر الحفظ","لم نتمكن من حفظ تقدمكِ على هذا الجهاز.")}};
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.kicker}>THE VELVET CLUB</Text><Text style={s.title}>تحدّيات صغيرة… أثر جميل ✨</Text>
  <Text style={s.lead}>اختاري تحديًا يناسب وقتكِ. لا منافسة ولا ضغط؛ فقط خطوات لطيفة لنفسكِ.</Text>
  {loading?<View style={s.state}><ActivityIndicator color="#A87991"/><Text style={s.body}>نبحث عن التحديات المنشورة…</Text></View>:
   error?<View style={s.state}><Text style={s.body}>لم نتمكن من تحميل التحديات. تحققي من الإنترنت.</Text><Pressable onPress={load}><Text style={s.retry}>إعادة المحاولة</Text></Pressable></View>:
   items.length===0?<View style={s.state}><Text style={s.emoji}>🦋</Text><Text style={s.cardTitle}>نحضّر لكِ تحديات جميلة</Text><Text style={s.body}>عندما ننشر تحديًا جديدًا من لوحة المحتوى سيظهر هنا تلقائيًا.</Text></View>:
   items.map(item=><View key={item.id} style={s.card}><View style={s.cardTop}><Text style={s.emoji}>🎀</Text><Text style={s.duration}>{item.duration_days} يوم</Text></View><Text style={s.cardTitle}>{item.title_ar}</Text><Text style={s.body}>{item.description_ar}</Text><Pressable onPress={()=>toggle(item.id)} style={[s.action,joined.includes(item.id)&&s.actionDone]}><Text style={s.actionText}>{joined.includes(item.id)?"✓ أشارك في هذا التحدي":"ابدئي هذا التحدي"}</Text></Pressable><Text style={s.footer}>تحدّي لطيف من MISS VELVORIA</Text></View>)
  }
  <View style={s.tip}><Text style={s.tipTitle}>تذكير صغير</Text><Text style={s.body}>اختاري ما يناسب ظروفكِ، ويمكنكِ التوقف أو التعديل في أي وقت. راحتكِ أهم من إكمال أي تحدٍ.</Text></View>
  <Text style={s.privacy}>حالة المشاركة محفوظة على هذا الجهاز فقط في هذه النسخة.</Text>
 </ScrollView>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#FFF9F7"},content:{padding:19,paddingTop:54,paddingBottom:35},kicker:{fontSize:9,letterSpacing:2,color:"#B78A9C",textAlign:"center"},title:{fontSize:23,color:"#713B55",fontWeight:"600",textAlign:"center",marginTop:10},lead:{fontSize:13,lineHeight:22,color:"#806B76",textAlign:"center",marginTop:10,marginBottom:20},card:{backgroundColor:"#FCEAF0",borderRadius:21,padding:18,marginBottom:13,borderWidth:1,borderColor:"#F2D5E0"},cardTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},emoji:{fontSize:26},duration:{fontSize:11,color:"#9D7187",backgroundColor:"#FFF9F7",paddingHorizontal:11,paddingVertical:6,borderRadius:12},cardTitle:{fontSize:17,color:"#563344",fontWeight:"700",marginTop:12},body:{fontSize:13,lineHeight:22,color:"#806B76",marginTop:7},footer:{fontSize:9,color:"#A17F90",marginTop:13,letterSpacing:1},state:{backgroundColor:"#F1EAF8",borderRadius:20,padding:24,alignItems:"center"},retry:{fontSize:13,color:"#713B55",fontWeight:"700",marginTop:12},action:{backgroundColor:"#713B55",borderRadius:13,padding:12,alignItems:"center",marginTop:15},actionDone:{backgroundColor:"#DDEDE1"},actionText:{fontSize:12,color:"#FFF9F7",fontWeight:"700"},tip:{backgroundColor:"#E9F2EA",padding:18,borderRadius:18,marginTop:9},tipTitle:{fontSize:15,color:"#4E7059",fontWeight:"700"},privacy:{fontSize:10,color:"#A17F90",textAlign:"center",marginTop:14}});
