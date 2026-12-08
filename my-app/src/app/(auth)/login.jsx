import { View, Text, TextInput, Alert, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react'
import { Link, useRouter } from 'expo-router';

export default function LoginScreen() {

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const router = useRouter();

    const handlelogin = async () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert("missing fields")
            return;
        }


        const data = await AsyncStorage.getItem('userdetails')
        const res = JSON.parse(data)

        if (res && email.trim().toLowerCase() === res.email.toLowerCase() && password.trim() === res.password) {
            router.replace('/')
        }
        else {
            Alert.alert("invalid credentials")
        }

    }

    return (
        <View style={{flex:1 , justifyContent:'center' , alignItems:'center' , padding:20}}>
            <Text>LOG IN TO YOUR ACCOUNT</Text>
            <TextInput value={email} onChangeText={setemail} placeholder='email' />
            <TextInput value={password} onChangeText={setpassword} placeholder='password' secureTextEntry />
            <Button title='log in' onPress={handlelogin} />
            <Link href="/signup">Sign up</Link>
        </View>
    )
}