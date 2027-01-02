VAR player_name = "Alex"
VAR caught_street_swap = true
VAR caught_gleiswechsel = true

-> rathaus_desk4

=== rathaus_desk4 ===
# scene: buergeramt_schalter
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: buergeramt_ep15_called
# vocab: das_buergeramt, das_rathaus, die_wartemarke, der_schalter
# english: Day 29, Monday, 9:00 AM. Bright sunlight fills the timber-and-glass hall of Freiburg's Rathaus im Stühlinger. A crisp chime sounds above the monitors: Ticket A-042 — please proceed to Desk 4!
Tag 29, Montag, 09:00 Uhr. Helles Morgenlicht füllt die moderne Holzhalle vom Rathaus im Stühlinger. Ein klarer Gong ertönt über den Bildschirmen: Wartemarke A-042 — bitte zu Schalter 4!

# speaker: thought
# register: thought
Here we go — the Season 1 Boss Fight! Twenty-nine days ago I stepped off the ICE at Gleis 3 freezing over a single tram ticket. Today I walk up to Desk 4 holding my passport, my stamped Wohnungsgeberbestätigung, and my completed Anmeldeformular!

# speaker: frau_vogel
# mood: stern
# register: Sie
# xray: v2=bin;v1=Nehmen
# vocab: der_schalter, die_anmeldung, die_unterlagen, platz
# english: Good morning! I am Dr. Ingrid Vogel. Please take a seat. What brings you to Desk 4 today — and do you have all required documents with you?
Guten Morgen! Ich bin Doktor Ingrid Vogel. Nehmen Sie bitte Platz. Was führt Sie heute an Schalter 4 — und haben Sie alle Unterlagen dabei?

# speaker: narrator
# register: narrator
# type: ep15_type_anmeldung
# vocab: anmelden, der_reisepass, das_anmeldeformular, die_wohnungsgeberbestaetigung
# english: Final Boss Opening: tell Frau Dr. Vogel yourself in formal German that you want to register in Freiburg and present your documents!
Finale-Prüfung: Sag Frau Dr. Vogel selbst auf Deutsch, dass du dich heute in Freiburg anmelden möchtest!

# speaker: frau_vogel
# mood: friendly
# register: Sie
# xray: v2=liegen;v1=Schauen;v1=Stimmt
# vocab: die_meldebestaetigung, die_anschrift, die_hausnummer, pruefen
# english: Very clear German — and every paper is right in front of me! One final check before I press the official seal: please look closely at my printout of your Meldebestätigung. Is every single detail correct?
Sehr klares Deutsch — und alle Papiere liegen sauber vor mir! Eine letzte Prüfung vor dem offiziellen Stempel: Schauen Sie bitte genau auf diesen Ausdruck Ihrer Meldebestätigung. Stimmt jedes Detail?

# speaker: thought
# register: thought
WAIT A MINUTE! Read that printout like a hawk — name, birthdate, move-in date, AND look closely at the street number (`Sundgauallee …`)!

# speaker: narrator
# register: narrator
# prop: meldebestaetigung_check
# vocab: die_meldebestaetigung, die_hausnummer, der_zahlendreher, der_stempel
# english: You inspect the official Stadt Freiburg Meldebestätigung preview on Desk 4.
Du prüfst den Ausdruck der Amtlichen Meldebestätigung an Schalter 4.

{ not caught_street_swap:
    # speaker: frau_vogel
    # mood: stern
    # register: Sie
    # kultur: -5 :: Zahlendreher „Sundgauallee 63“ statt „36“ fast übersehen
    # upgrade: always_verify_meldebestaetigung
    # xray: v2=habe;end=getippt;v2=geht
    # vocab: der_zahlendreher, die_hausnummer, die_steuer_id
    # english: Wait a moment! Look closely at my screen — I accidentally typed Sundgauallee 63 instead of 36! Good thing I double-checked, otherwise your Tax ID would go to the wrong house! Correct it politely for me once in clean German!
    Moment! Schauen Sie genau auf meinen Bildschirm — ich habe versehentlich Sundgauallee 63 statt 36 getippt! Zum Glück prüfe ich doppelt, sonst geht Ihre Steuer-ID an das falsche Haus! Sagen Sie mir Ihre Adresse noch einmal sauber auf Deutsch!
}
{ caught_street_swap:
    # speaker: frau_vogel
    # mood: warm
    # register: Sie
    # kultur: +8 :: Zahlendreher „63 vs. 36“ am Bürgeramt sofort entdeckt!
    # xray: v2=habe;end=verdreht;v2=stemple
    # vocab: der_zahlendreher, die_hausnummer, die_steuer_id
    # english: Bravo — eagle eyes! I swapped 36 into 63 on my keyboard! Say the correction once clearly for the record, and I will print and stamp your final certificate right away!
    Bravo — Adleraugen! Ich habe auf meiner Tastatur versehentlich 36 zu 63 verdreht! Sagen Sie die Korrektur einmal klar für das Protokoll, und ich stemple sofort Ihr echtes Dokument!
}

