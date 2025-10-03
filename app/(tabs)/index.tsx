import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
  return (
    <SafeAreaView style={styles.safearea}>
      <View style={styles.container}>
        <Image source={require('@/assets/images/personpic.png')}
        style={{
          width: 150,
          height: 150,
          borderRadius:75,
          marginBottom: 20,
          marginTop : 20,
        }}
    />
        <Text style={styles.text}>Hi, I’m Jayant Baliyan – Aspiring Software Engineer and Native App Developer | AI & Data Science Student</Text>
        <Text style={styles.text2}>Welcome to my portfolio </Text>
      </View>
        <Text style={styles.text2}>Explore my journey and skills</Text>
      
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#ffffff'
  },
  container2:{
    flex: 1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#6e1e1eff'
  },
  text:{
    flex:1,
    fontSize:20,
    color:'#000000',
    textAlign: 'center'
  },
  text2:{
    flex:1,
    fontSize:20,
    color:'#000000',
    textAlign:'center',
    flexDirection:'column'
  },
  safearea:{
    flex:1,
    backgroundColor:'#ffffffff'
  }
})