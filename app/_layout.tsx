import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Home' }} />
        <Stack.Screen name="profile" options={{ title: 'Profile' }} />
        <Stack.Screen name="api-list" options={{ title: 'Users' }} />
        <Stack.Screen name="details" options={{ title: 'Details' }} />
      </Stack>
    </ThemeProvider>
  );
}
