import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { auth, db } from '@/services/firebaseConfig'
import { Link, router } from "expo-router"
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useState } from "react"
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native"
export default function SignUp(){
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirm, setConfirm] = useState("")

    async function handleSignUp() {
  if (!nome.trim() || !email.trim() || !password.trim() || !confirm.trim()) {
    return Alert.alert('Cadastro', 'Preencha todos os campos')
  }

  if (password !== confirm) {
    return Alert.alert('Cadastro', 'As senhas não coincidem')
  }

  try {
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    await setDoc(doc(db, 'users', response.user.uid), {
      nome,
      email,
      criadoEm: new Date()
    })

    Alert.alert('Sucesso', 'Conta criada com sucesso!')
    router.replace('/home')
  } catch (error: any) {
    Alert.alert('Erro', error.message)
  }
}

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.select({ ios: "padding", android: "height"})}>
        <ScrollView contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
            <Image 
            source={require("@/assets/img2.png")}
            style={styles.ilustration}
            />

            <Text style={styles.title}>Cadastrar</Text>
            <Text style={styles.subtitle}>Crie sua conta para acessar.</Text>
            
            <View style={styles.form}>

            <Input placeholder="Nome" onChangeText={setNome} />
            <Input placeholder="E-mail" keyboardType="email-address" onChangeText={setEmail}/>
            <Input placeholder="Senha" secureTextEntry onChangeText={setPassword}/>
            <Input placeholder="Confirme sua senha" secureTextEntry onChangeText={setConfirm}/>
            <Button label="Criar Conta"  onPress={handleSignUp}/>

            </View>

        <Text style={styles.footerText}>
            Já tem uma conta? {""}
            <Link href="/" style={styles.footerLink}>Entre aqui.</Link>
        </Text>
        </View>
        </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FDFDFD",
        padding: 32,
},

ilustration: {
    width: "100%",
    height: 330,
    resizeMode: "contain",
    marginTop: 62,
},

title: {
    fontSize: 32,
    fontWeight: 900
},

subtitle: {
    fontSize: 16,
},

form: {
    marginTop: 24,
    gap: 12,
},

footerText: {
    textAlign: "center",
    marginTop: 24,
    color: "#585860",
},

footerLink: {
    color: "#032ad7",
    fontWeight: 700,
},
})