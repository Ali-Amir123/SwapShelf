
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/context/auth-context';
import { useAppTheme, type ThemePreference } from '@/context/theme-context';

export default function ProfileScreen() {
  const { logout } = useAuth();
  const { colors, preference, setPreference } = useAppTheme();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const themeOptions: {
    label: string;
    value: ThemePreference;
    description: string;
  }[] = [
    {
      label: 'Light',
      value: 'light',
      description: 'Always use light mode',
    },
    {
      label: 'Dark',
      value: 'dark',
      description: 'Always use dark mode',
    },
    {
      label: 'System',
      value: 'system',
      description: 'Follow phone settings',
    },
  ];

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={[styles.heading, { color: colors.text }]}>
          My Profile
        </Text>

        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Manage your SwapShelf account.
        </Text>

        {/* Profile information */}
        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View
            style={[
              styles.avatar,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            <Text style={[styles.avatarText, { color: colors.accent }]}>
              U
            </Text>
          </View>

          <Text style={[styles.name, { color: colors.text }]}>
            SwapShelf User
          </Text>

          <Text style={[styles.secondaryText, { color: colors.textSecondary }]}>
            user@example.com
          </Text>

          <Text style={[styles.secondaryText, { color: colors.textSecondary }]}>
            Karachi, Pakistan
          </Text>

          <View
            style={[
              styles.memberBadge,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            <Text style={{ color: colors.accent, fontWeight: '600' }}>
              SwapShelf Member
            </Text>
          </View>
        </View>

        {/* Account statistics */}
        <Text style={[styles.sectionHeading, { color: colors.text }]}>
          My Activity
        </Text>

        <View style={styles.statsContainer}>
          {[
            { number: '06', label: 'Books Listed' },
            { number: '03', label: 'Exchanges' },
            { number: '02', label: 'Active Listings' },
          ].map((item) => (
            <View
              key={item.label}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.statNumber, { color: colors.accent }]}>
                {item.number}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: colors.textSecondary },
                ]}
              >
                {item.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Account options */}
        <Text style={[styles.sectionHeading, { color: colors.text }]}>
          Account
        </Text>

        <View
          style={[
            styles.optionsCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <OptionRow
            title="My Books"
            description="Manage your listed books"
            colors={colors}
          />

          <View style={[styles.separator, { backgroundColor: colors.border }]} />

          <OptionRow
            title="Exchange Activity"
            description="View your exchange history"
            colors={colors}
          />
        </View>

        {/* Appearance settings */}
        <Text style={[styles.sectionHeading, { color: colors.text }]}>
          Appearance
        </Text>

        <View
          style={[
            styles.themeCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.themeTitle, { color: colors.text }]}>
            App Theme
          </Text>

          <Text style={[styles.secondaryText, { color: colors.textSecondary }]}>
            Choose how SwapShelf looks on your device.
          </Text>

          <View
            style={[
              styles.themeSelector,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            {themeOptions.map((option) => {
              const selected = preference === option.value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => setPreference(option.value)}
                  style={[
                    styles.themeButton,
                    selected && {
                      backgroundColor: colors.accent,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.themeButtonText,
                      {
                        color: selected ? '#FFFFFF' : colors.text,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={[styles.themeDescription, { color: colors.textSecondary }]}>
            Selected: {themeOptions.find((item) => item.value === preference)?.description}
          </Text>
        </View>

        {/* Sign out */}
        <Pressable
          onPress={handleLogout}
          style={[
            styles.logoutButton,
            { borderColor: colors.accent },
          ]}
        >
          <Text style={[styles.logoutText, { color: colors.accent }]}>
            Sign Out
          </Text>
        </Pressable>

        <Text style={[styles.version, { color: colors.textSecondary }]}>
          SwapShelf · Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function OptionRow({
  title,
  description,
  colors,
}: {
  title: string;
  description: string;
  colors: {
    text: string;
    textSecondary: string;
  };
}) {
  return (
    <View style={styles.optionRow}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.optionTitle, { color: colors.text }]}>
          {title}
        </Text>
        <Text style={[styles.secondaryText, { color: colors.textSecondary }]}>
          {description}
        </Text>
      </View>
      <Text style={{ color: colors.textSecondary, fontSize: 20 }}>
        ›
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 35,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
    marginBottom: 22,
  },
  profileCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 22,
    alignItems: 'center',
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 30,
    fontWeight: '700',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
  },
  secondaryText: {
    fontSize: 13,
    marginTop: 5,
  },
  memberBadge: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 14,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 25,
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 9,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 5,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 5,
  },
  optionsCard: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  separator: {
    height: 1,
  },
  themeCard: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 16,
  },
  themeTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  themeSelector: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 9,
    marginTop: 17,
  },
  themeButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 7,
  },
  themeButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  themeDescription: {
    fontSize: 12,
    marginTop: 12,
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
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 18,
  },
});
