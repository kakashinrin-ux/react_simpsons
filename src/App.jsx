import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home'
import { DetailPost } from './pages/DetailPost'
import { Layout } from './components/Layout'


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="detalle/:id" element={<DetailPost />} />
      </Route>
    </Routes>
  )
}

export default App
