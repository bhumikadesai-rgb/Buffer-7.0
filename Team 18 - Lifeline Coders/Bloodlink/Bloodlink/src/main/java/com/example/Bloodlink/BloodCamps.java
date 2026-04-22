package com.example.Bloodlink;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin
public class BloodCamps {

    @GetMapping("/bloodcamps")
    public List<Map<String, String>> getBloodCamps() {

        List<Map<String, String>> camps = new ArrayList<>();

        camps.add(createCamp(
                "Red Cross Donation Camp",
                "City Hospital, Pune",
                "10 May 2026",
                "Red Cross",
                "9 AM - 4 PM"
        ));

        camps.add(createCamp(
                "Youth Blood Camp",
                "MIT College, Pune",
                "18 May 2026",
                "NSS Volunteers",
                "10 AM - 3 PM"
        ));

        camps.add(createCamp(
                "Community Blood Drive",
                "Mumbai Central Hall",
                "25 May 2026",
                "Health Department",
                "8 AM - 2 PM"
        ));

        // ✅ NEW CAMPS
        camps.add(createCamp(
                "LifeSaver Mega Camp",
                "Nashik City Center",
                "2 June 2026",
                "LifeSaver NGO",
                "9 AM - 5 PM"
        ));

        camps.add(createCamp(
                "Corporate Blood Camp",
                "Infosys Campus Pune",
                "12 June 2026",
                "Infosys CSR",
                "10 AM - 4 PM"
        ));

        camps.add(createCamp(
                "University Donation Camp",
                "Mumbai University",
                "20 June 2026",
                "Student Union",
                "9 AM - 1 PM"
        ));

        return camps;
    }

    private Map<String, String> createCamp(
            String name,
            String location,
            String date,
            String organizer,
            String time) {

        Map<String, String> camp = new HashMap<>();
        camp.put("name", name);
        camp.put("location", location);
        camp.put("date", date);
        camp.put("organizer", organizer);
        camp.put("time", time);

        return camp;
    }
}