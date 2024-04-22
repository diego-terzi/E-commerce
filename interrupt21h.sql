-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 22, 2024 at 03:16 PM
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
  `quantita` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ordini`
--

INSERT INTO `ordini` (`codice`, `username`, `id`, `quantita`) VALUES
(1, 'PippoD', 1, 2),
(2, 'PlutoD', 2, 4);

-- --------------------------------------------------------

--
-- Table structure for table `prodotti`
--

CREATE TABLE `prodotti` (
  `id` int(11) NOT NULL,
  `nome` varchar(500) DEFAULT NULL,
  `costo` float DEFAULT NULL,
  `sconto` int(11) DEFAULT NULL,
  `immagine` varchar(2000) DEFAULT NULL,
  `Categoria` varchar(500) DEFAULT NULL,
  `Marca` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `prodotti`
--

INSERT INTO `prodotti` (`id`, `nome`, `costo`, `sconto`, `immagine`, `Categoria`, `Marca`) VALUES
(1, 'MSI GeForce RTX™ 4070 Ti GAMING X TRIO 12G', 700, 0, 'https://asset.msi.com/resize/image/global/product/product_167273450141f27b1624d8e599cc1b00b918e4ff34.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png', NULL, NULL),
(2, 'GeForce RTX™ 4090 GAMING X SLIM 24G', 2199.99, 0, 'https://asset.msi.com/resize/image/global/product/product_1693386270bec8815472e5165aaa8d8006054e4edf.png62405b38c58fe0f07fcef2367d8a9ba1/1024.png', NULL, NULL);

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
