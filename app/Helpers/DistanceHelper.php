<?php

namespace App\Helpers;

class DistanceHelper
{
    /**
     * Calculate distance between two coordinates using Haversine formula
     * 
     * @param float $lat1 Latitude of first point
     * @param float $lon1 Longitude of first point
     * @param float $lat2 Latitude of second point
     * @param float $lon2 Longitude of second point
     * @param string $unit Unit of measurement (km or mi)
     * @return float Distance in specified unit
     */
    public static function calculate($lat1, $lon1, $lat2, $lon2, $unit = 'km')
    {
        if (($lat1 == $lat2) && ($lon1 == $lon2)) {
            return 0;
        }

        $theta = $lon1 - $lon2;
        $dist = sin(deg2rad($lat1)) * sin(deg2rad($lat2)) + 
                cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * 
                cos(deg2rad($theta));
        
        $dist = acos($dist);
        $dist = rad2deg($dist);
        $miles = $dist * 60 * 1.1515;

        if ($unit == 'km') {
            return $miles * 1.609344;
        } elseif ($unit == 'mi') {
            return $miles;
        } else {
            return $miles * 1.609344; // Default to kilometers
        }
    }

    /**
     * Get SQL query for distance calculation (for use in database queries)
     * 
     * @param float $lat User's latitude
     * @param float $lon User's longitude
     * @param string $latColumn Name of latitude column in database
     * @param string $lonColumn Name of longitude column in database
     * @return string SQL for distance calculation
     */
    public static function getDistanceQuery($lat, $lon, $latColumn = 'latitude', $lonColumn = 'longitude')
    {
        return "(6371 * acos(cos(radians($lat)) 
            * cos(radians($latColumn)) 
            * cos(radians($lonColumn) - radians($lon)) 
            + sin(radians($lat)) * sin(radians($latColumn))))";
    }

    /**
     * Format distance for display
     * 
     * @param float $distance Distance in kilometers
     * @return string Formatted distance string
     */
    public static function format($distance)
    {
        if ($distance < 1) {
            return round($distance * 1000) . ' m';
        } else {
            return round($distance, 1) . ' km';
        }
    }

    /**
     * Calculate walking time based on distance
     * Assumes average walking speed of 5 km/h
     * 
     * @param float $distance Distance in kilometers
     * @return string Formatted walking time
     */
    public static function walkingTime($distance)
    {
        $timeInHours = $distance / 5; // 5 km/h average walking speed
        $timeInMinutes = $timeInHours * 60;

        if ($timeInMinutes < 1) {
            return '< 1 min walk';
        } elseif ($timeInMinutes < 60) {
            return round($timeInMinutes) . ' min walk';
        } else {
            $hours = floor($timeInMinutes / 60);
            $mins = round($timeInMinutes % 60);
            if ($mins > 0) {
                return $hours . 'h ' . $mins . 'min walk';
            } else {
                return $hours . 'h walk';
            }
        }
    }
}
