import { useEffect } from "react";
import { useMap } from "react-leaflet";

const MapViewportController = ({ selectedPin }) => {
  const map = useMap();

  useEffect(() => {
    const coordinates = selectedPin?.location?.coordinates;

    if (Array.isArray(coordinates) && coordinates.length === 2) {
      map.flyTo([coordinates[1], coordinates[0]], 16, {
        duration: 0.6,
      });
    }
  }, [map, selectedPin]);

  return null;
};

export default MapViewportController;