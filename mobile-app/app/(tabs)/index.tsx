import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { getTodayPrompt } from "../../src/features/content/api";
import type { DailyPrompt } from "../../src/types/database";

const pink = "#F9DDE8", lavender = "#E9DFF5", cream = "#FFF0D9", mint = "#DCEFE5", ink = "#563344";
export default function HomeScreen() {
  const router = useRouter();
  const [prompt, setPrompt] = useState<DailyPrompt | null>(null);
  const [promptLoading, setPromptLoading] = useState(true);
  const go = (path: string) => router.push(path as never);
  useEffect(() => {
    let alive = true;
    getTodayPrompt().then((item) => alive && setPrompt(item)).catch(() => {}).finally(() => alive && setPromptLoading(false));
    return () => { alive = false; };
  }, []);
  return <ScrollView style={s.screen} contentContainerStyle={s.content}>
    <View style={s.header}><Text style={s.crown}>✧ ♛ ✧</Text><Text style={s.brand}>MISS VELVORIA</Text><Text style={s.sub}>HER LITTLE WORLD OF BEAUTY & JOY</Text></View>
    <View style={s.welcome}><Text style={s.hello}>أهلًا بكِ في عالمكِ الجميل ♡</Text><Text style={s.intro}>مساحتكِ الصغيرة لتدلّلي نفسكِ، تكتشفي أشياء جديدة، وتعيشي تفاصيل تُشبهكِ.</Text><Text style={s.sparkle}>♡  ✿  ✧  ♡</Text></View>
    <View style={s.daily}><Text style={s.dailyKicker}>✦ مفاجأة اليوم ✦</Text>{promptLoading ? <ActivityIndicator color="#A87991" style={{margin:10}}/> : <Text style={s.dailyText}>{prompt?.prompt_ar ?? "ما الشيء الصغير الذي يمكنكِ فعله اليوم لتجعلي يومكِ ألطف؟"}</Text>}<Text style={s.dailyFoot}>لحظة صغيرة لكِ أنتِ</Text></View>
    <Text style={s.section}>ماذا نكتشف اليوم؟</Text>
    <View style={s.grid}>
      <Pressable onPress={()=>go("/(tabs)/beauty")} style={[s.tile,{backgroundColor:pink}]}><Text style={s.emoji}>🪞</Text><Text style={s.tileTitle}>جمالكِ وعنايتكِ</Text><Text style={s.tileSub}>نصائح ومعلومات مفيدة</Text></Pressable>
      <Pressable onPress={()=>go("/(tabs)/routine")} style={[s.tile,{backgroundColor:lavender}]}><Text style={s.emoji}>🎀</Text><Text style={s.tileTitle}>روتيني الجميل</Text><Text style={s.tileSub}>خطوات صغيرة كل يوم</Text></Pressable>
      <Pressable onPress={()=>go("/(tabs)/shop")} style={[s.tile,{backgroundColor:cream}]}><Text style={s.emoji}>💎</Text><Text style={s.tileTitle}>البوتيك</Text><Text style={s.tileSub}>اكتشفي اختيارات الدار</Text></Pressable>
      <Pressable onPress={()=>go("/(tabs)/account")} style={[s.tile,{backgroundColor:mint}]}><Text style={s.emoji}>🎁</Text><Text style={s.tileTitle}>نادي المكافآت</Text><Text style={s.tileSub}>امتيازات الزبونات</Text></Pressable>
      <Pressable onPress={()=>go("/(tabs)/journal")} style={[s.tile,{backgroundColor:"#F1EAF8"}]}><Text style={s.emoji}>📖</Text><Text style={s.tileTitle}>يومياتها</Text><Text style={s.tileSub}>مساحة صغيرة لكِ وحدكِ</Text></Pressable>\n      <Pressable onPress={()=>go("/(tabs)/challenges")} style={[s.tile,{backgroundColor:"#E9F2EA"}]}><Text style={s.emoji}>🦋</Text><Text style={s.tileTitle}>تحدّياتنا</Text><Text style={s.tileSub}>خطوات ممتعة ومتجددة</Text></Pressable>
    </View>
    <View style={s.quote}><Text style={s.quoteMark}>❀</Text><Text style={s.quoteText}>العناية بنفسكِ ليست رفاهية، بل طريقة لطيفة لتقولي لنفسكِ: أنا أستحق.</Text></View>
    <Text style={s.footer}>A WORLD MADE TO CELEBRATE YOU</Text>
  </ScrollView>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:"#FFF9F7"},content:{paddingBottom:32},header:{alignItems:"center",paddingTop:26,paddingBottom:20},crown:{fontSize:22,color:"#B78A9C"},brand:{fontSize:25,color:"#713B55",letterSpacing:2,fontWeight:"600"},sub:{fontSize:9,color:"#B28A9C",letterSpacing:2,marginTop:5},welcome:{marginHorizontal:17,padding:21,borderRadius:24,backgroundColor:"#FCEAF0",alignItems:"center",borderWidth:1,borderColor:"#F2D5E0"},hello:{fontSize:21,color:ink,fontWeight:"600"},intro:{fontSize:13,lineHeight:23,color:"#755C68",textAlign:"center",marginTop:10},sparkle:{fontSize:18,color:"#B78A9C",marginTop:12},daily:{marginHorizontal:17,marginTop:15,padding:17,borderRadius:20,backgroundColor:"#FFF0D9",alignItems:"center",borderWidth:1,borderColor:"#EEDDBF"},dailyKicker:{fontSize:11,color:"#A27B51",fontWeight:"700"},dailyText:{fontSize:15,lineHeight:24,color:ink,textAlign:"center",marginTop:10},dailyFoot:{fontSize:10,color:"#A17F90",marginTop:8},section:{fontSize:19,color:ink,fontWeight:"600",marginHorizontal:20,marginTop:25,marginBottom:13},grid:{flexDirection:"row",flexWrap:"wrap",paddingHorizontal:12,gap:10},tile:{width:"48%",minHeight:145,borderRadius:20,padding:15,justifyContent:"center",alignItems:"center"},emoji:{fontSize:30,marginBottom:9},tileTitle:{fontSize:15,color:ink,fontWeight:"600"},tileSub:{fontSize:11,color:"#806B76",marginTop:6,textAlign:"center"},quote:{margin:17,marginTop:22,padding:19,borderRadius:20,backgroundColor:"#F1EAF8",alignItems:"center"},quoteMark:{fontSize:22,color:"#A78BB8"},quoteText:{fontSize:13,lineHeight:23,color:"#66536F",textAlign:"center",marginTop:7},footer:{textAlign:"center",fontSize:9,letterSpacing:2,color:"#B99AA8",marginTop:8}});