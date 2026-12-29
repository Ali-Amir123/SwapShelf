import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { categories, sampleBooks } from '@/constants/books';
import BookCard from '@/components/book-card';
import { useAppTheme } from '@/context/theme-context';

export default function ExploreScreen() {
  const { colors } = useAppTheme();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks = useMemo(() => {
    return sampleBooks.filter((book) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' ||
        book.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={[styles.logo, { backgroundColor: colors.text }]}>
            <Ionicons name="book" size={19} color={colors.background} />
          </View>

          <Text style={[styles.brand, { color: colors.text }]}>
            SwapShelf
          </Text>

          <Pressable
            style={[
              styles.notification,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={21}
              color={colors.text}
            />
          </Pressable>
        </View>
      </View>

      {/* Search */}
      <View
        style={[
          styles.searchBox,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search" size={19} color={colors.textSecondary} />

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search title, author, or genre..."
          placeholderTextColor={colors.textSecondary}
          style={[styles.searchInput, { color: colors.text }]}
          autoCapitalize="none"
          returnKeyType="search"
        />

        <Ionicons name="options-outline" size={20} color={colors.accent} />
      </View>

      {/* Genre Filters */}
      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
        renderItem={({ item }) => {
          const selected = selectedCategory === item;

          return (
            <Pressable
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.category,
                {
                  backgroundColor: selected ? colors.text : colors.card,
                  borderColor: selected ? colors.text : colors.border,
                },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[
                  styles.categoryText,
                  { color: selected ? colors.background : colors.text },
                ]}
              >
                {item === 'All' ? 'All Books' : item}
              </Text>
            </Pressable>
          );
        }}
      />

      {/* Results Heading */}
      <View style={styles.resultsHeader}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Value-Matched Near You
        </Text>

        <Text style={[styles.count, { color: colors.textSecondary }]}>
          {filteredBooks.length} books
        </Text>
      </View>

      {/* Book Grid */}
      <FlatList
        key="two-columns"
        data={filteredBooks}
        numColumns={2}
        style={styles.bookList}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.bookGrid}
        columnWrapperStyle={styles.column}
        renderItem={({ item }) => <BookCard book={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="book-outline"
              size={42}
              color={colors.textSecondary}
            />

            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No books found
            </Text>

            <Text style={{ color: colors.textSecondary }}>
              Try another search or category.
            </Text>

            <Pressable
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
              style={[styles.clearButton, { backgroundColor: colors.text }]}
            >
              <Text style={{ color: colors.background, fontWeight: '700' }}>
                Clear Filters
              </Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
    paddingHorizontal: 15,
    paddingTop: 16,
    paddingBottom: 12,
  },

  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },

  logo: {
    width: 36,
    height: 36,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brand: { fontSize: 21, fontWeight: '800', flex: 1 },

  notification: {
    width: 38,
    height: 38,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchBox: {
    height: 45,
    marginHorizontal: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  searchInput: { flex: 1, fontSize: 13 },

  categoryScroll: {
    height: 52,
    flexGrow: 0,
    flexShrink: 0,
  },

  categoryContent: {
    paddingHorizontal: 15,
    gap: 8,
    alignItems: 'center',
  },

  category: {
    height: 40,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryText: { fontSize: 13, lineHeight: 18, fontWeight: '600' },

  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 10,
    marginBottom: 11,
  },

  sectionTitle: { fontSize: 15, fontWeight: '800' },

  count: { fontSize: 11, fontWeight: '600' },

  bookList: { flex: 1 },

  bookGrid: { paddingHorizontal: 15, paddingBottom: 20 },

  column: { gap: 10 },

  empty: { alignItems: 'center', marginTop: 60, gap: 10 },

  emptyTitle: { fontSize: 18, fontWeight: '700' },

  clearButton: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 9,
    marginTop: 10,
  },
});