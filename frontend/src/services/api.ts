
import { toast } from "@/hooks/use-toast";


const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8082';

interface LoginRequest {
  email: string;
  password: string;
}

interface RegistrationDTO {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
}

interface BookingRequest {
  checkInDate: string;
  checkOutDate: string;
  numOfAdults: number;
  numOfChildren: number;
}

interface ApiResponse {
  statusCode: number;
  message: string;
  user?: any;
  token?: string;
  bookingConfirmationCode?: string;
  room?: any;
  roomList?: any[];
  booking?: any;
  bookingList?: any[];
  userList?: any[];
}

class ApiService {
  private baseUrl = API_BASE_URL;

  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('token');
  }

  private getHeaders() {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  private getFormDataHeaders() {
    const headers: Record<string, string> = {};
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  async handleApiResponse(response: Response) {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  // Auth endpoints
  async login(credentials: LoginRequest) {
    console.log('Attempting login with:', credentials);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      const data = await this.handleApiResponse(response);
      
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        this.token = data.token;
      }
      return data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async register(userData: RegistrationDTO) {
    console.log('Attempting registration with:', userData);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return this.handleApiResponse(response);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  // Rooms API
  async getAllRooms(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/rooms/all`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getAllAvailableRooms(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/rooms/all-available-rooms`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getRoomTypes(): Promise<string[]> {
    const response = await fetch(`${this.baseUrl}/rooms/types`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getRoomById(roomId: number): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/rooms/room-by-id/${roomId}`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getAvailableRoomsByDateAndType(
    checkInDate: string,
    checkOutDate: string,
    roomType: string
  ): Promise<ApiResponse> {
    const params = new URLSearchParams({
      checkInDate,
      checkOutDate,
      roomType,
    });
    
    const response = await fetch(
      `${this.baseUrl}/rooms/available-rooms-by-date-and-type?${params}`,
      {
        headers: this.getHeaders(),
      }
    );
    return response.json();
  }

  async addRoom(
    photo: File,
    roomType: string,
    roomPrice: number,
    roomDescription: string
  ): Promise<ApiResponse> {
    const formData = new FormData();
    formData.append('photo', photo);
    formData.append('roomType', roomType);
    formData.append('roomPrice', roomPrice.toString());
    formData.append('roomDescription', roomDescription);

    const response = await fetch(`${this.baseUrl}/rooms/add`, {
      method: 'POST',
      headers: this.getFormDataHeaders(),
      body: formData,
    });
    return response.json();
  }

  async updateRoom(
    roomId: number,
    photo?: File,
    roomType?: string,
    roomPrice?: number,
    roomDescription?: string
  ): Promise<ApiResponse> {
    const formData = new FormData();
    if (photo) formData.append('photo', photo);
    if (roomType) formData.append('roomType', roomType);
    if (roomPrice) formData.append('roomPrice', roomPrice.toString());
    if (roomDescription) formData.append('roomDescription', roomDescription);

    const response = await fetch(`${this.baseUrl}/rooms/update/${roomId}`, {
      method: 'PUT',
      headers: this.getFormDataHeaders(),
      body: formData,
    });
    return response.json();
  }

  async deleteRoom(roomId: number): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/rooms/delete/${roomId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  // Bookings API
  async bookRoom(
    roomId: number,
    userId: number,
    bookingData: BookingRequest
  ): Promise<ApiResponse> {
    const response = await fetch(
      `${this.baseUrl}/bookings/book-room/${roomId}/${userId}`,
      {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(bookingData),
      }
    );
    return response.json();
  }

  async getAllBookings(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/bookings/all`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getBookingByConfirmationCode(confirmationCode: string): Promise<ApiResponse> {
    const response = await fetch(
      `${this.baseUrl}/bookings/get-by-confirmation-code/${confirmationCode}`,
      {
        headers: this.getHeaders(),
      }
    );
    return response.json();
  }

  async cancelBooking(bookingId: number): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/bookings/cancel/${bookingId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  // Users API
  async getAllUsers(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/users/all`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getUserById(userId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/users/get-by-id/${userId}`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async deleteUser(userId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/users/delete/${userId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getLoggedInUserProfile(): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/users/get-logged-in-profile-info`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  async getUserBookings(userId: string): Promise<ApiResponse> {
    const response = await fetch(`${this.baseUrl}/users/get-user-bookings/${userId}`, {
      headers: this.getHeaders(),
    });
    return response.json();
  }

  logout() {
    this.token = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}

export const apiService = new ApiService();
