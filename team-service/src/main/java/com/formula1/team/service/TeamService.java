package com.formula1.team.service;

import com.formula1.team.client.DriverClient;
import com.formula1.team.model.DriverDto;
import com.formula1.team.model.Team;
import com.formula1.team.repository.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TeamService {

    private final TeamRepository teamRepository;
    private final DriverClient driverClient;

    public List<Team> getAllTeams() {
        List<Team> teams = teamRepository.findAll();
        List<DriverDto> allDrivers = driverClient.getAllDrivers();

        return teams.stream()
                .peek(team -> {
                    List<DriverDto> teamDrivers = allDrivers.stream()
                            .filter(driver -> driver.getTeamName().equals(team.getName()))
                            .collect(Collectors.toList());
                    team.setDrivers(teamDrivers);
                })
                .collect(Collectors.toList());
    }

    public Optional<Team> getTeamById(Long id) {
        Optional<Team> teamOptional = teamRepository.findById(id);
        if (teamOptional.isPresent()) {
            Team team = teamOptional.get();
            List<DriverDto> allDrivers = driverClient.getAllDrivers();
            List<DriverDto> teamDrivers = allDrivers.stream()
                    .filter(driver -> driver.getTeamName().equals(team.getName()))
                    .collect(Collectors.toList());
            team.setDrivers(teamDrivers);
        }
        return teamOptional;
    }

    public Team saveTeam(Team team) {
        return teamRepository.save(team);
    }
} 