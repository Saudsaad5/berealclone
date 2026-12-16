import { View, Text, TextInput, TouchableOpacity, Alert} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function SignUpScreen() {
    const [email, SetEmail] = useState("")
    const [password, SetPassword] = useState("")

    const  router = useRouter()

    const handleSignUp = async () => {
      if (!email || !password){
        Alert.alert("Error", "Please fill in all fields")
      }

      if (password.length < 3){
        Alert.alert("Error", "Password must be at least 3 characters")
      }

      try{
        
      }catch (error){

      }
    }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign Up to Get Started</Text>
        <View style={styles.form}>
            <TextInput 
                placeholder="Email..." 
                placeholderTextColor={"#999"} 
                keyboardType="email-address" 
                autoComplete="email"
                autoCapitalize="none"
                style={styles.input}
                value={email}
                onChangeText={SetEmail}
            />
            <TextInput 
                placeholder="Password..." 
                placeholderTextColor={"#999"} 
                autoComplete="password"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={SetPassword}
            />
            <TouchableOpacity style={styles.button} onPress={handleSignUp} >
                <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkButton} onPress={() => router.push("/(auth)/login")}>
                <Text style={styles.linkButtonText}>Already have an account?
                     <Text style={styles.linkbuttonBold}>Sign In</Text>
                </Text>
            </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  content:{
    flex: 1,
    justifyContent: "center",
    padding: 24,
    
  },
  
  title:{
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8
  },

  subtitle:{
    fontSize: 16,
    marginBottom: 32,
    color: "#666"
  },

  form:{
    width: "100%"
  },

  input:{
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#e0e0e0"
  },

  button:{
    backgroundColor: "#000",
    borderRadius: 12,
    padding: 16,
    alignItems: "center"
  },

  linkButton:{
    marginTop: 24,
    alignItems: "center"
  },
  buttonText:{
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  },
  linkButtonText:{
    color: "#666",
    fontSize: 14
  },
  linkbuttonBold:{
    fontWeight: "600",
    color: "#000"
  }

});
