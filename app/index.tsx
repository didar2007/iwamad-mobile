import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to My Events</Text>
      <Text style={styles.subtitle}>
        Discover upcoming events on your phone.
      </Text>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => router.push('/events')}
      >
        <Text style={styles.buttonText}>Events</Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryPressed]}
        onPress={() => router.push('/account')}
      >
        <Text style={styles.secondaryText}>Account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
    backgroundColor: '#f3f4f6',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
    textAlign: 'center',
  },
  button: {
    minWidth: 200,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonPressed: {
    backgroundColor: '#1d4ed8',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    minWidth: 200,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2563eb',
    backgroundColor: '#ffffff',
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  secondaryPressed: {
    backgroundColor: '#dbeafe',
  },
  secondaryText: {
    color: '#2563eb',
    fontSize: 18,
    fontWeight: 'bold',
  },
});