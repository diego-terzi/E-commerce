import React from 'react';
import { Link } from 'react-router-dom';


function Categories() {
  const categories = [
    { name: 'GPU', imageUrl: 'https://www.bleepstatic.com/content/hl-images/2023/09/07/graphics-card.jpg', link: '/products?categoria=GPU' },
    { name: 'CPU', imageUrl: 'https://hd2.tudocdn.net/1075129?w=824&h=494', link: '/products?categoria=CPU' },
    { name: 'Ram', imageUrl: 'https://www.pandasecurity.com/it/mediacenter/src/uploads/2020/10/how-to-free-up-RAM-hero.jpg', link: '/products?categoria=RAM' },
    { name: 'SSD', imageUrl: 'https://academy.avast.com/hubfs/New_Avast_Academy/What%20is%20SSD/Academy-What-is-an-SSD-Thumb-a1.jpg', link: '/products?categoria=SSD' },
    { name: 'Alimentatori', imageUrl: 'https://hackaday.com/wp-content/uploads/2016/10/atx-psu-featured.jpg?w=640', link: '/products?categoria=alimentatori' },
    { name: 'Schede Madri', imageUrl: 'https://media.istockphoto.com/id/483147081/photo/futuristic-circuit-board-blue-with-electrons.jpg?s=612x612&w=0&k=20&c=cOlFe3m-qcm4zTmCKxVmX4huAlW9mpwaR2oPZhZjqK0=', link: '/products?categoria=MB' },
  ];

  return (
    <div className="p-5 flex flex-col items-center"> {/* Utilizziamo flex e flex-col per centrare la scritta sopra ai quadrati */}
      <h1 className="text-3xl text-center font-bold mb-5">Scegli una categoria</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-screen-md"> {/* Manteniamo la griglia 3x2 con larghezza massima */}
        {categories.map((category) => (
          <Link to={category.link} key={category.name} className="block">
            <div className="relative overflow-hidden rounded-lg aspect-w-1 aspect-h-1">
              <img src={category.imageUrl} alt={category.name} className=" w-70 h-40 object-cover object-center" />
              <div className="absolute bottom-0 left-0 bg-gray-900/75 text-white p-2 w-full text-lg text-center">
                {category.name}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
