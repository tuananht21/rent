import { useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  ZoomControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { lienChieuCenter } from "./roomMapConstants";
import MapViewportController from "./MapViewportController";
import RoomMapHeader from "./RoomMapHeader";
import RoomMapMarkers from "./RoomMapMarkers";

const RoomMapPanel = ({
  pins = [],
  selectedRoomId = null,
  onSelectPin,
}) => {
  const validPins = useMemo(
    () =>
      pins.filter((pin) => {
        const coordinates = pin?.location?.coordinates;

        return (
          Array.isArray(coordinates) &&
          coordinates.length === 2 &&
          Number.isFinite(coordinates[0]) &&
          Number.isFinite(coordinates[1])
        );
      }),
    [pins]
  );

  const selectedPin = useMemo(
    () => validPins.find((pin) => pin._id === selectedRoomId) || null,
    [validPins, selectedRoomId]
  );

  return (
    <div className="relative isolate h-full w-full bg-rent-background">
      <RoomMapHeader total={validPins.length} />

      <MapContainer
        center={lienChieuCenter}
        zoom={14}
        minZoom={13}
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.de/{z}/{x}/{y}.png"
        />

        <ZoomControl position="bottomright" />

        <MapViewportController selectedPin={selectedPin} />

        <RoomMapMarkers
          pins={validPins}
          selectedRoomId={selectedRoomId}
          onSelectPin={onSelectPin}
        />
      </MapContainer>
    </div>
  );
};

export default RoomMapPanel;