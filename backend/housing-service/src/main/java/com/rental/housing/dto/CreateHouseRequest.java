package com.rental.housing.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.List;

public record CreateHouseRequest(
    @NotBlank String title,
    @NotBlank String city,
    @NotNull BigDecimal rent,
    @NotBlank String roomType,
    List<String> tags,
    String coverUrl
) {}
