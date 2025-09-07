"use client"

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { MapPoint } from '@/types'

// Fix for default markers in Leaflet
import L from 'leaflet'
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

interface WorldMapProps {
  mapPoints: MapPoint[]
  onLocationClick?: (point: MapPoint) => void
}

const categoryColors: Record<string, string> = {
  politics: '#ef4444',
  business: '#10b981',
  technology: '#3b82f6',
  science: '#8b5cf6',
  sports: '#f59e0b',
  entertainment: '#ec4899',
  health: '#06b6d4',
  general: '#6b7280',
}

export default function WorldMap({ mapPoints, onLocationClick }: WorldMapProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="w-full h-96 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <div className="text-gray-500 dark:text-gray-400">Loading map...</div>
      </div>
    )
  }

  return (
    <div className="w-full h-96 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {mapPoints.map((point, index) => (
          <CircleMarker
            key={index}
            center={[point.lat, point.lng]}
            radius={Math.max(8, Math.min(20, point.count * 2))}
            fillColor={categoryColors[point.category] || categoryColors.general}
            color={categoryColors[point.category] || categoryColors.general}
            weight={2}
            opacity={0.8}
            fillOpacity={0.6}
            eventHandlers={{
              click: () => onLocationClick?.(point),
            }}
          >
            <Popup>
              <div className="text-center">
                <h3 className="font-semibold capitalize">{point.category}</h3>
                <p className="text-sm text-gray-600">
                  {point.count} article{point.count !== 1 ? 's' : ''}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  )
} 