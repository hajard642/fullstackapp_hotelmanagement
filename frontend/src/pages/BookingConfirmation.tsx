
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Calendar, Users, CreditCard, Home } from 'lucide-react';

const BookingConfirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingDetails, room } = location.state || {};

  if (!bookingDetails || !room) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Informations de réservation introuvables
        </h1>
        <Button onClick={() => navigate('/')}>
          Retour à l'accueil
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="text-center mb-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Réservation confirmée !
        </h1>
        <p className="text-gray-600">
          Votre réservation a été effectuée avec succès
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Détails de votre réservation</CardTitle>
          <CardDescription>
            Code de confirmation: <span className="font-semibold">{bookingDetails.bookingConfirmationCode}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>Arrivée</span>
              </div>
              <p className="font-semibold">{new Date(bookingDetails.checkInDate).toLocaleDateString('fr-FR')}</p>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                <span>Départ</span>
              </div>
              <p className="font-semibold">{new Date(bookingDetails.checkOutDate).toLocaleDateString('fr-FR')}</p>
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Chambre</h3>
            <p className="text-gray-600">{room.roomType}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span className="text-sm">
                {bookingDetails.numOfAdults} adulte(s)
                {bookingDetails.numOfChildren > 0 && `, ${bookingDetails.numOfChildren} enfant(s)`}
              </span>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total payé:</span>
              <span className="text-xl font-bold text-primary">{bookingDetails.totalNumOfGuest * room.roomPrice}€</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-blue-900 mb-2">Informations importantes</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Veuillez conserver votre code de confirmation</li>
          <li>• Arrivée possible à partir de 15h00</li>
          <li>• Départ avant 11h00</li>
          <li>• Une pièce d'identité sera demandée à l'arrivée</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <Button onClick={() => navigate('/')} variant="outline" className="flex-1">
          <Home className="mr-2 h-4 w-4" />
          Retour à l'accueil
        </Button>
        <Button onClick={() => navigate('/my-bookings')} className="flex-1">
          Voir mes réservations
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
