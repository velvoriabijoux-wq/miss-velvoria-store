import { Tabs } from "expo-router";
import { CartProvider } from "../../src/features/cart/CartContext";
const burgundy = "#4A0E18";

export default function TabsLayout() {
  return (
    <CartProvider>
      <Tabs screenOptions={{
        headerShown: false, tabBarActiveTintColor: burgundy, tabBarInactiveTintColor: "#9B9188",
        tabBarStyle: { backgroundColor: "#FBF7F0", borderTopColor: "#E6D8C5", height: 66, paddingTop: 8, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 10, fontWeight: "600" },
      }}>
        <Tabs.Screen name="index" options={{ title: "الرئيسية", tabBarLabel: "الرئيسية" }} />
        <Tabs.Screen name="shop" options={{ title: "المتجر", tabBarLabel: "المتجر" }} />
        <Tabs.Screen name="categories" options={{ title: "الأقسام", tabBarLabel: "الأقسام" }} />
        <Tabs.Screen name="cart" options={{ title: "السلة", tabBarLabel: "السلة" }} />
        <Tabs.Screen name="account" options={{ title: "حسابي", tabBarLabel: "حسابي" }} />
      </Tabs>
    </CartProvider>
  );
}
