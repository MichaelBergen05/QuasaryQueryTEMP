import { GoogleGenAI } from "@google/genai";
import { config } from '../config/apiConfig.js';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: config.gemini.apiKey });

export class GeminiService {
  static async processQuery(userQuery) {
    try {
      console.log('Sending request to Gemini API...');
      
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: `You are an astronomy expert. The user asks: "${userQuery}"
        
Provide information about stars in this exact JSON format only, no other text, no markdown, no backticks:
only provide the 1 object that best fits this discription.
{
  "objects": [
    {
      "name": "Object Name",
      "type": "planet|star|galaxy|nebula|etc",
      "coordinates": "RA DEC or common name", 
      "description": "Brief scientific description",
        "mass": "mass in kg or solar masses",
        "radius": "radius in km or solar radii", 
        "distance": "distance from Earth in km / light years",
        "temperature": "surface temperature if applicable",
        "age": "age of the object",
      "facts": ["fact1", "fact2", "fact3"],
      "celestiaCommand": "object-name"
    }
  ],
  "story": "A 3 sentence documentary like explanation of the object"
}

here is a list of the names of the stars and galaxies and solar system planets / moons you can use
Use the names EXACTLY. For example if the moon is the awnser to the query you MUST return Sol/Earth/Moon

Sol/Earth/Moon

Sol/Mercury
SolVenus
Sol/Earth
Sol/Mars
Sol/Jupiter
Sol/Neptune
Sol/Saturn
Sol/Uranus
Sol/Pluto

Milky Way
LMC
SMC
Pleiades
Hyades
Praesepe
Beehive Cluster
Maffei 1
Maffei 2
Leo A
Sextans B
Leo I
Sextans A
Circinus
Andromeda Galaxy
Triangulum Galaxy
Holmberg VI
Fath 703
47 Tuc
Eridanus
Pyxis
Tonantzintla 2

Sol
Solar System Barycenter
Sun
Alpheratz
Sirrah
Caph
Algenib
Citadelle
Schemali
Ankaa
Felixvarela
Fulu
Schedar
Shedir
Diphda
Deneb Kaitos
Cocibolca
Achird
Van Maanen 2
Castula
Navi
Nenque
Wurren
Mirach
Emiw
Revati
Adhil
Bélénos
Ruchbah
Alpherg
Titawin
Achernar
Nembus
Torcular
Torcularis Septentrionalis
Baten Kaitos
Mothallah
Caput Trianguli
Mesarthim
Segin
Sheratan
Alrescha
Al Rescha
Almach
Almaak
Alamak
Hamal
Mira
Polaris
Buna
Kaffaljidhma
Koeia
Lilii Borea
Nushagak
Bharani
Miram
Angetenar
Azha
Acamar
Ayeyarwady
Menkar
Menkab
Algol
Misam
Botein
Dalim
Zibal
Intan
Mirfak
Mirphak
Marfak
Ran
Tupi
Rana
Atik
Celaeno
Electra
Taygeta
Maia
Asterope
Merope
Alcyone
Pleione
Zaurak
Menkib
Beid
Keid
Prima Hyadum
Secunda Hyadum
Beemim
Ain
Chamukuy
Hoggar
Theemin
Aldebaran
Sceptrum
Tabit
Mouhoun
Hassaleh
Hind's Crimson Star
Almaaz
Saclateni
Sadatoni
Haedus
Cursa
Mago
Kapteyn's Star
Rigel
Capella
Bellatrix
Elnath
Alnath
Nihal
Thabit
Mintaka
Arneb
Meissa
Heka
Hatysa
Alnilam
Bubup
Tianguan
Phact
Alnitak
Saiph
Wazn
Betelgeuse
Prijipati
Menkalinan
Mahasim
Elkurud
Amadioha
Propus
Red Rectangle
Furud
Mirzam
Murzim
Tejat
Canopus
Suhel
Lucilinburhuc
Lusitânia
Plaskett's Star
Alhena
Almeisan
Nosaxa
Mebsuta
Sirius
Alzirr
Nervia
Adhara
Adara
Citalá
Unurgunite
Muliphein
Mekbuda
Wezen
Bernes 135
Wasat
Aludra
Gomeisa
Luyten's Star
Castor
Jishui
Procyon
Elgomaisa
Ceibo
Pollux
Tapecue
Azmidi
Asmidiske
Naos
Tureis
Regor
Tegmine
Tarf
Al Tarf
Násti
Piautos
Avior
Alsciaukat
Muscida
Minchir
Gakyid
Meleph
Asellus Borealis
Asellus Australis
Alsephina
Ashlesha
Copernicus
Stribor
Acubens
Talitha
Dnoces
Alkaphrah
Talitha Australis
Suhail
Nahn
Miaplacidus
Aspidiske
Markeb
Alphard
Cor Hydrae
Intercrus
Alterf
Illyrian
Kalausi
Ukdah
Subra
Ras Elased Australis
Natasha
Zhang
Rasalas
Ras Elased Borealis
Felis
Bibhā
Regulus
Kabeleced
Cor Leonis
Adhafera
Aldhafera
Tania Borealis
Algieba
Tania Australis
Macondo
Praecipua
Chalawan
Alkes
Merak
Lalande 21185
Dubhe
Dubb
Dingolay
Zosma
Duhr
Chertan
Coxa
Chort
Innes' Star
Hunahpú
Alula Australis
Alula Borealis
Tsze Tseang
Shama
Giausar
Formosa
Sagarmatha
Przybylski's Star
Uklun
Flegetonte
Taiyangshou
Denebola
Zavijava
Alaraph
Aniara
Groombridge 1830
Phecda
Phad
Tonatiuh
Alchiba
Imai
Megrez
Gienah
Zaniah
Ginan
Tupã
Acrux
Algorab
Gacrux
Funi
Chara
Kraz
Muhlifain
Porrima
La Superba
Tianyi
Mimosa
Alioth
Taiyi
Minelauva
Auva
Cor Caroli
Vindemiatrix
Almuredin
Diadem
Mizar
Spica
Azimech
Alcor
Dofida
Liesma
Heze
Alkaid
Benetnasch
Muphrid
Hadar
Agena
Thuban
Menkent
Kang
Arcturus
Syrma
Xuange
Elgafar
Proxima
Seginus
Ceginus
Toliman
Rigil Kentaurus
Izar
Mirak
Pulcherrima
Mönch
Merga
Kochab
Kocab
Zubenelgenubi
Arcalís
Baekdu
Zuben Elakribi
Nekkar
Brachium
Zubeneschamali
Pherkad Minor
Nikawiy
Pherkad
Alkalurops
Edasich
Nusakan
Alphecca
Gemma
Zubenelhakrabi
Zuben Elakrab
Karaka
Unukalhai
Chow
Gudja
Iklil
Fang
Dschubba
Acrab
Graffias
Akrab
Marsic
Jabbah
Sharjah
Yed Prior
Yed Posterior
Hunor
Alniyat
Al Niyat
Athebyne
Cujam
Timir
Antares
Kornephoros
Ogma
Marfik
Rosalíadecastro
Paikauhale
Atria
Larawag
Xamidimura
Pipirima
Mahsati
Rapeto
Alrakis
Arrakis
Aldhibah
Sabik
Rasalgethi
Ras Algethi
Sarin
Guniibuu
Inquill
Rastaban
Maasym
Lesath
Lesuth
Kuma
Yildun
Shaula
Rasalhague
Ras Alhague
Sargas
Dziban
Girtab
Cebalrai
Alruba
Cervantes
Fuyue
Grumium
Eltanin
Etamin
Barnard's Star
Pincoya
Alnasl
Polis
Kaus Media
Alasia
Kaus Australis
Al Athfar
Fafnir
Kaus Borealis
Vega
Xihe
Sheliak
Ainalrami
Nunki
Kaveh
Alya
Sulafat
Ascella
Okab
Deneb el Okab
Meridiana
Albaldah
Altais
Al Tais
Nodus Secundus
Aladfar
Gumala
Belel
Arkab Prior
Arkab
Sika
Arkab Posterior
Rukbat
Anser
Albireo
Uruk
Alsafi
Campbell's Star
Sham
Fawaris
Tarazed
Tyl
Altair
Atair
Libertas
Alshain
Terebellum
Phoenicia
Chechia
Algedi
Alshat
Dabih
Sadr
Peacock
Aldulfin
Rotanev
Sualocin
Deneb
Aljanah
Albali
Musica
Polaris Australis
Solaris
Kitalpha
Lacaille 8760
Alderamin
Alfirk
Sadalsuud
Bunda
Sāmaya
Nashira
Azelfafage
Bosona
Herschel's Garnet Star
Erakis
Enif
Deneb Algedi
Aldhanab
Al Dhanab
Itonda
Kurhah
Sadalmelik
Alnair
Al Nair
Biham
Ancha
Sadachbia
Seat
Lionrock
Kruger 60
Situla
Homam
Tiaki
Matar
Babcock's Star
Sadalbari
Hydor
Skat
Helvetios
Fomalhaut
Scheat
Fumalsamakah
Fum al Samakah
Markab
Marchab
Ebla
Bradley 3077
Salm
Alkarab
Veritate
Poerava
Errai
Axólotl
`



      });

