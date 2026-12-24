
import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { Book } from '@/constants/books';

type Props = {
  book: Book;
  palette: typeof Colors.light;
  compact?: boolean;
};

export function BookCard({
  book,
  palette,
  compact = false,
}: Props) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.card,
          borderColor: palette.border,
        },
        compact && styles.compact,
      ]}
    >
      <View
        style={[
          styles.cover,
          { backgroundColor: book.coverColor },
        ]}
      >
        <Text style={styles.coverBrand}>SWAPSHELF</Text>

        <Text style={styles.coverTitle}>
          {book.coverText}
        </Text>

        <Text style={styles.coverCategory}>
          {book.category.toUpperCase()}
        </Text>
      </View>

      <View style={styles.details}>
        <Text
          style={[styles.category, { color: palette.accent }]}
        >
          {book.category}
        </Text>

        <Text
          style={[styles.title, { color: palette.text }]}
          numberOfLines={2}
        >
          {book.title}
        </Text>

        <Text
          style={[styles.author, { color: palette.textSecondary }]}
          numberOfLines={1}
        >
          by {book.author}
        </Text>

        <View style={styles.tags}>
          <View
            style={[
              styles.tag,
              { backgroundColor: palette.accentSoft },
            ]}
          >
            <Text style={[styles.tagText, { color: palette.accent }]}>
              {book.copyType}
            </Text>
          </View>

          <View
            style={[
              styles.tag,
              { backgroundColor: palette.backgroundElement },
            ]}
          >
            <Text
              style={[
                styles.tagText,
                { color: palette.textSecondary },
              ]}
            >
              {book.condition}
            </Text>
          </View>
        </View>

        <View style={styles.bottom}>
          <Text style={[styles.price, { color: palette.text }]}>
            PKR {book.estimatedValue.toLocaleString('en-PK')}
          </Text>

          <Text
            style={[
              styles.location,
              { color: palette.textSecondary },
            ]}
          >
            {book.location}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    gap: 14,
    marginBottom: 12,
    overflow: 'hidden',
  },
  compact: {
    width: 300,
    marginRight: 12,
    marginBottom: 0,
  },
  cover: {
    width: 100,
    height: 142,
    borderRadius: 8,
    padding: 9,
    justifyContent: 'space-between',
  },
  coverBrand: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1,
  },
  coverTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 19,
  },
  coverCategory: {
    color: '#FFFFFF',
    fontSize: 8,
    letterSpacing: 1,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
    gap: 5,
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 21,
  },
  author: {
    fontSize: 12,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 4,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  bottom: {
    marginTop: 5,
    gap: 3,
  },
  price: {
    fontSize: 13,
    fontWeight: '800',
  },
  location: {
    fontSize: 11,
  },
});
