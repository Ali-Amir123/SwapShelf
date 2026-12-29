
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  useColorScheme,
} from 'react-native';
import { router } from 'expo-router';

import { Colors } from '@/constants/theme';
import type { Book } from '@/constants/books';

type BookCardProps = {
  book: Book;
};

export function BookCard({ book }: BookCardProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

 <Pressable
  onPress={() =>
    router.push({
      pathname: '/tabs/book/[id]' as any,
      params: { id: book.id },
    })
  }
  style={({ pressed }) => [
    styles.card,
    {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      {/* Book cover */}
      <View
        style={[
          styles.cover,
          { backgroundColor: book.coverColor },
        ]}
      >
        <View style={styles.copyBadge}>
          <Text style={styles.copyText}>
            {book.copyType}
          </Text>
        </View>

        <Text style={styles.coverTitle}>
          {book.title}
        </Text>

        <Text style={styles.coverSubtitle}>
          {book.coverText}
        </Text>
      </View>

      {/* Book information */}
      <Text
        style={[styles.category, { color: colors.textSecondary }]}
      >
        {book.category} · {book.location}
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
        {book.author}
      </Text>

      {/* Price and condition */}
      <View style={[
        styles.footer,
        { borderTopColor: colors.border },
      ]}>
        <Text style={[styles.price, { color: colors.text }]}>
          PKR {book.estimatedValue.toLocaleString('en-PK')}
        </Text>

        <View
          style={[
            styles.conditionBadge,
            { backgroundColor: colors.accentSoft },
          ]}
        >
          <Text style={[
            styles.conditionText,
            { color: colors.accent },
          ]}>
            {book.condition}
          </Text>
        </View>
      </View>
    </Pressable>
  ;
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 8,
    marginBottom: 12,
  },

  cover: {
    height: 150,
    width: '100%',
    borderRadius: 8,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  copyBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#70727C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },

  copyText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },

  coverTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },

  coverSubtitle: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '600',
    marginTop: 9,
    letterSpacing: 0.5,
  },

  category: {
    fontSize: 10,
    marginTop: 9,
    marginBottom: 4,
  },

  title: {
    fontSize: 14,
    fontWeight: '800',
    minHeight: 36,
  },

  author: {
    fontSize: 11,
    marginTop: 3,
    marginBottom: 9,
  },

  footer: {
    borderTopWidth: 1,
    paddingTop: 8,
    gap: 5,
  },

  price: {
    fontSize: 13,
    fontWeight: '800',
  },

  conditionBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },

  conditionText: {
    fontSize: 9,
    fontWeight: '700',
  },
});
