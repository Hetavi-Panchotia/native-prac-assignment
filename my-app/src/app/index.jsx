import {View , Text} from 'react-native';
import {useState} from 'react';
import * as AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen () {
  return (
    <View>
      <Text>
        Welcome user!
      </Text>
    </View>
  )
}
