package io.github.rejuno.nico.health;

import static org.assertj.core.api.Assertions.assertThat;

import io.github.rejuno.nico.TestDatabase;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

@SpringBootTest
@Import(TestDatabase.class)
@AutoConfigureMockMvc
class HealthControllerTest {

    @Autowired
    MockMvcTester mvc;

    @Test
    void answersThatTheServerIsRunning() {
        assertThat(mvc.get().uri("/health")).hasStatusOk().bodyJson().isStrictlyEqualTo("{\"status\":\"ok\"}");
    }
}
