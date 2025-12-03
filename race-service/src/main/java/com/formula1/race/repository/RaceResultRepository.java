package com.formula1.race.repository;

import com.formula1.race.model.RaceResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RaceResultRepository extends JpaRepository<RaceResult, Long> {
    
    List<RaceResult> findByRaceId(Long raceId);
    
    @Query("SELECT r FROM RaceResult r WHERE r.race.id = :raceId AND r.position = 1")
    RaceResult findWinnerByRaceId(Long raceId);
} 