import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { supabase } from "../src/lib/supabase";
import { useRouter } from "expo-router";

type Mode="prompt"|"article"|"challenge";
export default function AdminScreen(){
 const router=useRouter();
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [userId,setUserId]=useState<string|null>(null);
 const [checking,setChecking]=useState(true);const [busy,setBusy]=useState(false);const [mode,setMode]=useState<Mode>("prompt");
 const [title,setTitle]=useState("");const [excerpt,setExcerpt]=useState("");const [body,setBody]=useState("");const [duration,setDuration]=useState("7");
 const [category,setCategory]=useState("skin");const [prompt,setPrompt]=useState("");
 const verify=async()=>{setChecking(true);const {data:{user}}=await supabase.auth.getUser();if(user){const {data}=await supabase.from("admin_profiles").select("user_id").eq("user_id",user.id).maybeSingle();setUserId(data?.user_id??null)}else setUserId(null);setChecking(false)};
 useEffect(()=>{verify()},[]);
 const login=async()=>{setBusy(true);const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});if(error)Alert.alert("تعذّر الدخول","تحققي من البريد وكلمة المرور.");else await verify();setBusy(false)};
 const logout=async()=>{await supabase.auth.signOut();setUserId(null)};
 const publish=async()=>{if(!userId)return;setBusy(true);let error:any=null;
  if(mode==="prompt"){if(!prompt.trim()){Alert.alert("أكملي السؤال","اكتبي سؤال اليوم أولًا.");setBusy(false);return}({error}=await supabase.from("daily_prompts").insert({prompt_ar:prompt.trim(),prompt_fr:"",prompt_en:"",prompt_date:new Date().toISOString().slice(0,10),is_active:true}));}
  if(mode==="article"){if(!title.trim()||!body.trim()){Alert.alert("بيانات ناقصة","اكتبي العنوان والمحتوى.");setBusy(false);return}const slug="article-"+Date.now();({error}=await supabase.from("beauty_articles").insert({slug,title_ar:title.trim(),title_fr:"",title_en:"",excerpt_ar:excerpt.trim(),excerpt_fr:"",excerpt_en:"",body_ar:body.trim(),body_fr:"",body_en:"",category,is_published:true,sort_order:0,published_at:new Date().toISOString()}));}
  if(mode==="challenge"){if(!title.trim()||!body.trim()){Alert.alert("بيانات ناقصة","اكتبي عنوان التحدي ووصفه.");setBusy(false);return}const slug="challenge-"+Date.now();({error}=await supabase.from("challenges").insert({slug,title_ar:title.trim(),title_fr:"",title_en:"",description_ar:body.trim(),description_fr:"",description_en:"",duration_days:Math.max(1,Math.min(30,Number(duration)||7)),is_published:true,sort_order:0}));}
  setBusy(false);if(error){Alert.alert("لم يتم النشر","تأكدي من صلاحيات حساب الإدارة واتصال الإنترنت.");return}Alert.alert("تم النشر بنجاح ♡","أصبح المحتوى متاحًا داخل التطبيق.");setTitle("");setExcerpt("");setBody("");setPrompt("");
 };
 if(checking)return <View style={s.center}><ActivityIndicator color="#A87991"/></View>;
 if(!userId)return <View style={s.page}><Text style={s.kicker}>MISS VELVORIA</Text><Text style={s.heading}>دخول الإدارة</Text><Text style={s.help}>هذه المساحة محمية. يلزم حساب مسجل في Supabase ومضاف إلى قائمة admin_profiles.</Text><TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="البريد الإلكتروني" style={s.input}/><TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="كلمة المرور" style={s.input}/><Pressable style={s.primary} onPress={login} disabled={busy}><Text style={s.primaryText}>{busy?"جارٍ الدخول…":"دخول آمن"}</Text></Pressable></View>;
 return <ScrollView style={s.page} contentContainerStyle={s.content}><Text style={s.kicker}>PRIVATE CONTENT STUDIO</Text><Text style={s.heading}>استوديو المحتوى</Text><Text style={s.help}>أي محتوى تنشرينه هنا يظهر داخل التطبيق بعد نجاح الحفظ في قاعدة البيانات.</Text>
  <Pressable style={[s.primary,{backgroundColor:"#E9F2EA",marginBottom:14}]} onPress={()=>router.push("/media-studio" as never)}><Text style={[s.primaryText,{color:"#4E7059"}]}>🎞️ فتح استوديو الصور والفيديوهات والجدولة</Text></Pressable>
  <View style={s.tabs}>{([["prompt","سؤال اليوم"],["article","مقال جمال"],["challenge","تحدٍ جديد"]] as [Mode,string][]).map(([key,label])=><Pressable key={key} onPress={()=>setMode(key)} style={[s.tab,mode===key&&s.tabActive]}><Text style={s.tabText}>{label}</Text></Pressable>)}</View>
  {mode==="prompt"? <><Text style={s.label}>سؤال اليوم بالعربية</Text><TextInput value={prompt} onChangeText={setPrompt} multiline placeholder="مثال: ما الشيء الذي أسعدكِ اليوم؟" style={[s.input,s.multiline]}/></>:<>
   <Text style={s.label}>{mode==="article"?"عنوان المقال":"عنوان التحدي"}</Text><TextInput value={title} onChangeText={setTitle} placeholder="اكتبي عنوانًا واضحًا" style={s.input}/>
   {mode==="article"&&<><Text style={s.label}>ملخص قصير</Text><TextInput value={excerpt} onChangeText={setExcerpt} placeholder="ملخص يظهر في قائمة المقالات" style={s.input}/><Text style={s.label}>التصنيف</Text><View style={s.tabs}>{["skin","hair","body","ingredients","habits"].map(c=><Pressable key={c} onPress={()=>setCategory(c)} style={[s.tab,category===c&&s.tabActive]}><Text style={s.tabText}>{c}</Text></Pressable>)}</View></>}
   {mode==="challenge"&&<><Text style={s.label}>المدة بالأيام</Text><TextInput value={duration} onChangeText={setDuration} keyboardType="number-pad" style={s.input}/></>}
   <Text style={s.label}>{mode==="article"?"محتوى المقال":"وصف التحدي"}</Text><TextInput value={body} onChangeText={setBody} multiline placeholder="اكتبي المحتوى بالتفصيل…" style={[s.input,s.multiline]}/>
  </>}
  <Pressable style={s.primary} onPress={publish} disabled={busy}><Text style={s.primaryText}>{busy?"جارٍ النشر…":"انشري داخل التطبيق"}</Text></Pressable>
  <Pressable style={s.logout} onPress={logout}><Text style={s.logoutText}>تسجيل الخروج من الإدارة</Text></Pressable>
  <Text style={s.foot}>المقالات والأسئلة والتحديات محفوظة في Supabase. هذه النسخة تنشر بالعربية؛ الترجمة الفرنسية والإنجليزية تُضاف لاحقًا.</Text>
 </ScrollView>
}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#FFF9F7",padding:22},content:{paddingTop:48,paddingBottom:35},center:{flex:1,alignItems:"center",justifyContent:"center",backgroundColor:"#FFF9F7"},kicker:{fontSize:9,letterSpacing:2,color:"#B78A9C",textAlign:"center",marginTop:25},heading:{fontSize:24,color:"#713B55",fontWeight:"700",textAlign:"center",marginTop:10,marginBottom:12},help:{fontSize:12,lineHeight:21,color:"#806B76",textAlign:"center",marginBottom:20},input:{backgroundColor:"#FCEAF0",borderRadius:13,padding:14,color:"#563344",fontSize:14,marginBottom:13},multiline:{minHeight:130,textAlignVertical:"top"},primary:{backgroundColor:"#713B55",borderRadius:15,padding:15,alignItems:"center",marginTop:8},primaryText:{color:"#FFF9F7",fontSize:14,fontWeight:"700"},tabs:{flexDirection:"row",flexWrap:"wrap",gap:7,marginBottom:17},tab:{backgroundColor:"#F1EAF8",paddingVertical:10,paddingHorizontal:12,borderRadius:12},tabActive:{backgroundColor:"#E9D4E0",borderWidth:1,borderColor:"#B78A9C"},tabText:{fontSize:11,color:"#563344"},label:{fontSize:13,color:"#563344",fontWeight:"700",marginBottom:7},logout:{alignItems:"center",padding:15},logoutText:{fontSize:12,color:"#9A7185"},foot:{fontSize:10,lineHeight:18,color:"#A17F90",textAlign:"center",marginTop:10}});
