import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, DIMENSIONS } from '../constants';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { EventCard } from '../components/EventCard';
import { useEvents } from '../contexts/EventsContext';
import { useLanguage } from '../hooks/useLanguage';
import { Event } from '../types';
import i18n from '../utils/localization';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [keyword, setKeyword] = useState('');
  const [city, setCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const keywordInputRef = useRef<any>(null);
  const cityInputRef = useRef<any>(null);

  const { events, isLoading, isLoadingMore, hasMore, error, searchEvents, loadMoreEvents, toggleFavorite, isFavorite, loadInitialEvents } = useEvents();

  const handleSearch = useCallback(async () => {
    setIsSearching(true);
    setHasSearched(true);
    await searchEvents({ keyword, city });
    setIsSearching(false);
  }, [keyword, city, searchEvents]);

  const handleClearSearch = useCallback(() => {
    setKeyword('');
    setCity('');
    setHasSearched(false);
    loadInitialEvents();
  }, [loadInitialEvents]);

  const handleEventPress = useCallback((event: Event) => {
    navigation.navigate('EventDetails', { event });
  }, [navigation]);

  const handleRefresh = async () => {
    await loadInitialEvents();
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoadingMore) {
      loadMoreEvents();
    }
  };

  const renderSearchButtons = useCallback(() => {
    if (hasSearched) {
      return (
        <>
          <Button
            title={i18n.t('search')}
            onPress={handleSearch}
            loading={isSearching}
            style={styles.searchButton}
          />
          <Button
            title={i18n.t('cancel')}
            onPress={handleClearSearch}
            variant="outline"
            style={styles.clearButton}
          />
        </>
      );
    }
    
    return (
      <Button
        title={i18n.t('search')}
        onPress={handleSearch}
        loading={isSearching}
        fullWidth
        disabled={!keyword && !city}
      />
    );
  }, [hasSearched, isSearching, keyword, city, handleSearch, handleClearSearch]);

  const renderHeader = useCallback(() => (
    <View style={styles.header}>
      <Text style={styles.title}>{i18n.t('searchEvents')}</Text>
      
      <View style={styles.searchContainer}>
        <Input
          key="keyword-input"
          ref={keywordInputRef}
          placeholder={i18n.t('searchPlaceholder')}
          value={keyword}
          onChangeText={setKeyword}
          leftIcon="search-outline"
          containerStyle={styles.searchInput}
        />
        
        <Input
          key="city-input"
          ref={cityInputRef}
          placeholder={i18n.t('cityPlaceholder')}
          value={city}
          onChangeText={setCity}
          leftIcon="location-outline"
          containerStyle={styles.cityInput}
        />
        
        <View style={styles.searchButtons}>
          {renderSearchButtons()}
        </View>
      </View>
    </View>
  ), [keyword, city, renderSearchButtons]);

  const renderEvent = useCallback(({ item }: { item: Event }) => (
    <EventCard
      event={item}
      onPress={handleEventPress}
      onFavoritePress={toggleFavorite}
      isFavorite={isFavorite(item.id)}
    />
  ), [handleEventPress, toggleFavorite, isFavorite]);

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="search-outline" size={64} color={COLORS.textSecondary} />
      <Text style={styles.emptyStateTitle}>
        {hasSearched ? i18n.t('noResults') : 'Welcome to City Pulse'}
      </Text>
      <Text style={styles.emptyStateSubtitle}>
        {hasSearched 
          ? 'Try adjusting your search terms'
          : 'Search for events in your city to get started'
        }
      </Text>
    </View>
  );

  const renderError = () => (
    <View style={styles.errorContainer}>
      <Ionicons name="alert-circle-outline" size={48} color={COLORS.error} />
      <Text style={styles.errorText}>{error}</Text>
      <Button
        title={i18n.t('retry')}
        onPress={handleRefresh}
        variant="outline"
        style={styles.retryButton}
      />
    </View>
  );

  if (error && !isLoading) {
    return (
      <View style={styles.container}>
        {renderHeader()}
        {renderError()}
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      {renderHeader()}
      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
        ListFooterComponent={
          isLoadingMore ? (
            <View style={styles.loadingMore}>
              <Text style={styles.loadingMoreText}>Loading more events...</Text>
            </View>
          ) : null
        }
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: DIMENSIONS.padding,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
  searchContainer: {
    gap: 12,
  },
  searchInput: {
    marginBottom: 0,
  },
  cityInput: {
    marginBottom: 0,
  },
  searchButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  searchButton: {
    flex: 1,
  },
  clearButton: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DIMENSIONS.padding * 2,
    marginTop: 100,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DIMENSIONS.padding * 2,
    marginTop: 100,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.error,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  retryButton: {
    minWidth: 120,
  },
  loadingMore: {
    padding: DIMENSIONS.padding,
    alignItems: 'center',
  },
  loadingMoreText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});
