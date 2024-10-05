package com.javainuse.services;

import java.sql.Timestamp;
import java.util.List;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.javainuse.entities.Attivita;
import com.javainuse.repositories.AttivitaRepository;

import java.util.Date;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.scheduling.annotation.EnableScheduling;
import java.time.LocalDateTime;
import java.time.ZoneId;


@EnableScheduling
@Service
public class ServiceAttivita {

    private final AttivitaRepository attivitaRepository;
     private final ThreadPoolTaskScheduler taskScheduler;

    @Autowired
    public ServiceAttivita(AttivitaRepository attivitaRepository) {
        this.attivitaRepository = attivitaRepository;
        this.taskScheduler = new ThreadPoolTaskScheduler();
        this.taskScheduler.initialize();
    }

  

    @PersistenceContext
    private EntityManager entityManager;

  

    /*
      public Attivita creaCancellataIl(Attivita attivita) {
        attivita.setCancellata_il(new Timestamp(System.currentTimeMillis()));
        return attivita;
    }
    public Attivita creaRiffiutataIl(Attivita attivita) {
        attivita.setRiffiutata_il(new Timestamp(System.currentTimeMillis()));
        return attivita;
    }
    
    public Attivita creaChiusaIl(Attivita attivita) {
        attivita.setChiusa_il(new Timestamp(System.currentTimeMillis()));
        return attivita;
    }
    */

    @Transactional
    public Attivita creaCancellataIl(Attivita attivita) {
        LocalDateTime localDateTime = LocalDateTime.now(ZoneId.of("Europe/Rome"));
        Timestamp timestamp = Timestamp.valueOf(localDateTime);
        attivita.setCancellata_il(timestamp);
        return attivita;
    }
    
    @Transactional
    public Attivita creaRiffiutataIl(Attivita attivita) {
        LocalDateTime localDateTime = LocalDateTime.now(ZoneId.of("Europe/Rome"));
        Timestamp timestamp = Timestamp.valueOf(localDateTime);
        attivita.setRiffiutata_il(timestamp);
        return attivita;
    }
    
    @Transactional
    public Attivita creaChiusaIl(Attivita attivita) {
        LocalDateTime localDateTime = LocalDateTime.now(ZoneId.of("Europe/Rome"));
        Timestamp timestamp = Timestamp.valueOf(localDateTime);
        attivita.setChiusa_il(timestamp);
        return attivita;
    }



/*@Transactional
public void pianificaChiusaIlDopoUnOra(Long attivitaId) {
    Attivita attivita = attivitaRepository.findById(attivitaId).orElse(null);

    try{
    if (attivita != null && "Chiusa".equals(attivita.getStato())) {

        Date dataOraAppuntamento = attivita.getData_ora_appuntamento();
        System.out.println("Condizione if verificata");

        LocalDateTime localDateTimeAppuntamento = dataOraAppuntamento.toInstant()
            .atZone(ZoneId.of("Europe/Rome"))
            .toLocalDateTime();

        // Calcola l'istante a 1 minuto da dataOraAppuntamento
        LocalDateTime localDateTimeChiusa = localDateTimeAppuntamento.plusMinutes(1);

        // Verifica se l'istante futuro è già trascorso
        if (localDateTimeChiusa.isAfter(LocalDateTime.now())) {
            // Converte l'istante futuro in un Timestamp
            Timestamp timestampChiusa = Timestamp.valueOf(localDateTimeChiusa);
            
            long delayMillis = timestampChiusa.getTime() - System.currentTimeMillis();

            // Verifica se il ritardo è inferiore a 1 minuto (60.000 millisecondi)
            if (delayMillis > 0 && delayMillis <= 60000) {
                taskScheduler.schedule(() -> {
                    attivita.setChiusa_il(new Timestamp(System.currentTimeMillis()));
                    attivitaRepository.save(attivita);
                    System.out.println("Chiusa_il impostata dopo un ritardo di " + delayMillis + " millisecondi: " + attivita.getChiusa_il());
                }, new Date(System.currentTimeMillis() + delayMillis));
            }
        }
    }
} catch (Exception e) {
    e.printStackTrace(); // o loggare con il tuo sistema di log
}
}*/


// funziona bene
/*@Transactional
public void pianificaChiusaIlDopoUnOra(Long attivitaId) {
    Attivita attivita = attivitaRepository.findById(attivitaId).orElse(null);

    try {
        if (attivita != null && "Chiusa".equals(attivita.getStato())) {
            LocalDateTime localDateTimeAppuntamento = attivita.getData_ora_appuntamento().toInstant()
                    .atZone(ZoneId.of("Europe/Rome"))
                    .toLocalDateTime();
        
            // Calcola l'istante a 1 minuto dopo dataOraAppuntamento
            LocalDateTime localDateTimeChiusa = localDateTimeAppuntamento.plusMinutes(1);
        
            // Pianifica l'aggiornamento esattamente un minuto dopo la verifica
            taskScheduler.schedule(() -> {
                attivita.setChiusa_il(new Timestamp(System.currentTimeMillis()));
                attivitaRepository.save(attivita);
                System.out.println("Chiusa_il impostata esattamente dopo 1 minuto dalla verifica: " + attivita.getChiusa_il());
            }, Date.from(localDateTimeChiusa.atZone(ZoneId.of("Europe/Rome")).toInstant()));
        }
    
        
    } catch (Exception e) {
        e.printStackTrace();
    }
}
*/










/*
 @Transactional
public void pianificaChiusaIlDopoUnOra(Long attivitaId) {
    Attivita attivita = attivitaRepository.findById(attivitaId).orElse(null);

    if (attivita != null && "Chiusa".equals(attivita.getStato())) {

        Date dataOraAppuntamento = attivita.getData_ora_appuntamento();

        LocalDateTime localDateTimeAppuntamento = dataOraAppuntamento.toInstant()
            .atZone(ZoneId.of("Europe/Rome"))
            .toLocalDateTime();

        // Calcola l'istante a 1 ora da dataOraAppuntamento
        LocalDateTime localDateTimeChiusa = localDateTimeAppuntamento.plusHours(1);

        // Verifica se l'istante futuro è già trascorso
        if (localDateTimeChiusa.isAfter(LocalDateTime.now())) {
            // Converte l'istante futuro in un Timestamp
            Timestamp timestampChiusa = Timestamp.valueOf(localDateTimeChiusa);
            
            long delayMillis = timestampChiusa.getTime() - System.currentTimeMillis();

            // Verifica se il ritardo è inferiore a 1 ora (3.600.000 millisecondi)
            if (delayMillis > 0 && delayMillis <= 3600000) {
                taskScheduler.schedule(() -> {
                    attivita.setChiusa_il(new Timestamp(System.currentTimeMillis()));
                    attivitaRepository.save(attivita);
                    System.out.println("Chiusa_il impostata dopo un ritardo di " + delayMillis + " millisecondi: " + attivita.getChiusa_il());
                }, new Date(System.currentTimeMillis() + delayMillis));
            }
        }
    }
}
 */

