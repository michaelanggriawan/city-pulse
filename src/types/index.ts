export interface Event {
  id: string;
  name: string;
  url: string;
  images: Array<{
    ratio: string;
    url: string;
    width: number;
    height: number;
  }>;
  dates: {
    start: {
      localDate: string;
      localTime: string;
    };
    status: {
      code: string;
    };
  };
  priceRanges?: Array<{
    type: string;
    currency: string;
    min: number;
    max: number;
  }>;
  _embedded?: {
    venues?: Array<{
      name: string;
      address: {
        line1: string;
        city: string;
        state: {
          stateCode: string;
        };
        postalCode: string;
        country: {
          countryCode: string;
        };
      };
      location: {
        latitude: string;
        longitude: string;
      };
    }>;
  };
  classifications?: Array<{
    segment: {
      name: string;
    };
    genre: {
      name: string;
    };
  }>;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  favorites: string[];
}

export interface SearchParams {
  keyword: string;
  city: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

export interface EventsState {
  events: Event[];
  favorites: Event[];
  isLoading: boolean;
  error: string | null;
}

export interface LanguageState {
  currentLanguage: 'en' | 'ar';
  isRTL: boolean;
}

export interface RootState {
  auth: AuthState;
  events: EventsState;
  language: LanguageState;
}
