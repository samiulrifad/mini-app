import { Pressable, Text } from 'react-native';
import { styles } from '@/constants/styles';

export default function AppButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}>
      <Text style={styles.buttonText}>{title}</Text>
    </Pressable>
  );
}
