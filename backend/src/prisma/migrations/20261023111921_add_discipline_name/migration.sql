/*
  Warnings:

  - Added the required column `nome` to the `Disciplina` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `disciplina` ADD COLUMN `nome` VARCHAR(191) NOT NULL;
