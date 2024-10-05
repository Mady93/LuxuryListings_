package com.javainuse;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import javax.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;
import org.springframework.scheduling.annotation.EnableScheduling;

//import com.javainuse.embleddable.TitoloAnnuncio;
import com.javainuse.entities.Annuncio;
import com.javainuse.entities.Categoria;
import com.javainuse.entities.Immagine;
import com.javainuse.entities.Immobile;
import com.javainuse.entities.Indirizzo;
import com.javainuse.entities.User;

import com.javainuse.enums.AccessoStradaImmob;
import com.javainuse.enums.ArredatoImmob;
import com.javainuse.enums.ClasseEnergeticaImmob;
import com.javainuse.enums.DislivelloImmob;
import com.javainuse.enums.DisponibilitaImmob;
import com.javainuse.enums.DisposizioneInterniImmob;
import com.javainuse.enums.NumPianoImmob;
import com.javainuse.enums.NumTerrazziImmob;
import com.javainuse.enums.PostoAutoImmob;
import com.javainuse.enums.QualificaUrbanisticaImmob;
import com.javainuse.enums.RiscaldamentoImmob;
import com.javainuse.enums.StatoAnnuncio;
import com.javainuse.enums.TipoAnnunci;
import com.javainuse.enums.TipoCampateImmob;
import com.javainuse.enums.UltimaAttivitaImmob;
import com.javainuse.repositories.AnnuncioRepository;
import com.javainuse.repositories.CategoriaRepository;
import com.javainuse.repositories.ImmagineRepository;
import com.javainuse.repositories.ImmobileRepository;
import com.javainuse.repositories.IndirizzoRepository;
import com.javainuse.repositories.UserRepository;

import java.util.Base64;
@SpringBootApplication
@EnableJpaAuditing
public class EcommerceApplication implements CommandLineRunner{
	
	
	@Autowired
	AnnuncioRepository annRepo;
	
	@Autowired
	CategoriaRepository catRepo;
	
	@Autowired
	ImmagineRepository imgRepo;
	
	@Autowired
	ImmobileRepository immRepo;
	
	@Autowired
	IndirizzoRepository indRepo;
	
	@Autowired
	UserRepository useRepo;
	

	public static void main(String[] args) {
		SpringApplication.run(EcommerceApplication.class, args);
	}
	
	@Override
	public void run(String... arg0) throws Exception {
		//clearData();
		saveData();
		showData();
	}

	/*
	 @Transactional
	private void clearData() {
		
		
		useRepo.deleteAll();
		catRepo.deleteAll();
		annRepo.deleteAll();
		indRepo.deleteAll();
		imgRepo.deleteAll();
		immRepo.deleteAll();
		
	}
	 */

	@Transactional
	private void saveData() {
		saveDataAllEntity();
	}

