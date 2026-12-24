import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { supabase } from "../../src/lib/supabase";

export default function AccountScreen(){
 const [userId,setUserId]=useState<string|null>(null);const [email,setEmail]=useState("");const [password,setPassword]=useState("");
 const [name,setName]=useState("");const [phone,setPhone]=useState("");const [points,setPoints]=useState<number|null>(null);
 const [loading,setLoading]=useState(true);const [busy,setBusy]=useState(false);
 const refresh=async()=>{const {data:{user}}=await supabase.auth.getUser();setUserId(user?.id??null);if(user){const [{data:profile},{data:balance}]=await Promise.all([supabase.from("customer_profiles").select("*").eq("user_id",user.id).maybeSingle(),supabase.rpc("get_my_loyalty_points")]);if(profile){setName(profile.display_name);setPhone(profile.phone)}setPoints(balance??0)}else setPoints(null);setLoading(false)};
 useEffect(()=>{refresh();const {data:{subscription}}=supabase.auth.onAuthStateChange(()=>{setTimeout(()=>refresh(),0)});return()=>subscription.unsubscribe()},[]);
 const submit=async(mode:"login"|"signup")=>{if(!email.trim()||password.length<8){Alert.alert("تحققي من البيانات","أدخلي بريدًا إلكترونيًا وكلمة مرور من 8 أحرف على الأقل.");return}if(mode==="signup"&&(!name.trim()||!phone.trim())){Alert.alert("بيانات ناقصة","أدخلي اسمكِ ورقم هاتفكِ.");return}setBusy(true);
  const result=mode==="login"?await supabase.auth.signInWithPassword({email:email.trim(),password}):await supabase.auth.signUp({email:email.trim(),password,options:{data:{display_name:name.trim()}}});
  if(result.error){Alert.alert("تعذّر إتمام العملية",result.error.message);setBusy(false);return}
  const user=result.data.user;
  if(mode==="signup"&&!result.data.session){Alert.alert("بقي تأكيد البريد","تحققي من بريدكِ الإلكتروني ثم سجّلي الدخول. بعد الدخول أكملي بيانات الحساب.");setBusy(false);return}
  if(user){const {error}=await supabase.from("customer_profiles").upsert({user_id:user.id,display_name:name.trim()||String(user.user_metadata?.display_name??""),phone:phone.trim()},{onConflict:"user_id"});if(error)Alert.alert("الحساب جاهز، لكن الملف الشخصي لم يُحفظ",error.message)}
  await refresh();setBusy(false);
 };
 const saveProfile=async()=>{if(!userId)return;setBusy(true);const {error}=await supabase.from("customer_profiles").upsert({user_id:userId,display_name:name.trim(),phone:phone.trim()},{onConflict:"user_id"});setBusy(false);Alert.alert(error?"تعذّر الحفظ":"تم الحفظ",error?error.message:"تم تحديث بياناتكِ.");};
 const logout=async()=>{await supabase.auth.signOut();setUserId(null);setPoints(null)};
 if(loading)return <View style={s.center}><ActivityIndicator color="#A87991"/></View>;
 return <ScrollView style={s.screen} contentContainerStyle={s.content}>
  <Text style={s.crown}>✧ ♛ ✧</Text><Text style={s.title}>مساحتكِ الخاصة</Text>
  {!userId?<><Text style={s.description}>أنشئي حسابكِ لتحتفظي ببياناتكِ ومشاركاتكِ في عالم MISS VELVORIA.</Text>
   <View style={s.form}><Text style={s.formTitle}>إنشاء حساب جديد</Text><TextInput value={name} onChangeText={setName} placeholder="اسمكِ" style={s.input}/><TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="رقم الهاتف" style={s.input}/><TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="البريد الإلكتروني" style={s.input}/><TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="كلمة المرور (8 أحرف على الأقل)" style={s.input}/><Pressable style={s.primary} disabled={busy} onPress={()=>submit("signup")}><Text style={s.primaryText}>{busy?"لحظة من فضلكِ…":"إنشاء حساب"}</Text></Pressable>
    <View style={s.separator}/><Text style={s.formTitle}>لديكِ حساب بالفعل؟</Text><Pressable style={s.secondary} disabled={busy} onPress={()=>submit("login")}><Text style={s.secondaryText}>تسجيل الدخول</Text></Pressable></View>
  </>:<>
   <Text style={s.description}>مرحبًا بكِ في مساحتكِ الخاصة. بيانات حسابكِ محفوظة بأمان.</Text>
   <View style={s.form}><Text style={s.formTitle}>بياناتكِ</Text><TextInput value={name} onChangeText={setName} placeholder="اسمكِ" style={s.input}/><TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="رقم الهاتف" style={s.input}/><Pressable style={s.secondary} onPress={saveProfile} disabled={busy}><Text style={s.secondaryText}>{busy?"جارٍ الحفظ…":"حفظ البيانات"}</Text></Pressable></View>
   <View style={s.reward}><Text style={s.rewardIcon}>🎁</Text><Text style={s.rewardTitle}>VELVET REWARDS</Text><Text style={s.points}>{points===null?"—":points} نقطة</Text><Text style={s.rewardText}>رصيدكِ الحقيقي من النقاط يظهر هنا. تُضاف النقاط فقط بعد ربط طلبية مستلمة بحسابكِ والتحقق منها.</Text><Text style={s.rewardFoot}>لا توجد نقاط تجريبية أو مكافآت وهمية.</Text></View>
   <Pressable style={s.logout} onPress={logout}><Text style={s.logoutText}>تسجيل الخروج</Text></Pressable>
  </>}
  <View style={s.club}><Text style={s.clubTitle}>Her Club ♡</Text><Text style={s.clubText}>مساحة نسائية للأفكار والتجارب والتحديات اللطيفة — نطوّرها تدريجيًا.</Text></View>
  <Text style={s.note}>لا تشاركي كلمة مروركِ مع أي شخص.</Text>
 </ScrollView>;
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:"#FFF9F7"},content:{alignItems:"center",padding:22,paddingTop:48,paddingBottom:35},center:{flex:1,alignItems:"center",justifyContent:"center",backgroundColor:"#FFF9F7"},crown:{color:"#B78A9C",fontSize:34,marginBottom:10},title:{color:"#713B55",fontSize:23,fontWeight:"600",textAlign:"center"},description:{color:"#806B76",fontSize:13,lineHeight:23,textAlign:"center",marginTop:12,marginBottom:18},form:{width:"100%",backgroundColor:"#FCEAF0",borderRadius:22,padding:17,marginTop:6},formTitle:{color:"#713B55",fontSize:15,fontWeight:"700",marginBottom:12},input:{backgroundColor:"#FFF9F7",borderRadius:12,padding:13,color:"#563344",fontSize:13,marginBottom:10},primary:{backgroundColor:"#713B55",padding:14,borderRadius:13,alignItems:"center"},primaryText:{color:"#FFF9F7",fontSize:13,fontWeight:"700"},secondary:{backgroundColor:"#EDE5F6",padding:13,borderRadius:13,alignItems:"center"},secondaryText:{color:"#5D476B",fontSize:13,fontWeight:"700"},separator:{height:1,backgroundColor:"#E8D5DE",marginVertical:17},reward:{width:"100%",backgroundColor:"#FCEAF0",borderRadius:22,padding:19,alignItems:"center",marginTop:17},rewardIcon:{fontSize:30},rewardTitle:{color:"#713B55",fontSize:14,letterSpacing:1.5,fontWeight:"700",marginTop:7},points:{fontSize:25,color:"#713B55",fontWeight:"700",marginTop:9},rewardText:{color:"#755C68",fontSize:12,lineHeight:21,textAlign:"center",marginTop:9},rewardFoot:{color:"#A17F90",fontSize:10,marginTop:10},club:{width:"100%",backgroundColor:"#EDE5F6",borderRadius:20,padding:18,marginTop:13},clubTitle:{color:"#5D476B",fontSize:16,fontWeight:"600"},clubText:{color:"#74637F",fontSize:12,lineHeight:21,marginTop:7},logout:{padding:15,marginTop:6},logoutText:{fontSize:12,color:"#9A7185"},note:{color:"#B28A9C",fontSize:11,marginTop:14}});
