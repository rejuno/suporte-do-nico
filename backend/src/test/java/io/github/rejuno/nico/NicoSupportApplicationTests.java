package io.github.rejuno.nico;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;

@SpringBootTest
@Import(TestDatabase.class)
class NicoSupportApplicationTests {

    @Test
    void contextLoads() {}
}