	private void saveDataAllEntity() {
		
		DisponibilitaImmob libero = DisponibilitaImmob.LIBERO;
		DisponibilitaImmob occupato = DisponibilitaImmob.OCCUPATO;
		
		ClasseEnergeticaImmob a = ClasseEnergeticaImmob.A;
		ClasseEnergeticaImmob b = ClasseEnergeticaImmob.B;
		ClasseEnergeticaImmob c = ClasseEnergeticaImmob.C;
		ClasseEnergeticaImmob d = ClasseEnergeticaImmob.D;
		ClasseEnergeticaImmob e = ClasseEnergeticaImmob.E;
		
		NumPianoImmob interrato = NumPianoImmob.INTERRATO;
		NumPianoImmob semiterrato = NumPianoImmob.SEMITERRATO;
		NumPianoImmob terra = NumPianoImmob.TERRA;
		NumPianoImmob uno = NumPianoImmob.UNO;
		NumPianoImmob due = NumPianoImmob.DUE;
		NumPianoImmob tre = NumPianoImmob.TRE;
		NumPianoImmob quatro = NumPianoImmob.QUATRO;
		NumPianoImmob cinque = NumPianoImmob.CINQUE;
		NumPianoImmob sei = NumPianoImmob.SEI;
		NumPianoImmob sette = NumPianoImmob.SETTE;
		NumPianoImmob otto = NumPianoImmob.OTTO;
		NumPianoImmob nove = NumPianoImmob.NOVE;
		NumPianoImmob dieci = NumPianoImmob.DIECI;
		NumPianoImmob dieci_piu = NumPianoImmob.PIU_DI_DIECI;
		NumPianoImmob attico = NumPianoImmob.ATTICO;
		NumPianoImmob altro = NumPianoImmob.ALTRO;
		
		ArredatoImmob si1 = ArredatoImmob.SI;
		ArredatoImmob no1 = ArredatoImmob.NO;
		ArredatoImmob parzialmente = ArredatoImmob.PARZIALMENTE;
		
		NumTerrazziImmob zero1 = NumTerrazziImmob.ZERO;
		NumTerrazziImmob uno1 = NumTerrazziImmob.UNO;
		NumTerrazziImmob due1 = NumTerrazziImmob.DUE;
		NumTerrazziImmob tre1 = NumTerrazziImmob.TRE;
		NumTerrazziImmob quatro1 = NumTerrazziImmob.QUATRO;
		NumTerrazziImmob quatro_piu = NumTerrazziImmob.PIU_DI_QUATRO;
		
		RiscaldamentoImmob autonomo = RiscaldamentoImmob.AUTONOMO;
		RiscaldamentoImmob centralizzato = RiscaldamentoImmob.CENTRALIZZATO;
		
		PostoAutoImmob si_coperto = PostoAutoImmob.SI_COPERTO;
		PostoAutoImmob si_scoperto = PostoAutoImmob.SI_SCOPERTO;
		PostoAutoImmob no2 = PostoAutoImmob.NO;
		
		DisposizioneInterniImmob divisi_da_pareti = DisposizioneInterniImmob.DIVISI_DA_PARETI;
		DisposizioneInterniImmob open_space = DisposizioneInterniImmob.OPEN_SPACE;
		
		TipoCampateImmob con_pilastri = TipoCampateImmob.CON_PILASTRI;
		TipoCampateImmob senza_pilastri = TipoCampateImmob.SENZA_PILASTRI;
		
		DislivelloImmob nessuno = DislivelloImmob.NESSUNO;
		DislivelloImmob leggero = DislivelloImmob.LEGGERO;
		DislivelloImmob moderato = DislivelloImmob.MODERATO;
		DislivelloImmob forte = DislivelloImmob.FORTE;

		AccessoStradaImmob non_presente = AccessoStradaImmob.NON_PRESENTE;
		AccessoStradaImmob sterrato = AccessoStradaImmob.STERRATO;
		AccessoStradaImmob asfaltato = AccessoStradaImmob.ASFALTATO;
		
		QualificaUrbanisticaImmob singola_unita = QualificaUrbanisticaImmob.SINGOLA_UNITA;
		QualificaUrbanisticaImmob condominio = QualificaUrbanisticaImmob.CONDOMINIO;
		QualificaUrbanisticaImmob palazzina = QualificaUrbanisticaImmob.PALAZZINA;
		
		StatoAnnuncio attivo = StatoAnnuncio.ATTIVO;
		StatoAnnuncio sospeso = StatoAnnuncio.SOSPESO;
		StatoAnnuncio chiuso = StatoAnnuncio.CHIUSO;
		
		TipoAnnunci affitto = TipoAnnunci.AFFITTO;
		TipoAnnunci vendita = TipoAnnunci.VENDITA;
		TipoAnnunci asta = TipoAnnunci.ASTA;
		
		UltimaAttivitaImmob att_ufficio = UltimaAttivitaImmob.UFFICIO;
		UltimaAttivitaImmob att_negozio_al_dettaglio = UltimaAttivitaImmob.NEGOZIO_AL_DETTAGLIO;
		UltimaAttivitaImmob att_ristorante = UltimaAttivitaImmob.RISTORANTE;
		UltimaAttivitaImmob att_bar_pub = UltimaAttivitaImmob.BAR_PUB;
		UltimaAttivitaImmob att_magazzino = UltimaAttivitaImmob.MAGAZZINO;
		UltimaAttivitaImmob att_spazio_polifunzionale = UltimaAttivitaImmob.SPAZIO_POLIFUNZIONALE;
		UltimaAttivitaImmob att_studio_medico = UltimaAttivitaImmob.STUDIO_MEDICO;
		UltimaAttivitaImmob att_centro_fitness = UltimaAttivitaImmob.CENTRO_FITNESS;
		UltimaAttivitaImmob att_negozio_alimentari = UltimaAttivitaImmob.NEGOZIO_ALIMENTARI;
		UltimaAttivitaImmob att_sala_ricevimenti = UltimaAttivitaImmob.SALA_RICEVIMENTI;
		UltimaAttivitaImmob att_altro = UltimaAttivitaImmob.ALTRO;
		
		
		String m = "m";
		String mq = "m²";
		String pq = "ft²";
		String acri = "ac";


		Categoria c1 = new Categoria("Appartamento");
		c1.setActive(true);

		Categoria c2 = new Categoria("Attico mansarda");
		c2.setActive(true);

		Categoria c3 = new Categoria("Casa indipendente");
		c3.setActive(true);
		
		Categoria c4 = new Categoria("Rustico casale");
		c4.setActive(true);
		
		Categoria c5 = new Categoria("Negozio Locale-commerciale");
		c5.setActive(true);
		
		Categoria c6 = new Categoria("Ufficio Studio");
		c6.setActive(true);
		
		Categoria c7 = new Categoria("Garage Box-auto");
		c7.setActive(true);
		
		Categoria c8 = new Categoria("Villa Viletta");
		c8.setActive(true);
		
		Categoria c9 = new Categoria("Capannone");
		c9.setActive(true);
		
		Categoria c10 = new Categoria("Loft");
		c10.setActive(true);
		
		Categoria c11 = new Categoria("Magazzino");
		c11.setActive(true);
		
		Categoria c12 = new Categoria("Terreno agricolo");
		c12.setActive(true);
		
		Categoria c13 = new Categoria("Terreno edificabile");
		c13.setActive(true);
		

		Categoria cat1 = catRepo.save(c1);
		Categoria cat2 = catRepo.save(c2);
		Categoria cat3 = catRepo.save(c3);
		Categoria cat4 = catRepo.save(c4);
		Categoria cat5 = catRepo.save(c5);
		Categoria cat6 = catRepo.save(c6);
		Categoria cat7 = catRepo.save(c7);
		Categoria cat8 = catRepo.save(c8);
		Categoria cat9 = catRepo.save(c9);
		Categoria cat10 = catRepo.save(c10);
		Categoria cat11 = catRepo.save(c11);
		Categoria cat12 = catRepo.save(c12);
		Categoria cat13 = catRepo.save(c13);

		Indirizzo i1 = new Indirizzo("Roma" , "21" , "80053" , "Campania" , "NA" , "Castellammare di Stabia",40.699205,14.481386);
		i1.setActive(true);
		
		Indirizzo i2 = new Indirizzo("Corso Italia" , "456","20100" , "Lombardia" , "MI" , "Milano",45.4563763,9.1848923);
		i2.setActive(true);

		Indirizzo i3 = new Indirizzo("Viale della Vittoria" , "789" , "30100" , "Veneto" , "VE" , "Venezia",45.4840957,12.2285614);
		i3.setActive(true);
		
		Indirizzo i4 = new Indirizzo("Roma" , "15" , "34100" , "Friuli Venezia Giulia" , "TS" , "Trieste",45.6533835,13.7680749);
		i4.setActive(true);
		
		Indirizzo ind1 = indRepo.save(i1);
		Indirizzo ind2 = indRepo.save(i2);
		Indirizzo ind3 = indRepo.save(i3);
		Indirizzo ind4 = indRepo.save(i4);


		User u1 = new User("Pippo Baudo", "Admin", "pippo12_2023@libero.it", "11111111");
		u1.setActive(true);	
		User u2 = new User("Monalisa Silvestri", "User", "monalisa_2023@libero.it", "11111000");
		u2.setActive(true);


		User u3 = new User("Ugo Fantozzi", "User", "ugofantozzi_2023@libero.it", "11110000");
		u3.setActive(true);

		User u4 = new User("Salvatore Brutto", "User", "salvatore23_88@libero.it", "11100000");
		u4.setActive(true);
		

		User usr1 = useRepo.save(u1);
		User usr2 = useRepo.save(u2);
		User usr3 = useRepo.save(u3);
		User usr4 = useRepo.save(u4);


		Immobile immobile1 = new Immobile(10, mq, 50.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile3 = new Immobile(20, mq, 1000.000, libero, ClasseEnergeticaImmob.B, true, true, ind1, NumPianoImmob.CINQUE , true, 10, "2000", 5, parzialmente, 500, false, true, false, 7, 2, NumTerrazziImmob.DUE, RiscaldamentoImmob.AUTONOMO, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.BAR_PUB, "dati catastali2 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile2 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile4 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile5 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile6 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile7 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile8 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile9 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile10 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile11 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile12 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);
		Immobile immobile13 = new Immobile(10, mq, 5000.000, libero, ClasseEnergeticaImmob.A, true, true, ind1, uno, true, 10, "2000", 5, parzialmente, 300, false, true, false, 7, 2, quatro_piu, centralizzato, true, false, true, false, false, PostoAutoImmob.SI_COPERTO, 1, 0, 0, 0, 0, UltimaAttivitaImmob.ALTRO, "dati catastali1 non ci sono", 2, 4, 0, open_space, 0, senza_pilastri, 0, 0, forte, asfaltato, 0, 0, palazzina);



		immRepo.save(immobile1);
		immRepo.save(immobile2);
		immRepo.save(immobile3);
		immRepo.save(immobile4);
		immRepo.save(immobile5);
		immRepo.save(immobile6);
		immRepo.save(immobile7);
		immRepo.save(immobile8);
		immRepo.save(immobile9);
		immRepo.save(immobile10);
		immRepo.save(immobile11);
		immRepo.save(immobile12);
		immRepo.save(immobile13);



		 byte[] bookImage1 = loadOneImage("C:/Users/gianluca.grasso/Desktop/3ml-Informatica/LuxuryListings/logo/l.png"); 

		 Annuncio ann1 = new Annuncio("Appartamento via Roma, Castellammare di Stabia (NA), Campania","Questo è il primo annuncio",attivo,"AFFITTO",false,null,0,null,bookImage1,500,u1, cat1, immobile1);
		 Annuncio ann2 = new Annuncio("Appartamento via Roma, Castellammare di Stabia (NA), Campania","Questo è il secondo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile2);
		 Annuncio ann3 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile3);



		 Annuncio ann4 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile4);
		 Annuncio ann5 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"AFFITTO",false,null,0,null,bookImage1,500,u1, cat1, immobile5);
		 Annuncio ann6 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile6);
		 Annuncio ann7 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"AFFITTO",false,null,0,null,bookImage1,500,u1, cat1, immobile7);
		 Annuncio ann8 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile8);
		 Annuncio ann9 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"AFFITTO",false,null,0,null,bookImage1,500,u1, cat1, immobile9);
		 Annuncio ann10 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile10);
		 Annuncio ann11 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"AFFITTO",false,null,0,null,bookImage1,500,u1, cat1, immobile11);
		 Annuncio ann12 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"VENDITA",false,null,0,null,bookImage1,500,u1, cat1, immobile12);
		 Annuncio ann13 = new Annuncio("Salve","Questo è il terzo annuncio",attivo,"AFFITTO",false,null,0,null,bookImage1,500,u1, cat1, immobile13);




		/*
		 Annuncio ann1 = new Annuncio(u1, cat1, immobile1);
		Annuncio ann2 = new Annuncio(u2, cat2, immobile2);
		 */

		annRepo.save(ann1);
		annRepo.save(ann2);
		annRepo.save(ann3);
		annRepo.save(ann4);
		annRepo.save(ann5);
		annRepo.save(ann6);
		annRepo.save(ann7);
		annRepo.save(ann8);
		annRepo.save(ann9);
		annRepo.save(ann10);
		annRepo.save(ann11);
		annRepo.save(ann12);
		annRepo.save(ann13);


		Set<String> imagePaths1 = new HashSet<>();
		imagePaths1.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento1.jpg");
		imagePaths1.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento2.jpg");
		imagePaths1.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento3.jpg");
		
		Set<String> imagePaths2 = new HashSet<>();
		imagePaths2.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/attico_mansarda1.jpg");
		imagePaths2.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/attico_mansarda2.jpg");

		Set<String> imagePaths3 = new HashSet<>();
		imagePaths3.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths3.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths3.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");


		Set<String> imagePaths4 = new HashSet<>();
		imagePaths4.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths4.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths4.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");


		Set<String> imagePaths5 = new HashSet<>();
		imagePaths5.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths5.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths5.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths6 = new HashSet<>();
		imagePaths6.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths6.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths6.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths7 = new HashSet<>();
		imagePaths7.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths7.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths7.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");


		Set<String> imagePaths8 = new HashSet<>();
		imagePaths8.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths8.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths8.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths9 = new HashSet<>();
		imagePaths9.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths9.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths9.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths10 = new HashSet<>();
		imagePaths10.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths10.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths10.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths11 = new HashSet<>();
		imagePaths11.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths11.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths11.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths12 = new HashSet<>();
		imagePaths12.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths12.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths12.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		Set<String> imagePaths13 = new HashSet<>();
		imagePaths13.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento4.jpg");
		imagePaths13.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento5.jpg");
		imagePaths13.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento6.jpg");

		List<Immagine> images1 = loadImagesForImmobile(imagePaths1);
		List<Immagine> images2 = loadImagesForImmobile(imagePaths2);
		List<Immagine> images3 = loadImagesForImmobile(imagePaths3);
		List<Immagine> images4 = loadImagesForImmobile(imagePaths4);
		List<Immagine> images5 = loadImagesForImmobile(imagePaths5);
		List<Immagine> images6 = loadImagesForImmobile(imagePaths6);
		List<Immagine> images7 = loadImagesForImmobile(imagePaths7);
		List<Immagine> images8 = loadImagesForImmobile(imagePaths8);
		List<Immagine> images9 = loadImagesForImmobile(imagePaths9);
		List<Immagine> images10 = loadImagesForImmobile(imagePaths10);
		List<Immagine> images11 = loadImagesForImmobile(imagePaths11);
		List<Immagine> images12 = loadImagesForImmobile(imagePaths12);
		List<Immagine> images13 = loadImagesForImmobile(imagePaths13);


		for (Immagine x : images1) {
			x.setImmobile(immobile1);
			x.setActive(true);
			imgRepo.save(x);
		}

		
		 for (Immagine x : images2) {
			x.setImmobile(immobile2);
			x.setActive(true);
			imgRepo.save(x);
		}
		 
		for (Immagine x : images3) {
			x.setImmobile(immobile3);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images4) {
			x.setImmobile(immobile4);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images5) {
			x.setImmobile(immobile5);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images6) {
			x.setImmobile(immobile6);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images7) {
			x.setImmobile(immobile7);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images8) {
			x.setImmobile(immobile8);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images9) {
			x.setImmobile(immobile9);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images10) {
			x.setImmobile(immobile10);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images11) {
			x.setImmobile(immobile11);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images12) {
			x.setImmobile(immobile12);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images13) {
			x.setImmobile(immobile13);
			x.setActive(true);
			imgRepo.save(x);
		}



		immobile1.setAnnuncio(ann1);
		immobile1.setImmagini(images1);

		immobile2.setAnnuncio(ann2);
		immobile2.setImmagini(images2);

		immobile3.setAnnuncio(ann3);
		immobile3.setImmagini(images3);

		immobile4.setAnnuncio(ann4);
		immobile4.setImmagini(images4);

		immobile5.setAnnuncio(ann5);
		immobile5.setImmagini(images5);

		immobile6.setAnnuncio(ann6);
		immobile6.setImmagini(images6);

		immobile7.setAnnuncio(ann7);
		immobile7.setImmagini(images7);

		immobile8.setAnnuncio(ann8);
		immobile8.setImmagini(images8);

		immobile9.setAnnuncio(ann9);
		immobile9.setImmagini(images9);


		immobile10.setAnnuncio(ann10);
		immobile10.setImmagini(images10);

		immobile11.setAnnuncio(ann11);
		immobile11.setImmagini(images11);

		immobile12.setAnnuncio(ann12);
		immobile12.setImmagini(images12);

		immobile13.setAnnuncio(ann13);
		immobile13.setImmagini(images13);

		immRepo.save(immobile1);
		immRepo.save(immobile2);
		immRepo.save(immobile3);
		immRepo.save(immobile4);
		immRepo.save(immobile5);
		immRepo.save(immobile6);
		immRepo.save(immobile7);
		immRepo.save(immobile8);
		immRepo.save(immobile9);
		immRepo.save(immobile10);
		immRepo.save(immobile11);
		immRepo.save(immobile12);
		immRepo.save(immobile13);


		

	}
	









	 // Metodo per caricare un'immagine da un percorso specificato per un deternimato annuncio
    private byte[] loadOneImage(String imagePath) {
        try {
            Path path = Paths.get(imagePath);
            return Files.readAllBytes(path);
        } catch (IOException e) {
            e.printStackTrace();
            return new byte[0]; // Restituisce un array vuoto in caso di errore
        }
    }
		
		
	// Metodo per caricare un insieme di immagini per un determinato immobile
	/*private List<Immagine> loadImagesForImmobile(Set<String> imagePaths) {
		List<Immagine> images = new ArrayList<>();

		for (String imagePath : imagePaths) {
			byte[] imageBytes = loadOneImage(imagePath);

			Immagine tmp = new Immagine();
			tmp.setPicByte(imageBytes);
			images.add(tmp);
		}

		return images;
	}*/



	// Metodo per caricare un insieme di immagini per un determinato immobile
