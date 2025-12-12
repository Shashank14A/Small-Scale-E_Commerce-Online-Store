/*
  Warnings:

  - Added the required column `total` to the `Order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `order` ADD COLUMN `total` DOUBLE NOT NULL,
    MODIFY `quantity` INTEGER NOT NULL DEFAULT 1;

-- AlterTable
ALTER TABLE `product` ADD COLUMN `category` VARCHAR(191) NULL,
    ADD COLUMN `imageUrl` VARCHAR(191) NULL;
