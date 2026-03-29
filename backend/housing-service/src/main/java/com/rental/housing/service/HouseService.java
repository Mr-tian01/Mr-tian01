package com.rental.housing.service;

import com.rental.housing.dto.CreateHouseRequest;
import com.rental.housing.entity.House;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class HouseService {
    private final List<House> houses = new ArrayList<>();
    private final AtomicLong idGen = new AtomicLong(1000);

    public HouseService() {
        houses.add(new House(1L, "天河CBD品质一居", "广州", new BigDecimal("4200"), "1室1厅", "ONLINE", List.of("近地铁", "朝南"), "https://picsum.photos/300/180?1"));
        houses.add(new House(2L, "浦东张江精装两居", "上海", new BigDecimal("8600"), "2室1厅", "ONLINE", List.of("拎包入住", "品牌公寓"), "https://picsum.photos/300/180?2"));
        houses.add(new House(3L, "望京SOHO通勤优选", "北京", new BigDecimal("6900"), "1室1厅", "OFFLINE", List.of("通勤便利"), "https://picsum.photos/300/180?3"));
    }

    public List<House> list(String city, String keyword, BigDecimal minRent, BigDecimal maxRent) {
        return houses.stream().filter(h -> {
            boolean cityMatch = city == null || city.isBlank() || h.city().equalsIgnoreCase(city);
            boolean keywordMatch = keyword == null || keyword.isBlank() || h.title().toLowerCase(Locale.ROOT).contains(keyword.toLowerCase(Locale.ROOT));
            boolean minMatch = minRent == null || h.rent().compareTo(minRent) >= 0;
            boolean maxMatch = maxRent == null || h.rent().compareTo(maxRent) <= 0;
            return cityMatch && keywordMatch && minMatch && maxMatch;
        }).toList();
    }

    public House getById(Long id) {
        return houses.stream().filter(h -> h.id().equals(id)).findFirst().orElseThrow();
    }

    public House create(CreateHouseRequest req) {
        House house = new House(idGen.incrementAndGet(), req.title(), req.city(), req.rent(), req.roomType(), "ONLINE", req.tags(), req.coverUrl());
        houses.add(house);
        return house;
    }

    public House updateStatus(Long id, String status) {
        House old = getById(id);
        House updated = new House(old.id(), old.title(), old.city(), old.rent(), old.roomType(), status, old.tags(), old.coverUrl());
        houses.removeIf(h -> h.id().equals(id));
        houses.add(updated);
        return updated;
    }
}
