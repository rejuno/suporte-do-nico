package io.github.rejuno.nico.health;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class HealthController {

    @GetMapping("/health")
    Health health() {
        return new Health("ok");
    }

    record Health(String status) {}
}
