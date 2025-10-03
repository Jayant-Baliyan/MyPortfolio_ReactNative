import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FlatList } from 'react-native';

const list=[
  {id:'1',name:"Playing cricket and Football"},
  {id:'2',name:"Travelling"},
  {id:'3',name:"Eating"},
];
const aboutme = () => {
  return (
    <SafeAreaView style={styles.area}>
    <View style={styles.container}>
      <Image style={{width:150,height:150,borderRadius:100}} source={require('@/assets/images/personpic.png')}/>
      <Text style={{fontSize:32}}>About Me</Text>
      <Text style={styles.text}>Hi, I’m Jayant Baliyan, a B.Tech student in Artificial Intelligence and Data Science at GGSIPU. I enjoy coding and building projects with C, C++, Python, and React Native. Outside tech, I’m passionate about football and cricket, and I love exploring new ideas and learning continuously.</Text>
    </View>
    <View>
      <Text style={{textAlign:'center',marginTop:50,fontSize:32}}>Hobbies</Text>
      <FlatList
        data={list}
        keyExtractor={(item)=>item.id}
        renderItem={({item,index})=>(
          <View style={{padding:5}}>
            <Text style={{textAlign:'center',fontSize:20}}>{index+1}.{item.name}</Text>
          </View>
        )}
      showsVerticalScrollIndicator={true}
      />
    </View>
    </SafeAreaView>
  )
}

export default aboutme

const styles = StyleSheet.create({
  container:{
    justifyContent: 'center',
    alignItems:'center',
    margin:10
  },
  area:{
    flex:1,
    backgroundColor:'#ffffff'
  },
  text:{
    fontSize:20,
    textAlign:'center',

  }
})