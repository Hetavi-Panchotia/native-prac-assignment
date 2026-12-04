import {View ,Text, TextInput , Alert , Button} from 'react-native'
import * as AsyncStorage from '@react-native-asyn-storage/async-storage'
import { useState } from 'react'
import {useRouter} from 'expo-router';

export default function LoginScreen (){

    const [email, setemail] = useState('')
    const [password , setpassword] = useState('')

    const handlelogin = async() => {

        const data = await AsyncStorage.getItem('userdetails')
        const res = JSON.parse(data)
        console.log(res);

        if(! email.trim() || ! password.trim()){
            Alert.alert("missing fields")
        }

        if(email == res.email && password == res.passowrd){
            const router = useRouter(); 
            router.replace('/');
        }
        else{
            Alert.alert("invalid credentials")
        }
    }


    return (
        <View> 
            <Text>LOG IN TO YOUR ACCOUNT</Text>
            <TextInput value = {email } onChangeText={setemail} placeholder='email' />
            <TextInput value = {password} onChangeText={setpassword} placeholder='password'/>
            <Button  title='log in' onPress = {handlelogin} />
        </View>
    )
}