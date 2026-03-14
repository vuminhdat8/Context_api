import React, { useState, createContext, useContext } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const AuthContext = createContext();
const Tab = createBottomTabNavigator();

function SignIn() {
  const { signIn } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      Alert.alert("Lỗi", "Email không đúng định dạng");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Lỗi", "Password phải >= 6 ký tự");
      return;
    }

    Alert.alert("Thông báo", "Đăng nhập thành công");

    signIn(); // chuyển sang màn hình chính
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Email</Text>

      <TextInput
        style={{ borderWidth: 1, marginBottom: 10 }}
        onChangeText={setEmail}
      />

      <Text>Password</Text>

      <TextInput
        secureTextEntry
        style={{ borderWidth: 1, marginBottom: 10 }}
        onChangeText={setPassword}
      />

      <Button title="Sign In" onPress={handleLogin} />
    </View>
  );
}

function Explorer() {
  return (
    <View style={{ flex: 1, padding: 20 }}>

      <View style={{
        height: 100,
        backgroundColor: "#4A90E2",
        borderRadius: 10,
        marginBottom: 10
      }}/>

      <View style={{
        height: 100,
        backgroundColor: "#5DADE2",
        borderRadius: 10,
        marginBottom: 10
      }}/>

      <View style={{
        height: 100,
        backgroundColor: "#76D7C4",
        borderRadius: 10
      }}/>

    </View>
  );
}

function Account() {
  const { signOut } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert(
      "Thông báo",
      "Bạn đã đăng xuất",
      [
        {
          text: "OK",
          onPress: () => signOut()
        }
      ]
    );
  };

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Button title="Sign Out" onPress={handleLogout} />
    </View>
  );
}

function MainTabs() {
  return (
    <NavigationContainer>
      <Tab.Navigator>

        <Tab.Screen
          name="Explorer"
          component={Explorer}
        />

        <Tab.Screen
          name="Account"
          component={Account}
        />

      </Tab.Navigator>
    </NavigationContainer>
  );
}


export default function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const auth = {
    signIn: () => setIsLoggedIn(true),
    signOut: () => setIsLoggedIn(false)
  };

  return (
    <AuthContext.Provider value={auth}>
      {isLoggedIn ? <MainTabs /> : <SignIn />}
    </AuthContext.Provider>
  );
}