import RoomCard from "./RoomCard";

const RoomGridContent = ({
  rooms = [],
  selectedRoomId,
  onSelectRoom,
}) => {
  return (
    <div className="grid flex-1 grid-cols-1 md:grid-cols-2">
      {rooms.map((room, index) => (
        <RoomCard
          key={room._id}
          room={room}
          index={index}
          total={rooms.length}
          isSelected={selectedRoomId === room._id}
          onSelect={onSelectRoom}
        />
      ))}
    </div>
  );
};

export default RoomGridContent;