# speaker: narrator
# register: narrator
# satzbau: ep15_boss_korrektur
# vocab: die_hausnummer, eingezogen, der_oktober
# english: State your exact street number and move-in date cleanly in German!
Nenne deine genaue Hausnummer und dein Einzugsdatum sauber auf Deutsch!

# speaker: frau_vogel
# mood: warm
# register: Sie
# xray: v2=ist;v2=kommt
# vocab: die_meldebestaetigung, der_stempel, die_steuer_id, der_buerger
# english: KLACK! There is the official City of Freiburg stamp on your Amtliche Meldebestätigung! Keep this paper safe — your German Tax ID will arrive automatically by post in about two weeks. Welcome officially to Freiburg!
Klack! Hier ist der offizielle Stempel der Stadt Freiburg auf Ihrer Amtlichen Meldebestätigung! Heben Sie dieses Blatt gut auf — Ihre deutsche Steuer-ID kommt in zwei Wochen automatisch per Post. Herzlich willkommen offiziell in Freiburg!

-> hbf_gleiswechsel

=== hbf_gleiswechsel ===
# scene: hbf_platform
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: der_hauptbahnhof, der_gleiswechsel, die_durchsage, das_gleis
# english: 10:15 AM. Full circle! Twenty-eight days after arriving terrified at Freiburg Hauptbahnhof, you stride onto the sunny platform waving your stamped Meldebestätigung toward Mina, Jonas, and Lukas — when suddenly the DB loudspeaker crackles!
10:15 Uhr. Ein voller Kreis! Achtundzwanzig Tage nach deiner nervösen Ankunft gehst du stolz über den Freiburger Hauptbahnhof zu Mina, Jonas und Lukas — da knackt plötzlich der Lautsprecher der Deutschen Bahn!

# speaker: pa
# register: pa
# xray: v2=fährt;v2=wiederhole
# vocab: der_gleiswechsel, das_gleis, sondern, wiederholen
# english: Attention, platform change! The S-Bahn S1 to Titisee-Neustadt via Himmelreich departs today NOT from Platform 7, but from Platform 5! I repeat: today from Platform 5!
Achtung, Gleiswechsel! Die S-Bahn S1 nach Titisee-Neustadt über Himmelreich fährt heute nicht von Gleis sieben, sondern von Gleis fünf! Ich wiederhole: heute von Gleis fünf!

# speaker: jonas
# mood: confused
# register: du
# xray: v1=Hast;v2=war
# vocab: der_gleiswechsel, die_durchsage, das_gleis
# english: Wait — did you catch that announcement?! That was way too fast — which platform does our Black Forest train leave from now?!
Warte — hast du diese Durchsage verstanden?! Das war viel zu schnell — von welchem Gleis fährt unsere S-Bahn in den Schwarzwald jetzt ab?!

# speaker: thought
# register: thought
Haha — on Day 1 I panicked at a DB loudspeaker! Today I'm the one saving Jonas! Let's check the pure-German DB departure board with the flashing `Gleiswechsel` banner and lead our friends to the exact right platform!

# speaker: narrator
# register: narrator
# prop: db_gleiswechsel_tafel
# vocab: der_gleiswechsel, die_abfahrt, das_gleis, der_schwarzwald
# english: You decode the live German DB departure board and pick the right platform for the S1 to Titisee!
Du liest die echte deutsche Abfahrtstafel und führst deine Freunde zum richtigen Gleis!

{ not caught_gleiswechsel:
    # speaker: mina
    # mood: amused
    # register: du
    # kultur: -4 :: Gleiswechsel-Durchsage überhört — fast am falschen Gleis 7 gewartet!
    # upgrade: listen_for_db_gleiswechsel
    # xray: v1=Stopp;v2=fährt
    # vocab: der_gleiswechsel, das_gleis, laufen
    # english: Wait — look at the yellow banner! Gleis 7 goes to Basel! Today the S1 to Titisee leaves from Gleis 5 — run, we still make it!
    Stopp — schau auf das gelbe Band! Gleis sieben fährt nach Basel! Heute fährt die S1 nach Titisee von Gleis fünf — lauf, wir schaffen sie noch!
}
{ caught_gleiswechsel:
    # speaker: mina
    # mood: warm
    # register: du
    # kultur: +8 :: Live DB-Gleiswechsel (Gleis 5!) souverän entschlüsselt!
    # xray: v2=warst;v2=entschlüsselst
    # vocab: der_gleiswechsel, souveraen, der_schwarzwald
    # english: Look at you!! On Day 1 you got lost on this exact station — and today you decoded a live DB Gleiswechsel faster than Jonas! All aboard for the Black Forest!
    Schau dich an!! An Tag eins warst du genau hier total nervös — und heute entschlüsselst du einen echten Gleiswechsel schneller als Jonas! Einsteigen Richtung Schwarzwald!
}

