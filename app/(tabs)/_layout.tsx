import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen 
        name="index"
        options={{
          title:"Home",
          headerShown:false,
          headerTintColor:'#ffffff',
          tabBarIcon:({focused})=>(
            <Image source={require('@/assets/images/home.png')}/>
          )
        }}
      />
      <Tabs.Screen
        name="aboutme"
        options={{
          title: 'About Me',
          headerShown: false,
          tabBarIcon:({focused})=>(
            <Image source={require('@/assets/images/about.png')}/>
          )
        }}
      />
      <Tabs.Screen 
        name="education"
        options={{
          title:"Education",
          headerShown:false,
          tabBarIcon:({focused})=>(
            <Image source={require('@/assets/images/edu.png')}/>
          )
          
        }}
      />
      <Tabs.Screen 
        name="contact"
        options={{
          title:"Contact",
          headerShown:false,
          tabBarIcon:({focused})=>(
            <Image source={require('@/assets/images/contact.png')}/>
          )
        }}
      />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})