import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [images, setImages] = useState([])

  useEffect(() => {
    // Menggunakan Vite's import.meta.glob untuk auto-detect semua gambar di folder /public/img/
    // Ini akan otomatis membaca semua file gambar saat build time
    const imageModules = import.meta.glob('/public/img/*.*', { eager: true, as: 'url' })

    // Extract nama file dan URL
    const imageList = Object.keys(imageModules).map(path => {
      const fileName = path.split('/').pop() // Ambil nama file saja
      const url = imageModules[path]
      return {
        fileName,
        url: `/img/${fileName}`
      }
    })

    setImages(imageList)
  }, [])

  const getDirectLink = (fileName) => {
    return `${window.location.origin}/img/${fileName}`
  }

  return (
    <div className="app">
      <div className="container">
        <h1>📁 Image Links</h1>
        <p className="info">Direct links untuk semua gambar di folder /img/ (otomatis terdeteksi)</p>

        <div className="links-list">
          {images.length === 0 ? (
            <div className="empty">
              <p>Belum ada gambar. Upload gambar ke folder <code>/public/img/</code> dan refresh halaman.</p>
            </div>
          ) : (
            <ul>
              {images.map((image, index) => (
                <li key={index}>
                  <a
                    href={image.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {getDirectLink(image.fileName)}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="instructions">
          <h3>Cara Menambah Gambar:</h3>
          <ol>
            <li>Upload gambar ke folder <code>/public/img/</code></li>
            <li>Restart dev server atau rebuild project</li>
            <li>Link akan otomatis muncul di halaman ini</li>
          </ol>
          <p className="note">💡 <strong>Catatan:</strong> Vite akan otomatis mendeteksi semua file di folder <code>/public/img/</code> saat build time.</p>
        </div>
      </div>
    </div>
  )
}

export default App
