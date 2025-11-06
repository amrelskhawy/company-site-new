import { createContext, useState } from "react";

export const themeContext = createContext({
    theme: "",
    setTheme: () => {}
})


export const ThemeContextProvider = ({children}) => {
    const [theme, setTheme] = useState("lightMode")
    const setTheTheme = () => {
        return theme === "lightMode" ? setTheme("darkMode") : setTheme("lightMode") ; 
    }
    return (
        <themeContext.Provider value={{theme, setTheTheme}}>
            {children}
        </themeContext.Provider>
    )
}