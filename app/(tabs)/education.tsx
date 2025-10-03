import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

interface EducationItem{
  id:string;
  course: string;
  year:string;
  marks:string;
}
const data: EducationItem[]=[
  {id:'1',course:'Class 10th',year:'2022',marks:'96.8%'},
  {id:'2',course:'Class 12th',year:'2024',marks:'92.4%'},
  {id:'3',course:'Jee Mains',year:'2024',marks:'AIR 83k'},
]
const education = () => {
  const renderHeader=()=>(
    <View style={styles.headerRow}>
      <Text style={[styles.headerText]}>Course</Text>
      <Text style={[styles.headerText]}>Year</Text>
      <Text style={[styles.headerText]}>Marks/Rank</Text>
    </View>
  );
  const renderItem=({item}:{item: EducationItem})=>(
    <View style={styles.dataRow}>
      <Text style={[styles.dataText, styles.courseColumn]}>{item.course}</Text>
      <Text style={[styles.dataText, styles.yearColumn]}>{item.year}</Text>
      <Text style={[styles.dataText, styles.marksColumn]}>{ item.marks}</Text>
    </View>
  )
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={{textAlign:'center',fontSize:32}}>Education</Text>
        {renderHeader()}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          style={styles.table}
        />
      </View>
    </SafeAreaView>
  )
}

export default education

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#fcfbfbff',
    justifyContent:'center',
    padding:20
  },
  headerRow:{
    flexDirection: 'row',
    backgroundColor: '#939495c5',
    borderColor:'#007AFF',
    padding:5 ,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    fontSize:30
  },
  headerText:{
    flex:1,
    backgroundColor:'#ffffff',
    textAlign:'center',
    fontSize:30
  },
  dataRow:{
    flexDirection:'row',
    backgroundColor: '#9d9e9fff',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#000000ff',
  },
  dataText:{
    textAlign:'center',
  },
  courseColumn:{
    flex:1.5,
    fontSize:20
  },
  yearColumn:{
    flex:1.5,
    fontSize:20
  },
  marksColumn:{
    flex:1.5,
    fontSize:20
  },
  table:{
    borderBottomLeftRadius:10,
    borderBottomRightRadius:10,
    shadowColor:'#000000',
    shadowOffset:{width:0, height:2},
    shadowOpacity:0.1,
    shadowRadius:4,
    elevation:3
  }
});