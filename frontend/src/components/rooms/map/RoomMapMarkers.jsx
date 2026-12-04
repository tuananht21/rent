import {
  CircleMarker,
  Marker,
  Popup,
  Tooltip,
} from "react-leaflet";

import { universityLandmarks } from "./roomMapConstants";
import { createRoomCardIcon } from "./roomMapUtils";
import RoomMapPopup from "./RoomMapPopup";

const RoomMapMarkers = ({
  pins = [],
  selectedRoomId,
  onSelectPin,
}) => {
  return (
    <>
      {universityLandmarks.map((university) => (
        <CircleMarker
          key={university.id}
          center={university.position}
          radius={7}
          pathOptions={{
            color: "#ffffff",
            weight: 2,
            fillColor: "#ff5722",
            fillOpacity: 0.95,
          }}
        >
          <Tooltip direction="top" offset={[0, -6]} permanent>
            <span className="text-[11px] font-semibold">
              {university.name}
            </span>
          </Tooltip>
        </CircleMarker>
      ))}

      {pins.map((pin) => {
        const [longitude, latitude] = pin.location.coordinates;
        const isSelected = pin._id === selectedRoomId;

        return (
          <Marker
            key={pin._id}
            position={[latitude, longitude]}
            icon={createRoomCardIcon(pin, isSelected)}
            zIndexOffset={isSelected ? 500 : 0}
            eventHandlers={{
              click: () => onSelectPin?.(pin._id),
            }}
          >
            <Popup>
              <RoomMapPopup pin={pin} />
            </Popup>
          </Marker>
        );
      })}
    </>
  );
};

export default RoomMapMarkers;