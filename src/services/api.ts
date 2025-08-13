import { API_CONFIG } from '../constants';
import { Event, SearchParams } from '../types';

class ApiService {
  private baseUrl = API_CONFIG.BASE_URL;
  private apiKey = API_CONFIG.API_KEY;

  private async makeRequest<T>(endpoint: string, params: Record<string, string | string[]> = {}): Promise<T> {

    const url = new URL(`${this.baseUrl}${endpoint}`);
    
    // Add API key to all requests
    url.searchParams.append('apikey', this.apiKey);

    // Add additional parameters only if params object is not empty
    if (Object.keys(params).length > 0) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) {
          if (Array.isArray(value)) {
            // Handle array values (like city)
            value.forEach(item => {
              if (item && item.trim() !== '') {
                url.searchParams.append(key, item);
              }
            });
          } else {
            // Handle string values
            if (value.trim() !== '') {
              url.searchParams.append(key, value);
            }
          }
        }
      });
    }

    try {
      console.log('Making request to:', url.toString());
      console.log('URL parameters:', Object.fromEntries(url.searchParams.entries()));
      const response = await fetch(url.toString());
      
      if (!response.ok) {
        const errorText = await response.text();
        console.warn(`API request failed with status ${response.status}:`, errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async searchEvents(params: SearchParams, page: number = 0): Promise<Event[]> {
    try {
      const searchParams: Record<string, string | string[]> = {
        size: '20', // Number of results
        page: page.toString(), // Page number for pagination
        sort: 'date,asc', // Sort by date ascending
        includeTest: 'no', // Exclude test events
        includeTBA: 'no', // Exclude TBA events
        includeTBD: 'no', // Exclude TBD events
      };

      // Only add non-empty parameters with correct Ticketmaster API parameter names
      if (params.keyword && params.keyword.trim() !== '') {
        searchParams.keyword = params.keyword;
      }
      if (params.city && params.city.trim() !== '') {
        // City should be an array according to the API documentation
        searchParams.city = [params.city];
      }

      console.log('Search params being sent:', searchParams);
      const data = await this.makeRequest<{ _embedded?: { events?: Event[] } }>('/events', searchParams);
      
      return data._embedded?.events || [];
    } catch (error) {
      console.error('Error searching events:', error);
      return [];
    }
  }

  async getEventDetails(eventId: string): Promise<Event | null> {
    try {
      const data = await this.makeRequest<Event>(`/events/${eventId}`);
      return data;
    } catch (error) {
      console.error('Error getting event details:', error);
      return null;
    }
  }

  async getEventsByVenue(venueId: string): Promise<Event[]> {
    try {
      const data = await this.makeRequest<{ _embedded?: { events?: Event[] } }>(`/venues/${venueId}/events`);
      return data._embedded?.events || [];
    } catch (error) {
      console.error('Error getting events by venue:', error);
      return [];
    }
  }

  async getUpcomingEvents(city: string = API_CONFIG.DEFAULT_CITY, page: number = 0): Promise<Event[]> {
    try {
      const searchParams: Record<string, string | string[]> = {
        size: '10',
        page: page.toString(), // Page number for pagination
        sort: 'date,asc',
      };

      // Only add city if it's provided and not the default
      if (city && city !== API_CONFIG.DEFAULT_CITY) {
        searchParams.city = [city];
      }

      const data = await this.makeRequest<{ _embedded?: { events?: Event[] } }>('/events', searchParams);
      return data._embedded?.events || [];
    } catch (error) {
      console.error('Error getting upcoming events:', error);
      return [];
    }
  }

  // Mock data for development/testing when API key is not available
  getMockEvents(): Event[] {
    return [
      {
        id: '1',
        name: 'Rock Concert 2024',
        url: 'https://example.com/event1',
        images: [
          {
            ratio: '16_9',
            url: 'https://via.placeholder.com/800x450/007AFF/FFFFFF?text=Rock+Concert',
            width: 800,
            height: 450,
          },
        ],
        dates: {
          start: {
            localDate: '2024-08-15',
            localTime: '20:00:00',
          },
          status: {
            code: 'onsale',
          },
        },
        priceRanges: [
          {
            type: 'standard',
            currency: 'USD',
            min: 50,
            max: 150,
          },
        ],
        _embedded: {
          venues: [
            {
              name: 'Madison Square Garden',
              address: {
                line1: '4 Pennsylvania Plaza',
                city: 'New York',
                state: {
                  stateCode: 'NY',
                },
                postalCode: '10001',
                country: {
                  countryCode: 'US',
                },
              },
              location: {
                latitude: '40.7505',
                longitude: '-73.9934',
              },
            },
          ],
        },
        classifications: [
          {
            segment: {
              name: 'Music',
            },
            genre: {
              name: 'Rock',
            },
          },
        ],
      },
      {
        id: '2',
        name: 'Jazz Night',
        url: 'https://example.com/event2',
        images: [
          {
            ratio: '16_9',
            url: 'https://via.placeholder.com/800x450/5856D6/FFFFFF?text=Jazz+Night',
            width: 800,
            height: 450,
          },
        ],
        dates: {
          start: {
            localDate: '2024-08-20',
            localTime: '19:30:00',
          },
          status: {
            code: 'onsale',
          },
        },
        priceRanges: [
          {
            type: 'standard',
            currency: 'USD',
            min: 30,
            max: 80,
          },
        ],
        _embedded: {
          venues: [
            {
              name: 'Blue Note Jazz Club',
              address: {
                line1: '131 W 3rd St',
                city: 'New York',
                state: {
                  stateCode: 'NY',
                },
                postalCode: '10012',
                country: {
                  countryCode: 'US',
                },
              },
              location: {
                latitude: '40.7308',
                longitude: '-73.9973',
              },
            },
          ],
        },
        classifications: [
          {
            segment: {
              name: 'Music',
            },
            genre: {
              name: 'Jazz',
            },
          },
        ],
      },
      {
        id: '3',
        name: 'Comedy Show',
        url: 'https://example.com/event3',
        images: [
          {
            ratio: '16_9',
            url: 'https://via.placeholder.com/800x450/34C759/FFFFFF?text=Comedy+Show',
            width: 800,
            height: 450,
          },
        ],
        dates: {
          start: {
            localDate: '2024-08-25',
            localTime: '21:00:00',
          },
          status: {
            code: 'onsale',
          },
        },
        priceRanges: [
          {
            type: 'standard',
            currency: 'USD',
            min: 25,
            max: 60,
          },
        ],
        _embedded: {
          venues: [
            {
              name: 'Comedy Cellar',
              address: {
                line1: '117 MacDougal St',
                city: 'New York',
                state: {
                  stateCode: 'NY',
                },
                postalCode: '10012',
                country: {
                  countryCode: 'US',
                },
              },
              location: {
                latitude: '40.7302',
                longitude: '-73.9989',
              },
            },
          ],
        },
        classifications: [
          {
            segment: {
              name: 'Arts & Theatre',
            },
            genre: {
              name: 'Comedy',
            },
          },
        ],
      },
    ];
  }
}

export const apiService = new ApiService();
