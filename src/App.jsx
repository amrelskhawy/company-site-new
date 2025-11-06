import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Header from "./components/Header"
import Footer from "./components/Footer"
import { ThemeContextProvider } from './context/Theme-context';
import Home from "./pages/Home"


function App() {
  
  return (
    <BrowserRouter>
      <ThemeContextProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
        <Footer />
      </ThemeContextProvider>
    </BrowserRouter>
  );
}

export default App
