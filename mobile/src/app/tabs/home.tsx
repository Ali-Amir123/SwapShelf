
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/context/theme-context';
import { Colors } from '@/constants/theme';
import { sampleBooks, categories } from '@/constants/books';
import { BookCard } from '@/components/book-card';

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const [search, setSearch] = useState('');

  const openExplore = (category?: string) => {
    router.push({
      pathname: '/tabs/explore',
      params: {
        ...(search.trim() ? { search: search.trim() } : {}),
        ...(category ? { category } : {}),
      },
    });
  };

  return (
    <SafeAreaView
      edges={['top']}
      style={[styles.safeArea, { backgroundColor: colors.background }]}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={[styles.brand, { color: colors.accent }]}>
            SwapShelf
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Find your next favourite book.
          </Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search books or authors"
            placeholderTextColor={colors.textSecondary}
            style={[
              styles.searchInput,
              {
                color: colors.text,
                backgroundColor: colors.input,
                borderColor: colors.border,
              },
            ]}
            onSubmitEditing={() => openExplore()}
            returnKeyType="search"
          />

          <Pressable
            onPress={() => openExplore()}
            style={[styles.searchButton, { backgroundColor: colors.accent }]}
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Browse categories
          </Text>

          <View style={styles.categoryList}>
            {categories.filter((item) => item !== 'All').map((category) => (
              <Pressable
                key={category}
                onPress={() => openExplore(category)}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: colors.backgroundElement,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text style={{ color: colors.text, fontWeight: '500' }}>
                  {category}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recently listed
            </Text>

            <Pressable onPress={() => openExplore()}>
              <Text style={{ color: colors.accent, fontWeight: '600' }}>
                View all
              </Text>
            </Pressable>
          </View>

          {sampleBooks.slice(0, 4).map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </View>

        <View
          style={[
            styles.note,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.noteTitle, { color: colors.text }]}>
            Have books you no longer read?
          </Text>
          <Text style={[styles.noteText, { color: colors.textSecondary }]}>
            List them on SwapShelf and find someone interested in exchanging.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 24,
  },
  brand: {
    fontSize: 25,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 28,
  },
  searchInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 13,
    fontSize: 14,
  },
  searchButton: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  section: {
    marginBottom: 27,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 14,
  },
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 7,
    borderWidth: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  note: {
    padding: 17,
    borderRadius: 9,
    borderWidth: 1,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  noteText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
