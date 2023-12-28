import axios from "axios";
import { baseUrlA } from "../config/config";

const instance = axios.create({
    baseURL:`${baseUrlA}`,
})

const apis={
    instance
}

export default apis