package com.example.Bloodlink;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class RegistrationController {

    // =========================
    // CORE STORAGE (DO NOT CHANGE)
    // =========================
    private List<Map<String, String>> registrations = new ArrayList<>();

    // =========================
    // DSA STRUCTURES ADDED
    // =========================

    // Queue → recent registrations (FIFO)
    private Queue<Map<String, String>> recentQueue = new LinkedList<>();

    // Stack → undo feature (LIFO)
    private Stack<Map<String, String>> undoStack = new Stack<>();

    // HashMap → blood group indexing
    private Map<String, List<Map<String, String>>> bloodGroupIndex = new HashMap<>();

    // HashMap → city statistics
    private Map<String, Integer> cityCount = new HashMap<>();


    // ==================================================
    // REGISTER CAMP (UNCHANGED FUNCTIONALITY)
    // ==================================================
    @PostMapping("/registerCamp")
    public Map<String, String> register(@RequestBody Map<String, String> data) {

        // 1. Store main list
        registrations.add(data);

        // 2. Queue (recent registrations)
        recentQueue.add(data);

        // 3. Stack (for undo)
        undoStack.push(data);

        // 4. Blood group indexing (HashMap)
        String bloodGroup = data.getOrDefault("bloodGroup", "Unknown");
        bloodGroupIndex.putIfAbsent(bloodGroup, new ArrayList<>());
        bloodGroupIndex.get(bloodGroup).add(data);

        // 5. City count tracking
        String city = data.getOrDefault("city", "Unknown");
        cityCount.put(city, cityCount.getOrDefault(city, 0) + 1);

        // Response (UNCHANGED)
        Map<String, String> response = new HashMap<>();
        response.put("message", "Registration Successful");

        return response;
    }


    // ==================================================
    // VIEW ALL REGISTRATIONS (UNCHANGED)
    // ==================================================
    @GetMapping("/registrations")
    public List<Map<String, String>> getRegistrations() {
        return registrations;
    }


    // ==================================================
    // 🔍 DSA FEATURE 1: SEARCH (LINEAR SEARCH)
    // ==================================================
    @GetMapping("/search")
    public List<Map<String, String>> searchByName(@RequestParam String name) {

        List<Map<String, String>> result = new ArrayList<>();

        for (Map<String, String> reg : registrations) {
            if (reg.getOrDefault("name", "")
                    .toLowerCase()
                    .contains(name.toLowerCase())) {
                result.add(reg);
            }
        }

        return result;
    }


    // ==================================================
    // 🔃 DSA FEATURE 2: SORT BY NAME (COMPARATOR)
    // ==================================================
    @GetMapping("/sorted")
    public List<Map<String, String>> getSortedByName() {

        List<Map<String, String>> sorted = new ArrayList<>(registrations);

        sorted.sort((a, b) ->
                a.getOrDefault("name", "")
                        .compareToIgnoreCase(b.getOrDefault("name", ""))
        );

        return sorted;
    }


    // ==================================================
    // 📊 DSA FEATURE 3: STATISTICS (HashMap usage)
    // ==================================================


        @GetMapping("/registration-stats")
        public Map<String, Object> getStats() {

            Map<String, Object> stats = new HashMap<>();

            stats.put("totalRegistrations", registrations.size());
            stats.put("cityWiseCount", cityCount);
            stats.put("bloodGroupIndexSize", bloodGroupIndex.size());

            return stats;
        }



    // ==================================================
    // ↩️ DSA FEATURE 4: UNDO LAST REGISTRATION (STACK)
    // ==================================================
    @DeleteMapping("/undo")
    public Map<String, String> undoLastRegistration() {

        Map<String, String> response = new HashMap<>();

        if (!undoStack.isEmpty()) {

            Map<String, String> last = undoStack.pop();
            registrations.remove(last);
            recentQueue.remove(last);

            response.put("message", "Last registration undone");
        } else {
            response.put("message", "Nothing to undo");
        }

        return response;
    }


    // ==================================================
    // 🧠 DSA FEATURE 5: RECENT REGISTRATIONS (QUEUE)
    // ==================================================
    @GetMapping("/recent")
    public Queue<Map<String, String>> getRecent() {
        return recentQueue;
    }
}