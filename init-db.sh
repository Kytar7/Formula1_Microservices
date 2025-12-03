#!/bin/bash
set -e

echo "Creating formula1 database..."

# Create database if it doesn't exist
# CREATE DATABASE cannot be executed inside a transaction/DO block
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    SELECT 'CREATE DATABASE formula1'
    WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'formula1')\gexec
EOSQL

echo "Creating tables in formula1 database..."

# Create tables in formula1 database
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "formula1" <<-EOSQL
    CREATE TABLE IF NOT EXISTS driver (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        nationality VARCHAR(255) NOT NULL,
        age INT NOT NULL,
        team_name VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS team (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        country VARCHAR(255) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS race (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        location VARCHAR(255) NOT NULL,
        date DATE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS race_result (
        id SERIAL PRIMARY KEY,
        driver_id BIGINT NOT NULL,
        driver_name VARCHAR(255) NOT NULL,
        position INT NOT NULL,
        race_id BIGINT NOT NULL,
        CONSTRAINT fk_race FOREIGN KEY (race_id) REFERENCES race(id)
    );

    -- Insert sample data (with conflict handling)
    INSERT INTO team (name, country) VALUES 
    ('Red Bull Racing', 'Austria'),
    ('Mercedes', 'Germany'),
    ('Ferrari', 'Italy'),
    ('McLaren', 'United Kingdom')
    ON CONFLICT DO NOTHING;

    INSERT INTO driver (name, nationality, age, team_name) VALUES 
    ('Max Verstappen', 'Dutch', 26, 'Red Bull Racing'),
    ('Lewis Hamilton', 'British', 39, 'Mercedes'),
    ('Charles Leclerc', 'Monegasque', 26, 'Ferrari'),
    ('Lando Norris', 'British', 24, 'McLaren')
    ON CONFLICT DO NOTHING;

    INSERT INTO race (name, location, date) VALUES 
    ('Monaco Grand Prix', 'Monaco', '2023-05-28'),
    ('Italian Grand Prix', 'Monza', '2023-09-03'),
    ('Japanese Grand Prix', 'Suzuka', '2023-09-24')
    ON CONFLICT DO NOTHING;

    -- Monaco GP results
    INSERT INTO race_result (driver_id, driver_name, position, race_id) VALUES 
    (1, 'Max Verstappen', 1, 1),
    (2, 'Lewis Hamilton', 2, 1),
    (3, 'Charles Leclerc', 3, 1),
    (4, 'Lando Norris', 4, 1)
    ON CONFLICT DO NOTHING;

    -- Italian GP results
    INSERT INTO race_result (driver_id, driver_name, position, race_id) VALUES 
    (1, 'Max Verstappen', 2, 2),
    (2, 'Lewis Hamilton', 3, 2),
    (3, 'Charles Leclerc', 1, 2),
    (4, 'Lando Norris', 4, 2)
    ON CONFLICT DO NOTHING;

    -- Japanese GP results
    INSERT INTO race_result (driver_id, driver_name, position, race_id) VALUES 
    (1, 'Max Verstappen', 1, 3),
    (2, 'Lewis Hamilton', 4, 3),
    (3, 'Charles Leclerc', 3, 3),
    (4, 'Lando Norris', 2, 3)
    ON CONFLICT DO NOTHING;
EOSQL

echo "Database initialization completed!"
