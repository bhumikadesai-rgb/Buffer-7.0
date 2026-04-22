package com.example.Bloodlink;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin
public class BloodBanks {

    @GetMapping("/bloodbanks")
    public List<Map<String, String>> getBloodBanks() {

        List<Map<String, String>> banks = new ArrayList<>();

        Map<String, String> b1 = new HashMap<>();
        b1.put("name", "City Blood Bank");
        b1.put("city", "Pune");
        b1.put("phone", "9876543210");

        Map<String, String> b2 = new HashMap<>();
        b2.put("name", "Red Cross Blood Bank");
        b2.put("city", "Mumbai");
        b2.put("phone", "9123456780");

        Map<String, String> b3 = new HashMap<>();
        b3.put("name", "LifeCare Blood Center");
        b3.put("city", "Nashik");
        b3.put("phone", "9988776655");

        banks.add(b1);
        banks.add(b2);
        banks.add(b3);

        return banks;
    }
}