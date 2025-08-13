import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Event, SearchParams } from '../types';
import { apiService } from '../services/api';
import { storage } from '../utils/storage';
import { API_CONFIG } from '../constants';

interface EventsContextType {
  events: Event[];
  favorites: Event[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  searchEvents: (params: SearchParams) => Promise<void>;
  loadMoreEvents: () => Promise<void>;
  addToFavorites: (event: Event) => Promise<void>;
  removeFromFavorites: (eventId: string) => Promise<void>;
  toggleFavorite: (event: Event) => Promise<void>;
  isFavorite: (eventId: string) => boolean;
  getEventById: (eventId: string) => Promise<Event | null>;
  clearEvents: () => void;
  loadInitialEvents: () => Promise<void>;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

interface EventsProviderProps {
  children: ReactNode;
}

export const EventsProvider: React.FC<EventsProviderProps> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>([]);
  const [favorites, setFavorites] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [currentSearchParams, setCurrentSearchParams] = useState<SearchParams | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFavorites();
    loadInitialEvents();
  }, []);

  const loadFavorites = async () => {
    try {
      const savedFavorites = await storage.getFavorites();
      setFavorites(savedFavorites);
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const loadInitialEvents = async () => {
    try {
      setIsLoading(true);
      setError(null);
      setCurrentPage(0);
      setHasMore(true);
      
      // Try to get real events first, fallback to mock data
      const realEvents = await apiService.getUpcomingEvents(API_CONFIG.DEFAULT_CITY, 0);
      if (realEvents.length > 0) {
        setEvents(realEvents);
        setHasMore(realEvents.length === 10); // If we get less than 10, there's no more
        console.log('Loaded real events from API');
      } else {
        // Use mock data if API returns empty results
        const mockEvents = apiService.getMockEvents();
        setEvents(mockEvents);
        setHasMore(false);
        console.log('Using mock data (API returned empty results)');
      }
    } catch (error) {
      console.error('Error loading initial events:', error);
      // Fallback to mock data
      const mockEvents = apiService.getMockEvents();
      setEvents(mockEvents);
      setHasMore(false);
      console.log('Using mock data due to API error');
    } finally {
      setIsLoading(false);
    }
  };

  const searchEvents = async (params: SearchParams) => {
    try {
      setIsLoading(true);
      setError(null);
      setCurrentPage(0);
      setCurrentSearchParams(params);
      setHasMore(true);
      
      if (!params.keyword && !params.city) {
        await loadInitialEvents();
        return;
      }

      const searchResults = await apiService.searchEvents(params, 0);
      
      if (searchResults.length > 0) {
        setEvents(searchResults);
        setHasMore(searchResults.length === 20); // If we get less than 20, there's no more
        console.log('Search results from API:', searchResults.length, 'events');
      } else {
        // If no real results, use mock data filtered by search
        const mockEvents = apiService.getMockEvents();
        const filteredEvents = mockEvents.filter(event => 
          event.name.toLowerCase().includes((params.keyword || '').toLowerCase()) ||
          event._embedded?.venues?.[0]?.address.city.toLowerCase().includes((params.city || '').toLowerCase())
        );
        setEvents(filteredEvents);
        setHasMore(false);
        console.log('Using filtered mock data for search:', filteredEvents.length, 'events');
      }
    } catch (error) {
      console.error('Error searching events:', error);
      setError('Failed to search events. Using mock data instead.');
      
      // Fallback to filtered mock data
      const mockEvents = apiService.getMockEvents();
      const filteredEvents = mockEvents.filter(event => 
        event.name.toLowerCase().includes((params.keyword || '').toLowerCase())
      );
      setEvents(filteredEvents);
      setHasMore(false);
      console.log('Using mock data due to search error:', filteredEvents.length, 'events');
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreEvents = async () => {
    if (isLoadingMore || !hasMore) return;

    try {
      setIsLoadingMore(true);
      const nextPage = currentPage + 1;
      
      let newEvents: Event[] = [];
      
      if (currentSearchParams) {
        // Load more search results
        newEvents = await apiService.searchEvents(currentSearchParams, nextPage);
      } else {
        // Load more initial events
        newEvents = await apiService.getUpcomingEvents(API_CONFIG.DEFAULT_CITY, nextPage);
      }
      
      if (newEvents.length > 0) {
        setEvents(prev => [...prev, ...newEvents]);
        setCurrentPage(nextPage);
        setHasMore(newEvents.length === (currentSearchParams ? 20 : 10));
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error loading more events:', error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const addToFavorites = async (event: Event) => {
    try {
      const isAlreadyFavorite = favorites.some(fav => fav.id === event.id);
      if (!isAlreadyFavorite) {
        const updatedFavorites = [...favorites, event];
        setFavorites(updatedFavorites);
        await storage.saveFavorites(updatedFavorites);
      }
    } catch (error) {
      console.error('Error adding to favorites:', error);
    }
  };

  const removeFromFavorites = async (eventId: string) => {
    try {
      const updatedFavorites = favorites.filter(fav => fav.id !== eventId);
      setFavorites(updatedFavorites);
      await storage.saveFavorites(updatedFavorites);
    } catch (error) {
      console.error('Error removing from favorites:', error);
    }
  };

  const toggleFavorite = async (event: Event) => {
    const isFavorite = favorites.some(fav => fav.id === event.id);
    if (isFavorite) {
      await removeFromFavorites(event.id);
    } else {
      await addToFavorites(event);
    }
  };

  const isFavorite = (eventId: string): boolean => {
    return favorites.some(fav => fav.id === eventId);
  };

  const getEventById = async (eventId: string): Promise<Event | null> => {
    try {
      // First check if we have it in current events
      const event = events.find(e => e.id === eventId);
      if (event) return event;

      // Then check favorites
      const favoriteEvent = favorites.find(e => e.id === eventId);
      if (favoriteEvent) return favoriteEvent;

      // Finally try to fetch from API
      const eventDetails = await apiService.getEventDetails(eventId);
      return eventDetails;
    } catch (error) {
      console.error('Error getting event by ID:', error);
      return null;
    }
  };

  const clearEvents = () => {
    setEvents([]);
    setError(null);
  };

  const value: EventsContextType = {
    events,
    favorites,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    searchEvents,
    loadMoreEvents,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    getEventById,
    clearEvents,
    loadInitialEvents,
  };

  return (
    <EventsContext.Provider value={value}>
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = (): EventsContextType => {
  const context = useContext(EventsContext);
  if (context === undefined) {
    throw new Error('useEvents must be used within an EventsProvider');
  }
  return context;
};