      console.log('Gemini response received');
      
      if (!response.candidates || !response.candidates[0]) {
        throw new Error('No response from Gemini API');
      }

      const responseText = response.candidates[0].content.parts[0].text;
      console.log('Raw response:', responseText);
      
      // Clean the response - remove markdown backticks and "json" prefix
      const cleanedText = responseText
        .replace(/```json\s*/g, '')  // Remove ```json
        .replace(/```\s*/g, '')      // Remove any remaining ```
        .trim();
      
      console.log('Cleaned response:', cleanedText);
      
      try {
        return JSON.parse(cleanedText);
      } catch (parseError) {
        console.error('JSON parse error:', parseError.message);
        // Try to extract JSON from the text
        const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('Could not parse JSON from response');
        }
      }
      
    } catch (error) {
      console.error('Gemini API Error:', error.message);
      return this.getFallbackData(userQuery);
    }
  }

  static getFallbackData(userQuery) {
    return {
      objects: [
        {
          name: "Earth",
          type: "planet",
          coordinates: "Our home planet",
          description: "The third planet from the Sun and the only known astronomical object to harbor life.",
          facts: [
            "Only known planet with liquid water on its surface",
            "Supports a vast array of life",
            "Has a dynamic atmosphere with weather patterns"
          ],
          celestiaCommand: "Earth"
        },
        {
          name: "Saturn",
          type: "planet", 
          coordinates: "Sixth planet from Sun",
          description: "The ringed gas giant known for its spectacular ring system.",
          facts: [
            "Has the most extensive ring system in our solar system",
            "Would float in water due to low density",
            "Has at least 146 moons including Titan"
          ],
          celestiaCommand: "Saturn"
        }
      ],
      story: `Based on your query "${userQuery}", let's explore some amazing planets! Earth, our beautiful home world with its life-sustaining environment, and Saturn with its magnificent rings that have captivated astronomers for centuries. Each planet in our solar system tells a unique story of cosmic formation and evolution.`
    };
  }
}
