import { StyleSheet, Text, View, ScrollView } from "react-native";
export default function AccountScreen() {
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <Text style={styles.crown}>✧ ♛ ✧</Text>
    <Text style={styles.title}>مساحتكِ الخاصة</Text>
    <Text style={styles.description}>قريبًا، ستتمكنين من إنشاء حساب ومتابعة طلبياتكِ والاحتفاظ بكل امتيازاتكِ في مكان واحد.</Text>
    <View style={styles.reward}>
      <Text style={styles.rewardIcon}>🎁</Text>
      <Text style={styles.rewardTitle}>VELVET REWARDS</Text>
      <Text style={styles.rewardText}>كل طلبية مؤكدة ومستلمة ستقرّبكِ من مفاجآت وهدايا مميزة. سنعرض نقاطكِ الحقيقية هنا بعد ربط الحساب بنظام الطلبات.</Text>
      <Text style={styles.rewardFoot}>لا توجد نقاط تجريبية أو أرصدة وهمية.</Text>
    </View>
    <View style={styles.club}>
      <Text style={styles.clubTitle}>Her Club ♡</Text>
      <Text style={styles.clubText}>مساحة نسائية للأفكار والتجارب والتحديات اللطيفة — ضمن المراحل القادمة.</Text>
    </View>
    <Text style={styles.note}>نجهّز تجربة آمنة وخاصة بكِ.</Text>
  </ScrollView>;
}
const styles = StyleSheet.create({
  screen:{flex:1,backgroundColor:"#FFF9F7"},
  content:{alignItems:"center",padding:24,paddingTop:65,paddingBottom:35},
  crown:{color:"#B78A9C",fontSize:34,marginBottom:14},
  title:{color:"#713B55",fontSize:23,fontWeight:"600",textAlign:"center"},
  description:{color:"#806B76",fontSize:13,lineHeight:23,textAlign:"center",marginTop:14},
  reward:{width:"100%",backgroundColor:"#FCEAF0",borderRadius:22,padding:19,alignItems:"center",marginTop:26},
  rewardIcon:{fontSize:31},
  rewardTitle:{color:"#713B55",fontSize:15,letterSpacing:1.5,fontWeight:"700",marginTop:8},
  rewardText:{color:"#755C68",fontSize:12,lineHeight:22,textAlign:"center",marginTop:10},
  rewardFoot:{color:"#A17F90",fontSize:10,marginTop:12},
  club:{width:"100%",backgroundColor:"#EDE5F6",borderRadius:20,padding:18,marginTop:13},
  clubTitle:{color:"#5D476B",fontSize:16,fontWeight:"600"},
  clubText:{color:"#74637F",fontSize:12,lineHeight:21,marginTop:7},
  note:{color:"#B28A9C",fontSize:12,marginTop:24}
});
