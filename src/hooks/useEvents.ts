import { useState, useEffect } from 'react';
import { Event, SearchParams } from '../types';
import { apiService } from '../services/api';
import { storage } from '../utils/storage';

export const useEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [favorites, setFavorites] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(false);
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
      
      // Try to get real events first, fallback to mock data
      const realEvents = await apiService.getUpcomingEvents();
      if (realEvents.length > 0) {
        setEvents(realEvents);
        console.log('Loaded real events from API');
      } else {
        // Use mock data if API returns empty results
        const mockEvents = apiService.getMockEvents();
        setEvents(mockEvents);
        console.log('Using mock data (API returned empty results)');
      }
    } catch (error) {
      console.error('Error loading initial events:', error);
      // Fallback to mock data
      const mockEvents = apiService.getMockEvents();
      setEvents(mockEvents);
      console.log('Using mock data due to API error');
    } finally {
      setIsLoading(false);
    }
  };

  const searchEvents = async (params: SearchParams) => {
    try {
      setIsLoading(true);
      setError(null);
      
      if (!params.keyword && !params.city) {
        await loadInitialEvents();
        return;
      }

      const searchParams: SearchParams = {
        keyword: params.keyword || 'concert',
        city: params.city || 'New York',
      };

      const searchResults = await apiService.searchEvents(searchParams);
      
      if (searchResults.length > 0) {
        setEvents(searchResults);
        console.log('Search results from API:', searchResults.length, 'events');
      } else {
        // If no real results, use mock data filtered by search
        const mockEvents = apiService.getMockEvents();
        const filteredEvents = mockEvents.filter(event => 
          event.name.toLowerCase().includes(searchParams.keyword.toLowerCase()) ||
          event._embedded?.venues?.[0]?.address.city.toLowerCase().includes(searchParams.city.toLowerCase())
        );
        setEvents(filteredEvents);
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
      console.log('Using mock data due to search error:', filteredEvents.length, 'events');
    } finally {
      setIsLoading(false);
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

  return {
    events,
    favorites,
    isLoading,
    error,
    searchEvents,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    isFavorite,
    getEventById,
    clearEvents,
    loadInitialEvents,
  };
};
