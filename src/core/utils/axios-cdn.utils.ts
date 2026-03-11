import axiosInstance, { AxiosInstance } from 'axios';
import { CDN_URL } from '../constant/config.constant';

const axiosCdn: AxiosInstance = axiosInstance.create({
  baseURL: CDN_URL,
  maxBodyLength: Infinity,
  maxContentLength: Infinity,
});

export default axiosCdn;