-> schwarzwald_finale

=== schwarzwald_finale ===
# scene: schwarzwald_train
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: die_hoellentalbahn, der_schwarzwald, die_tanne, das_tal
# english: 10:42 AM. The red Höllentalbahn climbs steadily out of Freiburg into towering emerald pines, fiery golden autumn cliffs, and sun-drenched Black Forest valleys. Warm sunshine fills your window seats.
10:42 Uhr. Die rote Höllentalbahn klettert aus Freiburg hinaus in hohe grüne Tannen, goldene Herbstfelsen und sonnige Täler im Schwarzwald. Warmes Licht fällt durch die großen Zugfenster.

# speaker: lukas
# mood: warm
# register: du
# xray: v1=Schau;v2=fühlt
# vocab: der_monat, die_meldebestaetigung, stolz, der_schwarzwald
# english: Look out that window — and look at everything you pulled off in thirty days: tram, dorm, bakery, REWE, doctor, bank account, SIM card, bike, friends, and your stamped Anmeldung! How does your first month in Germany feel?
Schau mal aus dem Fenster — und denk an alles in dreißig Tagen: Straßenbahn, Wohnheim, Bäckerei, REWE, Arzt, Konto, SIM-Karte, Fahrrad, Freunde und deine gestempelte Anmeldung! Wie fühlt sich dein erster Monat in Deutschland an?

# speaker: narrator
# register: narrator
# satzbau: ep15_finale_perfekt
# vocab: der_monat, lernen, der_freund, schaffen
# english: Season 1 Finale Sentence: sum up your first month in Germany in proud Perfekt!
Dein großer Abschluss-Satz für Staffel 1: Fass deinen ersten Monat in Deutschland stolz im Perfekt zusammen!

# speaker: mina
# mood: warm
# register: du
# phone_ping: season2_leipzig_teaser
# xray: v2=sind;v2=ist;end=angekommen
# freeze_hint_1: Your friends raise their coffee cups as the train curves across a dramatic Black Forest stone viaduct — and a Season 2 teaser for Leipzig just pinged on your phone!
# freeze_hint_2: Celebrate finishing Month 1 in Freiburg and toast to everything still ahead in Germany!
# freeze_hint_3: „Danke für diesen unvergesslichen ersten Monat in Freiburg — und ich bin bereit für das nächste Abenteuer in Deutschland!“
# english: We are SO proud of you!! From „Langsamer, bitte?“ on Day 1 to officially registered Freiburg local on Day 29 — oh, and check your phone: an invitation to Leipzig for spring just popped up!
Wir sind SO stolz auf dich!! Von „Langsamer, bitte?“ an Tag eins bis zur echten Anmeldung an Tag neunundzwanzig — oh, und schau auf dein Handy: Eine Einladung nach Leipzig für den Frühling ist gerade angekommen!

+ [„Danke für diesen unvergesslichen ersten Monat in Freiburg — und ich bin bereit für das nächste Abenteuer in Deutschland!“]
    -> finale_emotional
+ [„Freiburg bleibt immer mein erstes deutsches Zuhause — auf den Schwarzwald und bald auf Leipzig!“]
    -> finale_leipzig

=== finale_emotional ===
# speaker: jonas
# mood: warm
# register: du
# kultur: +6 :: Staffel 1 (Goethe A1 · Freiburg) mit Herz gemeistert!
# xray: v2=ist
# vocab: unvergesslich, das_abenteuer, zuhause
# english: Cheers to an unforgettable first month — Freiburg is officially your home now!
Auf einen unvergesslichen ersten Monat — Freiburg ist jetzt offiziell dein Zuhause!

-> season1_complete

=== finale_leipzig ===
# speaker: lukas
# mood: warm
# register: du
# kultur: +6 :: Bereit für Staffel 2 (Goethe A2 · Leipzig)!
# xray: v2=feiern;v2=wartet
# vocab: das_abenteuer, der_schwarzwald, leipzig
# english: First we celebrate today in the Black Forest — and soon Leipzig awaits for Season 2!
Erst feiern wir heute im Schwarzwald — und bald wartet Leipzig in Staffel zwei!

-> season1_complete

=== season1_complete ===
# speaker: thought
# register: thought
# episode_complete: true
Day 1 to Day 29. From freezing at a Freiburg tram machine with 8% battery to holding my stamped Amtliche Meldebestätigung, catching a live DB Gleiswechsel, and riding the Höllentalbahn into the Black Forest with real friends. Season 1 (Goethe A1 · Freiburg) — COMPLETE!
-> END
