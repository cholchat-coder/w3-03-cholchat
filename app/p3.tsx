import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";

export default function Kanom() {
    const [base, setBase] = useState(0);
    const [height, setHeight] = useState(0);
    const [area, setArea] = useState(0);

    function calTriangle() {
        setArea(0.5 * base * height);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>คำนวณพื้นที่ขนมเปียกปูน</Text>

            <Text>
                ฐาน {base} ซม. สูง {height} ซม. พื้นที่ {area} ตร.ซม.
            </Text>

            <TextInput
                style={styles.TextInput}
                placeholder="กรอกความยาวฐาน"
                keyboardType="numeric"
                value={base.toString()}
                onChangeText={(b) => setBase(Number(b))}
            />

            <TextInput
                style={styles.TextInput}
                placeholder="กรอกความสูง"
                keyboardType="numeric"
                value={height.toString()}
                onChangeText={(h) => setHeight(Number(h))}
            />

            <Button title="คำนวณพื้นที่" onPress={calTriangle} />
            <Button title="หน้าที่2" onPress={() => router.navigate("/square")}  />
            <Button title="หน้าแรก" onPress={() => router.navigate("/")} />
                
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "lightgreen",
        justifyContent: "center",
        alignItems: "center",
        gap: 20,
    },
    mainTitle: {
        fontSize: 20,
        fontWeight: "700",
    },
    TextInput: {
        borderWidth: 1,
        width: "80%",
        padding: 8,
    },
});