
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
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@react-native-vector-icons/ionicons';

import { sampleBooks } from '@/constants/books';
import { useAppTheme } from '@/context/theme-context';

export default function BookDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  const [saved, setSaved] = useState(false);

  const book = sampleBooks.find((item) => item.id === id);

  if (!book) {
    return (
      <SafeAreaView style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}>
        <Text style={{ color: colors.text }}>Book not found.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: colors.accent }}>Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const matchingBook = sampleBooks.find(
    (item) =>
      item.id !== book.id &&
      Math.abs(item.estimatedValue - book.estimatedValue) <= 500
  );

  const copyLabel =
    book.copyType === 'Original' ? 'Original' : 'Copy';

  const proposeSwap = () => {
    Alert.alert(
      'Swap Proposal',
      `Your proposal for "${book.title}" is ready. Swap requests will be connected to the backend later.`,
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={[
      styles.container,
      { backgroundColor: colors.background },
    ]}>
      <View style={[styles.topBar, { borderBottomColor: colors.border }]}>
        <Pressable onPress={() => router.back()} style={styles.topButton}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>

        <Text style={[styles.topTitle, { color: colors.text }]}>
          Book Details
        </Text>

        <Pressable
          onPress={() => setSaved(!saved)}
          style={styles.topButton}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={colors.text}
          />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.bookHeader}>
          <View style={[
            styles.cover,
            { backgroundColor: book.coverColor },
          ]}>
            <Text style={styles.coverTitle}>{book.title}</Text>
            <Text style={styles.coverSubtitle}>{book.coverText}</Text>
          </View>

          <View style={styles.bookInfo}>
            <Text style={[styles.category, { color: colors.textSecondary }]}>
              {book.category}
            </Text>

            <Text style={[styles.title, { color: colors.text }]}>
              {book.title}
            </Text>

            <Text style={[styles.author, { color: colors.textSecondary }]}>
              by {book.author}
            </Text>

            <View style={styles.badges}>
              <Text style={styles.originalBadge}>{copyLabel}</Text>
              <Text style={styles.conditionBadge}>{book.condition}</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoRow}>
          <InfoBox label="Est. Value" value={`PKR ${book.estimatedValue.toLocaleString('en-PK')}`} colors={colors} />
          <InfoBox label="Edition" value="Hardcover" colors={colors} />
          <InfoBox label="Authenticity" value={copyLabel} colors={colors} />
        </View>

        <View style={[
          styles.meetupCard,
          { backgroundColor: colors.accentSoft, borderColor: colors.border },
        ]}>
          <View style={styles.locationIcon}>
            <Ionicons name="location" size={21} color={colors.text} />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={[styles.cardHeading, { color: colors.text }]}>
              Suggested Midpoint
            </Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              Central Station Cafe · {book.location}
            </Text>
          </View>

          <Pressable
            onPress={() => Alert.alert('Meetup Location', 'Meetup map integration will be added with the backend.')}
          >
            <Text style={[styles.mapText, { color: colors.text }]}>
              View map
            </Text>
          </Pressable>
        </View>

        <View style={[
          styles.ownerCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}>
          <View style={styles.ownerHeader}>
            <View style={[styles.ownerAvatar, { backgroundColor: colors.accentSoft }]}>
              <Ionicons name="person" size={23} color={colors.accent} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={[styles.ownerName, { color: colors.text }]}>
                {book.owner}
              </Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                4.9 rating · 14 swaps
              </Text>
            </View>

            <Text style={styles.verified}>Verified</Text>
          </View>

          <Text style={[styles.ownerDescription, { color: colors.textSecondary }]}>
            Book is listed by {book.owner}. Contact the owner to discuss
            condition, exchange details, and a convenient public meetup.
          </Text>
        </View>

        <View style={styles.offerHeader}>
          <Text style={[styles.cardHeading, { color: colors.text }]}>
            Offer From Your Shelf
          </Text>

          <Text style={styles.matchBadge}>Value Match</Text>
        </View>

        {matchingBook ? (
          <Pressable style={[
            styles.offerCard,
            { backgroundColor: colors.card, borderColor: colors.accent },
          ]}>
            <View style={[
              styles.offerCover,
              { backgroundColor: matchingBook.coverColor },
            ]}>
              <Ionicons name="book" size={25} color="#FFFFFF" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={[styles.offerTitle, { color: colors.text }]}>
                {matchingBook.title}
              </Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {matchingBook.copyType === 'Original' ? 'Original' : 'Copy'} · {matchingBook.condition}
              </Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.offerPrice, { color: colors.text }]}>
                PKR {matchingBook.estimatedValue.toLocaleString('en-PK')}
              </Text>
              <Text style={{ color: '#2E8050', fontSize: 11 }}>
                Value Match
              </Text>
            </View>
          </Pressable>
        ) : (
          <Text style={{ color: colors.textSecondary }}>
            No matching books are currently available.
          </Text>
        )}

        <View style={{ height: 90 }} />
      </ScrollView>

      <View style={[
        styles.bottomActions,
        { backgroundColor: colors.card, borderTopColor: colors.border },
      ]}>
        <Pressable
          onPress={() => Alert.alert('Chat', 'Messaging will be connected to the backend.')}
          style={[styles.messageButton, { backgroundColor: '#70727C' }]}
        >
          <Ionicons name="chatbubble-outline" size={17} color="#FFFFFF" />
          <Text style={styles.buttonText}>Message</Text>
        </Pressable>

        <Pressable
          onPress={proposeSwap}
          style={[styles.proposeButton, { backgroundColor: colors.text }]}
        >
          <Text style={[styles.buttonText, { color: colors.background }]}>
            Propose Swap
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function InfoBox({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: {
    card: string;
    border: string;
    text: string;
    textSecondary: string;
  };
}) {
  return (
    <View style={[
      styles.infoBox,
      { backgroundColor: colors.card, borderColor: colors.border },
    ]}>
      <Text style={{ color: colors.textSecondary, fontSize: 10 }}>
        {label}
      </Text>
      <Text style={{ color: colors.text, fontWeight: '700', fontSize: 12, marginTop: 5 }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    height: 52,
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  topButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  content: {
    padding: 15,
  },
  bookHeader: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 20,
  },
  cover: {
    width: 116,
    height: 137,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  coverTitle: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 17,
    textAlign: 'center',
  },
  coverSubtitle: {
    color: '#FFFFFF',
    fontSize: 9,
    marginTop: 10,
  },
  bookInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  category: {
    fontSize: 11,
    marginBottom: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 27,
  },
  author: {
    fontSize: 13,
    marginTop: 6,
  },
  badges: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  originalBadge: {
    backgroundColor: '#70727C',
    color: '#FFFFFF',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 15,
    fontSize: 10,
  },
  conditionBadge: {
    backgroundColor: '#FDBF68',
    color: '#4B3317',
    overflow: 'hidden',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 15,
    fontSize: 10,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 7,
    marginBottom: 18,
  },
  infoBox: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  meetupCard: {
    borderWidth: 1,
    borderRadius: 13,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 17,
  },
  locationIcon: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#FDBF68',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHeading: {
    fontSize: 14,
    fontWeight: '800',
  },
  description: {
    fontSize: 11,
    marginTop: 4,
  },
  mapText: {
    fontSize: 11,
    textDecorationLine: 'underline',
  },
  ownerCard: {
    borderRadius: 13,
    borderWidth: 1,
    padding: 14,
    marginBottom: 21,
  },
  ownerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ownerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ownerName: {
    fontSize: 14,
    fontWeight: '800',
  },
  verified: {
    backgroundColor: '#E1E2ED',
    color: '#4B3317',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    fontSize: 10,
    fontWeight: '700',
  },
  ownerDescription: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 13,
  },
  offerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 11,
  },
  matchBadge: {
    backgroundColor: '#FDBF68',
    color: '#4B3317',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    fontSize: 10,
    fontWeight: '700',
  },
  offerCard: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  offerCover: {
    width: 42,
    height: 54,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offerTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  offerPrice: {
    fontSize: 12,
    fontWeight: '800',
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingBottom: 20,
    borderTopWidth: 1,
    flexDirection: 'row',
    gap: 10,
  },
  messageButton: {
    flex: 1,
    height: 43,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  proposeButton: {
    flex: 1,
    height: 43,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
