-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema sofp
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema sofp
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `sofp` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci ;
USE `sofp` ;

-- -----------------------------------------------------
-- Table `sofp`.`User`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sofp`.`User` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(45) NOT NULL,
  `Email` VARCHAR(45) NOT NULL,
  `password` VARCHAR(45) NOT NULL,
  `many` INT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `Email_UNIQUE` (`Email` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `sofp`.`Strength`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sofp`.`Strength` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `Strength` INT NOT NULL,
  `Attack` INT NOT NULL,
  `Defense` INT NOT NULL,
  `Health` INT NOT NULL,
  `Income` INT NOT NULL,
  `Jump` INT NOT NULL,
  `Speed` INT NOT NULL,
  `User_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_Strength_User1_idx` (`User_id` ASC) VISIBLE,
  CONSTRAINT `fk_Strength_User1`
    FOREIGN KEY (`User_id`)
    REFERENCES `sofp`.`User` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `sofp`.`Frends`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sofp`.`Frends` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(45) NOT NULL,
  `data` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC) VISIBLE)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `sofp`.`Frends_has_User`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sofp`.`Frends_has_User` (
  `Frends_id` INT NOT NULL,
  `User_id` INT NOT NULL,
  PRIMARY KEY (`Frends_id`, `User_id`),
  INDEX `fk_Frends_has_User_User1_idx` (`User_id` ASC) VISIBLE,
  INDEX `fk_Frends_has_User_Frends1_idx` (`Frends_id` ASC) VISIBLE,
  CONSTRAINT `fk_Frends_has_User_Frends1`
    FOREIGN KEY (`Frends_id`)
    REFERENCES `sofp`.`Frends` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_Frends_has_User_User1`
    FOREIGN KEY (`User_id`)
    REFERENCES `sofp`.`User` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `sofp`.`Invit`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sofp`.`Invit` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(45) NOT NULL,
  `User_id` INT NOT NULL,
  `User_Invit` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_Invit_User1_idx` (`User_id` ASC) VISIBLE,
  INDEX `fk_Invit_User2_idx` (`User_Invit` ASC) VISIBLE,
  CONSTRAINT `fk_Invit_User1`
    FOREIGN KEY (`User_id`)
    REFERENCES `sofp`.`User` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_Invit_User2`
    FOREIGN KEY (`User_Invit`)
    REFERENCES `sofp`.`User` (`id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB;


-- -----------------------------------------------------
-- Table `sofp`.`shop`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `sofp`.`shop` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `item` VARCHAR(45) NOT NULL,
  `type` VARCHAR(45) NOT NULL,
  `prix` VARCHAR(45) NOT NULL,
  `color` VARCHAR(45) NULL,
  `background` VARCHAR(45) NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `item_UNIQUE` (`item` ASC) VISIBLE)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
