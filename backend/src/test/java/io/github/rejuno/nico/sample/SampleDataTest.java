package io.github.rejuno.nico.sample;

import static org.assertj.core.api.Assertions.assertThat;

import io.github.rejuno.nico.TestDatabase;
import io.github.rejuno.nico.agency.AgencyRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@Import(TestDatabase.class)
@ActiveProfiles("dev")
class SampleDataTest {

    @Autowired
    SampleData sampleData;

    @Autowired
    AgencyRepository agencies;

    @Test
    void doesNotRepeatTheSampleDataWhenTheServerRestarts() {
        assertThat(agencies.count()).isEqualTo(2);

        sampleData.run(null);

        assertThat(agencies.count()).isEqualTo(2);
    }
}
