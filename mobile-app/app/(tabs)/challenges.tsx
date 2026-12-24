import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { getPublishedChallenges } from "../../src/features/content/api";
import type { Challenge } from "../../src/types/database";

export default function ChallengesScreen(){
 const [items,setItems]=useState<Challenge[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState(false);
 const load=()=>{setLoading(true);setError(false);getPublishedChallenges().then(setItems).catch(()=>setError(true)).finally(()=>setLoading(false))};
 useEffect(()=>{load()},[]);
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.kicker}>THE VELVET CLUB</Text><Text style={s.title}>تحدّيات صغيرة… أثر جميل ✨</Text>
  <Text style={s.lead}>اختاري تحديًا يناسب وقتكِ. لا منافسة ولا ضغط؛ فقط خطوات لطيفة لنفسكِ.</Text>
  {loading?<View style={s.state}><ActivityIndicator color="#A87991"/><Text style={s.body}>نبحث عن التحديات المنشورة…</Text></View>:
   error?<View style={s.state}><Text style={s.body}>لم نتمكن من تحميل التحديات. تحققي من الإنترنت.</Text><Pressable onPress={load}><Text style={s.retry}>إعادة المحاولة</Text></Pressable></View>:
   items.length===0?<View style={s.state}><Text style={s.emoji}>🦋</Text><Text style={s.cardTitle}>نحضّر لكِ تحديات جميلة</Text><Text style={s.body}>عندما ننشر تحديًا جديدًا من لوحة المحتوى سيظهر هنا تلقائيًا.</Text></View>:
   items.map(item=><View key={item.id} style={s.card}><View style={s.cardTop}><Text style={s.emoji}>🎀</Text><Text style={s.duration}>{item.duration_days} يوم</Text></View><Text style={s.cardTitle}>{item.title_ar}</Text><Text style={s.body}>{item.description_ar}</Text><Text style={s.footer}>تحدّي لطيف من MISS VELVORIA</Text></View>)
  }
  <View style={s.tip}><Text style={s.tipTitle}>تذكير صغير</Text><Text style={s.body}>اختاري ما يناسب ظروفكِ، ويمكنكِ التوقف أو التعديل في أي وقت. راحتكِ أهم من إكمال أي تحدٍ.</Text></View>
 </ScrollView>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#FFF9F7"},content:{padding:19,paddingTop:54,paddingBottom:35},kicker:{fontSize:9,letterSpacing:2,color:"#B78A9C",textAlign:"center"},title:{fontSize:23,color:"#713B55",fontWeight:"600",textAlign:"center",marginTop:10},lead:{fontSize:13,lineHeight:22,color:"#806B76",textAlign:"center",marginTop:10,marginBottom:20},card:{backgroundColor:"#FCEAF0",borderRadius:21,padding:18,marginBottom:13,borderWidth:1,borderColor:"#F2D5E0"},cardTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},emoji:{fontSize:26},duration:{fontSize:11,color:"#9D7187",backgroundColor:"#FFF9F7",paddingHorizontal:11,paddingVertical:6,borderRadius:12},cardTitle:{fontSize:17,color:"#563344",fontWeight:"700",marginTop:12},body:{fontSize:13,lineHeight:22,color:"#806B76",marginTop:7},footer:{fontSize:9,color:"#A17F90",marginTop:13,letterSpacing:1},state:{backgroundColor:"#F1EAF8",borderRadius:20,padding:24,alignItems:"center"},cardTitle2:{fontSize:16},retry:{fontSize:13,color:"#713B55",fontWeight:"700",marginTop:12},tip:{backgroundColor:"#E9F2EA",padding:18,borderRadius:18,marginTop:9},tipTitle:{fontSize:15,color:"#4E7059",fontWeight:"700"}});
