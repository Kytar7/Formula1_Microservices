package com.formula1.race.service;

import com.formula1.race.client.DriverClient;
import com.formula1.race.model.DriverDto;
import com.formula1.race.model.Race;
import com.formula1.race.model.RaceResult;
import com.formula1.race.repository.RaceRepository;
import com.formula1.race.repository.RaceResultRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class RaceService {

    private final RaceRepository raceRepository;
    private final RaceResultRepository raceResultRepository;
    private final DriverClient driverClient;

    public List<Race> getAllRaces() {
        return raceRepository.findAll();
    }

    public Optional<Race> getRaceById(Long id) {
        return raceRepository.findById(id);
    }

    public Race saveRace(Race race) {
        return raceRepository.save(race);
    }

    public RaceResult saveRaceResult(RaceResult raceResult) {
        // Fetch driver details from driver-service
        DriverDto driver = driverClient.getDriverById(raceResult.getDriverId());
        raceResult.setDriverName(driver.getName());
        return raceResultRepository.save(raceResult);
    }

    public Optional<Race> getLatestRaceWithWinner() {
        Optional<Race> latestRace = raceRepository.findLatestRace();
        if (latestRace.isPresent()) {
            Race race = latestRace.get();
            List<RaceResult> results = raceResultRepository.findByRaceId(race.getId());
            race.setResults(results);
        }
        return latestRace;
    }
} 