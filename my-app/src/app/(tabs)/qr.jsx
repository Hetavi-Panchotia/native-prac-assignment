import { View, Text, Button, Alert } from 'react-native';
import { useState, useRef } from 'react';
import { useCameraPermissions, CameraView } from 'expo-camera';
import { useRouter } from 'expo-router';
import * as AsyncStorage from '@react-native-async-storage/async-storage';

export default function CameraScreen() {

    // const camref = useRef(null);
    const router = useRouter();
    const [scan, setscan] = useState(false);

    const handleperm = async () => {

        const [permissions] = useCameraPermissions();

        if (permissions.granted == false) {
            Alert.alert("camera permission required");
            handleperm();
        }
    }

    const handlebarcode = async (result) => {
        console.log(result);
        await AsyncStorage.setItem('qrdata', JSON.stringify(result));
        setscan(true);
    }

    return (
        <View style={{ flex: 1, justifyContent: "center", alignContent: "center" , padding:10 }}>

            <Button title="request camera permission" onPress={handleperm} />

            <Text> SCAN YOUR QR </Text>

            <CameraView
                style={{ height: 350, width: 300, margin: 20 }}
                onBarcodeScanned={
                    scan ? undefined: handlebarcode
                }
            />

            <Button title="scan again" onPress={() => setscan(false)} />
            <Button title="home" onPress={() => router.replace('/')} />
        </View>
    )
}