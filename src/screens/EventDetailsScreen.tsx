import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, DIMENSIONS } from '../constants';
import { Button } from '../components/Button';
import { useEvents } from '../contexts/EventsContext';
import { useLanguage } from '../hooks/useLanguage';
import { Event } from '../types';
import i18n from '../utils/localization';

const { width } = Dimensions.get('window');

interface EventDetailsScreenProps {
  navigation: any;
  route: {
    params: {
      event: Event;
    };
  };
}

export const EventDetailsScreen: React.FC<EventDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const { event } = route.params;
  const { toggleFavorite, isFavorite } = useEvents();
  const { isRTL } = useLanguage();

  const formatDate = (dateString: string, timeString?: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    
    let formattedDate = date.toLocaleDateString('en-US', options);
    
    if (timeString) {
      const time = new Date(`2000-01-01T${timeString}`);
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };
      formattedDate += ` at ${time.toLocaleTimeString('en-US', timeOptions)}`;
    }
    
    return formattedDate;
  };

  const formatPrice = (priceRanges?: Array<{ min: number; max: number; currency: string }>) => {
    if (!priceRanges || priceRanges.length === 0) {
      return 'Price not available';
    }
    
    const price = priceRanges[0];
    if (price.min === price.max) {
      return `${price.currency} ${price.min}`;
    }
    
    return `${price.currency} ${price.min} - ${price.max}`;
  };

  const getEventImage = () => {
    if (event.images && event.images.length > 0) {
      return event.images[0].url;
    }
    return 'https://via.placeholder.com/400x250/CCCCCC/666666?text=No+Image';
  };

  const getVenueInfo = () => {
    const venue = event._embedded?.venues?.[0];
    if (!venue) return null;

    return {
      name: venue.name,
      address: venue.address,
      location: venue.location,
    };
  };

  const handleBuyTickets = () => {
    if (event.url) {
      Linking.openURL(event.url).catch(() => {
        Alert.alert('Error', 'Could not open ticket link');
      });
    } else {
      Alert.alert('Info', 'Ticket link not available');
    }
  };

  const handleFavoritePress = () => {
    toggleFavorite(event);
  };

  const venueInfo = getVenueInfo();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: getEventImage() }} style={styles.image} />
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavoritePress}
        >
          <Ionicons
            name={isFavorite(event.id) ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite(event.id) ? COLORS.favorite : 'white'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Event Title */}
        <Text style={styles.title}>{event.name}</Text>

        {/* Date and Time */}
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoLabel}>{i18n.t('date')}:</Text>
            <Text style={styles.infoValue}>
              {formatDate(event.dates.start.localDate, event.dates.start.localTime)}
            </Text>
          </View>
        </View>

        {/* Venue */}
        {venueInfo && (
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={20} color={COLORS.primary} />
              <Text style={styles.infoLabel}>{i18n.t('venue')}:</Text>
              <Text style={styles.infoValue}>{venueInfo.name}</Text>
            </View>
            <Text style={styles.address}>
              {venueInfo.address.line1}, {venueInfo.address.city}{venueInfo.address.state?.stateCode ? `, ${venueInfo.address.state.stateCode}` : ''} {venueInfo.address.postalCode}
            </Text>
          </View>
        )}

        {/* Price */}
        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Ionicons name="pricetag-outline" size={20} color={COLORS.primary} />
            <Text style={styles.infoLabel}>{i18n.t('price')}:</Text>
            <Text style={styles.infoValue}>{formatPrice(event.priceRanges)}</Text>
          </View>
        </View>

        {/* Category */}
        {event.classifications && event.classifications.length > 0 && (
          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Ionicons name="grid-outline" size={20} color={COLORS.primary} />
              <Text style={styles.infoLabel}>{i18n.t('category')}:</Text>
              <Text style={styles.infoValue}>
                {event.classifications[0].segment?.name || event.classifications[0].genre?.name}
              </Text>
            </View>
          </View>
        )}

        {/* Map */}
        {venueInfo?.location && (
          <View style={styles.mapSection}>
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.mapFallback}>
              <Ionicons name="location" size={48} color={COLORS.primary} />
              <Text style={styles.mapFallbackText}>{venueInfo.name}</Text>
              <Text style={styles.mapFallbackAddress}>
                {venueInfo.address.line1}, {venueInfo.address.city}{venueInfo.address.state?.stateCode ? `, ${venueInfo.address.state.stateCode}` : ''}
              </Text>
              <Text style={styles.mapFallbackCoordinates}>
                {venueInfo.location.latitude}, {venueInfo.location.longitude}
              </Text>
              <TouchableOpacity
                style={styles.openMapsButton}
                onPress={() => {
                  const url = `https://maps.google.com/?q=${venueInfo.location.latitude},${venueInfo.location.longitude}`;
                  Linking.openURL(url).catch(() => {
                    Alert.alert('Error', 'Could not open maps');
                  });
                }}
              >
                <Ionicons name="map-outline" size={20} color={COLORS.primary} />
                <Text style={styles.openMapsText}>Open in Maps</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Buy Tickets Button */}
        <Button
          title={i18n.t('buyTickets')}
          onPress={handleBuyTickets}
          fullWidth
          style={styles.buyButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  imageContainer: {
    position: 'relative',
    height: 250,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
  },
  favoriteButton: {
    position: 'absolute',
    top: 50,
    right: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
  },
  content: {
    padding: DIMENSIONS.padding,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
    lineHeight: 32,
  },
  infoSection: {
    marginBottom: 20,
    padding: 16,
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 8,
    marginRight: 8,
  },
  infoValue: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
  },
  address: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 28,
    marginTop: 4,
  },
  mapSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  map: {
    height: 200,
    borderRadius: DIMENSIONS.borderRadius,
  },
  mapFallback: {
    height: 200,
    borderRadius: DIMENSIONS.borderRadius,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DIMENSIONS.padding,
  },
  mapFallbackText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 8,
    textAlign: 'center',
  },
  mapFallbackAddress: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  mapFallbackCoordinates: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  openMapsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${COLORS.primary}10`,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 12,
  },
  openMapsText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
    marginLeft: 8,
  },
  buyButton: {
    marginTop: 20,
  },
});
