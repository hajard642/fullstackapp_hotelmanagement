
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, Users, CreditCard, Trash2 } from 'lucide-react';
import { apiService } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

interface Booking {
  id: number;
  checkInDate: string;
  checkOutDate: string;
  numOfAdults: number;
  numOfChildren: number;
  totalNumOfGuest: number;
  bookingConfirmationCode: string;
  room: {
    id: number;
    roomType: string;
    roomPrice: number;
    roomPhotoUrl: string;
  };
}

const UserBookings: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await apiService.getUserBookings(user!.id.toString());
      if (response.statusCode === 200) {
        setBookings(response.bookingList || []);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger vos réservations",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: number) => {
    if (!confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
      return;
    }

    try {
      const response = await apiService.cancelBooking(bookingId);
      if (response.statusCode === 200) {
        toast({
          title: "Réservation annulée",
          description: "Votre réservation a été annulée avec succès",
        });
        fetchBookings(); // Refresh the list
      } else {
        toast({
          title: "Erreur",
          description: response.message || "Impossible d'annuler la réservation",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error canceling booking:', error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de l'annulation",
        variant: "destructive",
      });
    }
  };

  const getBookingStatus = (checkInDate: string, checkOutDate: string) => {
    const now = new Date();
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (now < checkIn) {
      return { status: 'À venir', color: 'bg-blue-500' };
    } else if (now >= checkIn && now <= checkOut) {
      return { status: 'En cours', color: 'bg-green-500' };
    } else {
      return { status: 'Terminé', color: 'bg-gray-500' };
    }
  };

  const calculateNights = (checkInDate: string, checkOutDate: string) => {
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mes réservations</h1>
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mes réservations</h1>
        <div className="text-center py-12">
          <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Aucune réservation
          </h2>
          <p className="text-gray-600 mb-4">
            Vous n'avez pas encore effectué de réservation
          </p>
          <Button onClick={() => window.location.href = '/rooms'}>
            Découvrir nos chambres
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Mes réservations</h1>
      
      <div className="space-y-6">
        {bookings.map((booking) => {
          const status = getBookingStatus(booking.checkInDate, booking.checkOutDate);
          const nights = calculateNights(booking.checkInDate, booking.checkOutDate);
          const canCancel = new Date(booking.checkInDate) > new Date();

          return (
            <Card key={booking.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {booking.room.roomType}
                      <Badge className={`${status.color} text-white`}>
                        {status.status}
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      Code de confirmation: {booking.bookingConfirmationCode}
                    </CardDescription>
                  </div>
                  {canCancel && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCancelBooking(booking.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Annuler
                    </Button>
                  )}
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Room Image */}
                  <div className="h-32 bg-gray-200 rounded-lg overflow-hidden">
                    {booking.room.roomPhotoUrl ? (
                      <img
                        src={booking.room.roomPhotoUrl}
                        alt={booking.room.roomType}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-300">
                        <span className="text-gray-500 text-sm">Pas d'image</span>
                      </div>
                    )}
                  </div>

                  {/* Booking Details */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Du {new Date(booking.checkInDate).toLocaleDateString('fr-FR')} 
                        au {new Date(booking.checkOutDate).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users className="h-4 w-4" />
                      <span>
                        {booking.numOfAdults} adulte(s)
                        {booking.numOfChildren > 0 && `, ${booking.numOfChildren} enfant(s)`}
                      </span>
                    </div>

                    <div className="text-sm text-gray-600">
                      <span>{nights} nuit(s)</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-end">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {booking.room.roomPrice * nights}€
                      </div>
                      <div className="text-sm text-gray-600">
                        {booking.room.roomPrice}€ par nuit
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default UserBookings;
