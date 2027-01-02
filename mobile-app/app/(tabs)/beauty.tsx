import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { getPublishedBeautyArticles } from "../../src/features/content/api";
import type { BeautyArticle } from "../../src/types/database";

const topics = [["🫧","العناية بالبشرة","معلومات تساعدكِ على بناء روتين بسيط وواعٍ."],["🌷","العناية بالشعر","عادات لطيفة لفهم احتياجات الشعر والعناية به."],["🧴","فهم المكونات","اقرئي ملصقات المنتجات وتعرّفي على المكونات الشائعة."],["☀️","عادات يومية","خطوات صغيرة للعناية الذاتية دون مبالغة."]];
export default function BeautyScreen(){
 const [articles,setArticles]=useState<BeautyArticle[]>([]);
 const [loading,setLoading]=useState(true);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{let live=true;getPublishedBeautyArticles().then(rows=>{if(live)setArticles(rows)}).catch(()=>{if(live)setFailed(true)}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[]);
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.kicker}>YOUR BEAUTY NOTEBOOK</Text><Text style={s.title}>جمالكِ يبدأ بالمعرفة ✿</Text>
  <Text style={s.lead}>معلومات واضحة وواقعية تساعدكِ تختارين عنايتكِ بوعي، بعيدًا عن الوعود السحرية.</Text>
  {topics.map(([e,t,d])=><View key={t} style={s.card}><Text style={s.emoji}>{e}</Text><View style={{flex:1}}><Text style={s.cardTitle}>{t}</Text><Text style={s.desc}>{d}</Text></View></View>)}
  <Text style={s.section}>من دفتر الجمال</Text>
  {loading?<ActivityIndicator color="#9C7187" style={{margin:18}}/>:failed?<Text style={s.note}>تعذّر تحميل المقالات الآن. حاولي مجددًا لاحقًا.</Text>:articles.length===0?<Text style={s.note}>نحضّر لكِ مقالات مفيدة قريبًا. ستظهر هنا المقالات التي تنشرها MISS VELVORIA.</Text>:articles.map(a=><View key={a.id} style={s.article}><Text style={s.cardTitle}>{a.title_ar}</Text>{!!a.excerpt_ar&&<Text style={s.desc}>{a.excerpt_ar}</Text>}</View>)}
  <Text style={s.note}>المحتوى للتثقيف العام، ولا يعوّض استشارة مختص عند وجود مشكلة جلدية أو صحية.</Text>
 </ScrollView>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#FFF9F7"},content:{padding:18,paddingTop:30,paddingBottom:40},kicker:{fontSize:9,letterSpacing:2,color:"#B78A9C",textAlign:"center"},title:{fontSize:25,color:"#713B55",fontWeight:"600",textAlign:"center",marginTop:9},lead:{fontSize:13,lineHeight:23,color:"#806B76",textAlign:"center",marginTop:12,marginBottom:22},card:{backgroundColor:"#FCEAF0",borderRadius:21,padding:17,marginBottom:12,flexDirection:"row",alignItems:"center",gap:13,borderWidth:1,borderColor:"#F3DCE5"},emoji:{fontSize:28},cardTitle:{fontSize:16,color:"#563344",fontWeight:"600"},desc:{fontSize:12,lineHeight:20,color:"#806B76",marginTop:5},section:{fontSize:19,color:"#563344",fontWeight:"600",marginTop:18,marginBottom:12},article:{backgroundColor:"#F0EAF8",borderRadius:20,padding:17,marginBottom:11,borderWidth:1,borderColor:"#E8DFF0"},note:{fontSize:11,lineHeight:19,color:"#9A8490",marginTop:12,textAlign:"center"}});
