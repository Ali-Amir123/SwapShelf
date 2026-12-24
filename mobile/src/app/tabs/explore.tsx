import { useMemo, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
} from 'react-native';

import { Colors } from '@/constants/theme';
import { categories, sampleBooks } from '@/constants/books';
import {BookCard} from '@/components/book-card';

export default function ExploreScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks = useMemo(() => {
    return sampleBooks.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Explore Books</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Browse books available from the community.
      </Text>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search by title or author"
        placeholderTextColor={colors.textSecondary}
        style={[
          styles.searchInput,
          {
            color: colors.text,
            backgroundColor: colors.input,
            borderColor: colors.border,
          },
        ]}
      />

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.categories}
        contentContainerStyle={{ gap: 8 }}
        renderItem={({ item }) => {
          const selected = selectedCategory === item;

          return (
            <Text
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.category,
                {
                  color: selected ? '#FFFFFF' : colors.text,
                  backgroundColor: selected
                    ? colors.accent
                    : colors.backgroundElement,
                  borderColor: colors.border,
                },
              ]}
            >
              {item}
            </Text>
          );
        }}
      />

      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookCard book={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.bookList}
        ListEmptyComponent={
          <Text style={{ color: colors.textSecondary, textAlign: 'center', marginTop: 30 }}>
            No books found. Try another search.
          </Text>
        }
      />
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
  },
  subtitle: {
    fontSize: 14,
    marginTop: 5,
    marginBottom: 20,
  },
  searchInput: {
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 13,
    fontSize: 14,
    marginBottom: 15,
  },
  categories: {
    maxHeight: 42,
    flexGrow: 0,
    marginBottom: 16,
  },
  category: {
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 7,
    paddingHorizontal: 13,
    paddingVertical: 9,
    fontSize: 13,
    fontWeight: '600',
  },
  bookList: {
    paddingBottom: 25,
  },
});