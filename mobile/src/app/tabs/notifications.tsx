import { StyleSheet, Text, View, useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function NotificationsScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Notifications</Text>

      <View
        style={[
          styles.emptyState,
          { backgroundColor: colors.backgroundElement, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          No notifications yet
        </Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          Exchange requests and updates will appear here.
        </Text>
      </View>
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
  emptyState: {
    borderWidth: 1,
    borderRadius: 9,
    padding: 25,
    alignItems: 'center',
    marginTop: 30,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
});