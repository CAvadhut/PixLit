import axios from "axios";
import {
  contactUs,
  logout,
  resendOtpSignIn,
  resendotpSignUp,
  resize,
  signIn,
  signUp,
  verifySignIn,
  verifySignUp,
} from "../utils/api.routes";
import { background } from "../utils/api.routes";
import { colouring } from "../utils/api.routes";
import { enhancer } from "../utils/api.routes";
import apis from "./api";
import { IContactpayload, ICreateUserResponse } from "../interfaces/Interfaces";

export const process_resize = async (queryParams: string, image: FormData) => {
  try {
    const response = await apis.instance.post(
      `${resize}?${queryParams}`,
      image
    );
    return response;
  } catch (err) {
    console.error(err);
  }
};
export const process_background = async (data: FormData) => {
  try {
    const response = await apis.instance.post(`${background}`, data);
    return response;
  } catch (err) {
    console.error(err);
  }
};
export const process_colouring = async (data: FormData) => {
  try {
    const response = await apis.instance.post(`${colouring}`, data);
    return response;
  } catch (err) {
    console.error(err);
  }
};
export const process_enhancer = async (data: FormData) => {
  try {
    const response = await apis.instance.post(`${enhancer}`, data);
    return response;
  } catch (err) {
    console.error(err);
  }
};

export const loginUser = async (payload: string, baseUrl: string) => {
  return await axios.post(baseUrl + signIn, payload);
};

export const verifyLoginUser = async (
  payload: {
    email: string;
    otp: string;
  },
  baseUrl: string
) => {
  return await axios.post(baseUrl + verifySignIn, payload);
};

export const resendOtpLoginUser = async (payload: string, baseUrl: string) => {
  return await axios.post(baseUrl + resendOtpSignIn, payload);
};

export const createUser = async (
  payload: ICreateUserResponse,
  baseUrl: string
) => {
  return await axios.post(baseUrl + signUp, payload);
};

export const verifyCreateUser = async (
  payload: {
    email: string;
    entered_otp: string;
  },
  baseUrl: string
) => {
  return await axios.post(baseUrl + verifySignUp, payload);
};

export const resendOtpCreateUser = async (payload: string, baseUrl: string) => {
  return await axios.post(baseUrl + resendotpSignUp, payload);
};

export const logoutUser = async (payload: string | null, baseUrl: string) => {
  return await axios.post(baseUrl + logout, payload);
};

export const contact = async (payload: IContactpayload, baseUrl: string) => {
  return await axios.post(baseUrl + contactUs, payload);
};
