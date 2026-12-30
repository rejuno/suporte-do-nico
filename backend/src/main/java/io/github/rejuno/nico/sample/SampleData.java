package io.github.rejuno.nico.sample;

import io.github.rejuno.nico.agency.Agency;
import io.github.rejuno.nico.agency.AgencyRepository;
import java.util.List;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/** Cria empresas fictícias quando o banco está vazio. Só existe no perfil "dev". */
@Component
@Profile("dev")
class SampleData implements ApplicationRunner {

    private final AgencyRepository agencies;

    SampleData(AgencyRepository agencies) {
        this.agencies = agencies;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (agencies.count() > 0) {
            return;
        }
        agencies.saveAll(List.of(new Agency("Agência Ipê"), new Agency("Estúdio Maré")));
    }
}
