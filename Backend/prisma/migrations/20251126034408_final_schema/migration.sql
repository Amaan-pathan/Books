/*
  Warnings:

  - You are about to drop the `_BookGenres` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `url` to the `Author` table without a default value. This is not possible if the table is not empty.
  - Made the column `date_of_birth` on table `Author` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `url` to the `Book` table without a default value. This is not possible if the table is not empty.
  - Added the required column `url` to the `Genre` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `_BookGenres` DROP FOREIGN KEY `_BookGenres_A_fkey`;

-- DropForeignKey
ALTER TABLE `_BookGenres` DROP FOREIGN KEY `_BookGenres_B_fkey`;

-- DropIndex
DROP INDEX `Book_isbn_key` ON `Book`;

-- AlterTable
ALTER TABLE `Author` ADD COLUMN `lifeSpan` VARCHAR(191) NULL,
    ADD COLUMN `url` VARCHAR(191) NOT NULL,
    MODIFY `date_of_birth` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `Book` ADD COLUMN `url` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `Genre` ADD COLUMN `url` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `_BookGenres`;

-- CreateTable
CREATE TABLE `BookGenreMapping` (
    `bookId` INTEGER NOT NULL,
    `genreId` INTEGER NOT NULL,

    PRIMARY KEY (`bookId`, `genreId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `BookGenreMapping` ADD CONSTRAINT `BookGenreMapping_bookId_fkey` FOREIGN KEY (`bookId`) REFERENCES `Book`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `BookGenreMapping` ADD CONSTRAINT `BookGenreMapping_genreId_fkey` FOREIGN KEY (`genreId`) REFERENCES `Genre`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
