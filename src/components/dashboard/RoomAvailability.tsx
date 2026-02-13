import { useEffect, useState } from 'react';
import RoomCard from '@/components/dashboard/RoomAvailabilityCard';
import { allRoomsStatus } from '@/api/allRoomStatusApi';
import { AllRoomStatus, Room } from '@/types'; // Assuming you have a Room type defined
import { getRoomConstants } from '@/api/roomConstantApi';

const RoomAvailability = () => {
  const [allRooms, setAllRooms] = useState<Room[]>([]); // Change state to store rooms only
  const [roomConstants, setRoomConstants] = useState<any>(null);

  useEffect(() => {
    const fetchRoomData = async () => {
      try {
        const roomData = await allRoomsStatus();
        const constantsData = await getRoomConstants();

        console.log('Fetched rooms:', roomData);
        console.log('Fetched constants:', constantsData);

        // Flatten and sort the rooms by room number
        const sortedRooms = roomData
          .flatMap((floor: AllRoomStatus) => floor.rooms)
          .sort((a: Room, b: Room) => {
            const roomANumber = parseInt(a.roomNo, 10);
            const roomBNumber = parseInt(b.roomNo, 10);
            return roomANumber - roomBNumber;
          });

        setAllRooms(sortedRooms || []); // Set sorted flat array of rooms
        setRoomConstants(constantsData.roomStatus);
        console.log('Fetched status constants:', roomConstants);
      } catch (error) {
        console.error('Error fetching rooms or constants:', error);
        setAllRooms([]);
      } 
    };

    fetchRoomData();
  }, []);



  if (!allRooms || allRooms.length === 0) {
    return <p>No Tables available.</p>;
  }

  return (
    <div className="flex flex-col space-y-5 font-inter">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-10">
        {allRooms.map((room, roomIndex) => (
          <RoomCard
            key={roomIndex}
            roomNumber={room.roomNo}
            roomStatus={room.roomStatus}
            roomStatusList={roomConstants}
          />
        ))}
      </div>
      <div className='grid grid-cols-4 gap-2 pt-10'>
        <div className='flex items-center gap-4'>
          <div className='w-4 h-4 text-center rounded-full bg-customGreen2' ></div>
          <p className='text-xs'>Available</p>
        </div>
        <div className='flex items-center gap-4'>
          <div className='w-4 h-4 text-center rounded-full bg-customPink' ></div>
          <p className='text-xs'>Used</p>
        </div>
        <div className='flex items-center gap-4'>
          <div className='w-4 h-4 text-center rounded-full bg-customLightBlue' ></div>
          <p className='text-xs'>Clean</p>
        </div>
        <div className='flex items-center gap-4'>
          <div className='w-4 h-4 text-center rounded-full bg-customYellow' ></div>
          <p className='text-xs'>Maintain</p>
        </div>


      </div>
    </div>
  );
};

export default RoomAvailability;