 @Transactional
 public void pianificaChiusaIlDopoUnOra(Long attivitaId) {
     Attivita attivita = attivitaRepository.findById(attivitaId).orElse(null);
 
     try {
         if (attivita != null && "Chiusa".equals(attivita.getStato())) {
             LocalDateTime localDateTimeAppuntamento = attivita.getData_ora_appuntamento().toInstant()
                     .atZone(ZoneId.of("Europe/Rome"))
                     .toLocalDateTime();
         
             // Calcola l'istante a 1 ora dopo dataOraAppuntamento
             LocalDateTime localDateTimeChiusa = localDateTimeAppuntamento.plusHours(1);
         
             // Pianifica l'aggiornamento esattamente un'ora dopo la verifica
             taskScheduler.schedule(() -> {
                 attivita.setChiusa_il(new Timestamp(System.currentTimeMillis()));
                 attivitaRepository.save(attivita);
                 System.out.println("Chiusa_il impostata esattamente dopo 1 ora dalla verifica: " + attivita.getChiusa_il());
             }, Date.from(localDateTimeChiusa.atZone(ZoneId.of("Europe/Rome")).toInstant()));
         }
     } catch (Exception e) {
         e.printStackTrace();
     }
 }
 













    @Transactional(readOnly = true)
    public Page<Attivita> getActivitiesActiveByPage(Pageable pageable) {
        List<Attivita> allAttivita = attivitaRepository.findByNotDeleted();

        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), allAttivita.size());

        List<Attivita> paginatedAttivita = allAttivita.subList(start, end);

        return new PageImpl<>(paginatedAttivita, pageable, allAttivita.size());
    }

    @Transactional(readOnly = true)
    public Page<Attivita> getActivitiesDeletedByPage(Pageable pageable) {
        List<Attivita> allAttivita = attivitaRepository.findByDeleted();

        int start = (int) pageable.getOffset();
        int end = Math.min((start + pageable.getPageSize()), allAttivita.size());

        List<Attivita> paginatedAttivita = allAttivita.subList(start, end);

        return new PageImpl<>(paginatedAttivita, pageable, allAttivita.size());
    }

    @Transactional
    public void deleteActivity(Long attivitaId) {

        entityManager.createQuery("UPDATE Attivita a SET a.isActive = false WHERE a.id = :attivitaId")
                .setParameter("attivitaId", attivitaId)
                .executeUpdate();
    }

    @Transactional
    public void deleteAllActivities() {

        entityManager.createQuery("UPDATE Attivita a SET a.isActive = false")
                .executeUpdate();
    }

}
