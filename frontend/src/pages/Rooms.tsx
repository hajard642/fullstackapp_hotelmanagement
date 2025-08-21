
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Calendar, Users, Wifi, Car, Coffee, Star } from 'lucide-react';
import { apiService } from '@/services/api';
import { toast } from '@/hooks/use-toast';

interface Room {
  id: number;
  roomType: string;
  roomPrice: number;
  roomPhotoUrl: string;
  roomDescription: string;
  bookings: any[];
}

const Rooms: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  
  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const type = searchParams.get('type');

  useEffect(() => {
    fetchRooms();
  }, [searchParams]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      let response;
      
      if (checkIn && checkOut && type) {
        response = await apiService.getAvailableRoomsByDateAndType(
          checkIn, 
          checkOut, 
          type
        );
      } else {
        response = await apiService.getAllAvailableRooms();
      }
      
      if (response.statusCode === 200) {
        setRooms(response.roomList || []);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les chambres",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBookRoom = (roomId: number) => {
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    
    navigate(`/rooms/${roomId}?${params.toString()}`);
  };

  const getRoomFeatures = (roomType: string) => {
    const features = [
      { icon: Wifi, label: 'WiFi Gratuit' },
      { icon: Coffee, label: 'Mini-bar' }
    ];

    if (roomType.toLowerCase().includes('deluxe') || roomType.toLowerCase().includes('suite')) {
      features.push({ icon: Car, label: 'Parking inclus' });
    }

    return features;
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <Skeleton className="h-48 w-full" />
              <CardHeader>
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full mb-4" />
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {checkIn && checkOut && type ? 'Chambres disponibles' : 'Nos chambres'}
        </h1>
        
        {checkIn && checkOut && type && (
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Du {checkIn} au {checkOut}</span>
            </div>
            <Badge variant="secondary">{type}</Badge>
          </div>
        )}
      </div>

      {rooms.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Aucune chambre disponible
          </h2>
          <p className="text-gray-600 mb-4">
            Essayez de modifier vos critères de recherche
          </p>
          <Button onClick={() => navigate('/')}>
            Nouvelle recherche
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <Card key={room.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 bg-gray-200">
                {room.roomPhotoUrl ? (
                  <img
                    src={room.roomPhotoUrl}
                    alt={room.roomType}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-300">
                    <span className="text-gray-500">Pas d'image</span>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary text-white">
                    {room.roomPrice}€/nuit
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {room.roomType}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </CardTitle>
                <CardDescription>
                  {room.roomDescription || 'Chambre confortable avec tous les équipements modernes'}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {getRoomFeatures(room.roomType).map((feature, index) => (
                      <div key={index} className="flex items-center gap-1 text-sm text-gray-600">
                        <feature.icon className="h-4 w-4" />
                        <span>{feature.label}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    onClick={() => handleBookRoom(room.id)}
                    className="w-full"
                  >
                    Réserver maintenant
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Rooms;
