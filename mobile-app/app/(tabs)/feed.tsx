import { useCallback, useState } from "react";
import { ActivityIndicator, Image, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { supabase } from "../../src/lib/supabase";
import type { EditorialPost } from "../../src/types/database";

function VideoPost({ url }: { url: string }) {
  const player = useVideoPlayer(url, p => { p.loop = false; });
  return <VideoView player={player} style={s.media} nativeControls contentFit="contain" />;
}

export default function MagazineScreen() {
  const [items, setItems] = useState<EditorialPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (pull = false) => {
    if (pull) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      const now = new Date().toISOString();
      const { data, error: queryError } = await supabase
        .from("editorial_posts")
        .select("*")
        .or(`status.eq.published,and(status.eq.scheduled,publish_at.lte.${now})`)
        .order("publish_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });
      if (queryError) throw queryError;
      setItems((data ?? []) as EditorialPost[]);
    } catch {
      setError("تعذر تحميل المجلة. تحققي من الإنترنت ثم اسحبي الصفحة إلى الأسفل لإعادة المحاولة.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    void load();
  }, [load]));

  return (
    <ScrollView
      style={s.page}
      contentContainerStyle={s.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void load(true)} tintColor="#713B55" />}
    >
      <Text style={s.kicker}>THE VELVORIA JOURNAL</Text>
      <Text style={s.title}>مجلة عالمكِ ♡</Text>
      <Text style={s.lead}>صور، فيديوهات، أفكار ولمسات صغيرة نختارها لكِ بمحبة.</Text>
      {loading ? <ActivityIndicator color="#713B55" style={{ marginTop: 40 }} /> :
        error ? <Text style={s.empty}>{error}</Text> :
        items.length === 0 ? <Text style={s.empty}>حضّري قلبكِ… أولى الحكايات الجميلة قادمة قريبًا. 🎀</Text> :
        items.map(p => (
          <View key={p.id} style={s.card}>
            {p.media_type === "image" ? <Image source={{ uri: p.media_url }} style={s.media} /> : <VideoPost url={p.media_url} />}
            {!!p.title && <Text style={s.postTitle}>{p.title}</Text>}
            {!!p.caption && <Text style={s.caption}>{p.caption}</Text>}
          </View>
        ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#FFF9F7" },
  content: { padding: 18, paddingTop: 30, paddingBottom: 40 },
  kicker: { fontSize: 9, letterSpacing: 2, color: "#B78A9C", textAlign: "center" },
  title: { fontSize: 25, color: "#713B55", fontWeight: "700", textAlign: "center", marginTop: 9 },
  lead: { fontSize: 12, lineHeight: 21, color: "#806B76", textAlign: "center", marginTop: 8, marginBottom: 18 },
  empty: { fontSize: 13, color: "#806B76", textAlign: "center", lineHeight: 24, marginTop: 45, padding: 20 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 23, padding: 11, marginBottom: 17, borderWidth: 1, borderColor: "#F0E1E7", shadowColor: "#6C4055", shadowOpacity: 0.045, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 1 },
  media: { width: "100%", height: 230, borderRadius: 15, backgroundColor: "#F1EAF8" },
  postTitle: { fontSize: 16, color: "#563344", fontWeight: "700", marginTop: 12, textAlign: "right" },
  caption: { fontSize: 12, lineHeight: 22, color: "#806B76", marginTop: 7, textAlign: "right" },
});