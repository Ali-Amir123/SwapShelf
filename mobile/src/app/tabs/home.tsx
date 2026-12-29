
import { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { sampleBooks } from '@/constants/books';
import { useAppTheme } from '@/context/theme-context';

type ShelfFilter = 'All' | 'Available' | 'In Swap';

export default function HomeScreen() {
  const { colors } = useAppTheme();

  const [filter, setFilter] = useState<ShelfFilter>('All');

  // Temporary user books until backend integration
  const myBooks = sampleBooks.slice(1, 4);

  const inSwapIds = ['4'];

  const filteredBooks = useMemo(() => {
    if (filter === 'Available') {
      return myBooks.filter(
        (book) => !inSwapIds.includes(book.id)
      );
    }

    if (filter === 'In Swap') {
      return myBooks.filter(
        (book) => inSwapIds.includes(book.id)
      );
    }

    return myBooks;
  }, [filter]);

  const availableCount = myBooks.filter(
    (book) => !inSwapIds.includes(book.id)
  ).length;

  const inSwapCount = myBooks.length - availableCount;

  const handleAddBook = () => {
    Alert.alert(
      'Add a Book',
      'The Add Book screen will be implemented next.'
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      edges={['top']}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.brandRow}>
          <View
            style={[
              styles.logo,
              { backgroundColor: colors.text },
            ]}
          >
            <Ionicons
              name="book"
              size={19}
              color={colors.background}
            />
          </View>

          <Text style={[styles.brand, { color: colors.text }]}>
            SwapShelf
          </Text>

          <Pressable
            onPress={() => router.push('/tabs/notifications')}
            style={[
              styles.notification,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Ionicons
              name="notifications-outline"
              size={21}
              color={colors.text}
            />
          </Pressable>
        </View>

        {/* Profile Card */}
        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <View style={styles.profileHeader}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <Ionicons
                name="person"
                size={27}
                color={colors.accent}
              />
            </View>

            <View style={styles.profileInfo}>
              <Text style={[styles.name, { color: colors.text }]}>
                Alex Rivera
              </Text>

              <Text
                style={[
                  styles.handle,
                  { color: colors.textSecondary },
                ]}
              >
                @alex.reads · Karachi
              </Text>
            </View>

            <Pressable
              onPress={() => router.push('/tabs/profile')}
              style={styles.editButton}
            >
              <Ionicons
                name="create-outline"
                size={22}
                color={colors.accent}
              />
            </Pressable>
          </View>

          <Text
            style={[
              styles.bio,
              { color: colors.textSecondary },
            ]}
          >
            Literary fiction, sci-fi, and design classics.
            Happy to meet halfway at local cafes on
            weekday evenings.
          </Text>

          {/* Statistics */}
          <View
            style={[
              styles.stats,
              { borderTopColor: colors.border },
            ]}
          >
            <Stat
              number="12"
              label="Swaps Done"
              color={colors.text}
            />

            <Stat
              number="4.9"
              label="Rating"
              color={colors.text}
            />

            <Stat
              number={String(myBooks.length)}
              label="On Shelf"
              color={colors.text}
            />
          </View>
        </View>

        {/* Shelf Heading */}
        <View style={styles.shelfHeader}>
          <View>
            <Text
              style={[
                styles.shelfTitle,
                { color: colors.text },
              ]}
            >
              My Books Shelf
            </Text>

            <Text
              style={[
                styles.shelfSubtitle,
                { color: colors.textSecondary },
              ]}
            >
              Manage your listed books
            </Text>
          </View>

          <Pressable
            onPress={handleAddBook}
            style={[
              styles.addButton,
              { backgroundColor: colors.text },
            ]}
          >
            <Ionicons
              name="add"
              size={18}
              color={colors.background}
            />

            <Text
              style={[
                styles.addText,
                { color: colors.background },
              ]}
            >
              Add Book
            </Text>
          </Pressable>
        </View>

        {/* Filters */}
        <View style={styles.filters}>
          {(
            ['All', 'Available', 'In Swap'] as ShelfFilter[]
          ).map((item) => {
            const selected = filter === item;

            const count =
              item === 'All'
                ? myBooks.length
                : item === 'Available'
                  ? availableCount
                  : inSwapCount;

            return (
              <Pressable
                key={item}
                onPress={() => setFilter(item)}
                style={[
                  styles.filterButton,
                  {
                    backgroundColor: selected
                      ? colors.text
                      : colors.card,
                    borderColor: selected
                      ? colors.text
                      : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    color: selected
                      ? colors.background
                      : colors.text,
                    fontSize: 12,
                    fontWeight: '600',
                  }}
                >
                  {item} ({count})
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Book List */}
        <View style={styles.bookList}>
          {filteredBooks.map((book) => {
            const isInSwap = inSwapIds.includes(book.id);

            return (
              <Pressable
                key={book.id}
                onPress={() =>
                  router.push({
                    pathname: '/tabs/book/[id]' as any,
                    params: { id: book.id },
                    })
                  }
                style={({ pressed }) => [
                  styles.bookRow,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                {/* Book Cover */}
                <View
                  style={[
                    styles.cover,
                    { backgroundColor: book.coverColor },
                  ]}
                >
                  <Text
                    style={styles.coverText}
                    numberOfLines={4}
                  >
                    {book.title}
                  </Text>

                  <Text style={styles.coverSubtitle}>
                    {book.coverText}
                  </Text>
                </View>

                {/* Book Details */}
                <View style={styles.bookInfo}>
                  <View style={styles.badges}>
                    <View style={styles.originalBadge}>
                      <Text style={styles.badgeText}>
                        {book.copyType}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.conditionBadge,
                        { backgroundColor: colors.accentSoft },
                      ]}
                    >
                      <Text
                        style={[
                          styles.conditionText,
                          { color: colors.accent },
                        ]}
                      >
                        {book.condition}
                      </Text>
                    </View>
                  </View>

                  <Text
                    style={[
                      styles.bookTitle,
                      { color: colors.text },
                    ]}
                    numberOfLines={2}
                  >
                    {book.title}
                  </Text>

                  <Text
                    style={[
                      styles.author,
                      { color: colors.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    {book.author}
                  </Text>

                  <Text
                    style={[
                      styles.category,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {book.category}
                  </Text>
                </View>

                {/* Price and Status */}
                <View style={styles.bookRight}>
                  <Text
                    style={[
                      styles.price,
                      { color: colors.text },
                    ]}
                  >
                    PKR{' '}
                    {book.estimatedValue.toLocaleString('en-PK')}
                  </Text>

                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor: isInSwap
                          ? colors.accentSoft
                          : colors.backgroundElement,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.status,
                        { color: colors.accent },
                      ]}
                    >
                      {isInSwap ? 'In Swap' : 'Available'}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color={colors.textSecondary}
                  />
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Empty State */}
        {filteredBooks.length === 0 && (
          <View style={styles.empty}>
            <Ionicons
              name="library-outline"
              size={42}
              color={colors.textSecondary}
            />

            <Text
              style={[
                styles.emptyTitle,
                { color: colors.text },
              ]}
            >
              No books found
            </Text>

            <Text
              style={[
                styles.emptyText,
                { color: colors.textSecondary },
              ]}
            >
              There are no books in this category yet.
            </Text>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// Statistics Component
function Stat({
  number,
  label,
  color,
}: {
  number: string;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statNumber, { color }]}>
        {number}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 15,
    paddingTop: 30,
    paddingBottom: 25,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 17,
  },

  logo: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brand: {
    flex: 1,
    fontSize: 21,
    fontWeight: '800',
  },

  notification: {
    width: 38,
    height: 38,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileCard: {
    borderRadius: 15,
    borderWidth: 1,
    padding: 15,
  },

  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  avatar: {
    width: 53,
    height: 53,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileInfo: {
    flex: 1,
  },

  name: {
    fontSize: 19,
    fontWeight: '800',
  },

  handle: {
    fontSize: 12,
    marginTop: 4,
  },

  editButton: {
    padding: 5,
  },

  bio: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 14,
  },

  stats: {
    flexDirection: 'row',
    borderTopWidth: 1,
    marginTop: 15,
    paddingTop: 13,
  },

  stat: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    fontSize: 18,
    fontWeight: '800',
  },

  statLabel: {
    color: '#827366',
    fontSize: 11,
    marginTop: 4,
  },

  shelfHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 26,
    marginBottom: 15,
  },

  shelfTitle: {
    fontSize: 20,
    fontWeight: '800',
  },

  shelfSubtitle: {
    fontSize: 11,
    marginTop: 4,
  },

  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 4,
  },

  addText: {
    fontSize: 12,
    fontWeight: '700',
  },

  filters: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },

  filterButton: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderWidth: 1,
    borderRadius: 20,
  },

  bookList: {
    gap: 10,
  },

  bookRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 13,
    padding: 10,
    gap: 10,
  },

  cover: {
    width: 65,
    height: 94,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },

  coverText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center',
  },

  coverSubtitle: {
    color: '#FFFFFF',
    fontSize: 7,
    marginTop: 6,
    textAlign: 'center',
  },

  bookInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginBottom: 7,
  },

  originalBadge: {
    backgroundColor: '#70727C',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 12,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },

  conditionBadge: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 12,
  },

  conditionText: {
    fontSize: 9,
    fontWeight: '700',
  },

  bookTitle: {
    fontSize: 13,
    fontWeight: '800',
    lineHeight: 18,
  },

  author: {
    fontSize: 10,
    marginTop: 5,
  },

  category: {
    fontSize: 10,
    marginTop: 4,
  },

  bookRight: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    alignSelf: 'stretch',
    paddingVertical: 4,
  },

  price: {
    fontSize: 11,
    fontWeight: '800',
  },

  statusBadge: {
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 12,
  },

  status: {
    fontSize: 9,
    fontWeight: '700',
  },

  empty: {
    alignItems: 'center',
    marginTop: 55,
    gap: 10,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
  },

  emptyText: {
    fontSize: 12,
  },
});
