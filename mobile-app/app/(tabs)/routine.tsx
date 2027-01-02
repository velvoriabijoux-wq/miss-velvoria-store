import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Pressable } from "react-native";
import { getActiveRoutines, getRoutineSteps } from "../../src/features/content/api";
import type { Routine, RoutineStep } from "../../src/types/database";

export default function RoutineScreen() {
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [selected, setSelected] = useState<Routine | null>(null);
  const [steps, setSteps] = useState<RoutineStep[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [stepsLoading, setStepsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    getActiveRoutines()
      .then((items) => {
        if (!alive) return;
        setRoutines(items);
        if (items.length) setSelected(items[0]);
      })
      .catch(() => alive && setError("تعذّر تحميل الروتين الآن. تحققي من اتصال الإنترنت وحاولي مجددًا."))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!selected) { setSteps([]); return; }
    let alive = true;
    setStepsLoading(true);
    setDone([]);
    getRoutineSteps(selected.id)
      .then((items) => alive && setSteps(items))
      .catch(() => alive && setError("تعذّر تحميل خطوات هذه الخطة. حاولي تحديث الصفحة."))
      .finally(() => alive && setStepsLoading(false));
    return () => { alive = false; };
  }, [selected?.id]);

  const completed = useMemo(() => steps.filter((step) => done.includes(step.id)).length, [steps, done]);
  const toggle = (id: string) => setDone((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Text style={s.kicker}>A GENTLE RESET</Text>
    <Text style={s.title}>روتينكِ… على مهل 🎀</Text>
    <View style={s.hero}>
      <Text style={s.heroTitle}>مساحة صغيرة للاهتمام بنفسكِ</Text>
      <Text style={s.heroText}>اختاري خطة، تابعي خطواتها، واحتفلي بتقدمكِ مهما كان بسيطًا.</Text>
    </View>
    {loading ? <View style={s.state}><ActivityIndicator color="#A87991" /><Text style={s.stateText}>نحمّل خططكِ…</Text></View> :
      error ? <View style={s.state}><Text style={s.stateText}>{error}</Text><Pressable onPress={() => { setError(""); setLoading(true); getActiveRoutines().then(setRoutines).catch(() => setError("تعذّر التحميل. حاولي مجددًا.")).finally(() => setLoading(false)); }}><Text style={s.retry}>إعادة المحاولة</Text></Pressable></View> :
      routines.length === 0 ? <View style={s.state}><Text style={s.emptyIcon}>🌷</Text><Text style={s.emptyTitle}>خطط جديدة في الطريق</Text><Text style={s.stateText}>لم تُنشر أي خطة بعد. عندما نضيف خطة من قاعدة البيانات ستظهر هنا تلقائيًا.</Text></View> :
      <>
        <Text style={s.section}>اختاري روتينكِ</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.planRow}>
          {routines.map((routine) => <Pressable key={routine.id} onPress={() => setSelected(routine)} style={[s.plan, selected?.id === routine.id && s.planActive]}>
            <Text style={s.planDays}>{routine.duration_days} أيام</Text>
            <Text style={s.planTitle}>{routine.title_ar}</Text>
          </Pressable>)}
        </ScrollView>
        {selected && <View style={s.description}><Text style={s.selectedTitle}>{selected.title_ar}</Text><Text style={s.desc}>{selected.description_ar}</Text></View>}
        <View style={s.progressRow}><Text style={s.section}>خطوات خطتكِ</Text><Text style={s.progress}>{completed} / {steps.length}</Text></View>
        <View style={s.track}><View style={[s.fill, { width: steps.length ? `${completed / steps.length * 100}%` : "0%" }]} /></View>
        {stepsLoading ? <View style={s.state}><ActivityIndicator color="#A87991" /><Text style={s.stateText}>نحمّل الخطوات…</Text></View> :
          steps.length === 0 ? <Text style={s.stateText}>لم تُضف خطوات لهذه الخطة بعد.</Text> :
          steps.map((step) => <Pressable key={step.id} onPress={() => toggle(step.id)} style={[s.item, done.includes(step.id) && s.itemDone]}>
            <View style={[s.number, done.includes(step.id) && s.numberDone]}><Text style={s.numberText}>{done.includes(step.id) ? "✓" : step.day_number}</Text></View>
            <View style={{ flex: 1 }}><Text style={s.itemTitle}>{step.title_ar}</Text><Text style={s.desc}>{step.instruction_ar}</Text></View>
            <Text style={s.check}>{done.includes(step.id) ? "تم" : "＋"}</Text>
          </Pressable>)}
        <Text style={s.note}>تقدّمكِ في هذه النسخة يُحفظ أثناء بقاء الصفحة مفتوحة فقط. حفظ التقدم بين الزيارات وربطه بحسابكِ يحتاج نظام عضويات ومزامنة آمنة.</Text>
      </>}
  </ScrollView>;
}

