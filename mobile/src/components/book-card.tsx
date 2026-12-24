
import {
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';

import { Colors } from '@/constants/theme';
import type { Book } from '@/constants/books';

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.content}>
        {/* Book cover */}
        <View
          style={[
            styles.cover,
            { backgroundColor: book.coverColor },
          ]}
        >
          <Text style={styles.coverTitle}>{book.title}</Text>
          <Text style={styles.coverSubtitle}>{book.coverText}</Text>
        </View>

        {/* Book information */}
        <View style={styles.details}>
          <Text
            style={[styles.category, { color: colors.accent }]}
          >
            {book.category}
          </Text>

          <Text
            style={[styles.title, { color: colors.text }]}
            numberOfLines={2}
          >
            {book.title}
          </Text>

          <Text
            style={[styles.author, { color: colors.textSecondary }]}
            numberOfLines={1}
          >
            by {book.author}
          </Text>

          <View style={styles.tags}>
            <View
              style={[
                styles.tag,
                { backgroundColor: colors.accentSoft },
              ]}
            >
              <Text style={[styles.tagText, { color: colors.accent }]}>
                {book.copyType}
              </Text>
            </View>

            <View
              style={[
                styles.tag,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              <Text style={[styles.tagText, { color: colors.textSecondary }]}>
                {book.condition}
              </Text>
            </View>
          </View>

          <Text style={[styles.price, { color: colors.text }]}>
            PKR {book.estimatedValue.toLocaleString('en-PK')}
          </Text>

          <Text style={[styles.location, { color: colors.textSecondary }]}>
            {book.location} · Listed by {book.owner}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 9,
    padding: 12,
    marginBottom: 14,
  },
  content: {
    flexDirection: 'row',
    gap: 14,
  },
  cover: {
    width: 105,
    height: 145,
    borderRadius: 5,
    padding: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coverTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 18,
  },
  coverSubtitle: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  category: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  author: {
    fontSize: 12,
    marginBottom: 9,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 9,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  location: {
    fontSize: 10,
  },
});
