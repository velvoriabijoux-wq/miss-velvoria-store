import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, View, Pressable, Alert } from "react-native";
import * as SecureStore from "expo-secure-store";
import { getTodayPrompt } from "../../src/features/content/api";

const moods=[["🌸","هادئة"],["✨","متحمسة"],["🌷","أحتاج راحة"],["🦋","ممتنة"]];
const fallbackPrompt="ما الشيء الصغير الذي يمكن أن يجعلكِ أكثر لطفًا مع نفسكِ اليوم؟";
const entryKey = () => "velvoria-journal-" + new Date().toISOString().slice(0,10);
export default function JournalScreen(){
 const [mood,setMood]=useState("هادئة"); const [note,setNote]=useState("");
 const [prompt,setPrompt]=useState(fallbackPrompt); const [loading,setLoading]=useState(true);
 const [saving,setSaving]=useState(false); const [saved,setSaved]=useState(false);
 useEffect(()=>{let live=true;
  Promise.all([getTodayPrompt().catch(()=>null),SecureStore.getItemAsync(entryKey()).catch(()=>null)]).then(([row,entry])=>{
   if(!live)return;
   if(row?.prompt_ar)setPrompt(row.prompt_ar);
   if(entry){try{const parsed=JSON.parse(entry);setMood(parsed.mood||"هادئة");setNote(parsed.note||"");setSaved(true)}catch{}}
  }).finally(()=>{if(live)setLoading(false)});
  return()=>{live=false};
 },[]);
 const save=async()=>{setSaving(true);try{await SecureStore.setItemAsync(entryKey(),JSON.stringify({mood,note,updatedAt:new Date().toISOString()}));setSaved(true);Alert.alert("تم الحفظ ♡","يومياتكِ محفوظة على هذا الجهاز فقط.");}catch{Alert.alert("تعذّر الحفظ","تحققي من مساحة الجهاز ثم حاولي مجددًا.");}finally{setSaving(false)}};
 const clear=()=>Alert.alert("مسح يوميات اليوم؟","سيتم حذف النص والمزاج المحفوظين على هذا الجهاز.",[{text:"إلغاء",style:"cancel"},{text:"مسح",style:"destructive",onPress:async()=>{await SecureStore.deleteItemAsync(entryKey()).catch(()=>{});setNote("");setMood("هادئة");setSaved(false)}}]);
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.kicker}>HER LITTLE JOURNAL</Text><Text style={s.title}>لحظة لكِ وحدكِ ♡</Text>
  <Text style={s.lead}>ليس عليكِ أن تكوني في أفضل حالاتكِ كل يوم. يكفي أن تصغي لنفسكِ قليلًا.</Text>
  {loading?<ActivityIndicator color="#9C7187" style={{margin:12}}/>:<>
   <View style={s.card}><Text style={s.label}>كيف تشعرين اليوم؟</Text><View style={s.moods}>{moods.map(([e,t])=><Pressable key={t} onPress={()=>{setMood(t);setSaved(false)}} style={[s.mood,mood===t&&s.selected]}><Text style={s.moodEmoji}>{e}</Text><Text style={s.moodText}>{t}</Text></Pressable>)}</View></View>
   <View style={s.card}><Text style={s.label}>سؤال اليوم ✿</Text><Text style={s.question}>{prompt}</Text><TextInput value={note} onChangeText={v=>{setNote(v);setSaved(false)}} multiline placeholder="اكتبي ما يخطر بقلبكِ…" placeholderTextColor="#B69BA8" style={s.input}/><Text style={s.hint}>خصوصيتكِ مهمة: تُحفظ يومياتكِ محليًا على هذا الجهاز ولا تُرسل إلى الخادم.</Text></View>
   <Pressable disabled={saving} onPress={save} style={s.save}><Text style={s.saveText}>{saving?"جارٍ الحفظ…":saved?"تم الحفظ ✓":"احفظي لحظتكِ"}</Text></Pressable>
   {saved&&<Pressable onPress={clear} style={s.clear}><Text style={s.clearText}>مسح يوميات اليوم</Text></Pressable>}
  </>}
  <View style={s.reminder}><Text style={s.reminderTitle}>تذكّري دائمًا</Text><Text style={s.reminderText}>قيمتكِ لا تتغير بسبب يوم صعب، ولا تحتاجين إلى مقارنة رحلتكِ برحلة أي امرأة أخرى.</Text></View>
 </ScrollView>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#FFF9F7"},content:{padding:19,paddingTop:55,paddingBottom:35},kicker:{fontSize:9,letterSpacing:2,color:"#B78A9C",textAlign:"center"},title:{fontSize:25,color:"#713B55",fontWeight:"600",textAlign:"center",marginTop:9},lead:{fontSize:13,lineHeight:22,color:"#806B76",textAlign:"center",marginTop:10,marginBottom:20},card:{backgroundColor:"#FCEAF0",borderRadius:20,padding:17,marginBottom:13},label:{fontSize:16,color:"#563344",fontWeight:"600"},moods:{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:13},mood:{backgroundColor:"#FFF9F7",borderRadius:15,paddingVertical:10,paddingHorizontal:12,alignItems:"center",minWidth:"45%"},selected:{borderWidth:1.5,borderColor:"#B78A9C",backgroundColor:"#F7E2EB"},moodEmoji:{fontSize:21},moodText:{fontSize:11,color:"#755C68",marginTop:4},question:{fontSize:14,lineHeight:23,color:"#755C68",marginTop:10},input:{minHeight:125,textAlignVertical:"top",backgroundColor:"#FFF9F7",borderRadius:14,padding:13,color:"#563344",fontSize:13,marginTop:12},hint:{fontSize:10,lineHeight:18,color:"#A17F90",marginTop:8},save:{backgroundColor:"#713B55",padding:15,borderRadius:16,alignItems:"center",marginBottom:8},saveText:{fontSize:14,color:"#FFF9F7",fontWeight:"700"},clear:{alignItems:"center",padding:10},clearText:{fontSize:11,color:"#A16C7F"},reminder:{backgroundColor:"#EDE5F6",borderRadius:20,padding:18,marginTop:12},reminderTitle:{fontSize:16,color:"#5D476B",fontWeight:"600"},reminderText:{fontSize:13,lineHeight:22,color:"#74637F",marginTop:7}});
