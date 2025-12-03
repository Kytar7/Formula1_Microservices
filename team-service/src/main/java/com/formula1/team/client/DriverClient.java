package com.formula1.team.client;

import com.formula1.team.model.DriverDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "driver-service")
public interface DriverClient {

    @GetMapping("/drivers")
    List<DriverDto> getAllDrivers();
} 