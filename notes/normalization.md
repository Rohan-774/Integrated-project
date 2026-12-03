# Normalisation: EV Charging Database

## Starting point: one flat relation (the raw EDA file)
ChargingRecord(session_id, user_id, user_name, user_email, user_city, station_id, station_name, city, state, operator, charger_type, power_kw, num_ports, vehicle_model, vehicle_type, battery_kwh, start_time, duration_min, energy_kwh, cost_inr)

## Functional dependencies
- session_id -> user_id, station_id, vehicle_id, start_time, duration_min, energy_kwh, cost_inr
- user_id -> user_name, user_email, user_city      (email is also unique: user_email -> user_id)
- station_id -> station_name, city, operator, charger_type, num_ports
- city -> state
- charger_type -> power_kw
- vehicle_model -> vehicle_type, battery_kwh

**Candidate key of the flat relation:** session_id (all other attributes are determined by it).

## 1NF
Every column holds a single atomic value and there are no repeating groups (one row per charging session, `start_time` is one DATETIME). The relation already has a primary key, so it is in 1NF.

## 2NF
A partial dependency needs a composite key. Our key is the single column `session_id`, so no non-key attribute can depend on part of it: the relation is in 2NF. *(Viva answer: 2NF is satisfied automatically for a single-attribute key; the real redundancy is removed in the next step.)*
We still separate the entities `user`, `station` and `vehicle` here because their attributes depend on `user_id`, `station_id` and `vehicle_id`, not on the session.

## 3NF: remove transitive dependencies
| Transitive dependency | Fix |
|---|---|
| session_id -> station_id -> city -> state | `city(city_id, city_name, state)`, station keeps `city_id` |
| session_id -> station_id -> operator | `operator(operator_id, operator_name)` |
| session_id -> station_id -> charger_type -> power_kw | `charger_type(type_id, type_name, power_kw)` |
| session_id -> user_id -> user_name, email | `app_user(...)` |
| session_id -> vehicle_id -> vehicle_type, battery_kwh | `vehicle(...)` |

## BCNF check
In every final table each determinant is a candidate key: `city_id`/`city_name`, `operator_id`, `type_id`/`type_name`, `station_id`/`station_name`, `vehicle_id`/`model`, `user_id`/`email`, `session_id`, `booking_id`. So all 8 tables are in BCNF.

## Final schema (8 tables)
city, operator, charger_type, station, vehicle, app_user, charging_session, booking_request (see database/schema.sql).

## Why it matters
Before: a station’s city, operator and power were repeated in every one of 2,000 session rows (update anomalies). After: stored once and referenced by foreign key.
