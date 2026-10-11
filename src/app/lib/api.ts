import { axiosClient } from "./axiosClient";

export type ApiRoom = {
  id: number;
  tenPhong: string;
  khach: number;
  phongNgu: number;
  giuong: number;
  phongTam: number;
  moTa: string;
  giaTien: number;
  mayGiat: boolean;
  banLa: boolean;
  tivi: boolean;
  dieuHoa: boolean;
  wifi: boolean;
  bep: boolean;
  doXe: boolean;
  hoBoi: boolean;
  banUi: boolean;
  maViTri: number;
  hinhAnh: string;
};

// {
//       "id": 1,
//       "tenViTri": "Quận 1",
//       "tinhThanh": "Hồ Chí Minh",
//       "quocGia": "Việt Nam",
//       "hinhAnh": "https://airbnbnew.cybersoft.edu.vn/images/vt1.jpg"
//     }
export type ApiLocation = {
  id: number;
  tenViTri: string;
  tinhThanh: string;
  quocGia: string;
  hinhAnh: string;
};

export type ApiUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  phone: string;
  birthday: string;
  avatar: string;
  gender: boolean;
  role: string;
};

export type ApiSignInResponse = {
  statusCode: number;
  content: {
    user: ApiUser;
    token: string;
  };
  dateTime: string;
};

export interface ApiResponse<T> {
  statusCode: number;
  content: {
    pageIndex?: number;
    pageSize?: number;
    totalRow?: number;
    keywords?: string | null;
    data: T[];
  };
  dateTime: string;
}

export const getRooms = async (pageIndex = 1, pageSize = 10): Promise<ApiResponse<ApiRoom>> => {
  const { data } = await axiosClient.get("/phong-thue/phan-trang-tim-kiem", {
    params: { pageIndex, pageSize },
  });

  return data;
};

export const getRoomById = async (id: number): Promise<ApiRoom> => {
  const { data } = await axiosClient.get(`/phong-thue/${id}`);
  return data.content;
};

export type ApiLocationResponse = {
  statusCode: number;
  content: ApiLocation[];
  dateTime: string;
};

export const getLocations = async (): Promise<ApiLocationResponse> => {
  try {
    const { data } = await axiosClient.get("/vi-tri");
    return data;
  } catch (error) {
    console.error("Error fetching locations:", error);
    throw error;
  }
};

// call API Signin
export const signIn = async (email: string, password: string): Promise<ApiSignInResponse> => {
  const { data } = await axiosClient.post(
    "/auth/signin",
    { email, password },
    {
      headers: {
        "Content-Type": "application/json-patch+json",
      },
    },
  );
  return data;
};

//Signup()
export type ApiSignUpInput = {
  name: string;
  email: string;
  password: string;
  phone: string;
  birthday: string;
  gender: boolean;
};

export const signUp = async (user: ApiSignUpInput): Promise<ApiUser> => {
  const { data } = await axiosClient.post(
    "/auth/signup",
    {
      id: 0,
      ...user,
      avatar: "",
      role: "USER",
    },
    {
      headers: {
        "Content-Type": "application/json-patch+json",
      },
    },
  );

  return data.content;
};

//API Booking
export type ApiBooking = {
  id: number;
  maPhong: number;
  ngayDen: string;
  ngayDi: string;
  soLuongKhach: number;
  maNguoiDung: number;
};

export type CreateBookingInput = Omit<ApiBooking, "id">; //Use all fields from ApiBooking, except id

export const createBooking = async (booking: CreateBookingInput): Promise<ApiBooking> => {
  const { data } = await axiosClient.post("/dat-phong", {
    id: 0,
    ...booking,
  });

  return data.content;
};

// Data needed to create a room, excluding the backend-generated id
export type CreateRoomInput = Omit<ApiRoom, "id">;

export const createRoom = async (room: CreateRoomInput, token: string): Promise<ApiRoom> => {
  const { data } = await axiosClient.post(
    //url
    "/phong-thue",

    // Request body
    {
      id: 0,
      ...room,
    },

    // Request config
    {
      headers: {
        "Content-Type": "application/json-patch+json",
        token,
      },
    },
  );

  return data.content;
};

export const updateRoom = async (
  id: number,
  room: CreateRoomInput,
  token: string,
): Promise<ApiRoom> => {
  const { data } = await axiosClient.put(
    //url
    `/phong-thue/${id}`,

    // Request body
    {
      id: 0,
      ...room,
    },

    // Request config
    {
      headers: {
        "Content-Type": "application/json-patch+json",
        token,
      },
    },
  );

  return data.content;
};

export const deleteRoom = async (id: number, token: string): Promise<void> => {
  await axiosClient.delete(
    //url
    `/phong-thue/${id}`,

    // Request config
    {
      headers: {
        token,
      },
    },
  );
};
