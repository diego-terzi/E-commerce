-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 02, 2024 at 02:17 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `interrupt21h`
--

-- --------------------------------------------------------

--
-- Table structure for table `ordini`
--

CREATE TABLE `ordini` (
  `codice` int(11) NOT NULL COMMENT 'codice dell''ordine',
  `username` varchar(50) DEFAULT NULL,
  `id` int(11) NOT NULL COMMENT 'id del prodotto',
  `quantita` int(11) DEFAULT NULL,
  `comprato` tinyint(1) DEFAULT NULL COMMENT '0 se nel carrello'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ordini`
--

INSERT INTO `ordini` (`codice`, `username`, `id`, `quantita`, `comprato`) VALUES
(1, 'PippoD', 1, 2, 1),
(2, 'PlutoD', 2, 4, 1),
(3, 'PippoD', 1, 2, 0);

-- --------------------------------------------------------

--
-- Table structure for table `prodotti`
--

CREATE TABLE `prodotti` (
  `id` int(11) NOT NULL,
  `nome` varchar(500) DEFAULT NULL,
  `costo` float DEFAULT NULL,
  `immagine` varchar(2000) DEFAULT NULL,
  `Categoria` varchar(500) DEFAULT NULL,
  `Marca` varchar(500) DEFAULT NULL,
  `descrizione` varchar(1000) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prodotti`
--

INSERT INTO `prodotti` (`id`, `nome`, `costo`, `immagine`, `Categoria`, `Marca`, `descrizione`) VALUES
(1, 'MSI GeForce RTX™ 4070 Ti GAMING X TRIO 12G', 700, 'https://asset.msi.com/resize/image/global/product/product_167273450141f27b1624d8e599cc1b00b918e4ff34.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png', 'GPU', 'MSI', NULL),
(2, 'MSI GeForce RTX™ 4090 GAMING X SLIM 24G', 2199.99, 'https://asset.msi.com/resize/image/global/product/product_1693386270bec8815472e5165aaa8d8006054e4edf.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png', 'GPU', 'MSI', NULL),
(3, 'Alimentatore 650W ATX 12V - 80PLUS Bronze', 70, 'https://media.ldlc.com/r1600/ld/products/00/05/88/55/LD0005885517_1.jpg', 'alimentatori', 'MSI', NULL),
(101, 'AMD Ryzen™ 5 8500G Processor', 202, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/152/442/2454599-amd-ryzen-5-8500g__15322.1705524420.png?c=1', 'CPU', 'AMD', NULL),
(102, 'AMD Ryzen™ 7 8700G Processor', 371, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/original/products/150/447/2454599-amd-ryzen-7-8700g__67428.1705524468.png', 'CPU', 'AMD', NULL),
(103, 'AMD Ryzen™ 9 7900X3D Processor', 676.99, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/original/products/136/418/1890565-Ryzen-9-7900X-3d__23225__24494.1681238381.png', 'CPU', 'AMD', NULL),
(110, 'Intel Core I5 14400F, processore desktop di 14a Generazione, 2.5 Ghz, 6 Core, Lga1700, Ram Ddr4 E Ddr5', 134.9, 'https://shop.akinformatica.it/wp-content/uploads/2022/10/prd_img_23378.png', 'CPU', 'Intel', 'Intel Core i5-14400F. Famiglia processore: Intel® Core™ i5, Presa per processore: LGA 1700, Produttore processore: Intel. Canali di memoria: Dual-channel, Memoria interna massima supportata dal processore: 192 GB, Tipologie di memoria supportati dal processore: DDR4-SDRAM, DDR5-SDRAM. Segmento di mercato: Desktop, Condizioni d\'uso: PC /Client /Tablet, Versione degli slot PCI Express: 4.0, 5.0. Dimensione della confezione del processore: 45 x 37.5 mm. L2 cache: 9728 KB, RAM massima supportata: 192 GB'),
(111, 'Intel Processore Core i9-14900K 24 Core 2.2GHz 36MB sk1700 Box Dissipatore non Incluso', 615.12, 'https://shop.akinformatica.it/wp-content/uploads/2023/10/en-box-t4-i9kf-13th-right-transparent_1080x1080pixels.png', 'CPU', 'Intel', 'Intel Core i9-14900K. Famiglia processore: Intel® Core™ i9, Presa per processore: LGA 1700, Produttore processore: Intel. Canali di memoria: Dual-channel, Memoria interna massima supportata dal processore: 192 GB, Tipologie di memoria supportati dal processore: DDR4-SDRAM, DDR5-SDRAM. Modello scheda grafica integrata: Intel UHD Graphics 770, Uscite supportate dell\'adattatore della scheda grafica integrata: Embedded DisplayPort (eDP) 1.4b, DisplayPort 1.4a, HDMI 2.1, Frequenza di base dell\'adattatore della scheda grafica integrata: 300 MHz. Segmento di mercato: Desktop, Condizioni d\'uso: Stazione di lavoro, PC /Client /Tablet, Versione degli slot PCI Express: 4.0, 5.0. Intel® Turbo Boost Max Technology 3.0 frequency: 5,8 GHz, Intel® Thermal Velocity Boost Frequency: 6 GHz'),
(112, 'Intel Processore Core i7-14700KF 20 Core 2.5GHz 33MB sk1700 Box Dissipatore non Incluso Senza Scheda Grafica Integrata', 412.98, 'https://shop.akinformatica.it/wp-content/uploads/2022/10/prd_img_23382-2.png', 'CPU', 'Intel', 'Un nuovo set di tecnologie di processori integrate progettate per accelerare i casi d\'uso di deep learning AI. Estende Intel AVX-512 con una nuova istruzione di rete neurale vettoriale (VNNI) che aumenta significativamente le prestazioni di inferenza di deep learning rispetto alle generazioni precedenti. Intel® Gaussian & Neural Accelerator (GNA) è un blocco acceleratore a bassissimo consumo progettato per eseguire carichi di lavoro IA incentrati su audio e velocità. Intel® GNA è progettato per eseguire reti neurali basate su audio a bassissima potenza, sollevando contemporaneamente la CPU da questo carico di lavoro. La tecnologia Intel® Turbo Boost aumenta dinamicamente la frequenza del processore in base alle esigenze, sfruttando il margine termico e di alimentazione per darti un\'esplosione di velocità quando ne hai bisogno e una maggiore efficienza energetica quando non ne hai bisogno. Tecnologia Intel® Turbo Boost Max 3.0 identifica i core con le migliori prestazioni sui processi'),
(113, 'Intel Processore Intel Core i3-13100F 4 Core 3.4 GHz Socket LGGA 1700 Boxato (Dissipatore Escluso)', 126.29, 'https://cipc.s3.ca-central-1.amazonaws.com/products/11131/01.png', 'CPU', 'Intel', 'Un nuovo set di tecnologie di processori integrate progettate per accelerare i casi d\'uso di deep learning AI. Estende Intel AVX-512 con una nuova istruzione di rete neurale vettoriale (VNNI) che aumenta significativamente le prestazioni di inferenza di deep learning rispetto alle generazioni precedenti. La tecnologia Intel® Turbo Boost Max 3.0 identifica i core con le migliori prestazioni su un processore e fornisce prestazioni migliorate su tali core aumentando la frequenza secondo necessità sfruttando la potenza e il margine termico. La tecnologia Intel® Turbo Boost aumenta dinamicamente la frequenza del processore in base alle esigenze, sfruttando il margine termico e di alimentazione per darti un\'esplosione di velocità quando ne hai bisogno e una maggiore efficienza energetica quando non ne hai bisogno. La tecnologia Intel® Hyper-Threading (tecnologia Intel® HT) offre due thread di elaborazione per core fisico.'),
(201, 'NVIDIA GeForce RTX 4080 SUPER', 1129.99, 'https://assets.nvidia.partners/images/png/RTX-4080-SUPER-Back.png', 'GPU', 'NVIDIA', NULL),
(202, 'NVIDIA GeForce RTX 4070', 619.95, 'https://assets.nvidia.partners/images/png/GeForce-ADA-RTX4070-Back.png', 'GPU', 'NVIDIA', NULL),
(203, 'NVIDIA GeForce RTX 4070 SUPER', 679, 'https://assets.nvidia.partners/images/png/RTX-4070-SUPER-Back.png', 'GPU', 'NVIDIA', NULL),
(204, 'NVIDIA GeForce RTX 4060 Ti', 449, '        \r\nhttps://assets.nvidia.partners/images/png/GeForce-ADA-RTX4060Ti-Back.png                                                                                         ', 'GPU', 'NVIDIA', NULL),
(205, 'NVIDIA GeForce RTX 4090', 1779, 'https://assets.nvidia.partners/images/png/GeForce-RTX4090-Back.png', 'GPU', 'NVIDIA', NULL),
(211, 'AMD Radeon™ RX 7600 Graphics', 300, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/141/427/2044878-amd-radeon-rx-front-right-7600-386x309-adjusted_5.9__58143.1684529909.png?c=1', 'GPU', 'AMD', NULL),
(212, 'AMD Radeon™ RX 7800 XT Graphics', 557.99, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/146/433/2213861-amd-radeon-rx7800xt-front-386x309__64792.1693341907.png?c=1', 'GPU', 'AMD', NULL),
(213, 'AMD Radeon™ RX 7900 XT Graphics', 1003.92, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/134/423/1741728-amd-radeon-7900xt-front-right-pib-600x750__95932__53851.1681238579.png?c=1', 'GPU', 'AMD', NULL),
(214, 'AMD Radeon™ RX 7900 XTX Graphics', 115.5, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/133/422/1741728-amd-radeon-7900xtx-front-right-pib-600tall__62122__54764.1681238490.png?c=1', 'GPU', 'AMD', NULL),
(301, 'Samsung SSD 990 EVO 1TB', 199.99, 'https://images.samsung.com/is/image/samsung/p6pim/it/mz-v9e1t0bw/gallery/it-990-evo-nvme-m2-ssd-mz-v9e1t0bw-539557729?$730_584_PNG$', 'SSD', 'Samsung', 'Prestazioni eccellenti, PCIe Gen 4.0 e 5.0\r\nVelocità lettura/scrittura 5,000/4,200 MB/s\r\nEfficenza energetica migliorata'),
(302, 'Samsung SSD 990 EVO 2TB', 309.99, 'https://images.samsung.com/is/image/samsung/p6pim/it/mz-v9e2t0bw/gallery/it-990-evo-nvme-m2-ssd-mz-v9e2t0bw-539557746?$730_584_PNG$', 'SSD', 'Samsung', 'Prestazioni eccellenti, PCIe Gen 4.0 e 5.0\r\nVelocità lettura/scrittura 5,000/4,200 MB/s\r\nEfficenza energetica migliorata'),
(303, 'Crucial T705 2TB PCIe Gen5 NVMe M.2 SSD with heatsink', 603.89, 'https://content.crucial.com/content/dam/crucial/ssd-products/t705/photography/isolated/crucial-ssd-t705-heatsink-topview.psd.transform/medium-png/image.png', 'SSD', 'Crucial', 'Tieniti forte. L’SSD Crucial® T705 Gen5 NVMe® farà decollare le prestazioni Gen5. Potenzia il tuo gaming, crea alla velocità delle idee e gestisci le applicazioni di IA in tutta facilità grazie a questo capolavoro Gen5 interamente ottimizzato che funziona con il dissipatore termico della scheda madre.'),
(304, 'Crucial T500 1TB PCIe Gen4 NVMe M.2 SSD', 181.77, 'https://content.crucial.com/content/dam/crucial/ssd-products/t500/photography/isolated/crucial-ssd-t500-topdown.psd.transform/medium-png/image.png', 'SSD', 'Crucial', 'Potenzia le prestazioni del tuo sistema con l’unità SSD Crucial T500 Gen4 NVMe.'),
(401, 'Gigabyte B650M GAMING WIFI', 159.28, 'https://www.gigabyte.com/FileUpload/Global/KeyFeature/3637/innergigabyteimages/kf-img.png', 'MB', 'Gigabyte', 'AMD Socket AM5：Supports AMD Ryzen™ 7000 / Ryzen™ 8000 Series Processors\r\nUnparalleled Performance：5+2+2 Phases Digital VRM Solution\r\nDual Channel DDR5：2*SMD DIMMs with AMD EXPO™ & Intel® XMP Memory Module Support\r\nSuperSpeed Storage：PCIe 4.0 x4 M.2 Connector\r\nEZ-Latch：PCIe x16 Slot with Quick Release Design\r\nFast Networks：2.5GbE LAN\r\nExtended Connectivity：HDMI , D-sub\r\nSmart Fan 6：Features Multiple Temperature Sensors, Hybrid Fan Headers with FAN STOP\r\nQ-Flash Plus：Update BIOS Without Installing CPU'),
(402, 'Gigabyte B760M GAMING (rev. 1.2)', 177.29, 'https://static.gigabyte.com/StaticFile/Image/Global/c9457880ad3f9930bbd3dc97ed04aa2c/Product/39877/png/500', 'MB', 'Gigabyte', 'Supports Intel® Core™ 14th/ 13th /12th processors\r\nUnparalleled Performance：Hybrid 6+2+1 Phases Digital VRM Solution\r\nDual Channel DDR5：2*DIMMs XMP Memory Module Support\r\nNext Generation Storage：2*PCIe 4.0 x4 M.2 Connectors\r\nEZ-Latch：PCIe 4.0x16 Slot with Quick Release Design\r\nFast Networks：2.5GbE LAN\r\nExtended Connectivity：Rear USB-C® 5Gb/s, DP, HDMI, D-Sub\r\nSmart Fan 6：Features Multiple Temperature Sensors, Hybrid Fan Headers with FAN STOP\r\nQ-Flash Plus：Update BIOS Without Installing the CPU'),
(403, 'ASUS ROG STRIX B650E-F GAMING WIFI', 309, 'https://dlcdnwebimgs.asus.com/files/media/398D9060-E4B9-4A5E-B3AC-53FE4DC9144E/v1/img/kv/ROG-Strix-B650E-F-Gaming.png', 'MB', 'ASUS', 'Scheda madre AMD B650E AM5 ATX con 12 + 2 stadi di potenza, DDR5, supporto SSD PCIe® 5.0 NVMe®, uno slot PCIe 5.0 x16 SafeSlot con Q-Release, porta I/O posteriore USB 3.2 Gen 2x2 Type-C®, connettore USB 3.2 Gen 2 Type-C® per il pannello frontale, WiFi 6E e illuminazione Aura Sync RGB'),
(404, 'ASUS ROG STRIX Z490-E GAMING', 320, 'https://dlcdnimgs.asus.com/websites/global/products/sqlhk1j3w9jgpcci/img/z490/kv/hero.png', 'MB', 'ASUS', 'Scheda madre Intel® Z490 LGA 1200 ATX gaming con 16 stadi di potenza, Overclocking AI, AI Cooling AI, AI Networking, WiFi 6 (802.11ax), Intel® 2.5 Gb Ethernet, dual M.2 con dissipatori, USB 3.2 Gen 2, SATA e AURA Sync illuminazione RGB'),
(501, 'Crucial Pro Overclocking 32GB Kit (2x16GB) DDR5-6000 UDIMM Black', 186.65, 'https://content.crucial.com/content/dam/crucial/dram-products/ddr5-pro/images/product/crucial-ddr5-pro-udimm-front.psd.transform/small-png/image.png', 'RAM', 'Crucial', 'La memoria Crucial DDR5 Pro offre velocità incredibili e l’enorme larghezza di banda necessaria per la nuova generazione di CPU multi-core senza le difficoltà legate a overclocking, regolazione della latenza, matrici e LED.'),
(502, 'Crucial 32GB Kit (2x16GB) DDR4-3200 SODIMM', 98.81, 'https://content.crucial.com/content/dam/crucial/dram-products/laptop/images/product/crucial-ddr4-sodimm-kit-2.psd.transform/small-png/image.png', 'RAM', 'Crucial', 'Progettate per migliorare la velocità e l\'affidabilità del sistema, le memorie per computer portatili Crucial sono una delle soluzioni più semplici e accessibili per migliorare le prestazioni del sistema.'),
(503, 'Gigabyte AORUS RGB Memory DDR5 32GB (2x16GB) 6000MT/s', 157.2, 'https://static.gigabyte.com/StaticFile/Image/Global/9abf8c8310a2ea5d54491d92781b509b/Product/30680/png/500', 'RAM', 'Gigabyte', 'Memory Size :32GB Kit (2 x 16GB)\r\nFrequency : DDR5-6000 MT/s\r\nTiming : 40-40-40-76 (XMP 6000MT/s)\r\nPerformance Profile : XMP 3.0 & EXPO (Rev. 1.1)\r\nCopper-aluminum composite heat spreaders with nano carbon coating to keep performance\r\nIntel 600 / 700 series & AMD 600 series support\r\nLifetime warranty\r\nComply with industrial standard JEDEC DDR5\r\nRGB Fusion 2.0 Supported'),
(504, 'Gigabyte AORUS RGB Memory DDR4 16GB (2x8GB) 3333MT/s', 62.37, 'https://www.gigabyte.com/FileUpload/Global/KeyFeature/1733/innergigabyteimages/box.png', 'RAM', 'Gigabyte', 'The AORUS RGB Memory kit is built on a ten-layer, sophisticatedly engineered PCB that ensures the stability and the high performance of the Memory ICs.\r\nThe heatsink of AORUS RGB Memory kit is designed to offer the best performance.\r\nThe high quality materials offer better heat dissipation, guaranteeing the stability of the memory kit.\r\nThe light diffuser adds balance and polish to the RGB LED lighting.');

-- --------------------------------------------------------

--
-- Table structure for table `ratings`
--

CREATE TABLE `ratings` (
  `rating_id` int(11) NOT NULL,
  `id` varchar(100) DEFAULT NULL,
  `valutazione` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ratings`
--

INSERT INTO `ratings` (`rating_id`, `id`, `valutazione`) VALUES
(1, '1', 4),
(2, '1', 3),
(3, '2', 5),
(4, '2', 5);

-- --------------------------------------------------------

--
-- Table structure for table `utenti`
--

CREATE TABLE `utenti` (
  `nome` varchar(50) DEFAULT NULL,
  `cognome` varchar(50) DEFAULT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(50) DEFAULT NULL,
  `address` varchar(100) DEFAULT NULL COMMENT 'città-via-civico-codpost',
  `mail` varchar(100) DEFAULT NULL,
  `permesso` tinyint(1) NOT NULL DEFAULT 0 COMMENT 'permessi da admin'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `utenti`
--

INSERT INTO `utenti` (`nome`, `cognome`, `username`, `password`, `address`, `mail`, `permesso`) VALUES
('Dio', 'Cane', 'dio@gmail.com', 'dio', 'Via Paradiso 1', 'dio@gmail.com', 0),
('Matteo', 'Barbieri', 'Il-Boxello', '$2b$10$n7/jblXVCxmoElE0Sea15OS9MujwiU1U.rxwXLXyq8i', 'Viale Rustici 22', 'socialpeo02@gmail.com', 0),
('Pippo', 'Disney', 'PippoD', 'PippoD', 'Via Disney 32', 'Pippo@disney.com', 0),
('Pluto', 'Disney', 'PlutoD', 'PlutoD', 'Via Disney 30', 'Pluto@disney.com', 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `ordini`
--
ALTER TABLE `ordini`
  ADD PRIMARY KEY (`codice`);

--
-- Indexes for table `prodotti`
--
ALTER TABLE `prodotti`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `ratings`
--
ALTER TABLE `ratings`
  ADD PRIMARY KEY (`rating_id`);

--
-- Indexes for table `utenti`
--
ALTER TABLE `utenti`
  ADD PRIMARY KEY (`username`),
  ADD UNIQUE KEY `mail` (`mail`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
