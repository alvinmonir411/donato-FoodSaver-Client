import { useMemo } from "react";
import axios from "axios";
import { getIdToken } from "firebase/auth";
import { auth } from "../Firebase.init";

const useAxiosSecure = () => {
  const axiosInstance = useMemo(() => {
    const instance = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
    });

    instance.interceptors.request.use(
      async (config) => {
        const user = auth.currentUser;
        if (user) {
          const token = await getIdToken(user, false);
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    return instance;
  }, []);

  return axiosInstance;
};

export default useAxiosSecure;
