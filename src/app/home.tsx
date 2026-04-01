import { router } from 'expo-router'
import { signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { Button } from '@/components/Button'
import { auth, db } from '@/services/firebaseConfig'

export default function Home() {
  const [nome, setNome] = useState('')

  useEffect(() => {
    async function loadUser() {
      const uid = auth.currentUser?.uid

      if (!uid) return

      const docRef = doc(db, 'users', uid)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        setNome(docSnap.data().nome)
      }
    }

    loadUser()
  }, [])

  async function handleLogout() {
    await signOut(auth)
    router.replace('/')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo, {nome}!</Text>
      <Text style={styles.subtitle}>
        Essa será a página principal do seu aplicativo.
      </Text>

      <Button label="Sair" onPress={handleLogout} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#FDFDFD',
    gap: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold'
  },
  subtitle: {
    fontSize: 16,
    color: '#666'
  }
})