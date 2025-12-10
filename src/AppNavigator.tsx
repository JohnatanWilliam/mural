import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Feed from "./screens/Feed";
import NovoPost from "./screens/NovoPost";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Feed" component={Feed} />
        <Stack.Screen name="NewPost" component={NovoPost} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
