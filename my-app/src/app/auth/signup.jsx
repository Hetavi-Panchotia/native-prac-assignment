import {View, Text , TextInput , Alert , Button} from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link, useRouter } from 'expo-router';

export default function SignupScreen (){

    const [name , setname] = useState('');
    const [email , setemail] = useState('');
    const [password , setpassword] = useState('');
    const [confirmpass , setconfirmpass] = useState('');
    const router = useRouter();

    const handlesignup = async () => {

        if(!name.trim() || !email.trim() || !password.trim() || !confirmpass.trim()){
            Alert.alert("missing fields")
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            Alert.alert("invalid email")
            return;
        }

        if(password.length < 6){
            Alert.alert("password must be at least 6 characters")
            return;
        }

        if(password.trim() !== confirmpass.trim()){
            Alert.alert("passwords do not match")
            return;
        }

        const userdetails = {
            name,
            email: email.trim().toLowerCase(),
            password
        };

        try {
            await AsyncStorage.setItem('userdetails', JSON.stringify(userdetails))
            router.replace('/auth/login')
        } catch {
            Alert.alert("signup failed")
        }
    }

    return (
        <View>
            <Text> SIGN UP </Text>

            <TextInput value={name} onChangeText={setname} placeholder="name"/>
            <TextInput value={email} onChangeText={setemail} placeholder="email"/>
            <TextInput value={password} onChangeText={setpassword} placeholder="password" secureTextEntry/>
            <TextInput value={confirmpass} onChangeText={setconfirmpass} placeholder="confirm password" secureTextEntry/>

            <Button title="signup" onPress={handlesignup} />
            <Link href="/auth/login">Already have an account? Log in</Link>

        </View>
    )
}