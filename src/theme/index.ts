import {createTheme} from "@mui/material/styles"
export const Colors ={
  white:"#fff",
  
}

export const theme = createTheme ({
    components:{
        MuiTypography:{
            styleOverrides:{
                root:{
                    fontFamily:'Signika'
                }
            }
        }
    }
})