const s = StyleSheet.create({
  page:{flex:1,backgroundColor:"#FFF9F7"},content:{padding:18,paddingTop:30,paddingBottom:40},
  kicker:{fontSize:9,letterSpacing:2,color:"#B78A9C",textAlign:"center"},title:{fontSize:25,color:"#713B55",fontWeight:"600",textAlign:"center",marginTop:9,marginBottom:20},
  hero:{backgroundColor:"#F0EAF8",padding:21,borderRadius:24,borderWidth:1,borderColor:"#E7DDF0"},heroTitle:{fontSize:18,color:"#5D476B",fontWeight:"600"},heroText:{fontSize:13,lineHeight:22,color:"#74637F",marginTop:8},
  section:{fontSize:17,color:"#563344",fontWeight:"600",marginTop:22,marginBottom:11},planRow:{gap:9,paddingBottom:4},plan:{backgroundColor:"#FCEAF0",borderRadius:15,padding:14,minWidth:135,borderWidth:1,borderColor:"transparent"},planActive:{borderColor:"#B78A9C",backgroundColor:"#F6E3EB"},planDays:{fontSize:10,color:"#A17F90"},planTitle:{fontSize:14,color:"#563344",fontWeight:"600",marginTop:5},
  description:{backgroundColor:"#F1EAF8",padding:15,borderRadius:16,marginTop:14},selectedTitle:{fontSize:16,color:"#563344",fontWeight:"600"},desc:{fontSize:12,lineHeight:20,color:"#806B76",marginTop:4},progressRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:10},progress:{fontSize:11,color:"#A17F90"},
  track:{height:7,backgroundColor:"#F0E4EC",borderRadius:8,overflow:"hidden",marginBottom:14},fill:{height:7,backgroundColor:"#B78A9C",borderRadius:8},item:{flexDirection:"row",gap:12,alignItems:"center",backgroundColor:"#FCEAF0",borderRadius:19,padding:15,marginBottom:11,borderWidth:1,borderColor:"#F2DDE5"},itemDone:{backgroundColor:"#E9F2EA"},number:{width:34,height:34,borderRadius:17,backgroundColor:"#F4D4E1",alignItems:"center",justifyContent:"center"},numberDone:{backgroundColor:"#D3E8D8"},numberText:{color:"#713B55",fontWeight:"700"},itemTitle:{fontSize:14,color:"#563344",fontWeight:"600"},check:{fontSize:12,color:"#9A7185",fontWeight:"600"},
  state:{alignItems:"center",padding:26,backgroundColor:"#FCEAF0",borderRadius:18,marginTop:18},stateText:{fontSize:12,lineHeight:21,color:"#806B76",textAlign:"center",marginTop:9},emptyIcon:{fontSize:30},emptyTitle:{fontSize:16,color:"#563344",fontWeight:"600",marginTop:8},retry:{fontSize:13,color:"#713B55",fontWeight:"700",marginTop:12},note:{fontSize:11,lineHeight:19,color:"#9A8490",textAlign:"center",marginTop:12}
});