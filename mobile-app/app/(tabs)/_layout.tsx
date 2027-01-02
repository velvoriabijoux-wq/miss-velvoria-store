import { Tabs } from "expo-router";
import { Text, type ColorValue } from "react-native";
const ink="#713B55";
export default function TabsLayout(){return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:ink,tabBarInactiveTintColor:"#B49AA7",tabBarStyle:{backgroundColor:"#FFF9F7",borderTopColor:"#F0E1E7",height:66,paddingTop:7,paddingBottom:7},tabBarLabelStyle:{fontSize:10,fontWeight:"600"}}}>
<Tabs.Screen name="index" options={{title:"عالمي",tabBarLabel:"عالمي",tabBarIcon:({color})=><TextIcon symbol="♡" color={color}/>}}/>
<Tabs.Screen name="feed" options={{title:"المجلة",tabBarLabel:"المجلة",tabBarIcon:({color})=><TextIcon symbol="✿" color={color}/>}}/>
<Tabs.Screen name="beauty" options={{title:"الجمال",tabBarLabel:"الجمال",tabBarIcon:({color})=><TextIcon symbol="🪞" color={color}/>}}/>
<Tabs.Screen name="routine" options={{title:"روتيني",tabBarLabel:"روتيني",tabBarIcon:({color})=><TextIcon symbol="🎀" color={color}/>}}/>
<Tabs.Screen name="shop" options={{title:"البوتيك",tabBarLabel:"البوتيك",tabBarIcon:({color})=><TextIcon symbol="♢" color={color}/>}}/>
<Tabs.Screen name="account" options={{title:"ملفي",tabBarLabel:"ملفي",tabBarIcon:({color})=><TextIcon symbol="🦢" color={color}/>}}/>
<Tabs.Screen name="planners" options={{href:null}}/><Tabs.Screen name="style-game" options={{href:null}}/><Tabs.Screen name="categories" options={{href:null}}/><Tabs.Screen name="cart" options={{href:null}}/><Tabs.Screen name="journal" options={{href:null}}/><Tabs.Screen name="challenges" options={{href:null}}/><Tabs.Screen name="media-studio" options={{href:null}}/>
</Tabs>}
function TextIcon({symbol,color}:{symbol:string;color:ColorValue|null}){return <Text style={{fontSize:18,color}}>{symbol}</Text>}
