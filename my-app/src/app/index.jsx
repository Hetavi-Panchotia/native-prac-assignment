import { View, Text, Button, Alert } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';

export default function HomeScreen () {

  const [name , setname] = useState('');
  const [email, setemail] = useState('');
  const [biocheck , setbiocheck] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await AsyncStorage.getItem('userdetails');
        if (!data) {
          router.replace('/auth/login');
          return;
        }

        const userdetails = JSON.parse(data);
        setname(userdetails.name);
        setemail(userdetails.email);
      } catch {
        Alert.alert('Please log in again');
        router.replace('/auth/login');
      }
    };

    getUser();
  }, [router]);

  const handlelogout = async () => {
    try {
      await AsyncStorage.removeItem('userdetails');
      router.replace('/auth/login');
    } catch {
      Alert.alert('Logout failed', 'Unable to log out. Please try again.');
    }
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

  return (
    <View>

      <Text>
        Welcome {name} !
      </Text>
      <Text>{email}</Text>

      <Button title="unlock my data" onPress={handlebiometricauth}/>

      {biocheck && (
        <View>
          <Text>your data is unlocked</Text>
        </View>
      )}

      <Button title="Logout" onPress={handlelogout}/>
    </View>
  )
}
