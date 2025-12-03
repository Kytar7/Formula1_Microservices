package com.formula1.race.controller;

import com.formula1.race.model.Race;
import com.formula1.race.model.RaceResult;
import com.formula1.race.service.RaceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/races")
@RequiredArgsConstructor
public class RaceController {

    private final RaceService raceService;

    @GetMapping
    public ResponseEntity<List<Race>> getAllRaces() {
        return ResponseEntity.ok(raceService.getAllRaces());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Race> getRaceById(@PathVariable Long id) {
        return raceService.getRaceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/winner")
    public ResponseEntity<Race> getLatestRaceWithWinner() {
        return raceService.getLatestRaceWithWinner()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Race> createRace(@RequestBody Race race) {
        Race savedRace = raceService.saveRace(race);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedRace);
    }

    @PostMapping("/{raceId}/results")
    public ResponseEntity<RaceResult> addRaceResult(
            @PathVariable Long raceId,
            @RequestBody RaceResult raceResult) {
        
        // Get race by ID
        return raceService.getRaceById(raceId)
                .map(race -> {
                    raceResult.setRace(race);
                    RaceResult savedResult = raceService.saveRaceResult(raceResult);
                    return ResponseEntity.status(HttpStatus.CREATED).body(savedResult);
                })
                .orElse(ResponseEntity.notFound().build());
    }
} 