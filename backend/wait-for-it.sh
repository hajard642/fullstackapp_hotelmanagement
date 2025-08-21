#!/usr/bin/env bash
# wait-for-it.sh

host="$1"
shift
port="$1"
shift

echo "⏳ Attente de la disponibilité de $host:$port..."
until nc -z "$host" "$port"; do
  sleep 1
done

echo "✅ $host:$port est disponible - démarrage de l'application"
exec "$@"
