"use client";

import { useAuth } from "@/app/context/AuthContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getRooms,
  createRoom,
  deleteRoom,
  type ApiRoom,
  type CreateRoomInput,
} from "@/app/lib/api";

// state/hooks
// ↓
// useEffect #1 → route protection
// ↓
// useEffect #2 → fetch rooms
// ↓
// render guards
// ↓
// final UI

//READ AUTH STATE
const AdminPage = () => {
  //==============================
  //STATE
  //==============================
  const { session, isReady } = useAuth();

  //ctrl navigation
  const router = useRouter();

  //ROOMSTATE
  //roomState returned by the API
  const [rooms, setRooms] = useState<ApiRoom[]>([]);

  //track room-loading state
  const [isLoadingRooms, setIsLoadingRooms] = useState(true);

  //store any room-fetch error
  const [roomError, setRoomsError] = useState("");

  // Store the ID of the room currently being deleted
  const [deletingRoomId, setDeletingRoomId] = useState<number | null>(null);

  //create room state
  const [newRoom, setNewRoom] = useState<CreateRoomInput>({
    tenPhong: "",
    khach: 1,
    phongNgu: 1,
    giuong: 1,
    phongTam: 1,
    moTa: "",
    giaTien: 0,
    mayGiat: false,
    banLa: false,
    tivi: false,
    dieuHoa: false,
    wifi: false,
    bep: false,
    doXe: false,
    hoBoi: false,
    banUi: false,
    maViTri: 1,
    hinhAnh: "",
  });

  const [isCreatingRoom, setIsCreatingRoom] = useState(false);

  //edit room state
  const [editingRoom, setEditingRoom] = useState<ApiRoom | null>(null);

  //================================
  //EFFECTS
  //================================

  //1. FIRST EFFECT: protect the admin route
  useEffect(() => {
    if (!isReady) return; // Wait until auth state is ready

    // If there is no logged-in session, send the user to login
    if (!session) {
      router.push("/login?next=/admin"); // Remember that they originally wanted to access /admin

      return; // Stop further execution
    }

    // If the user is logged in but is not an admin, deny access
    if (session.content.user.role !== "ADMIN") {
      router.push("/");
    }
  }, [isReady, session, router]);

  // 2. SECOND EFFECT: fetch rooms for the admin
  useEffect(() => {
    if (!isReady || !session) return; //don't fetch rooms until auth is known and someone is logged in.

    if (session.content.user.role !== "ADMIN") return; //don't even request admin data for a normal user.

    // get the rooms from the API, save them if successful, show an error if it fails, and stop the loading state when finished
    const loadRooms = async () => {
      try {
        setIsLoadingRooms(true); //now loading rooms
        setRoomsError(""); //Clear any old error message before trying again

        const response = await getRooms(1, 20); //Call the API and wait for the response. page 1, 20 rooms.

        setRooms(response.content.data); //Take the rooms from the API response and store them in React state.
      } catch (error) {
        console.error(error);
        setRoomsError("Could not load rooms.");
      } finally {
        setIsLoadingRooms(false); //Whether it worked or failed, loading is finished.
      }
    };

    loadRooms();
  }, [isReady, session]);

  //delete handler
  const handleDeleteRoom = async (id: number) => {
    if (!session) return; // Ensure session exists

    try {
      setDeletingRoomId(id); // Set the ID of the room being deleted

      await deleteRoom(id, session.content.token); // Call the API to delete the room

      // Remove the deleted room from the state
      setRooms((currentRooms) => currentRooms.filter((room) => room.id !== id)); //Take the current room list and create a new list without the deleted room.
    } catch (error) {
      console.error(error);
      setRoomsError("Could not delete room.");
    } finally {
      setDeletingRoomId(null);
    }
  };

  //create Room handler
  const handleCreateRoom = async () => {
    if (!session) return; // Ensure session exists

    try {
      setIsCreatingRoom(true); // Set the loading state for creating a room
      setRoomsError(""); // Clear any previous error

      const createdRoom = await createRoom(newRoom, session.content.token); // Call the API to create a new room
      //new room added to list
      setRooms((currentRooms) => [createdRoom, ...currentRooms]); //Put the newly created room at the beginning of the current room list.

      // Reset the form only after successful creation
      setNewRoom({
        tenPhong: "",
        khach: 1,
        phongNgu: 1,
        giuong: 1,
        phongTam: 1,
        moTa: "",
        giaTien: 0,
        mayGiat: false,
        banLa: false,
        tivi: false,
        dieuHoa: false,
        wifi: false,
        bep: false,
        doXe: false,
        hoBoi: false,
        banUi: false,
        maViTri: 1,
        hinhAnh: "",
      });
    } catch (error) {
      console.error(error);
      setRoomsError("Could not create room.");
    } finally {
      setIsCreatingRoom(false); // Reset the loading state
    }
  };

  //While authentication is still being restored, show loading
  if (!isReady) {
    return <div>Loading...</div>;
  }

  // RENDER GUARD SINCE USEEFFECT RUNS AFTER THAT RENDER
  // Avoid briefly rendering private content before redirect
  if (!session) {
    return null;
  }

  // Prevent non-admin users from seeing admin content before redirect
  if (session.content.user.role !== "ADMIN") {
    return null;
  }

  // final page ui render
  return (
    <main>
      <h1>Admin Dashboard</h1>

      <p>Hello, {session.content.user.name}</p>

      <h2>Rooms</h2>

      <section>
        <h2>Create Room</h2>

        <div>
          <label>
            Room name
            <input
              type="text"
              value={newRoom.tenPhong}
              onChange={(e) => setNewRoom({ ...newRoom, tenPhong: e.target.value })}
            />
          </label>
        </div>

        <div>
          <label>
            Description
            <textarea
              value={newRoom.moTa}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  moTa: event.target.value,
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Price
            <input
              type="number"
              value={newRoom.giaTien}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  giaTien: Number(event.target.value),
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Guests
            <input
              type="number"
              value={newRoom.khach}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  khach: Number(event.target.value),
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Bedrooms
            <input
              type="number"
              value={newRoom.phongNgu}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  phongNgu: Number(event.target.value),
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Beds
            <input
              type="number"
              value={newRoom.giuong}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  giuong: Number(event.target.value),
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Bathrooms
            <input
              type="number"
              value={newRoom.phongTam}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  phongTam: Number(event.target.value),
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Location ID
            <input
              type="number"
              value={newRoom.maViTri}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  maViTri: Number(event.target.value),
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            Image URL
            <input
              type="text"
              value={newRoom.hinhAnh}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  hinhAnh: event.target.value,
                })
              }
            />
          </label>
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={newRoom.wifi}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  wifi: event.target.checked,
                })
              }
            />
            Wifi
          </label>

          <label>
            <input
              type="checkbox"
              checked={newRoom.bep}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  bep: event.target.checked,
                })
              }
            />
            Kitchen
          </label>

          <label>
            <input
              type="checkbox"
              checked={newRoom.hoBoi}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  hoBoi: event.target.checked,
                })
              }
            />
            Pool
          </label>

          <label>
            <input
              type="checkbox"
              checked={newRoom.dieuHoa}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  dieuHoa: event.target.checked,
                })
              }
            />
            Air conditioning
          </label>

          <label>
            <input
              type="checkbox"
              checked={newRoom.mayGiat}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  mayGiat: event.target.checked,
                })
              }
            />
            Washing machine
          </label>

          <label>
            <input
              type="checkbox"
              checked={newRoom.doXe}
              onChange={(event) =>
                setNewRoom({
                  ...newRoom,
                  doXe: event.target.checked,
                })
              }
            />
            Parking
          </label>
        </div>

        <button type="button" onClick={handleCreateRoom} disabled={isCreatingRoom}>
          {isCreatingRoom ? "Creating..." : "Create Room"}
        </button>
      </section>

      {isLoadingRooms && <p>Loading rooms...</p>}

      {roomError && <p>{roomError}</p>}

      {!isLoadingRooms && !roomError && (
        <div>
          {rooms.map((room) => (
            <div key={room.id}>
              <h3>{room.tenPhong}</h3>

              <p>${room.giaTien} / night</p>

              <p>
                {room.phongNgu} bedrooms · {room.giuong} beds · {room.phongTam} bathrooms
              </p>

              <button type="button" onClick={() => setEditingRoom(room)}>
                Edit
              </button>

              <button
                type="button"
                onClick={() => handleDeleteRoom(room.id)}
                disabled={deletingRoomId === room.id}
              >
                {deletingRoomId === room.id ? "Deleting..." : "Delete"}{" "}
                {/* “Is this the room currently being deleted?” */}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};
export default AdminPage;
