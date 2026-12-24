import { Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { router } from 'expo-router';

import { Colors } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

export default function ProfileScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>My Profile</Text>

      <View
        style={[
          styles.profileCard,
          { backgroundColor: colors.backgroundElement, borderColor: colors.border },
        ]}
      >
        <View style={[styles.avatar, { backgroundColor: colors.accentSoft }]}>
          <Text style={[styles.avatarText, { color: colors.accent }]}>U</Text>
        </View>

        <Text style={[styles.name, { color: colors.text }]}>SwapShelf User</Text>
        <Text style={{ color: colors.textSecondary }}>Book exchange member</Text>
      </View>

      <Pressable
        onPress={handleLogout}
        style={[styles.logoutButton, { borderColor: colors.accent }]}
      >
        <Text style={[styles.logoutText, { color: colors.accent }]}>Sign Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 24,
  },
  heading: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 22,
  },
  profileCard: {
    borderWidth: 1,
    borderRadius: 9,
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },
  avatarText: {
    fontSize: 27,
    fontWeight: '700',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5,
  },
  logoutButton: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
  },
});