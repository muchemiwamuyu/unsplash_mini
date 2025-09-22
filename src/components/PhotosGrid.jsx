import React, { useEffect, useState } from 'react'
import axios from 'axios';

function PhotosGrid() {
    const AccessKey = import.meta.env.VITE_ACCESS_KEY;
    const [photos, setPhotos] = useState([]);

    async function getPhotos() {
        try {
            const response = await axios.get(`https://api.unsplash.com/photos/?query=technology&client_id=${AccessKey}`);
            setPhotos(response.data);
        } catch (error) {
            console.error("Error fetching photos:", error);
        }
    }


    useEffect(() => {
        getPhotos();
    }, []);


  return (
    <div className='p-8 flex flex-wrap justify-center gap-4 mx-auto w-full'>
      {/* Photo cards will go here */}
      {photos.map(photo => (
        <div key={photo.id} className=' p-2'>
          <img src={photo.urls.small} alt={photo.alt_description} className='w-full h-auto rounded' />
        </div>
      ))}
    </div>
  )
}

export default PhotosGrid