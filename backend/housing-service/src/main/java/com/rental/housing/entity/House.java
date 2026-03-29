package com.rental.housing.entity;

import java.math.BigDecimal;
import java.util.List;

public record House(
    Long id,
    String title,
    String city,
    BigDecimal rent,
    String roomType,
    String status,
    List<String> tags,
    String coverUrl
) {}
