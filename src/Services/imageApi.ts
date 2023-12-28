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
import { baseUrlA, baseUrlB } from "../config/config";
import { IContactpayload, ICreateUserResponse } from "../interfaces/Interfaces";
import { handleServer } from "../utils";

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

export const loginUser = async (payload: string) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + signIn, payload);
    } else {
      return await axios.post(baseUrlB + signIn, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + signIn, payload);
  }
};

export const verifyLoginUser = async (payload: {
  email: string;
  otp: string;
}) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + verifySignIn, payload);
    } else {
      return await axios.post(baseUrlB + verifySignIn, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + verifySignIn, payload);
  }
};

export const resendOtpLoginUser = async (payload: string) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + resendOtpSignIn, payload);
    } else {
      return await axios.post(baseUrlB + resendOtpSignIn, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + resendOtpSignIn, payload);
  }
};

export const createUser = async (payload: ICreateUserResponse) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + signUp, payload);
    } else {
      return await axios.post(baseUrlB + signUp, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + signUp, payload);
  }
};

export const verifyCreateUser = async (payload: {
  email: string;
  entered_otp: string;
}) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + verifySignUp, payload);
    } else {
      return await axios.post(baseUrlB + verifySignUp, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + verifySignUp, payload);
  }
};

export const resendOtpCreateUser = async (payload: string) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + resendotpSignUp, payload);
    } else {
      return await axios.post(baseUrlB + resendotpSignUp, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + resendotpSignUp, payload);
  }
};

export const logoutUser = async (payload: string | null) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + logout, payload);
    } else {
      return await axios.post(baseUrlB + logout, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + logout, payload);
  }
};

export const contact = async (payload: IContactpayload) => {
  try {
    const serverResp = await handleServer();
    if (serverResp.status === 200) {
      return await axios.post(baseUrlA + contactUs, payload);
    } else {
      return await axios.post(baseUrlB + contactUs, payload);
    }
  } catch (error) {
    return await axios.post(baseUrlB + contactUs, payload);
  }
};
