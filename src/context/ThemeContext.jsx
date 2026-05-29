import { createContext, useMemo, useState, useContext } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'

const ColorModeContext = createContext()

export const useColorMode = () => useContext(ColorModeContext)

export const ColorModeProvider = ({ children }) => {
    const [mode, setMode] = useState('dark')

    const toggleColorMode = () => {
        setMode(prev => prev === 'dark' ? 'light' : 'dark')
    }

    const theme = useMemo(() => createTheme({
        palette: {
            mode,
            primary: {
                main: '#7c4dff'
            },
            secondary: {
                main: '#00e5ff'
            },
            background: {
                default: mode === 'dark' ? '#0f172a' : '#f8fafc',
                paper: mode === 'dark' ? 'rgba(255,255,255,0.06)' : '#ffffff'
            }
        },
        typography: {
            fontFamily: 'Inter, sans-serif'
        }
    }), [mode])

    return (
        <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
            <ThemeProvider theme={theme}>
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    )
}