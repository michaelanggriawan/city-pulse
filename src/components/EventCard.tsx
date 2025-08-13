import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Event } from '../types';
import { COLORS, DIMENSIONS } from '../constants';

interface EventCardProps {
  event: Event;
  onPress: (event: Event) => void;
  onFavoritePress: (event: Event) => void;
  isFavorite: boolean;
  style?: any;
}

const { width } = Dimensions.get('window');

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onPress,
  onFavoritePress,
  isFavorite,
  style,
}) => {
  const formatDate = (dateString: string, timeString?: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    };
    
    let formattedDate = date.toLocaleDateString('en-US', options);
    
    if (timeString) {
      const time = new Date(`2000-01-01T${timeString}`);
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      };
      formattedDate += ` • ${time.toLocaleTimeString('en-US', timeOptions)}`;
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
    return 'https://via.placeholder.com/300x200/CCCCCC/666666?text=No+Image';
  };

  const getVenueName = () => {
    return event._embedded?.venues?.[0]?.name || 'Venue not available';
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={() => onPress(event)}
      activeOpacity={0.8}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: getEventImage() }}
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => onFavoritePress(event)}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={isFavorite ? COLORS.favorite : 'white'}
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {event.name}
        </Text>
        
        <View style={styles.infoRow}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.infoText}>
            {formatDate(event.dates.start.localDate, event.dates.start.localTime)}
          </Text>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.infoText} numberOfLines={1}>
            {getVenueName()}
          </Text>
        </View>
        
        <View style={styles.infoRow}>
          <Ionicons name="pricetag-outline" size={16} color={COLORS.textSecondary} />
          <Text style={styles.infoText}>
            {formatPrice(event.priceRanges)}
          </Text>
        </View>
        
        {event.classifications && event.classifications.length > 0 && (
          <View style={styles.categoryContainer}>
            <Text style={styles.category}>
              {event.classifications[0].segment?.name || event.classifications[0].genre?.name}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius,
    marginBottom: DIMENSIONS.margin,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: DIMENSIONS.borderRadius,
    borderTopRightRadius: DIMENSIONS.borderRadius,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    padding: 8,
  },
  content: {
    padding: DIMENSIONS.padding,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
    lineHeight: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 8,
    flex: 1,
  },
  categoryContainer: {
    marginTop: 8,
  },
  category: {
    fontSize: 12,
    color: COLORS.primary,
    backgroundColor: `${COLORS.primary}20`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    fontWeight: '500',
  },
});
