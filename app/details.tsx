import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import AppButton from '@/components/AppButton';
import { styles } from '@/constants/styles';

export default function DetailsScreen() {
  const { id, name, email, phone, website, company } = useLocalSearchParams<{
    id: string;
    name: string;
    email: string;
    phone: string;
    website: string;
    company: string;
  }>();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} contentInsetAdjustmentBehavior="automatic">
      <View style={styles.card}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.text}>ID: {id}</Text>
        <Text style={styles.text}>Email: {email}</Text>
        <Text style={styles.text}>Phone: {phone}</Text>
        <Text style={styles.text}>Website: {website}</Text>
        <Text style={styles.text}>Company: {company}</Text>
      </View>
      <AppButton title="Back" onPress={() => router.back()} />
    </ScrollView>
  );
}
