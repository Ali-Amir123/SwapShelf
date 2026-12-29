
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/context/theme-context';

export default function ChatScreen() {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[
      styles.container,
      { backgroundColor: colors.background },
    ]}>
      <Text style={[styles.heading, { color: colors.text }]}>
        Messages
      </Text>

      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Connect with readers and arrange your book exchanges.
      </Text>

      <View style={[
        styles.emptyCard,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}>
        <Ionicons
          name="chatbubbles-outline"
          size={45}
          color={colors.accent}
        />

        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          No conversations yet
        </Text>

        <Text style={[styles.description, { color: colors.textSecondary }]}>
          When you contact a book owner or receive a swap proposal,
          your conversations will appear here.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    paddingTop: 25,
  },
  heading: {
    fontSize: 25,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
  emptyCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 28,
    alignItems: 'center',
    marginTop: 65,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: 15,
  },
  description: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
});
