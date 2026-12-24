import { useAppTheme } from '@/context/theme-context';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { Colors } from '@/constants/theme';
import { categories, sampleBooks } from '@/constants/books';
import { BookCard } from '@/components/book-card';

export default function ExploreScreen() {
  const { colors } = useAppTheme();

  const params = useLocalSearchParams<{
    search?: string;
    category?: string;
  }>();

  const [search, setSearch] = useState(params.search ?? '');
  const [selectedCategory, setSelectedCategory] = useState(
    params.category ?? 'All'
  );

  const filteredBooks = useMemo(() => {
    return sampleBooks.filter((book) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        book.title.toLowerCase().includes(searchText) ||
        book.author.toLowerCase().includes(searchText) ||
        book.category.toLowerCase().includes(searchText);

      const matchesCategory =
        selectedCategory === 'All' ||
        book.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.heading, { color: colors.text }]}>
          Explore Books
        </Text>

        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Browse books available from the community.
        </Text>
      </View>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search by title, author or category"
        placeholderTextColor={colors.textSecondary}
        autoCapitalize="none"
        style={[
          styles.searchInput,
          {
            color: colors.text,
            backgroundColor: colors.input,
            borderColor: colors.border,
          },
        ]}
      />

      <View style={styles.categorySection}>
        <Text style={[styles.categoryHeading, { color: colors.text }]}>
          Categories
        </Text>

        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => {
            const selected = selectedCategory === item;

            return (
              <Pressable
                onPress={() => setSelectedCategory(item)}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: selected
                      ? colors.accent
                      : colors.backgroundElement,
                    borderColor: selected
                      ? colors.accent
                      : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: selected ? '#FFFFFF' : colors.text,
                    fontWeight: '600',
                    fontSize: 13,
                  }}
                >
                  {item}
                </Text>
              </Pressable>
            );
          }}
        />
      </View>

      <View style={styles.resultsHeader}>
        <Text style={[styles.resultsTitle, { color: colors.text }]}>
          Available Books
        </Text>

        <Text style={[styles.resultsCount, { color: colors.textSecondary }]}>
          {filteredBooks.length} found
        </Text>
      </View>

      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard book={item} />
        )}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.bookList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No books found
            </Text>

            <Text style={[styles.emptyDescription, { color: colors.textSecondary }]}>
              Try another title, author or category.
            </Text>

            <Pressable
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              style={[styles.clearButton, { backgroundColor: colors.accent }]}
            >
              <Text style={styles.clearButtonText}>Clear Filters</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 25,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
  },
  searchInput: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 13,
    fontSize: 14,
    marginBottom: 20,
  },
  categorySection: {
    marginBottom: 22,
  },
  categoryHeading: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  categoryList: {
    gap: 8,
    paddingRight: 10,
  },
  categoryButton: {
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  resultsCount: {
    fontSize: 13,
  },
  bookList: {
    paddingBottom: 30,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 45,
    paddingHorizontal: 15,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 18,
  },
  clearButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
