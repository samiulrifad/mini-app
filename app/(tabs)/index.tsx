import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, View } from 'react-native';

import AppButton from '@/components/AppButton';
import { styles } from '@/constants/styles';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [saved, setSaved] = useState({ name: '', city: '' });

  const loadProfile = async () => {
    try {
      const savedName = await AsyncStorage.getItem('name');
      const savedCity = await AsyncStorage.getItem('city');
      setSaved({ name: savedName ?? '', city: savedCity ?? '' });
    } catch {
      Alert.alert('Error', 'Could not load profile');
    }
  };

  // Reload every time Home is shown, so a cleared profile disappears here too
  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [])
  );

  const saveProfile = async () => {
    if (!name.trim() || !city.trim()) {
      Alert.alert('Missing data', 'Enter both name and city');
      return;
    }
    try {
      await AsyncStorage.setItem('name', name.trim());
      await AsyncStorage.setItem('city', city.trim());
      setSaved({ name: name.trim(), city: city.trim() });
      setName('');
      setCity('');
    } catch {
      Alert.alert('Error', 'Could not save profile');
    }
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic" keyboardShouldPersistTaps="handled">
      <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#888" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="City" placeholderTextColor="#888" value={city} onChangeText={setCity} />
      <AppButton title="Save Profile" onPress={saveProfile} />
      <View style={styles.card}>
        {saved.name || saved.city ? (
          <>
            <Text style={styles.text}>Saved name: {saved.name}</Text>
            <Text style={styles.text}>Saved city: {saved.city}</Text>
          </>
        ) : (
          <Text style={styles.text}>No profile saved</Text>
        )}
      </View>
      <AppButton title="Open Profile" onPress={() => router.push('/profile')} />
      <AppButton title="Open API List" onPress={() => router.push('/api-list')} />
    </ScrollView>
  );
}
