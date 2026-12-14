-- MySQL dump 10.13  Distrib 8.0.38, for Win64 (x86_64)
--
-- Host: localhost    Database: gww
-- ------------------------------------------------------
-- Server version	8.0.38

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `gww`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `gww` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `gww`;

--
-- Table structure for table `content_record`
--

DROP TABLE IF EXISTS `content_record`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `content_record` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kind` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(120) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name_en` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `brand` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `description_en` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_id` varchar(36) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `sections` json DEFAULT NULL COMMENT '产品详情分段[{title,titleEn,body,bodyEn}]',
  PRIMARY KEY (`id`),
  KEY `idx_content_kind_status` (`kind`,`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `content_record`
--

LOCK TABLES `content_record` WRITE;
/*!40000 ALTER TABLE `content_record` DISABLE KEYS */;
INSERT INTO `content_record` VALUES ('124531ef-75ba-477d-a48b-31e7de93756a','products','PA-757','PA-757','通用塑料','ABS','PUBLISHED','','','1d0eb21f-3e1d-49bc-aca5-5f06f3b9f386','2026-10-23 07:50:18',NULL),('141c8bc8-e348-45de-a8cc-81996a85d0ae','products','SX-304','SX-304','通用塑料','PMMA','PUBLISHED','','','12c21587-28f7-4836-90bb-2d1f96ffda99','2026-10-23 07:46:01',NULL),('19ea7649-2f1e-4078-abb6-a55761862438','articles','1','','3','','PUBLISHED','1','2',NULL,'2026-10-29 02:52:09','[{\"body\": \"1\", \"title\": \"1\", \"bodyEn\": \"2\", \"titleEn\": \"2\"}]'),('1b0979f0-efe6-4c6e-a429-2cff5e73e676','products','AC2300','AC2300','通用塑料','PC/ABS','PUBLISHED','','','375318f8-3d28-4fd0-a5ff-738694f1cce6','2026-10-23 07:12:40',NULL),('1dd77edb-97e3-4bd6-b105-21b1669df6ec','products','CT2010','CT2010','通用塑料','ABS','PUBLISHED','hhhhhhhh','','751cfb3a-39ff-4c26-b264-bf438eff3329','2026-10-23 07:11:01','[{\"body\": \"这是一段产品介绍\", \"title\": \"产品简历\", \"bodyEn\": \"This is a product description.\", \"titleEn\": \"Overview\"}]'),('1e8b2134-28ac-48b8-9f5a-a7cb4fdc2e0f','products','AF-312C','AF-312C','通用塑料','ABS','PUBLISHED','','','6c7d0acf-632b-40d0-8eb6-32fdb93c6565','2026-10-23 07:15:36',NULL),('692280d2-c21c-4507-a17d-99d84dc5f93d','products','M90','M90','通用塑料','POM','PUBLISHED','','','5ae3872d-2197-4765-a92a-584b1b0df7bd','2026-10-23 07:48:51',NULL),('838aeffb-d76d-45f3-8df4-afeb69babeec','products','525N','525N','通用塑料','GPPS','PUBLISHED','','','c222500f-7343-4d5f-9f2f-f11825c39441','2026-10-23 07:16:17',NULL),('83e00a80-0a81-465b-b236-597608358b2f','products','RH-825','RH-825','通用塑料','HIPS','PUBLISHED','','','fcd50cf8-8e15-41e3-96ca-986bc6473a65','2026-10-23 07:09:11','[{\"body\": \"这是一段产品介绍\", \"title\": \"产品简历\", \"bodyEn\": \"This is a product description....\", \"titleEn\": \"Overview\"}, {\"body\": \"中文正文\", \"title\": \"产品简历2\", \"bodyEn\": \"English\", \"titleEn\": \"Overview\"}]'),('8966f651-603d-4a00-965b-2717e9137c62','products','PPH','PPH','通用塑料','PP','PUBLISHED','','','d719b329-8aab-421f-b801-da131fe0575f','2026-10-23 07:46:09',NULL),('da339585-852c-4161-947a-f0d8a63b4b3f','products','HS102R','HS102R','通用塑料','PC','PUBLISHED','','','199d7a77-daba-459e-9505-c54beadf4784','2026-10-23 07:46:59',NULL),('site-basic','settings','网站基础设置','Site settings','','','PUBLISHED','{\"companyName\":\"广州粤湘通新材料有限公司\",\"companyNameEn\":\"Guangzhou Yuexiangtong New Materials Co., Ltd.\",\"companyIntro\":\"\",\"companyIntroEn\":\"\",\"address\":\"中国广州市南沙区工夫街4号707房\",\"addressEn\":\"Room 707, No. 4 Gongfu Street, Nansha District, Guangzhou, China\",\"contactEmail\":\"chenyan051215@gmail.com\",\"contactPhone\":\"+86 13825745155\",\"defaultLocale\":\"zh\",\"supportUrl\":\"\"}','',NULL,'2026-10-21 14:48:05',NULL),('site-media-carousel-1','settings','carousel-1','carousel-1','','','PUBLISHED','','','566cce7a-d05b-476d-91b6-092ee224c3a4','2026-10-22 01:02:55',NULL),('site-media-carousel-2','settings','carousel-2','carousel-2','','','PUBLISHED','','','93229264-e7b4-4ae7-95ed-bf4e68a86f43','2026-10-21 14:47:23',NULL),('site-media-carousel-3','settings','carousel-3','carousel-3','','','PUBLISHED','','','2136fc5d-ca70-464d-ba04-6bae77452097','2026-10-21 14:47:23',NULL),('site-media-partners','settings','partners','partners','','','PUBLISHED','','','06d51969-dc68-473f-87c2-47aacd11aa29','2026-10-21 14:47:23',NULL);
/*!40000 ALTER TABLE `content_record` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `flyway_schema_history`
--

DROP TABLE IF EXISTS `flyway_schema_history`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `flyway_schema_history` (
  `installed_rank` int NOT NULL,
  `version` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `script` varchar(1000) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` int DEFAULT NULL,
  `installed_by` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `installed_on` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `execution_time` int NOT NULL,
  `success` tinyint(1) NOT NULL,
  PRIMARY KEY (`installed_rank`),
  KEY `flyway_schema_history_s_idx` (`success`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `flyway_schema_history`
--

LOCK TABLES `flyway_schema_history` WRITE;
/*!40000 ALTER TABLE `flyway_schema_history` DISABLE KEYS */;
INSERT INTO `flyway_schema_history` VALUES (1,'1','initial','SQL','V1__initial.sql',590135299,'root','2026-10-21 14:16:09',158,1),(2,'2','inquiry contact fields','SQL','V2__inquiry_contact_fields.sql',-2082351063,'root','2026-10-21 14:16:09',124,1),(3,'3','content sections','SQL','V3__content_sections.sql',-1514085687,'root','2026-10-22 03:38:11',92,1);
/*!40000 ALTER TABLE `flyway_schema_history` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `inquiry_record`
--

DROP TABLE IF EXISTS `inquiry_record`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `inquiry_record` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `locale` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'NEW',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `country` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `industry` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `product` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `website` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  `company` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `inquiry_record`
--

LOCK TABLES `inquiry_record` WRITE;
/*!40000 ALTER TABLE `inquiry_record` DISABLE KEYS */;
/*!40000 ALTER TABLE `inquiry_record` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `media_record`
--

DROP TABLE IF EXISTS `media_record`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `media_record` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `object_key` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `original_name` varchar(180) COLLATE utf8mb4_unicode_ci NOT NULL,
  `content_type` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `size_bytes` bigint NOT NULL,
  `published` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `object_key` (`object_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `media_record`
--

LOCK TABLES `media_record` WRITE;
/*!40000 ALTER TABLE `media_record` DISABLE KEYS */;
INSERT INTO `media_record` VALUES ('06d51969-dc68-473f-87c2-47aacd11aa29','a47f7fb9-aa85-4c1a-bb0a-582517ab5626.webp','brands.webp','image/webp',36008,1,'2026-10-21 14:47:23'),('12c21587-28f7-4836-90bb-2d1f96ffda99','7a1161b3-b0a2-49ea-a623-1823d967f555.png','PMMA SX-304 重庆双象.png','image/png',5239632,1,'2026-10-23 07:46:01'),('199d7a77-daba-459e-9505-c54beadf4784','79ba40b3-bba3-43b2-b06c-6701ae98d416.png','PC HS102R 海南华盛.png','image/png',5030087,1,'2026-10-23 07:46:59'),('1d0eb21f-3e1d-49bc-aca5-5f06f3b9f386','97febd0c-9fda-4d3e-ac2f-06fa69d0a675.png','PA-757K漳州奇美ABS.png','image/png',2945499,1,'2026-10-23 07:11:44'),('2136fc5d-ca70-464d-ba04-6bae77452097','e04ed047-40b4-4dd3-9c3b-57a160403707.webp','block_3.webp','image/webp',130700,1,'2026-10-21 14:47:22'),('224f6eca-a281-4cd8-b917-aa3eccf4dd05','21849633-e632-42fa-b364-c2e544cbd2d0.webp','block_1.webp','image/webp',56862,1,'2026-10-21 14:47:22'),('375318f8-3d28-4fd0-a5ff-738694f1cce6','e905ab3d-6d60-486b-8f62-9bb8fc35569d.png','PCABS TAIRILOY® AC2300 宁波台化.png','image/png',3277449,1,'2026-10-23 07:12:40'),('566cce7a-d05b-476d-91b6-092ee224c3a4','07480085-1f76-4864-bf9d-9efac10597de.webp','block_1.webp','image/webp',56862,1,'2026-10-22 01:02:55'),('5ae3872d-2197-4765-a92a-584b1b0df7bd','b27f9bf4-f9ff-4a78-aa3d-9252a0772df8.png','POM N90 云南云天化.png','image/png',3559289,1,'2026-10-23 07:47:36'),('6c7d0acf-632b-40d0-8eb6-32fdb93c6565','d67f0536-2aec-446f-813e-dfb0c0cced8a.png','ABS AF-312C LG惠州.png','image/png',3890898,1,'2026-10-23 07:15:36'),('751cfb3a-39ff-4c26-b264-bf438eff3329','d15154ca-2720-4d0a-8ac7-98f5a004b8b5.png','CT2010长科ABS.png','image/png',4722453,1,'2026-10-23 07:10:46'),('93229264-e7b4-4ae7-95ed-bf4e68a86f43','eb585434-2fd1-4cd6-b9b0-f58c329a7b98.webp','block_2.webp','image/webp',159748,1,'2026-10-21 14:47:22'),('9eeadecf-355f-43f6-acd3-1b3575e91be0','b9da32b0-27f9-44db-9100-bee7b3f48668.webp','block_2.webp','image/webp',159748,1,'2026-10-22 01:01:44'),('a0cf35b6-6154-44e8-a77d-f38152c24c9d','0725093d-f2e7-43f8-930d-0f5340707bc6.jpg','8400.jpg','image/jpeg',67065,1,'2026-10-21 14:37:37'),('c222500f-7343-4d5f-9f2f-f11825c39441','4c99531b-4702-4bf5-b593-f71a49e233fb.png','GPPS 525N 中石油广西.png','image/png',3537432,1,'2026-10-23 07:16:17'),('d719b329-8aab-421f-b801-da131fe0575f','37683255-114c-4e72-a842-572ccac9412c.png','PP PPH-M17 中石化海南.png','image/png',3884925,1,'2026-10-23 07:43:07'),('f183c862-c51a-491d-bfaf-4036af1c4f4b','1ac343b8-1b11-4dfd-8ce7-4eaf30aac344.jpg','8450jpg.jpg','image/jpeg',70655,1,'2026-10-21 14:38:39'),('fcd50cf8-8e15-41e3-96ca-986bc6473a65','27853a14-a9eb-4f5b-8238-0e183b0c4aaf.png','825广西HIPS.png','image/png',3938293,1,'2026-10-23 07:09:11');
/*!40000 ALTER TABLE `media_record` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-09 11:28:57
