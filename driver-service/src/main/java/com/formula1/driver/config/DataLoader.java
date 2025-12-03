package com.formula1.driver.config;

import com.formula1.driver.model.Driver;
import com.formula1.driver.repository.DriverRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    public CommandLineRunner loadData(DriverRepository driverRepository) {
        return args -> {
            // Проверяем, есть ли уже данные
            if (driverRepository.count() == 0) {
                System.out.println("Загрузка тестовых данных о водителях...");
                
                driverRepository.save(new Driver(null, "Yuki Tsunoda", "Japanese", 24, "Racing Bulls"));
                driverRepository.save(new Driver(null, "Daniel Ricciardo", "Australian", 34, "Racing Bulls"));
                driverRepository.save(new Driver(null, "Pierre Gasly", "French", 28, "Alpine"));
                driverRepository.save(new Driver(null, "Esteban Ocon", "French", 27, "Alpine"));
                driverRepository.save(new Driver(null, "Fernando Alonso", "Spanish", 42, "Aston Martin"));
                driverRepository.save(new Driver(null, "Lance Stroll", "Canadian", 25, "Aston Martin"));
                
                System.out.println("Тестовые данные о водителях загружены!");
            } else {
                System.out.println("База данных уже содержит записи о водителях. Пропускаем загрузку тестовых данных.");
            }
        };
    }
} 