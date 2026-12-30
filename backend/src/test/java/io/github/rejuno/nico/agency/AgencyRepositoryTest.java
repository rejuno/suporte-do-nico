package io.github.rejuno.nico.agency;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import io.github.rejuno.nico.TestDatabase;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Import(TestDatabase.class)
@Transactional
class AgencyRepositoryTest {

    @Autowired
    AgencyRepository agencies;

    @Test
    void savesAndFindsAnAgency() {
        Agency saved = agencies.saveAndFlush(new Agency("Agência Ipê"));

        assertThat(agencies.findById(saved.getId())).hasValueSatisfying(agency -> {
            assertThat(agency.getName()).isEqualTo("Agência Ipê");
            assertThat(agency.getCreatedAt()).isNotNull();
        });
    }

    @Test
    void theDatabaseRefusesABlankName() {
        assertThatThrownBy(() -> agencies.saveAndFlush(new Agency("   ")))
                .isInstanceOf(DataIntegrityViolationException.class)
                .hasMessageContaining("agencies_name_not_blank");
    }
}
