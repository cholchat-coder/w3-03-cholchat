import { View,Text,Button , StyleSheet, TextInput} from "react-native";
import { useState } from "react";
export default function Square(){

        const [width, setWidth] = useState(0)
        const [lengh,setLengh] = useState(0)
        const [area,satArea] = useState (0)

    return(
        <View  style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
            <Button  title="กลับไปหน้าเเรก" />

            <TextInput   style ={styles.textInput} placeholder="กรอกความกว้าง" value={width.toString()} onChangeText={(w) => setWidth(Number(w))}/>


            <TextInput   style ={styles.textInput} placeholder="กรอกความกว้าง"/>


            <Button title="คำนวณ " />            
        </View>
    )
} 

const styles = StyleSheet. create ({
        container:{
            flex:1 , 
            
            justifyContent:"center",
            alignItems:"center",
            gap:20
        },
        mainTitle:{
            fontSize:20,
            fontWeight:"700"
        },
        textInput:{
            borderWidth:1,
            width:"80%",
            borderColor:"green"

        }
})