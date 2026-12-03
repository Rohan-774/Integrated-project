USE ev_charging;

-- Q1. Energy and sessions per city
-- Which cities consume the most energy? Joins session, station and city.
SELECT c.city_name, COUNT(*) AS sessions, ROUND(SUM(cs.energy_kwh),1) AS total_kwh
FROM charging_session cs
JOIN station s ON cs.station_id = s.station_id
JOIN city c ON s.city_id = c.city_id
GROUP BY c.city_id, c.city_name
ORDER BY total_kwh DESC;

-- Q2. Peak charging hours
-- The five busiest hours of the day by number of sessions.
SELECT HOUR(start_time) AS peak_hour, COUNT(*) AS sessions
FROM charging_session
GROUP BY HOUR(start_time)
ORDER BY sessions DESC
LIMIT 5;

-- Q3. Top 5 stations by revenue
-- Stations that earn the most from charging.
SELECT s.station_name, COUNT(*) AS sessions, ROUND(SUM(cs.cost_inr),2) AS revenue_inr
FROM charging_session cs
JOIN station s ON cs.station_id = s.station_id
GROUP BY s.station_id, s.station_name
ORDER BY revenue_inr DESC
LIMIT 5;

-- Q4. Average session by charger type
-- Compares duration, energy and cost across charger types.
SELECT ct.type_name, ct.power_kw, COUNT(*) AS sessions,
       ROUND(AVG(cs.duration_min),1) AS avg_minutes,
       ROUND(AVG(cs.energy_kwh),2) AS avg_kwh,
       ROUND(AVG(cs.cost_inr),2) AS avg_cost_inr
FROM charging_session cs
JOIN station s ON cs.station_id = s.station_id
JOIN charger_type ct ON s.type_id = ct.type_id
GROUP BY ct.type_id, ct.type_name, ct.power_kw
ORDER BY ct.power_kw;

-- Q5. Busier than average stations
-- Subquery and HAVING: stations with more sessions than the network average.
SELECT s.station_name, COUNT(*) AS sessions
FROM charging_session cs
JOIN station s ON cs.station_id = s.station_id
GROUP BY s.station_id, s.station_name
HAVING COUNT(*) > (SELECT AVG(c) FROM
        (SELECT COUNT(*) AS c FROM charging_session GROUP BY station_id) t)
ORDER BY sessions DESC
LIMIT 10;

-- Q6. Booking requests by status
-- How many booking requests are pending, confirmed or cancelled.
SELECT status, COUNT(*) AS requests
FROM booking_request
GROUP BY status
ORDER BY requests DESC;

-- Q7. Top 5 users by energy used
-- Heaviest users, useful for loyalty plans.
SELECT u.full_name, COUNT(*) AS sessions, ROUND(SUM(cs.energy_kwh),1) AS total_kwh
FROM charging_session cs
JOIN app_user u ON cs.user_id = u.user_id
GROUP BY u.user_id, u.full_name
ORDER BY total_kwh DESC
LIMIT 5;