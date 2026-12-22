import { createRoot } from 'react-dom/client'
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom'
import { Provider } from './app/store'
import Studio from './pages/Studio'
import Library from './pages/Library'
import Details from './pages/Details'
import About from './pages/About'
import './styles.css'
createRoot(document.getElementById('root')).render(
  <Provider>
    <HashRouter>
      <header><b>BeatLab</b><nav><NavLink to="/">Студія</NavLink><NavLink to="/library">Бібліотека</NavLink><NavLink to="/about">Про команду</NavLink></nav></header>
      <main>
        <Routes>
          <Route path="/" element={<Studio />} />
          <Route path="/library" element={<Library />} />
          <Route path="/library/:id" element={<Details />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<h1>Сторінку не знайдено</h1>} />
        </Routes>
      </main>
    </HashRouter>
  </Provider>,
)
