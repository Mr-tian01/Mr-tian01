package com.rental.housing.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ReservationRequest(
    @NotNull Long houseId,
    @NotBlank String customerName,
    @NotBlank String mobile,
    @NotBlank String visitDate
) {}
