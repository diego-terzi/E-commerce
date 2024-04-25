-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 25, 2024 at 10:23 AM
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
(3, 'PippoD', 1, 1, 0);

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
  `Marca` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prodotti`
--

INSERT INTO `prodotti` (`id`, `nome`, `costo`, `immagine`, `Categoria`, `Marca`) VALUES
(1, 'MSI GeForce RTX™ 4070 Ti GAMING X TRIO 12G', 700, 'https://asset.msi.com/resize/image/global/product/product_167273450141f27b1624d8e599cc1b00b918e4ff34.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png', 'GPU', 'MSI'),
(2, 'MSI GeForce RTX™ 4090 GAMING X SLIM 24G', 2199.99, 'https://asset.msi.com/resize/image/global/product/product_1693386270bec8815472e5165aaa8d8006054e4edf.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png', 'GPU', 'MSI'),
(3, 'Alimentatore 650W ATX 12V - 80PLUS Bronze', 70, 'https://media.ldlc.com/r1600/ld/products/00/05/88/55/LD0005885517_1.jpg', 'alimentatori', 'MSI'),
(101, 'AMD Ryzen™ 5 8500G Processor', 202, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/152/442/2454599-amd-ryzen-5-8500g__15322.1705524420.png?c=1', 'CPU', 'AMD'),
(102, 'AMD Ryzen™ 7 8700G Processor', 371, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/original/products/150/447/2454599-amd-ryzen-7-8700g__67428.1705524468.png', 'CPU', 'AMD'),
(103, 'AMD Ryzen™ 9 7900X3D Processor', 676.99, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/original/products/136/418/1890565-Ryzen-9-7900X-3d__23225__24494.1681238381.png', 'CPU', 'AMD'),
(110, 'Intel Core I5 12400F, processore desktop di 12a Generazione, 2.5 Ghz, 6 Core, Lga1700, Ram Ddr4 E Ddr5', 134.9, 'https://shop.akinformatica.it/wp-content/uploads/2023/05/EsseShop.it-Intel-BX8071513100_0.png', 'CPU', 'Intel'),
(201, 'NVIDIA GeForce RTX 4080 SUPER', 1129.99, 'https://assets.nvidia.partners/images/png/RTX-4080-SUPER-Back.png', 'GPU', 'NVIDIA'),
(202, 'NVIDIA GeForce RTX 4070', 619.95, 'https://assets.nvidia.partners/images/png/GeForce-ADA-RTX4070-Back.png', 'GPU', 'NVIDIA'),
(203, 'NVIDIA GeForce RTX 4070 SUPER', 679, 'https://assets.nvidia.partners/images/png/RTX-4070-SUPER-Back.png', 'GPU', 'NVIDIA'),
(204, 'NVIDIA GeForce RTX 4060 Ti', 449, '        \r\nhttps://assets.nvidia.partners/images/png/GeForce-ADA-RTX4060Ti-Back.png                                                                                         ', 'GPU', 'NVIDIA'),
(205, 'NVIDIA GeForce RTX 4090', 1779, 'https://assets.nvidia.partners/images/png/GeForce-RTX4090-Back.png', 'GPU', 'NVIDIA'),
(211, 'AMD Radeon™ RX 7600 Graphics', 300, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/141/427/2044878-amd-radeon-rx-front-right-7600-386x309-adjusted_5.9__58143.1684529909.png?c=1', 'GPU', 'AMD'),
(212, 'AMD Radeon™ RX 7800 XT Graphics', 557.99, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/146/433/2213861-amd-radeon-rx7800xt-front-386x309__64792.1693341907.png?c=1', 'GPU', 'AMD'),
(213, 'AMD Radeon™ RX 7900 XT Graphics', 1003.92, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/134/423/1741728-amd-radeon-7900xt-front-right-pib-600x750__95932__53851.1681238579.png?c=1', 'GPU', 'AMD'),
(214, 'AMD Radeon™ RX 7900 XTX Graphics', 115.5, 'https://cdn11.bigcommerce.com/s-3wzspkde5p/images/stencil/640w/products/133/422/1741728-amd-radeon-7900xtx-front-right-pib-600tall__62122__54764.1681238490.png?c=1', 'GPU', 'AMD');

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
