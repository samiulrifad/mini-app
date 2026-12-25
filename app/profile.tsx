import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';

import AppButton from '@/components/AppButton';
import { styles } from '@/constants/styles';

export default function ProfileScreen() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setName((await AsyncStorage.getItem('name')) ?? '');
        setCity((await AsyncStorage.getItem('city')) ?? '');
      } catch {
        Alert.alert('Error', 'Could not load profile');
      }
    };
    loadProfile();
  }, []);

  const clearProfile = async () => {
    try {
      await AsyncStorage.removeItem('name');
      await AsyncStorage.removeItem('city');
      setName('');
      setCity('');
    } catch {
      Alert.alert('Error', 'Could not clear profile');
    }
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
      <View style={styles.card}>
        {name || city ? (
          <>
            <Text style={styles.title}>{name}</Text>
            <Text style={styles.text}>{city}</Text>
          </>
        ) : (
          <Text style={styles.text}>No profile saved</Text>
        )}
      </View>
      <AppButton title="Clear Profile" onPress={clearProfile} />
      <AppButton title="Back Home" onPress={() => router.dismissTo('/')} />
    </ScrollView>
  );
}
