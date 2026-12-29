
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@react-native-vector-icons/ionicons';

import type { Book } from '@/constants/books';
import { useAppTheme } from '@/context/theme-context';

type BookCardProps = {
  book: Book;
};

export default function BookCard({ book }: BookCardProps) {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  const handlePress = () => {
    router.push({
      pathname: '/tabs/book/[id]' as any,
      params: {
        id: String(book.id),
      },
    });
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressedCard,
      ]}
    >
      {/* Book Cover */}
      <View
        style={[
          styles.cover,
          { backgroundColor: book.coverColor },
        ]}
      >
        <Text style={styles.coverText}>
          {book.coverText}
        </Text>
      </View>

      {/* Book Information */}
      <View style={styles.info}>
        <View style={styles.badgeRow}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>
              {book.copyType}
            </Text>
          </View>

          <Text style={styles.condition}>
            {book.condition}
          </Text>
        </View>

        <Text
          style={styles.title}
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

        <View style={styles.bottomRow}>
          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={13}
              color={colors.textSecondary}
            />
            <Text
              style={styles.location}
              numberOfLines={1}
            >
              {book.location}
            </Text>
          </View>

          <Text style={styles.price}>
            Rs. {book.estimatedValue}
          </Text>
        </View>

        <View style={styles.categoryRow}>
          <Text style={styles.category}>
            {book.category}
          </Text>

          <Ionicons
            name="arrow-forward"
            size={15}
            color={colors.accent}
          />
        </View>
      </View>
    </Pressable>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: colors.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 10,
      marginBottom: 12,
      overflow: 'hidden',
    },

    pressedCard: {
      opacity: 0.75,
    },

    cover: {
      width: '100%',
      height: 145,
      borderRadius: 9,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 12,
      marginBottom: 11,
    },

    coverText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '800',
      textAlign: 'center',
    },

    info: {
      flex: 1,
    },

    badgeRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 7,
    },

    typeBadge: {
      backgroundColor: colors.accentSoft,
      paddingHorizontal: 7,
      paddingVertical: 4,
      borderRadius: 5,
    },

    typeText: {
      color: colors.text,
      fontSize: 9,
      fontWeight: '700',
    },

    condition: {
      color: colors.textSecondary,
      fontSize: 10,
    },

    title: {
      color: colors.text,
      fontSize: 14,
      fontWeight: '800',
      lineHeight: 19,
      minHeight: 38,
    },

    author: {
      color: colors.textSecondary,
      fontSize: 11,
      marginTop: 4,
    },

    bottomRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 10,
      gap: 5,
    },

    locationRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      gap: 3,
    },

    location: {
      color: colors.textSecondary,
      fontSize: 10,
      flexShrink: 1,
    },

    price: {
      color: colors.text,
      fontSize: 12,
      fontWeight: '800',
    },

    categoryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 9,
      paddingTop: 8,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },

    category: {
      color: colors.accent,
      fontSize: 10,
      fontWeight: '700',
    },
  });
