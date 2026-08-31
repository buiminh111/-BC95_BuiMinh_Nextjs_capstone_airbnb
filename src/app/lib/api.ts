// {
//       "id": 1,
//       "tenPhong": "NewApt D1 - Cozy studio - NU apt - 500m Bui Vien!",
//       "khach": 3,
//       "phongNgu": 1,
//       "giuong": 1,
//       "phongTam": 1,
//       "moTa": "Tự nhận phòng\r\nTự nhận phòng bằng khóa thông minh.\r\nDinh Long là Chủ nhà siêu cấp\r\nChủ nhà siêu cấp là những chủ nhà có kinh nghiệm, được đánh giá cao và là những người cam kết mang lại quãng thời gian ở tuyệt vời cho khách.",
//       "giaTien": 28,
//       "mayGiat": true,
//       "banLa": true,
//       "tivi": true,
//       "dieuHoa": false,
//       "wifi": true,
//       "bep": false,
//       "doXe": true,
//       "hoBoi": true,
//       "banUi": true,
//       "maViTri": 1,
//       "hinhAnh": "https://airbnbnew.cybersoft.edu.vn/images/phong1.jpg"
//     }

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
}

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
}

// signin
// {
//   "statusCode": 200,
//   "content": {
//     "user": {
//       "id": 67366,
//       "name": "bc95",
//       "email": "bc95@gmail.com",
//       "password": "",
//       "phone": "09876543234",
//       "birthday": "10/10/2000",
//       "avatar": "",
//       "gender": true,
//       "role": "ADMIN"
//     },
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY3MzY2IiwiZW1haWwiOiJiYzk1QGdtYWlsLmNvbSIsInJvbGUiOiJBRE1JTiIsIm5iZiI6MTc4MzM0MTk1OSwiZXhwIjoxNzgzOTQ2NzU5fQ.637rGLv51QCRz7kJIw8fWWBdQBpxwWMe4TUJ5ZrVJhs"
//   },
//   "dateTime": "2026-07-06T19:45:59.7120468+07:00"
// }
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
}

export type ApiSignInResponse = {
    statusCode: number;
    content: {
        user: ApiUser;
        token: string;
    }
    dateTime: string;
}

export interface ApiResponse<T> {
    statusCode: number;
    content: {
        pageIndex?: number;
        pageSize?: number;
        totalRow?: number;
        keywords?: string | null;
        data: T[]
    }
    dateTime: string;
}

export const getRooms = async (pageIndex = 1, pageSize = 10): Promise<ApiResponse<ApiRoom>> => {
    const {data} = await axiosClient.get("/phong-thue/phan-trang-tim-kiem", {
        params: { pageIndex, pageSize}
    })

    return data
}

export const getRoomById = async (id: number): Promise<ApiRoom> => {
    const {data} = await axiosClient.get(`/phong-thue/${id}`)
    return data.content
}

export type ApiLocationResponse = {
    statusCode: number;
    content: ApiLocation[];
    dateTime: string;
}

export const getLocations = async (): Promise<ApiLocationResponse> => {
    try {
        const {data} = await axiosClient.get("/vi-tri")
        return data
    } catch (error) {
        console.error("Error fetching locations:", error)
        throw error
    }
}

// call API Signin
export const signIn = async (email: string, password: string): Promise<ApiSignInResponse> => {
    const {data} = await axiosClient.post(
        "/auth/signin",
        {email, password},
        {
            headers: {
                "Content-Type": "application/json-patch+json"
            }
        })
    return data
}

//Signup()
export type ApiSignUpInput = {
  name: string;
  email: string;
  password: string;
  phone: string;
  birthday: string;
  gender: boolean;
};

export const signUp = async (
  user: ApiSignUpInput
): Promise<ApiUser> => {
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
    }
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

export type CreateBookingInput = Omit<ApiBooking, "id">;

export const createBooking = async (
  booking: CreateBookingInput
): Promise<ApiBooking> => {
  const { data } = await axiosClient.post("/dat-phong", {
    id: 0,
    ...booking,
  });

  return data.content;
};



