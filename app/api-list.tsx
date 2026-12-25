import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from 'react-native';

import AppButton from '@/components/AppButton';
import { styles } from '@/constants/styles';

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
};

export default function ApiListScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setError('');
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setUsers(await response.json());
    } catch {
      setError('Failed to load data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchUsers();
  };

  const filtered = users.filter((user) => user.name.toLowerCase().includes(search.trim().toLowerCase()));

  const openDetails = (user: User) => {
    router.push({
      pathname: '/details',
      params: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
        company: user.company.name,
      },
    });
  };

  return (
    <FlatList
      style={styles.page}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      data={loading ? [] : filtered}
      keyExtractor={(item) => String(item.id)}
      refreshing={refreshing}
      onRefresh={onRefresh}
      ListHeaderComponent={
        <View style={{ gap: 12 }}>
          <TextInput style={styles.input} placeholder="Search by name" placeholderTextColor="#888" value={search} onChangeText={setSearch} />
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      }
      ListEmptyComponent={
        loading ? (
          <ActivityIndicator size="large" />
        ) : (
          <Text style={styles.text}>No users to show. Pull down to reload.</Text>
        )
      }
      ListFooterComponent={<AppButton title="Back Home" onPress={() => router.dismissTo('/')} />}
      renderItem={({ item }) => (
        <Pressable style={styles.card} onPress={() => openDetails(item)}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.text}>{item.email}</Text>
        </Pressable>
      )}
    />
  );
}
