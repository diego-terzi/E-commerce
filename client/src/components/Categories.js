import React from 'react';

function Categories() {
  const categories = [
    { name: 'GPU', imageUrl: 'https://images.nvidia.com/aem-dam/Solutions/geforce/ada/news/rtx-40-series-graphics-cards-announcements/geforce-rtx-4090-product-photo-001.png', link: '/products?category=gpu' },
    { name: 'CPU', imageUrl: 'https://e7.pngegg.com/pngimages/921/31/png-clipart-intel-core-i7-central-processing-unit-intel-core-i5-computer-cpu-intel-electronic-device.png', link: '/products?category=cpu' },
    { name: 'Memorie', imageUrl: 'https://e7.pngegg.com/pngimages/955/505/png-clipart-ddr4-sdram-computer-data-storage-g-skill-dimm-sunshine-light-miscellaneous-ram.png', link: '/products?category=memorie' },
    { name: 'SSD', imageUrl: 'https://shop.akinformatica.it/wp-content/uploads/2022/01/it-980-nvme-m2-ssd-mz-v8v1t0bw-530364782.png', link: '/products?category=ssd' },
    { name: 'Alimentatori', imageUrl: 'https://e7.pngegg.com/pngimages/864/915/png-clipart-power-supply-unit-power-converters-aerocool-kcas-650gm-650-00-power-supply-power-supplies-80-plus-computer-cases-housings-computer-electronics-computer.png', link: '/products?category=alimentatori' },
    { name: 'Schede Madri', imageUrl: 'https://e7.pngegg.com/pngimages/23/1019/png-clipart-motherboard-asrock-fatal1ty-990fx-killer-amd-900-chipset-series-line-and-length-electronics-computer.png', link: '/products?category=schede' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
      {categories.map((category) => (
        <a href={category.link} key={category.name} className="block">
          <div className="relative">
            <img src={category.imageUrl} alt={category.name} className="w-full h-80 object-contain object-center" />
            <div className="absolute bottom-0 left-0 bg-gray-900/75 text-white p-4 w-full text-xl">
              {category.name}
            </div>
          </div>
        </a>
      ))}
    </div>
  );
}

export default Categories;
