package com.example.Bloodlink;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
@CrossOrigin(origins = "*")
public class BloodController {

    private final DonorRepository donorRepo;
    private final EmergencyRequestRepository requestRepo;


    // Temporary (we will convert these later to DB)
    static List<Hospital> hospitals = new ArrayList<>();

    public BloodController(DonorRepository donorRepo, EmergencyRequestRepository requestRepo) {
        this.donorRepo = donorRepo;
        this.requestRepo = requestRepo;
    }

    // GET all donors (FROM DATABASE)
    @GetMapping("/donors")
    public List<Donor> getDonors() {
        return donorRepo.findAll();
    }

    // ADD donor (SAVE TO DATABASE)
    @PostMapping("/donors")
    public String addDonor(@RequestBody Donor d) {
        donorRepo.save(d);
        return "Donor Added Successfully!";
    }

    // SEARCH donors (for matching)
    @GetMapping("/searchDonors")
    public List<Donor> searchDonors(@RequestParam String bloodGroup,
                                    @RequestParam String location) {

        List<Donor> list = donorRepo
                .findByBloodGroupAndLocation(bloodGroup, location);

        // Hide phone initially
        list.forEach(d -> d.setPhone(null));

        return list;
    }

    // Get donor details (unlock contact)
    @GetMapping("/donor/{id}")
    public Donor getDonorById(@PathVariable Long id) {
        return donorRepo.findById(id).orElse(null);
    }

    // ADD emergency request
    @PostMapping("/emergency")
    public String handle(@RequestBody EmergencyRequest request) {
        requestRepo.save(request);
        return "Emergency request saved to DB!";
    }

    // GET all requests
    @GetMapping("/requests")
    public List<EmergencyRequest> getRequests() {
        return requestRepo.findAll();
    }

    // ADD hospital
    @PostMapping("/hospitals")
    public String addHospital(@RequestBody Hospital h) {
        hospitals.add(h);
        return "Hospital added successfully!";
    }

    // GET hospitals
    @GetMapping("/hospitals")
    public List<Hospital> getHospitals() {
        return hospitals;
    }

    // STATS API (REAL DONOR COUNT)
    @GetMapping("/stats")
    public Map<String, Integer> getStats() {

        Map<String, Integer> stats = new HashMap<>();

        stats.put("donors", (int) donorRepo.count());
        stats.put("requests", (int) requestRepo.count());
        stats.put("hospitals", hospitals.size());

        return stats;
    }

    // Distance logic
    static int getDistance(String from, String to) {

        if (from.equalsIgnoreCase(to)) return 0;

        if (from.equalsIgnoreCase("Pune") && to.equalsIgnoreCase("Mumbai")) return 150;
        if (from.equalsIgnoreCase("Mumbai") && to.equalsIgnoreCase("Pune")) return 150;

        if (from.equalsIgnoreCase("Pune") && to.equalsIgnoreCase("Nashik")) return 200;
        if (from.equalsIgnoreCase("Nashik") && to.equalsIgnoreCase("Pune")) return 200;

        return 500;
    }

    // Smart scoring logic
    public int calculateScore(Donor d, String reqLocation) {

        int distance = getDistance(d.getLocation(), reqLocation);

        long timeGap = System.currentTimeMillis() - d.getLastDonationTime();

        int score = 0;

        score += (1000 - distance);
        score += (int) (timeGap / 1000);

        return score;
    }



// 1. GRAPH STRUCTURE (FOR ROUTING)

    static class Edge {
        String to;
        int distance;

        Edge(String to, int distance) {
            this.to = to;
            this.distance = distance;
        }
    }

    static class Node {
        String city;
        int dist;

        Node(String city, int dist) {
            this.city = city;
            this.dist = dist;
        }
    }

    // Graph (Adjacency List)
    private Map<String, List<Edge>> graph = new HashMap<>();



// 2. ADD ROAD CONNECTION (GRAPH BUILDER)

    @PostMapping("/addRoute")
    public String addRoute(@RequestParam String from,
                           @RequestParam String to,
                           @RequestParam int distance) {

        graph.putIfAbsent(from, new ArrayList<>());
        graph.putIfAbsent(to, new ArrayList<>());

        graph.get(from).add(new Edge(to, distance));
        graph.get(to).add(new Edge(from, distance));

        return "Route added between " + from + " and " + to;
    }



// 3. DIJKSTRA SHORTEST PATH (CORE DSA)

    @GetMapping("/shortestPath")
    public Map<String, Object> shortestPath(@RequestParam String source,
                                            @RequestParam String destination) {

        Map<String, Integer> dist = new HashMap<>();
        Map<String, String> parent = new HashMap<>();

        PriorityQueue<Node> pq = new PriorityQueue<>(
                Comparator.comparingInt(n -> n.dist)
        );

        // initialize distances
        for (String city : graph.keySet()) {
            dist.put(city, Integer.MAX_VALUE);
        }

        dist.put(source, 0);
        pq.add(new Node(source, 0));

        while (!pq.isEmpty()) {

            Node current = pq.poll();

            if (current.city.equals(destination)) break;

            if (!graph.containsKey(current.city)) continue;

            for (Edge edge : graph.get(current.city)) {

                int newDist = dist.get(current.city) + edge.distance;

                if (newDist < dist.getOrDefault(edge.to, Integer.MAX_VALUE)) {

                    dist.put(edge.to, newDist);
                    parent.put(edge.to, current.city);
                    pq.add(new Node(edge.to, newDist));
                }
            }
        }

        // reconstruct path
        List<String> path = new ArrayList<>();
        String step = destination;

        while (step != null) {
            path.add(step);
            step = parent.get(step);
        }

        Collections.reverse(path);

        Map<String, Object> result = new HashMap<>();
        result.put("distance", dist.get(destination));
        result.put("path", path);

        return result;
    }



// 4. NEAREST HOSPITAL (GREEDY SEARCH)

    @GetMapping("/nearestHospital")
    public Hospital nearestHospital(@RequestParam String city) {

        Hospital best = null;
        int minDistance = Integer.MAX_VALUE;

        for (Hospital h : hospitals) {

            if (!graph.containsKey(city) || !graph.containsKey(h.getCity()))
                continue;

            int distance = getGraphDistance(city, h.getCity());

            if (distance < minDistance) {
                minDistance = distance;
                best = h;
            }
        }

        return best;
    }


    // Helper for shortest edge distance (simple BFS fallback)
    private int getGraphDistance(String start, String end) {

        Queue<String> q = new LinkedList<>();
        Map<String, Integer> dist = new HashMap<>();

        q.add(start);
        dist.put(start, 0);

        while (!q.isEmpty()) {

            String curr = q.poll();

            if (curr.equals(end)) return dist.get(curr);

            if (!graph.containsKey(curr)) continue;

            for (Edge e : graph.get(curr)) {

                if (!dist.containsKey(e.to)) {
                    dist.put(e.to, dist.get(curr) + e.distance);
                    q.add(e.to);
                }
            }
        }

        return Integer.MAX_VALUE;
    }



}
