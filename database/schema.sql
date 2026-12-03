-- EV Charging Station Network & Energy Analytics Platform  |  MySQL 8.0+
DROP DATABASE IF EXISTS ev_charging;
CREATE DATABASE ev_charging;
USE ev_charging;

CREATE TABLE city (
  city_id INT AUTO_INCREMENT PRIMARY KEY,
  city_name VARCHAR(50) NOT NULL UNIQUE,
  state VARCHAR(50) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE operator (
  operator_id INT AUTO_INCREMENT PRIMARY KEY,
  operator_name VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE charger_type (
  type_id INT AUTO_INCREMENT PRIMARY KEY,
  type_name VARCHAR(30) NOT NULL UNIQUE,
  power_kw DECIMAL(5,1) NOT NULL CHECK (power_kw > 0)
) ENGINE=InnoDB;

CREATE TABLE station (
  station_id INT AUTO_INCREMENT PRIMARY KEY,
  station_name VARCHAR(100) NOT NULL UNIQUE,
  city_id INT NOT NULL,
  operator_id INT NOT NULL,
  type_id INT NOT NULL,
  num_ports TINYINT NOT NULL CHECK (num_ports BETWEEN 1 AND 20),
  opened_date DATE NOT NULL,
  CONSTRAINT fk_station_city FOREIGN KEY (city_id) REFERENCES city(city_id),
  CONSTRAINT fk_station_operator FOREIGN KEY (operator_id) REFERENCES operator(operator_id),
  CONSTRAINT fk_station_type FOREIGN KEY (type_id) REFERENCES charger_type(type_id)
) ENGINE=InnoDB;

CREATE TABLE vehicle (
  vehicle_id INT AUTO_INCREMENT PRIMARY KEY,
  model VARCHAR(60) NOT NULL UNIQUE,
  vehicle_type VARCHAR(10) NOT NULL CHECK (vehicle_type IN ('2W','3W','Car','SUV')),
  battery_kwh DECIMAL(5,1) NOT NULL CHECK (battery_kwh > 0)
) ENGINE=InnoDB;

CREATE TABLE app_user (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(80) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  city_id INT NOT NULL,
  registered_on DATE NOT NULL DEFAULT (CURRENT_DATE),
  CONSTRAINT fk_user_city FOREIGN KEY (city_id) REFERENCES city(city_id)
) ENGINE=InnoDB;

CREATE TABLE charging_session (
  session_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  station_id INT NOT NULL,
  vehicle_id INT NOT NULL,
  start_time DATETIME NOT NULL,
  duration_min SMALLINT NOT NULL CHECK (duration_min > 0),
  energy_kwh DECIMAL(6,2) NOT NULL CHECK (energy_kwh > 0),
  cost_inr DECIMAL(8,2) NOT NULL CHECK (cost_inr >= 0),
  CONSTRAINT fk_sess_user FOREIGN KEY (user_id) REFERENCES app_user(user_id),
  CONSTRAINT fk_sess_station FOREIGN KEY (station_id) REFERENCES station(station_id),
  CONSTRAINT fk_sess_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicle(vehicle_id)
) ENGINE=InnoDB;

CREATE TABLE booking_request (
  booking_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  station_id INT NOT NULL,
  requested_time DATETIME NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending','Confirmed','Cancelled')),
  CONSTRAINT fk_book_user FOREIGN KEY (user_id) REFERENCES app_user(user_id),
  CONSTRAINT fk_book_station FOREIGN KEY (station_id) REFERENCES station(station_id)
) ENGINE=InnoDB;
