package com.rental.housing.controller;

import com.rental.housing.dto.CreateHouseRequest;
import com.rental.housing.dto.ReservationRequest;
import com.rental.housing.entity.House;
import com.rental.housing.service.HouseService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HouseController {
    private final HouseService houseService;

    public HouseController(HouseService houseService) {
        this.houseService = houseService;
    }

    @GetMapping("/houses")
    public List<House> listHouses(
        @RequestParam(required = false) String city,
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) BigDecimal minRent,
        @RequestParam(required = false) BigDecimal maxRent
    ) {
        return houseService.list(city, keyword, minRent, maxRent);
    }

    @GetMapping("/houses/{id}")
    public House getHouse(@PathVariable Long id) {
        return houseService.getById(id);
    }

    @PostMapping("/admin/houses")
    public House createHouse(@Valid @RequestBody CreateHouseRequest request) {
        return houseService.create(request);
    }

    @PutMapping("/admin/houses/{id}/status")
    public House updateHouseStatus(@PathVariable Long id, @RequestParam String status) {
        return houseService.updateStatus(id, status);
    }

    @PostMapping("/reservations")
    public Map<String, Object> reserve(@Valid @RequestBody ReservationRequest request) {
        return Map.of(
            "success", true,
            "message", "预约成功，客服将尽快联系您",
            "payload", request
        );
    }
}
