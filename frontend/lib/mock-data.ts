export type VehicleClass = 'Car' | 'Truck' | 'Bus' | 'Motorcycle' | 'Van'

export interface DetectionLog {
  id: string
  trackId: number
  vehicleClass: VehicleClass
  speed: number
  limit: number
  lane: string
  confidence: number
  timestamp: string
  status: 'OK' | 'OVERSPEED'
}

export interface AlertItem {
  id: string
  trackId: number
  vehicleClass: VehicleClass
  speed: number
  limit: number
  plate: string
  lane: string
  time: string
}

export const SPEED_LIMIT = 80

export const trafficSeries = [
  { time: '08:00', vehicles: 142, avgSpeed: 54, overspeed: 6 },
  { time: '09:00', vehicles: 268, avgSpeed: 48, overspeed: 11 },
  { time: '10:00', vehicles: 312, avgSpeed: 61, overspeed: 18 },
  { time: '11:00', vehicles: 289, avgSpeed: 67, overspeed: 22 },
  { time: '12:00', vehicles: 401, avgSpeed: 58, overspeed: 27 },
  { time: '13:00', vehicles: 388, avgSpeed: 72, overspeed: 34 },
  { time: '14:00', vehicles: 356, avgSpeed: 69, overspeed: 29 },
  { time: '15:00', vehicles: 433, avgSpeed: 63, overspeed: 31 },
  { time: '16:00', vehicles: 512, avgSpeed: 55, overspeed: 24 },
  { time: '17:00', vehicles: 587, avgSpeed: 47, overspeed: 19 },
  { time: '18:00', vehicles: 498, avgSpeed: 52, overspeed: 21 },
  { time: '19:00', vehicles: 372, avgSpeed: 64, overspeed: 26 },
]

export const classificationData: { name: VehicleClass; value: number }[] = [
  { name: 'Car', value: 2841 },
  { name: 'Truck', value: 642 },
  { name: 'Motorcycle', value: 489 },
  { name: 'Bus', value: 213 },
  { name: 'Van', value: 376 },
]

export const detectionLogs: DetectionLog[] = [
  { id: 'd1', trackId: 4192, vehicleClass: 'Car', speed: 112, limit: 80, lane: 'NB-2', confidence: 0.97, timestamp: '19:42:08', status: 'OVERSPEED' },
  { id: 'd2', trackId: 4188, vehicleClass: 'Truck', speed: 64, limit: 80, lane: 'SB-1', confidence: 0.94, timestamp: '19:42:03', status: 'OK' },
  { id: 'd3', trackId: 4185, vehicleClass: 'Motorcycle', speed: 98, limit: 80, lane: 'NB-1', confidence: 0.91, timestamp: '19:41:57', status: 'OVERSPEED' },
  { id: 'd4', trackId: 4181, vehicleClass: 'Car', speed: 71, limit: 80, lane: 'SB-2', confidence: 0.96, timestamp: '19:41:49', status: 'OK' },
  { id: 'd5', trackId: 4179, vehicleClass: 'Bus', speed: 58, limit: 80, lane: 'SB-1', confidence: 0.89, timestamp: '19:41:40', status: 'OK' },
  { id: 'd6', trackId: 4176, vehicleClass: 'Car', speed: 126, limit: 80, lane: 'NB-2', confidence: 0.98, timestamp: '19:41:32', status: 'OVERSPEED' },
  { id: 'd7', trackId: 4170, vehicleClass: 'Van', speed: 77, limit: 80, lane: 'NB-1', confidence: 0.93, timestamp: '19:41:25', status: 'OK' },
  { id: 'd8', trackId: 4166, vehicleClass: 'Truck', speed: 89, limit: 80, lane: 'SB-2', confidence: 0.9, timestamp: '19:41:18', status: 'OVERSPEED' },
]

export const alerts: AlertItem[] = [
  { id: 'a1', trackId: 4192, vehicleClass: 'Car', speed: 112, limit: 80, plate: 'MH-12-KX-4821', lane: 'NB-2', time: '19:42:08' },
  { id: 'a2', trackId: 4176, vehicleClass: 'Car', speed: 126, limit: 80, plate: 'DL-08-CA-1190', lane: 'NB-2', time: '19:41:32' },
  { id: 'a3', trackId: 4185, vehicleClass: 'Motorcycle', speed: 98, limit: 80, plate: 'KA-05-MJ-7733', lane: 'NB-1', time: '19:41:57' },
  { id: 'a4', trackId: 4166, vehicleClass: 'Truck', speed: 89, limit: 80, plate: 'TN-22-BD-5567', lane: 'SB-2', time: '19:41:18' },
]
