
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BookCard } from '@/components/book-card';
import { categories, sampleBooks } from '@/constants/books';
import { Colors } from '@/constants/theme';

export default function ExploreScreen() {
  const scheme = useColorScheme();
  const palette = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sampleBooks.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        book.category === selectedCategory;

      const matchesSearch =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.background }]}
      edges={['top']}
    >
      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <BookCard book={item} palette={palette} />
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.heading, { color: palette.text }]}>
              Discover books
            </Text>

            <Text style={[styles.subtitle, { color: palette.textSecondary }]}>
              Explore the shelves of your reading community.
            </Text>

            <View
              style={[
                styles.searchContainer,
                {
                  backgroundColor: palette.input,
                  borderColor: palette.border,
                },
              ]}
            >
              <TextInput
                style={[styles.searchInput, { color: palette.text }]}
                placeholder="Title, author or category..."
                placeholderTextColor={palette.textSecondary}
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
                accessibilityLabel="Search the book catalogue"
              />

              {search.length > 0 && (
                <Pressable
                  onPress={() => setSearch('')}
                  accessibilityLabel="Clear search"
                >
                  <Text style={[styles.clearText, { color: palette.accent }]}>
                    Clear
                  </Text>
                </Pressable>
              )}
            </View>

            <Text style={[styles.filterHeading, { color: palette.text }]}>
              Categories
            </Text>

            <View style={styles.categories}>
              {categories.map((category) => {
                const selected = selectedCategory === category;

                return (
                  <Pressable
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    style={[
                      styles.categoryChip,
                      {
                        backgroundColor: selected
                          ? palette.accent
                          : palette.accentSoft,
                        borderColor: selected
                          ? palette.accent
                          : palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        {
                          color: selected ? '#FFFFFF' : palette.accent,
                        },
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.resultsHeading}>
              <Text style={[styles.resultsTitle, { color: palette.text }]}>
                Available books
              </Text>

              <Text style={[styles.resultCount, { color: palette.textSecondary }]}>
                {filteredBooks.length} found
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={[styles.emptyTitle, { color: palette.text }]}>
              No books found
            </Text>
            <Text style={[styles.emptyDescription, { color: palette.textSecondary }]}>
              Try another title, author or category.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 30,
  },
  header: {
    gap: 12,
    marginBottom: 18,
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 20,
  },
  searchContainer: {
    minHeight: 49,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 7,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    paddingVertical: 12,
  },
  clearText: {
    fontSize: 12,
    fontWeight: '700',
  },
  filterHeading: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 8,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderWidth: 1,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
  },
  resultsHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  resultCount: {
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 55,
    gap: 9,
  },
  emptyIcon: {
    fontSize: 38,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  emptyDescription: {
    fontSize: 12,
    textAlign: 'center',
  },
});
