
import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Users, Wifi, Car, Coffee, Star, ArrowLeft } from 'lucide-react';
import { apiService } from '@/services/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

interface Room {
  id: number;
  roomType: string;
  roomPrice: number;
  roomPhotoUrl: string;
  roomDescription: string;
}

const RoomDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [room, setRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [bookingData, setBookingData] = useState({
    checkInDate: searchParams.get('checkIn') || '',
    checkOutDate: searchParams.get('checkOut') || '',
    numOfAdults: 1,
    numOfChildren: 0
  });

  useEffect(() => {
    if (id) {
      fetchRoom();
    }
  }, [id]);

  const fetchRoom = async () => {
    try {
      setLoading(true);
      const response = await apiService.getRoomById(Number(id));
      if (response.statusCode === 200) {
        setRoom(response.room);
      }
    } catch (error) {
      console.error('Error fetching room:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les détails de la chambre",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!isAuthenticated()) {
      navigate('/login', { state: { from: location } });
      return;
    }

    if (!bookingData.checkInDate || !bookingData.checkOutDate) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner les dates d'arrivée et de départ",
        variant: "destructive",
      });
      return;
    }

    try {
      setBooking(true);
      const response = await apiService.bookRoom(Number(id), user!.id, {
        checkInDate: bookingData.checkInDate,
        checkOutDate: bookingData.checkOutDate,
        numOfAdults: bookingData.numOfAdults,
        numOfChildren: bookingData.numOfChildren
      });

      if (response.statusCode === 200) {
        navigate('/booking-confirmation', { 
          state: { 
            bookingDetails: response.booking,
            room: room 
          } 
        });
      } else {
        toast({
          title: "Erreur de réservation",
          description: response.message || "Impossible de effectuer la réservation",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Booking error:', error);
      toast({
        title: "Erreur de réservation",
        description: "Une erreur est survenue lors de la réservation",
        variant: "destructive",
      });
    } finally {
      setBooking(false);
    }
  };

  const calculateNights = () => {
    if (!bookingData.checkInDate || !bookingData.checkOutDate) return 0;
    const checkIn = new Date(bookingData.checkInDate);
    const checkOut = new Date(bookingData.checkOutDate);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const totalPrice = room ? room.roomPrice * calculateNights() : 0;

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Skeleton className="h-96 w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Chambre introuvable</h1>
        <Button onClick={() => navigate('/rooms')}>
          Retour aux chambres
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate(-1)}
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Room Image and Info */}
        <div className="space-y-6">
          <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
            {room.roomPhotoUrl ? (
              <img
                src={room.roomPhotoUrl}
                alt={room.roomType}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-300">
                <span className="text-gray-500">Pas d'image disponible</span>
              </div>
            )}
            <div className="absolute top-4 right-4">
              <Badge className="bg-primary text-white text-lg px-3 py-1">
                {room.roomPrice}€/nuit
              </Badge>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{room.roomType}</h1>
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-gray-600 mb-6">
              {room.roomDescription || 'Chambre confortable avec tous les équipements modernes nécessaires pour un séjour agréable.'}
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <Wifi className="h-5 w-5 text-primary" />
                <span>WiFi Gratuit</span>
              </div>
              <div className="flex items-center gap-2">
                <Coffee className="h-5 w-5 text-primary" />
                <span>Mini-bar</span>
              </div>
              <div className="flex items-center gap-2">
                <Car className="h-5 w-5 text-primary" />
                <span>Parking</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Service 24h/24</span>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <Card>
          <CardHeader>
            <CardTitle>Réserver cette chambre</CardTitle>
            <CardDescription>
              Remplissez les détails de votre séjour
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="checkIn">Date d'arrivée</Label>
                <Input
                  id="checkIn"
                  type="date"
                  value={bookingData.checkInDate}
                  onChange={(e) => setBookingData(prev => ({ ...prev, checkInDate: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <Label htmlFor="checkOut">Date de départ</Label>
                <Input
                  id="checkOut"
                  type="date"
                  value={bookingData.checkOutDate}
                  onChange={(e) => setBookingData(prev => ({ ...prev, checkOutDate: e.target.value }))}
                  min={bookingData.checkInDate || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="adults">Adultes</Label>
                <Input
                  id="adults"
                  type="number"
                  min="1"
                  max="4"
                  value={bookingData.numOfAdults}
                  onChange={(e) => setBookingData(prev => ({ ...prev, numOfAdults: parseInt(e.target.value) }))}
                />
              </div>
              <div>
                <Label htmlFor="children">Enfants</Label>
                <Input
                  id="children"
                  type="number"
                  min="0"
                  max="3"
                  value={bookingData.numOfChildren}
                  onChange={(e) => setBookingData(prev => ({ ...prev, numOfChildren: parseInt(e.target.value) }))}
                />
              </div>
            </div>

            {/* Price Summary */}
            {calculateNights() > 0 && (
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span>Prix par nuit:</span>
                  <span>{room.roomPrice}€</span>
                </div>
                <div className="flex justify-between">
                  <span>Nombre de nuits:</span>
                  <span>{calculateNights()}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>{totalPrice}€</span>
                </div>
              </div>
            )}

            <Button 
              onClick={handleBooking} 
              className="w-full" 
              disabled={booking}
            >
              {booking ? 'Réservation en cours...' : 'Réserver maintenant'}
            </Button>

            {!isAuthenticated() && (
              <p className="text-sm text-gray-600 text-center">
                Vous devez être connecté pour effectuer une réservation
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RoomDetails;
