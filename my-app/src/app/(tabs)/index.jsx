import { View, Text, Button, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';

export default function HomeScreen () {

  const [name , setname] = useState('');
  const [biocheck , setbiocheck] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      
        const data = await AsyncStorage.getItem('userdetails');
        setname(JSON.parse(data).name);
        
    };
    getUser();
  }, []);

  const handlelogout = async () => {
      router.replace('/login');
  };

  const handlebiometricauth = async() => {

    const hasHardware = await LocalAuthentication.hasHardwareAsync();

    if(hasHardware){
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if(isEnrolled){

        const result = await LocalAuthentication.authenticateAsync();
        console.log(result);

        if(result.success){
          Alert.alert('authenticated by biometrics');
          setbiocheck(true);
        }

      }
      else{
        Alert.alert('no biometrics are enrolled');
      }
    }
    else{
      Alert.alert('biometrics are not available');
    }

  }

  const handleqrscan = () => {
    router.replace('/qr');
  }

  return (
    <View style={{flex:1 , justifyContent:'center' , alignItems:'center' , padding:20}}>

      <Text>
        Welcome {name} !
      </Text>

      <Button title="unlock my data" onPress={handlebiometricauth}/>

      {biocheck && (
        <View>
          <Text>your data is unlocked</Text>
        </View>
      )}

      <Button title="scan qr" onPress={handleqrscan} />

      <Button title="Logout" onPress={handlelogout}/>

    </View>
  )
}
