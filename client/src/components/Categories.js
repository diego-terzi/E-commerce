import React from 'react';

function Categories() {
  const categories = [
    { name: 'GPU', imageUrl: 'https://images.nvidia.com/aem-dam/Solutions/geforce/ada/news/rtx-40-series-graphics-cards-announcements/geforce-rtx-4090-product-photo-001.png', link: '/products?categoria=GPU' },
    { name: 'CPU', imageUrl: 'https://w7.pngwing.com/pngs/203/124/png-transparent-socket-am4-ryzen-multi-core-processor-advanced-micro-devices-central-processing-unit-others-electronic-device-central-processing-unit-advanced-micro-devices-thumbnail.png', link: '/products?categoria=CPU' },
    { name: 'Ram', imageUrl: 'https://i.pinimg.com/originals/d9/26/92/d926929a407749d1e1a259193bc74885.png', link: '/products?categoria=RAM' },
    { name: 'SSD', imageUrl: 'https://shop.akinformatica.it/wp-content/uploads/2022/01/it-980-nvme-m2-ssd-mz-v8v1t0bw-530364782.png', link: '/products?categoria=SSD' },
    { name: 'Alimentatori', imageUrl: 'https://e7.pngegg.com/pngimages/864/915/png-clipart-power-supply-unit-power-converters-aerocool-kcas-650gm-650-00-power-supply-power-supplies-80-plus-computer-cases-housings-computer-electronics-computer.png', link: '/products?categoria=alimentatori' },
    { name: 'Schede Madri', imageUrl: 'https://e7.pngegg.com/pngimages/23/1019/png-clipart-motherboard-asrock-fatal1ty-990fx-killer-amd-900-chipset-series-line-and-length-electronics-computer.png', link: '/products?categoria=MB' },
  ];

  return (
    <div className="p-5 flex flex-col items-center"> {/* Utilizziamo flex e flex-col per centrare la scritta sopra ai quadrati */}
      <h1 className="text-3xl text-center font-bold mb-5">Scegli una categoria</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-screen-md"> {/* Manteniamo la griglia 3x2 con larghezza massima */}
        {categories.map((category) => (
          <a href={category.link} key={category.name} className="block">
            <div className="relative overflow-hidden rounded-lg aspect-w-1 aspect-h-1"> {/* Utilizziamo aspect-w-1 e aspect-h-1 per mantenere il rapporto d'aspetto */}
              <img src={category.imageUrl} alt={category.name} className=" w-70 h-40 object-cover object-center" /> {/* Utilizziamo object-cover per adattare l'immagine alle dimensioni dei quadrati */}
              <div className="absolute bottom-0 left-0 bg-gray-900/75 text-white p-2 w-full text-lg text-center"> {/* Riduciamo la dimensione del testo e il padding */}
                {category.name}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Categories;
