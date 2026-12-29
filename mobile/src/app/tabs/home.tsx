
import { useState } from 'react';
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
import Ionicons from '@react-native-vector-icons/ionicons';

import { sampleBooks } from '@/constants/books';
import { useAppTheme } from '@/context/theme-context';

type FilterType = 'All' | 'Available' | 'In Swap';

const inSwapIds = ['4'];

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const [filter, setFilter] = useState<FilterType>('All');

  const myBooks = sampleBooks.slice(1, 4);

  const filteredBooks = myBooks.filter((book) => {
    if (filter === 'Available') {
      return !inSwapIds.includes(String(book.id));
    }

    if (filter === 'In Swap') {
      return inSwapIds.includes(String(book.id));
    }

    return true;
  });

  const availableCount = myBooks.filter(
    (book) => !inSwapIds.includes(String(book.id))
  ).length;

  const swapCount = myBooks.length - availableCount;

  const openBook = (bookId: string | number) => {
    router.push({
      pathname: '/tabs/book/[id]' as any,
      params: { id: String(bookId) },
    });
  };

  const handleAddBook = () => {
    Alert.alert(
      'Coming Soon',
      'The Add Book feature will be available soon.'
    );
  };

  const styles = createStyles(colors);

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top']}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Ionicons
              name="book"
              size={21}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.brand}>SwapShelf</Text>

          <Pressable
            style={styles.notification}
            onPress={() => router.push('/tabs/notifications' as any)}
          >
            <Ionicons
              name="notifications-outline"
              size={21}
              color={colors.text}
            />
          </Pressable>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatar}>
              <Ionicons
                name="person"
                size={27}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Alex Rivera</Text>
              <View style={styles.locationRow}>
                <Ionicons
                  name="location-outline"
                  size={14}
                  color={colors.textSecondary}
                />
                <Text style={styles.location}>Karachi, Pakistan</Text>
              </View>
            </View>

            <Pressable
              onPress={() => router.push('/tabs/profile' as any)}
              style={styles.editButton}
            >
              <Ionicons
                name="create-outline"
                size={19}
                color={colors.text}
              />
            </Pressable>
          </View>

          <Text style={styles.bio}>
            Book lover. Always looking for my next great read.
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{myBooks.length}</Text>
              <Text style={styles.statLabel}>My Books</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <Text style={styles.statNumber}>{availableCount}</Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.stat}>
              <Text style={styles.statNumber}>{swapCount}</Text>
              <Text style={styles.statLabel}>In Swap</Text>
            </View>
          </View>
        </View>

        {/* Bookshelf Heading */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>My Bookshelf</Text>
            <Text style={styles.sectionSubtitle}>
              Manage your listed books
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={handleAddBook}
          >
            <Ionicons
              name="add"
              size={19}
              color="#FFFFFF"
            />
            <Text style={styles.addButtonText}>Add Book</Text>
          </Pressable>
        </View>

        {/* Filters */}
        <View style={styles.filterRow}>
          {(['All', 'Available', 'In Swap'] as FilterType[]).map(
            (item) => {
              const selected = filter === item;

              return (
                <Pressable
                  key={item}
                  onPress={() => setFilter(item)}
                  style={[
                    styles.filterButton,
                    selected && styles.activeFilter,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      selected && styles.activeFilterText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              );
            }
          )}
        </View>

        {/* Book List */}
        <View style={styles.bookList}>
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => {
              const isInSwap = inSwapIds.includes(String(book.id));

              return (
                <Pressable
                  key={book.id}
                  onPress={() => openBook(book.id)}
                  style={({ pressed }) => [
                    styles.bookCard,
                    pressed && styles.pressedCard,
                  ]}
                >
                  <View
                    style={[
                      styles.bookCover,
                      { backgroundColor: book.coverColor },
                    ]}
                  >
                    <Text style={styles.coverText}>
                      {book.coverText}
                    </Text>
                  </View>

                  <View style={styles.bookInfo}>
                    <View style={styles.bookBadges}>
                      <Text style={styles.copyType}>
                        {book.copyType}
                      </Text>

                      <Text style={styles.condition}>
                        {book.condition}
                      </Text>
                    </View>

                    <Text
                      style={styles.bookTitle}
                      numberOfLines={2}
                    >
                      {book.title}
                    </Text>

                    <Text
                      style={styles.author}
                      numberOfLines={1}
                    >
                      {book.author}
                    </Text>

                    <Text style={styles.category}>
                      {book.category}
                    </Text>

                    <Text style={styles.price}>
                      Rs. {book.estimatedValue}
                    </Text>
                  </View>

                  <View style={styles.bookRight}>
                    <View
                      style={[
                        styles.statusBadge,
                        isInSwap
                          ? styles.swapBadge
                          : styles.availableBadge,
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          isInSwap
                            ? styles.swapText
                            : styles.availableText,
                        ]}
                      >
                        {isInSwap ? '1 Offer' : 'Available'}
                      </Text>
                    </View>

                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={colors.textSecondary}
                    />
                  </View>
                </Pressable>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="book-outline"
                size={38}
                color={colors.textSecondary}
              />
              <Text style={styles.emptyTitle}>No books found</Text>
              <Text style={styles.emptyDescription}>
                There are no books in this category yet.
              </Text>
            </View>
          )}
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },

    container: {
      flex: 1,
    },

    content: {
      paddingHorizontal: 15,
      paddingTop: 22,
      paddingBottom: 25,
    },

    brandRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
      marginBottom: 22,
    },

    logo: {
      width: 39,
      height: 39,
      borderRadius: 11,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },

    brand: {
      flex: 1,
      fontSize: 22,
      fontWeight: '800',
      color: colors.text,
    },

    notification: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      alignItems: 'center',
      justifyContent: 'center',
    },

    profileCard: {
      backgroundColor: colors.card,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 16,
      marginBottom: 27,
    },

    profileTop: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    avatar: {
      width: 51,
      height: 51,
      borderRadius: 26,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },

    profileInfo: {
      flex: 1,
      marginLeft: 12,
    },

    profileName: {
      fontSize: 17,
      fontWeight: '800',
      color: colors.text,
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 4,
      gap: 3,
    },

    location: {
      fontSize: 12,
      color: colors.textSecondary,
    },

    editButton: {
      width: 35,
      height: 35,
      borderRadius: 18,
      backgroundColor: colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },

    bio: {
      color: colors.textSecondary,
      fontSize: 13,
      marginTop: 15,
      lineHeight: 19,
    },

    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      marginTop: 19,
      paddingTop: 15,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },

    stat: {
      alignItems: 'center',
      flex: 1,
    },

    statNumber: {
      color: colors.text,
      fontSize: 19,
      fontWeight: '800',
    },

    statLabel: {
      color: colors.textSecondary,
      fontSize: 11,
      marginTop: 3,
    },

    statDivider: {
      height: 31,
      width: 1,
      backgroundColor: colors.border,
    },

    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 17,
    },

    sectionTitle: {
      fontSize: 20,
      fontWeight: '800',
      color: colors.text,
    },

    sectionSubtitle: {
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 4,
    },

    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.accent,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 10,
      gap: 4,
    },

    addButtonText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: '700',
    },

    filterRow: {
      flexDirection: 'row',
      gap: 9,
      marginBottom: 16,
    },

    filterButton: {
      paddingHorizontal: 17,
      paddingVertical: 9,
      borderRadius: 20,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
    },

    activeFilter: {
      backgroundColor: colors.accent,
      borderColor: colors.accent,
    },

    filterText: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.textSecondary,
    },

    activeFilterText: {
      color: '#FFFFFF',
    },

    bookList: {
      gap: 12,
    },

    bookCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 11,
      gap: 11,
    },

    pressedCard: {
      opacity: 0.75,
    },

    bookCover: {
      width: 68,
      height: 94,
      borderRadius: 7,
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

    bookInfo: {
      flex: 1,
      justifyContent: 'center',
    },

    bookBadges: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 5,
      marginBottom: 6,
    },

    copyType: {
      color: colors.accent,
      fontSize: 10,
      fontWeight: '700',
    },

    condition: {
      color: colors.textSecondary,
      fontSize: 10,
    },

    bookTitle: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '800',
    },

    author: {
      color: colors.textSecondary,
      fontSize: 11,
      marginTop: 4,
    },

    category: {
      color: colors.textSecondary,
      fontSize: 10,
      marginTop: 5,
    },

    price: {
      color: colors.text,
      fontSize: 12,
      fontWeight: '800',
      marginTop: 6,
    },

    bookRight: {
      alignItems: 'center',
      justifyContent: 'space-between',
      alignSelf: 'stretch',
      paddingVertical: 3,
    },

    statusBadge: {
      paddingHorizontal: 7,
      paddingVertical: 5,
      borderRadius: 7,
    },

    availableBadge: {
      backgroundColor: colors.accentSoft,
    },

    swapBadge: {
      backgroundColor: '#FFF0D9',
    },

    statusText: {
      fontSize: 9,
      fontWeight: '700',
    },

    availableText: {
      color: colors.text,
    },

    swapText: {
      color: '#A66B22',
    },

    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 45,
      backgroundColor: colors.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
    },

    emptyTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '700',
      marginTop: 12,
    },

    emptyDescription: {
      color: colors.textSecondary,
      fontSize: 12,
      marginTop: 5,
    },

    bottomSpace: {
      height: 20,
    },
  });
