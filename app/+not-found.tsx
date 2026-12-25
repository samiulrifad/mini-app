import { Link } from 'expo-router';
import { View } from 'react-native';
import { styles } from '@/constants/styles';

export default function NotFoundScreen() {
  return (
    <View style={styles.screen}>
      <Link href="/" style={styles.title}>Screen not found. Go to Home</Link>
    </View>
  );
}
