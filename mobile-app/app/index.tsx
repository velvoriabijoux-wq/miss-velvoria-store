import { StyleSheet, Text, View } from "react-native";

const colors = {
  ivory: "#F5EAD8",
  bordeaux: "#4A0E18",
  gold: "#C9A86A",
  ink: "#1A1A1A",
};

export default function WelcomeScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.frame}>
        <Text style={styles.crown}>♛</Text>
        <Text style={styles.brand}>MISS</Text>
        <Text style={styles.wordmark}>VELVORIA</Text>
        <View style={styles.rule} />
        <Text style={styles.subtitle}>MAISON DE JOAILLERIE</Text>
        <Text style={styles.welcome}>قريبًا… عالم من الأناقة ينتظركِ</Text>
        <Text style={styles.caption}>L’ÉLÉGANCE EN SILENCE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.ivory,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  frame: {
    width: "100%",
    maxWidth: 420,
    minHeight: 470,
    borderWidth: 1,
    borderColor: colors.gold,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    padding: 28,
    backgroundColor: "#FBF7F0",
  },
  crown: {
    color: colors.gold,
    fontSize: 42,
    marginBottom: 16,
  },
  brand: {
    color: colors.bordeaux,
    fontSize: 18,
    letterSpacing: 9,
    fontWeight: "500",
  },
  wordmark: {
    color: colors.bordeaux,
    fontSize: 38,
    letterSpacing: 4,
    fontWeight: "600",
    marginTop: 4,
  },
  rule: {
    width: "72%",
    height: 1,
    backgroundColor: colors.gold,
    marginTop: 22,
    marginBottom: 16,
  },
  subtitle: {
    color: colors.gold,
    fontSize: 12,
    letterSpacing: 3,
    textAlign: "center",
  },
  welcome: {
    color: colors.bordeaux,
    fontSize: 18,
    textAlign: "center",
    marginTop: 52,
    writingDirection: "rtl",
  },
  caption: {
    color: colors.ink,
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 12,
  },
});
