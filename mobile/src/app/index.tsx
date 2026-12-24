
import { router } from 'expo-router';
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
import { SafeAreaView } from 'react-native-safe-area-context';

import { BookCard } from '@/components/book-card';
import { sampleBooks, categories } from '@/constants/books';
import { Colors } from '@/constants/theme';

export default function HomeScreen() {
  const scheme = useColorScheme();
  const palette = Colors[scheme === 'dark' ? 'dark' : 'light'];
  const [search, setSearch] = useState('');

  const openExplore = () => {
    router.push('/explore');
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: palette.background }]}
      edges={['top']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.brand, { color: palette.text }]}>
              SwapShelf
            </Text>
            <Text style={[styles.tagline, { color: palette.textSecondary }]}>
              A little book goes a long way.
            </Text>
          </View>

          <View
            style={[
              styles.brandIcon,
              { backgroundColor: palette.accentSoft },
            ]}
          >
            <Text style={[styles.brandIconText, { color: palette.accent }]}>
              S
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.hero,
            { backgroundColor: palette.backgroundElement },
          ]}
        >
          <Text style={[styles.eyebrow, { color: palette.accent }]}>
            READ MORE. SHARE MORE.
          </Text>

          <Text style={[styles.heroTitle, { color: palette.text }]}>
            Your next favourite book is waiting.
          </Text>

          <Text style={[styles.heroDescription, { color: palette.textSecondary }]}>
            Discover books, exchange stories, and give your old reads a new home.
          </Text>

          <Pressable
            style={[styles.heroButton, { backgroundColor: palette.accent }]}
            onPress={openExplore}
          >
            <Text style={styles.heroButtonText}>Explore books  →</Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: palette.input,
              borderColor: palette.border,
            },
          ]}
        >
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={[styles.searchInput, { color: palette.text }]}
            placeholder="Search books or authors..."
            placeholderTextColor={palette.textSecondary}
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            onSubmitEditing={openExplore}
            accessibilityLabel="Search books and authors"
          />

          <Pressable
            onPress={openExplore}
            style={[styles.searchButton, { backgroundColor: palette.accent }]}
          >
            <Text style={styles.searchButtonText}>Go</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={[styles.sectionTitle, { color: palette.text }]}>
                Browse by category
              </Text>
              <Text style={[styles.sectionSubtitle, { color: palette.textSecondary }]}>
                Find something worth reading.
              </Text>
            </View>
          </View>

          <View style={styles.categories}>
            {categories.slice(1).map((category) => (
              <Pressable
                key={category}
                onPress={openExplore}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: palette.accentSoft,
                    borderColor: palette.border,
                  },
                ]}
              >
                <Text style={[styles.categoryText, { color: palette.accent }]}>
                  {category}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <View>
              <Text style={[styles.sectionTitle, { color: palette.text }]}>
                Recently listed
              </Text>
              <Text style={[styles.sectionSubtitle, { color: palette.textSecondary }]}>
                Fresh additions from the community.
              </Text>
            </View>

            <Pressable onPress={openExplore}>
              <Text style={[styles.seeAll, { color: palette.accent }]}>
                See all →
              </Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bookList}
          >
            {sampleBooks.slice(0, 4).map((book) => (
              <BookCard
                key={book.id}
                book={book}
                palette={palette}
                compact
              />
            ))}
          </ScrollView>
        </View>

        <View
          style={[
            styles.exchangeBanner,
            { borderColor: palette.border },
          ]}
        >
          <Text style={[styles.exchangeTitle, { color: palette.text }]}>
            Have books sitting on your shelf?
          </Text>

          <Text style={[styles.exchangeDescription, { color: palette.textSecondary }]}>
            Give them another reader and discover something new in return.
          </Text>

          <Pressable
            onPress={openExplore}
            style={[styles.exchangeButton, { backgroundColor: palette.accent }]}
          >
            <Text style={styles.heroButtonText}>Start exploring</Text>
          </Pressable>
        </View>

        <Text style={[styles.footer, { color: palette.textSecondary }]}>
          SwapShelf · Pass a story forward.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 12,
    marginTop: 3,
  },
  brandIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandIconText: {
    fontSize: 25,
    fontWeight: '800',
  },
  hero: {
    borderRadius: 22,
    padding: 22,
    gap: 12,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  heroTitle: {
    fontSize: 29,
    lineHeight: 36,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  heroDescription: {
    fontSize: 14,
    lineHeight: 22,
  },
  heroButton: {
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
    marginTop: 5,
  },
  heroButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    padding: 6,
    gap: 8,
  },
  searchIcon: {
    fontSize: 25,
    color: '#8B5E3C',
    paddingLeft: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    paddingVertical: 9,
  },
  searchButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  section: {
    gap: 14,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
  },
  sectionSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  categoryChip: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  seeAll: {
    fontSize: 12,
    fontWeight: '700',
  },
  bookList: {
    paddingRight: 20,
  },
  exchangeBanner: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    gap: 10,
  },
  exchangeTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  exchangeDescription: {
    fontSize: 13,
    lineHeight: 21,
  },
  exchangeButton: {
    alignSelf: 'flex-start',
    borderRadius: 9,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginTop: 5,
  },
  footer: {
    fontSize: 11,
    textAlign: 'center',
  },
});