private List<Immagine> loadImagesForImmobile(Set<String> imagePaths) {
    List<Immagine> images = new ArrayList<>();

    for (String imagePath : imagePaths) {
        byte[] imageBytes = loadOneImage(imagePath);
        
       // codifica Base64
	   String firstBase64 = Base64.getEncoder().encodeToString(imageBytes);

	   String secondBase64 = "data:image/jpeg;base64,"+firstBase64;

	   Immagine tmp = new Immagine();
	   tmp.setPicByte(secondBase64.getBytes());
	   images.add(tmp);
   }
    return images;
}




	    
	    
	    
	    
	    
	@Transactional
	private void showData() {

		
		List<User> userLst = useRepo.findAll();
		
		List<Indirizzo> indirizzoLst = indRepo.findAll();

		List<Categoria> categoriaLst = catRepo.findAll();

		// bidirezionali ### Lazy ### no sessione aperta ### solo http
		/*List<Annuncio> annuncioLst = annRepo.findAll();
		List<Immagine> imgLst = imgRepo.findAll();
		List<Immobile> immobileLst = immRepo.findAll();*/

		System.out.println("");
		System.out.println("=================== Indirizzo List: ==================");
		indirizzoLst.forEach(System.out::println);

		System.out.println("");
		System.out.println("=================== Categoria List: ==================");
		categoriaLst.forEach(System.out::println);

		System.out.println("");
		System.out.println("=================== User List: ==================");
		userLst.forEach(User -> System.out.println(User.toString()));
		
		
		/*System.out.println("");
		System.out.println("=================== Annuncio List: ==================");
		annuncioLst.forEach(System.out::println);
		
		System.out.println("");
		System.out.println("=================== Immobile List: ==================");
		immobileLst.forEach(System.out::println);
		
		System.out.println("");
		System.out.println("=================== Immagine List: ==================");
		imgLst.forEach(System.out::println);
		*/
		
	}
	
}


