import { useState } from "react";
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const prayers = ["الفجر", "الظهر", "العصر", "المغرب", "العشاء"];
const dhikr = ["سبحان الله", "الحمد لله", "الله أكبر", "أستغفر الله"];
const OFFICIAL_MUSHAF = "https://mushaf.marw.dz/panel/landing";
const OFFICIAL_MAQRAA = "https://maqraa.dz/";

async function openOfficialPage(url: string) {
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert("تعذّر فتح الرابط", "تحققي من اتصال الإنترنت وحاولي مرة أخرى.");
  }
}

export default function SoulScreen() {
  const [done, setDone] = useState<string[]>([]);
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState(dhikr[0]);
  const [pages, setPages] = useState(0);
  const togglePrayer = (prayer: string) =>
    setDone((current) => current.includes(prayer)
      ? current.filter((item) => item !== prayer)
      : [...current, prayer]);

  return (
    <ScrollView style={s.page} contentContainerStyle={s.content}>
      <Text style={s.kicker}>A PEACEFUL CORNER FOR YOUR SOUL</Text>
      <Text style={s.title}>سكينة قلبكِ 🌙</Text>
      <Text style={s.lead}>مساحة هادئة للقرآن والذكر ومتابعة عباداتكِ، بلا ضغط ولا مقارنة.</Text>

      <View style={s.hero}>
        <Text style={s.heroIcon}>☾</Text>
        <Text style={s.heroTitle}>قلبكِ يجد سكينته بالقرب من الله</Text>
        <Text style={s.heroText}>ابدئي بما تيسّر لكِ، واجعلي هذه المساحة عونًا على الاستمرار.</Text>
      </View>

      <Text style={s.section}>القرآن الكريم 📖</Text>
      <View style={s.quranCard}>
        <View style={s.quranIcon}><Text style={{ fontSize: 30 }}>📖</Text></View>
        <Text style={s.quranTitle}>مصحف الجزائر الإلكتروني</Text>
        <Text style={s.quranText}>افتحي المصحف الرقمي الرسمي المعتمد من وزارة الشؤون الدينية والأوقاف الجزائرية. يوفّر المصاحف برواية ورش عن نافع من طريق الأزرق، مع البحث والتفسير والتلاوات بحسب ما توفره المنصة.</Text>
        <Pressable accessibilityRole="button" onPress={() => openOfficialPage(OFFICIAL_MUSHAF)} style={s.primaryButton}>
          <Text style={s.primaryButtonText}>فتح المصحف الرسمي ↗</Text>
        </Pressable>
        <Text style={s.sourceNote}>المصدر: منصة مصحف الجزائر التابعة لوزارة الشؤون الدينية والأوقاف.</Text>
      </View>

      <View style={s.quranCard}>
        <Text style={s.quranTitle}>تعلّم القرآن مع أهل الاختصاص</Text>
        <Text style={s.quranText}>لمن ترغب في تعلّم التلاوة والحفظ والتجويد، هذا رابط المقرأة الجزائرية الإلكترونية. تحققي من شروط التسجيل والمواعيد داخل المنصة الرسمية.</Text>
        <Pressable accessibilityRole="button" onPress={() => openOfficialPage(OFFICIAL_MAQRAA)} style={s.secondaryButton}>
          <Text style={s.secondaryButtonText}>زيارة المقرأة الجزائرية ↗</Text>
        </Pressable>
      </View>

      <View style={s.notice}>
        <Text style={s.noticeTitle}>أمانة النص القرآني</Text>
        <Text style={s.noticeText}>لا نعرض في هذه النسخة آيات منقولة يدويًا أو نصوصًا غير مدققة. قراءة القرآن تتم عبر المصحف الرسمي المرتبط أعلاه، حتى لا نقع في خطأ كتابة أو تشكيل أو نسبة رواية.</Text>
      </View>

      <Text style={s.section}>صلواتي اليوم</Text>
      <View style={s.card}>
        <Text style={s.hint}>هذه قائمة تذكير شخصية فقط؛ لا تعرض مواقيت الصلاة ولا تثبت أداء الصلاة.</Text>
        {prayers.map((prayer) => (
          <Pressable key={prayer} accessibilityRole="checkbox" accessibilityState={{ checked: done.includes(prayer) }} onPress={() => togglePrayer(prayer)} style={s.prayer}>
            <View style={[s.check, done.includes(prayer) && s.checked]}><Text style={s.checkText}>{done.includes(prayer) ? "✓" : ""}</Text></View>
            <Text style={s.prayerName}>{prayer}</Text>
            <Text style={s.prayerStatus}>{done.includes(prayer) ? "تم التأشير" : "تأشير يدوي"}</Text>
          </Pressable>
        ))}
        <Text style={s.progress}>{done.length} من 5 تم التأشير عليها</Text>
      </View>

      <Text style={s.section}>ذكرٌ تختارينه</Text>
      <View style={s.counterCard}>
        <Text style={s.hint}>عداد شخصي اختياري، دون تحديد عدد لازم أو نسبة فضل غير موثقة.</Text>
        <View style={s.chips}>{dhikr.map((item) => (
          <Pressable key={item} onPress={() => { setSelected(item); setCount(0); }} style={[s.chip, selected === item && s.chipActive]}>
            <Text style={[s.chipText, selected === item && s.chipTextActive]}>{item}</Text>
          </Pressable>
        ))}</View>
        <Text style={s.selected}>{selected}</Text>
        <Text style={s.number}>{count}</Text>
        <Pressable onPress={() => setCount((value) => value + 1)} style={s.countButton}><Text style={s.countButtonText}>♡ تسجيل تسبيحة</Text></Pressable>
        <Pressable onPress={() => Alert.alert("إعادة العداد", "هل تريدين تصفير العداد؟", [
          { text: "إلغاء", style: "cancel" },
          { text: "تصفير", style: "destructive", onPress: () => setCount(0) },
        ])}><Text style={s.reset}>إعادة العداد</Text></Pressable>
      </View>

      <Text style={s.section}>وردي من القرآن</Text>
      <View style={s.card}>
        <Text style={s.quranTitle}>متابعة قراءتكِ</Text>
        <Text style={s.hint}>سجّلي عدد الصفحات التي قرأتِها بنفسكِ. هذا سجل شخصي وليس قياسًا للأجر أو قبول العمل.</Text>
        <View style={s.pageRow}>
          <Pressable accessibilityLabel="إنقاص صفحة" style={s.pageButton} onPress={() => setPages((value) => Math.max(0, value - 1))}><Text style={s.pageButtonText}>−</Text></Pressable>
          <Text style={s.pageCount}>{pages} صفحة</Text>
          <Pressable accessibilityLabel="إضافة صفحة" style={s.pageButton} onPress={() => setPages((value) => value + 1)}><Text style={s.pageButtonText}>＋</Text></Pressable>
        </View>
      </View>

      <View style={s.footerCard}>
        <Text style={s.footerTitle}>تذكير بمحبة ♡</Text>
        <Text style={s.footerText}>لا تجعلي العبادة سباقًا مع أحد. اجعلي نيتكِ لله، واسألي أهل العلم فيما يحتاج إلى فتوى أو حكم شرعي.</Text>
      </View>
      <Text style={s.disclaimer}>ملاحظة تقنية: التأشيرات والعدادات في هذه النسخة مؤقتة وتُعاد عند إعادة فتح الصفحة. لم نفعّل مواقيت أو تنبيهات دينية قبل اعتماد مصدر وطريقة حساب موثوقين.</Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#FFF9F7" },
  content: { padding: 19, paddingTop: 48, paddingBottom: 40 },
  kicker: { fontSize: 9, letterSpacing: 1.4, color: "#A98C9B", textAlign: "center" },
  title: { fontSize: 26, color: "#4F6656", fontWeight: "700", textAlign: "center", marginTop: 10 },
  lead: { fontSize: 13, lineHeight: 23, color: "#718174", textAlign: "center", marginTop: 10, marginBottom: 19 },
  hero: { backgroundColor: "#E9F2EA", borderRadius: 24, padding: 21, alignItems: "center", borderWidth: 1, borderColor: "#D8E8DA" },
  heroIcon: { fontSize: 34, color: "#718C76" },
  heroTitle: { fontSize: 18, color: "#4E7059", fontWeight: "700", marginTop: 8, textAlign: "center" },
  heroText: { fontSize: 12, lineHeight: 21, color: "#718174", textAlign: "center", marginTop: 7 },
  section: { fontSize: 18, color: "#563344", fontWeight: "700", marginTop: 23, marginBottom: 11 },
  quranCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 17, borderWidth: 1, borderColor: "#E7E0E8", marginBottom: 11 },
  quranIcon: { width: 54, height: 54, borderRadius: 18, backgroundColor: "#E9F2EA", alignItems: "center", justifyContent: "center", marginBottom: 11 },
  quranTitle: { fontSize: 16, color: "#4F6656", fontWeight: "700" },
  quranText: { fontSize: 12, lineHeight: 21, color: "#786D73", marginTop: 8 },
  primaryButton: { backgroundColor: "#55765E", paddingVertical: 14, borderRadius: 15, alignItems: "center", marginTop: 15 },
  primaryButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "700" },
  secondaryButton: { backgroundColor: "#F1EAF8", paddingVertical: 13, borderRadius: 15, alignItems: "center", marginTop: 14 },
  secondaryButtonText: { color: "#654F76", fontSize: 13, fontWeight: "700" },
  sourceNote: { fontSize: 10, lineHeight: 17, color: "#8C9A8D", marginTop: 10 },
  notice: { backgroundColor: "#FFF0D9", borderRadius: 18, padding: 16, marginTop: 3 },
  noticeTitle: { fontSize: 14, color: "#8A704F", fontWeight: "700" },
  noticeText: { fontSize: 11, lineHeight: 20, color: "#806F5B", marginTop: 6 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 16, borderWidth: 1, borderColor: "#EFE5E9" },
  hint: { fontSize: 11, lineHeight: 19, color: "#8D7C85" },
  prayer: { flexDirection: "row", alignItems: "center", paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "#F4EDF0", gap: 11 },
  check: { width: 24, height: 24, borderRadius: 8, borderWidth: 1.5, borderColor: "#B6CBB9", alignItems: "center", justifyContent: "center" },
  checked: { backgroundColor: "#7D9A82", borderColor: "#7D9A82" },
  checkText: { color: "#FFFFFF", fontWeight: "700" },
  prayerName: { fontSize: 14, color: "#4F6656", fontWeight: "600", flex: 1 },
  prayerStatus: { fontSize: 10, color: "#9AAB9D" },
  progress: { fontSize: 11, color: "#718C76", textAlign: "center", marginTop: 13 },
  counterCard: { backgroundColor: "#F1EAF8", borderRadius: 22, padding: 17, alignItems: "center" },
  chips: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 7, marginTop: 10 },
  chip: { backgroundColor: "#FFFFFF", paddingHorizontal: 10, paddingVertical: 8, borderRadius: 14 },
  chipActive: { backgroundColor: "#725A83" },
  chipText: { fontSize: 11, color: "#6C5B76" },
  chipTextActive: { color: "#FFFFFF" },
  selected: { fontSize: 16, color: "#5D476B", fontWeight: "700", marginTop: 17 },
  number: { fontSize: 43, color: "#5D476B", fontWeight: "700", marginVertical: 8 },
  countButton: { backgroundColor: "#725A83", paddingHorizontal: 28, paddingVertical: 13, borderRadius: 18 },
  countButtonText: { fontSize: 13, color: "#FFFFFF", fontWeight: "700" },
  reset: { fontSize: 10, color: "#9277A2", marginTop: 12 },
  pageRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 24, marginTop: 16 },
  pageButton: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#E9F2EA", alignItems: "center", justifyContent: "center" },
  pageButtonText: { fontSize: 22, color: "#4E7059" },
  pageCount: { fontSize: 16, color: "#4E7059", fontWeight: "700", minWidth: 90, textAlign: "center" },
  footerCard: { backgroundColor: "#FFF0D9", borderRadius: 20, padding: 18, marginTop: 20 },
  footerTitle: { fontSize: 15, color: "#8A704F", fontWeight: "700" },
  footerText: { fontSize: 12, lineHeight: 22, color: "#8D795F", marginTop: 7 },
  disclaimer: { fontSize: 10, lineHeight: 18, color: "#A18F98", textAlign: "center", marginTop: 15 },
});
