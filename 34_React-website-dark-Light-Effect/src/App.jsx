import './App.css'
import { Theme, ThemeProvider } from './components/LightDarkMode'

function App() {


  return (
    <>
      <ThemeProvider >
        <Theme />
      </ThemeProvider>
    </>
  )
}

export default App
