package com.javainuse;

import java.io.IOException;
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


		Categoria c1 = new Categoria("Appartamento","APP");
		c1.setActive(true);

		Categoria c2 = new Categoria("Attico mansarda","ATT");
		c2.setActive(true);

		Categoria c3 = new Categoria("Casa indipendente","IND");
		c3.setActive(true);
		
		Categoria c4 = new Categoria("Rustico casale","RUS");
		c4.setActive(true);
		
		Categoria c5 = new Categoria("Negozio / Locale commerciale","NEG");
		c5.setActive(true);
		
		Categoria c6 = new Categoria("Ufficio / Studio","UFF");
		c6.setActive(true);
		
		Categoria c7 = new Categoria("Garage / Box auto","BOX");
		c7.setActive(true);
		
		Categoria c8 = new Categoria("Villa / Viletta","VIL");
		c8.setActive(true);
		
		Categoria c9 = new Categoria("Capannone","CAP");
		c9.setActive(true);
		
		Categoria c10 = new Categoria("Loft","LOF");
		c10.setActive(true);
		
		Categoria c11 = new Categoria("Magazzino","MAG");
		c11.setActive(true);
		
		Categoria c12 = new Categoria("Terreno agricolo","TRA");
		c12.setActive(true);
		
		Categoria c13 = new Categoria("Terreno edificabile","TRE");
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


		Indirizzo i1 = new Indirizzo("Roma" , "123" , "00100" , "Lazio" , "RM" , "Roma");
		i1.setActive(true);
		
		Indirizzo i2 = new Indirizzo("Corso Italia" , "456","20100" , "Lombardia" , "MI" , "Milano");
		i2.setActive(true);

		Indirizzo i3 = new Indirizzo("Viale della Vittoria" , "789" , "30100" , "Veneto" , "VE" , "Venezia");
		i3.setActive(true);
		
		Indirizzo i4 = new Indirizzo("Roma" , "15" , "34100" , "Friuli Venezia Giulia" , "TS" , "Trieste");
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




		Immobile immobile1 = new Immobile(ind1);
		Immobile immobile2 = new Immobile(ind2);


		immRepo.save(immobile1);
		immRepo.save(immobile2);


		

		 byte[] bookImage1 = loadOneImage("C:/Users/gianluca.grasso/Desktop/3ml-Informatica/LuxuryListings/logo/l.png"); 

		 Annuncio ann1 = new Annuncio("Ciao","Questo è il primo annuncio",attivo,vendita,false,null,0,null,"pippo baudo","3298767865","pippo@gmail.com",bookImage1,500,u1, cat1, immobile1);
		 Annuncio ann2 = new Annuncio(u2, cat2, immobile2);

		/*
		 Annuncio ann1 = new Annuncio(u1, cat1, immobile1);
		Annuncio ann2 = new Annuncio(u2, cat2, immobile2);
		 */

		annRepo.save(ann1);
		annRepo.save(ann2);


		Set<String> imagePaths1 = new HashSet<>();
		imagePaths1.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento1.jpg");
		imagePaths1.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/appartamento2.jpg");
		
		Set<String> imagePaths2 = new HashSet<>();
		imagePaths2.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/attico_mansarda1.jpg");
		imagePaths2.add("C:/Users/gianluca.grasso/Desktop/3ML/LuxuryListings/img/attico_mansarda2.jpg");


		List<Immagine> images1 = loadImagesForImmobile(imagePaths1);
		List<Immagine> images2 = loadImagesForImmobile(imagePaths2);


		for (Immagine x : images1)
		{
			x.setImmobile(immobile1);
			x.setActive(true);
			imgRepo.save(x);
		}

		for (Immagine x : images2)
		{
			x.setImmobile(immobile2);
			x.setActive(true);
			imgRepo.save(x);
		}



		immobile1.setAnnuncio(ann1);
		immobile1.setImmagini(images1);

		immobile2.setAnnuncio(ann2);
		immobile2.setImmagini(images2);

		immRepo.save(immobile1);
		immRepo.save(immobile2);


		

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
	private List<Immagine> loadImagesForImmobile(Set<String> imagePaths) {
		List<Immagine> images = new ArrayList<>();

		for (String imagePath : imagePaths) {
			byte[] imageBytes = loadOneImage(imagePath);

			Immagine tmp = new Immagine();
			tmp.setPicByte(imageBytes);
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


