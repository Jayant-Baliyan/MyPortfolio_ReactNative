import { View, Text, StyleSheet, Image, Button, TouchableOpacity, Alert, TextInput } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link } from 'expo-router'
import * as Linking from 'expo-linking'

const contact = () => {
  const [name,setName]=useState<string>("");
  const [message,setMessage]=useState<string>("");
  const [email, setEmail]=useState<string>("");

  const handleSubmit=()=>{
    if(!name||!message||!email){
      Alert.alert("Error, Fill all the fields");
      return;
    }
    Alert.alert("Form submitted",`Name: ${name}\nEmail:${email}\nMessage:${message}`);
  };
  return (
  <SafeAreaView style={styles.container}>
    <View>
      <View style={{marginTop:40}}>
      <Text style={{fontSize:20}}>Name:</Text>
      <TextInput style={{backgroundColor:'#cacacaff',padding:5,borderRadius:100,fontSize:20}}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        />
      <Text style={{fontSize:20}}>Message:</Text>
      <TextInput style={{backgroundColor:'#cacacaff',padding:5,borderRadius:100,fontSize:20}}
        placeholder="Enter your message"
        value={message}
        onChangeText={setMessage}
        />
      <Text style={{fontSize:20}}>Email:</Text>
      <TextInput style={{backgroundColor:'#cacacaff',padding:5,borderRadius:100,fontSize:20}}
        placeholder="Enter you Email"
        value={email}
        onChangeText={setEmail}
      />
      </View>
      <TouchableOpacity style={{backgroundColor:'#9f9f9fff',borderRadius:100,marginTop:10}} onPress={handleSubmit}>
        <Text style={{alignItems:'center',textAlign:'center',fontSize:20}}>Submit</Text>
      </TouchableOpacity>
    </View>
    <View>
      <Text style={styles.text}>Feel free to contact me</Text>
      <View style={styles.view}>
        <TouchableOpacity style={styles.button1} onPress={()=>Linking.openURL('https://www.linkedin.com/in/jayant-baliyan/')}>
          <Image style={styles.images} source={require('@/assets/images/linkedin.png')}/>
          <Text style={{marginRight:10}}>My LinkedIn</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.view}>
        <TouchableOpacity style={styles.button1} onPress={()=>Linking.openURL('https://github.com/Jayant-Baliyan')}>
          <Image style={styles.images} source={require('@/assets/images/github.png')}/>
          <Text style={{marginRight:10}}>My GitHub</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.view}>
        <TouchableOpacity style={styles.button1} onPress={()=>Linking.openURL('https://www.instagram.com/_jayantbaliyan/')}>
          <Image style={styles.images} source={require('@/assets/images/insta.png')}/>
          <Text>My Instagram</Text>
        </TouchableOpacity>
      </View>
    </View>
  </SafeAreaView>
  )
}

export default contact
const styles=StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#ffffff',
    //justifyContent: 'center',
    alignItems: 'center'
  },
  text:{
    fontSize:32,
    marginTop:100,
    marginLeft:0,
    marginRight:0
  },
  link:{
    alignContent:'center',
    justifyContent:'center',
    fontSize:24
  },
  images:{
   width:50,
   height:50,
   marginLeft:10,
   justifyContent:'center'
  },
  view:{
    flexDirection:'row',
    justifyContent:'center',
    marginTop:10
  },
  button1:{
    flexDirection:'row',
    backgroundColor:'#b2b2b2ff',
    borderRadius:100,
    padding:7,
    alignItems:'center'
  }
}
)