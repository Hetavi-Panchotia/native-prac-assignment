import {View, Text , TextInput , Alert , Button} from 'react-native';
import {useState} from 'react'
import * as AsyncStorage from '@react-native-async-storage/async-storage'

export default function SignupScreen (){

    const [name , setname] = useState('');
    const [email , setemail] = useState('');
    const [password , setpassword] = useState('');
    const [confirmpass , setconfirmpass] = useState('');

    const handlesignup = async () => {

        if(!name.trim() || !email.trim() || !password.trim() || !confirmpass.trim()){
            Alert.alert("missing fields")
            return;
        }

        if(password.trim().length < 6){
            Alert.alert("password must be greater than 6 char")
            return;
        }

        if(password.trim() !== confirmpass.trim()){
            Alert.alert("passwords enter do not match");
            return;
        }

        const userdetails = {
            name , email , password
        };

        await AsyncStorage.setItem('userdetails' , JSON.stringify(userdetails))
        
        const router = useRouter();
        router.replace('login')
    }

    return (
        <View>
            <Text> SIGN UP </Text>

            <TextInput value={name} onChangeText={setname} placeholder="name"/>
            <TextInput value={email} onChangeText={setemail} placeholder="email"/>
            <TextInput value={password} onChangeText={setpassword} placeholder="name"/>
            <TextInput value={confirmpass} onChangeText={setconfirmpass} placeholder="name"/>

            <Button title="signup" onPress={handlesignup} />

        </View>
    )
}