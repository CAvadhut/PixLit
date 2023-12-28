import axios from "axios";
import { baseUrlA } from "./config/config";
import { testServer } from "./utils/api.routes";

export const handleScrollToTop = () =>{
    window.scrollTo({
        top: 0,
        behavior: "smooth",
        /* you can also use 'auto' behaviour 
           in place of 'smooth' */
      });
}

export const handleServer = async() => {
    return await axios.post(baseUrlA + testServer);
  }