VAR player_name = "Alex"
VAR duzed_hoffmann = false
VAR rel_hoffmann = 50
VAR caught_room_typo = true
VAR filled_form_cleanly = true

-> hoffmann_office_visit

=== hoffmann_office_visit ===
# scene: hoffmann_office
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: mina_ep14_dinner
# vocab: die_wohnungsgeberbestaetigung, das_formular, die_unterschrift, der_ordner
# english: Day 25, Thursday, 5:00 PM. Warm autumn light streams into Herr Hoffmann's spotless Hausmeisterbüro. Rows of labeled ring binders and a glass cabinet of brass dorm keys gleam behind his oak desk.
Tag 25, Donnerstag, 17:00 Uhr. Warmes Herbstlicht fällt in das ordentliche Hausmeisterbüro von Herr Hoffmann. Hinter seinem Schreibtisch stehen bunte Aktenordner und der große Schlüsselkasten.

{ duzed_hoffmann:
    # speaker: herr_hoffmann
    # mood: stern
    # register: Sie
    # xray: v2=sind;v2=bleiben
    # vocab: puenktlich, formell, die_wohnungsgeberbestaetigung
    # english: Good afternoon! At least you are on time today — I still remember your casual „du“ on Day 1! So: please ask me politely in proper „Sie“ what document you need today.
    Guten Tag! Immerhin sind Sie heute pünktlich — an Ihr lockeres „du“ an Tag eins erinnere ich mich noch genau! Also: Sagen Sie mir bitte höflich per „Sie“, welches Dokument Sie heute brauchen.
}
{ not duzed_hoffmann:
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # kultur: +5 :: Respektvolles „Sie“ aus Episode 2 zahlt sich aus!
    # xray: v2=liegt;v2=arbeiten
    # vocab: die_wohnungsgeberbestaetigung, der_ordner, puenktlich
    # english: Good afternoon! Always polite and punctual since Day 1 — I already printed your Wohnungsgeberbestätigung and placed it in a neat folder! Tell me briefly what you need it for!
    Guten Tag! Immer höflich und pünktlich seit Tag eins — Ihre Wohnungsgeberbestätigung liegt schon ordentlich im Ordner bereit! Sagen Sie mir kurz, wofür Sie das Dokument brauchen!
}

# speaker: narrator
# register: narrator
# type: ep14_type_hoffmann
# vocab: die_unterschrift, die_wohnungsgeberbestaetigung, die_anmeldung
# english: Ask Herr Hoffmann politely in formal „Sie“ for his signature on your Wohnungsgeberbestätigung!
Bitten Sie Herr Hoffmann höflich per „Sie“ um seine Unterschrift auf der Wohnungsgeberbestätigung!

# speaker: herr_hoffmann
# mood: friendly
# register: Sie
# xray: v1=Prüfen;v2=schauen
# vocab: das_einzugsdatum, die_anschrift, die_unterschrift, pruefen
# english: Very good! Here is the official Wohnungsgeberbestätigung under Section 19 of the Federal Registration Act. Please check every line carefully before I stamp it — the Bürgeramt looks closely!
Sehr gut! Hier ist die offizielle Wohnungsgeberbestätigung nach Paragraf neunzehn. Prüfen Sie bitte jede Zeile genau vor meinem Stempel — das Bürgeramt schaut sehr genau hin!

# speaker: thought
# register: thought
WAIT A SECOND — always double-check every single number on German bureaucratic forms! Let's read our pure-German `Wohnungsgeberbestätigung` line by line: name, move-in date (`01.10.`), address (`Sundgauallee 36`), AND our room number (`Zimmer 204`!)!

# speaker: narrator
# register: narrator
# prop: wohnungsgeber_bestaetigung
# vocab: das_einzugsdatum, die_anschrift, der_fehler, der_stempel
# english: You inspect every line of the official § 19 BMG Wohnungsgeberbestätigung before Herr Hoffmann stamps it.
Du prüfst jede Zeile der offiziellen Wohnungsgeberbestätigung vor dem Stempel.

{ not caught_room_typo:
    # speaker: herr_hoffmann
    # mood: stern
    # register: Sie
    # kultur: -5 :: Falsche Zimmernummer „205“ auf der Wohnungsgeberbestätigung übersehen!
    # flag: caught_room_typo=false
    # upgrade: check_wohnungsgeber_typo
    # xray: v1=Stopp;v2=steht
    # vocab: der_fehler, die_zimmernummer, korrigieren
    # english: Stop! Look closely — it says Room 205 instead of Room 204! At the Bürgeramt they would send you straight back home! Let me correct that right now and stamp the clean sheet!
    Stopp! Schauen Sie genau hin — da steht Zimmer 205 statt Zimmer 204! Im Bürgeramt schicken sie Sie damit direkt wieder nach Hause! Ich korrigiere das sofort und stemple das saubere Blatt!
}
{ caught_room_typo:
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # kultur: +7 :: Zahlendreher „Zi. 205“ auf dem Amt-Dokument sofort entdeckt!
    # rel: hoffmann +15
    # flag: caught_room_typo=true
    # xray: v2=haben;end=gefunden
    # vocab: der_fehler, korrigieren, der_stempel
    # english: Respect!! You caught the typo „Room 205“ immediately! I will fix it to Room 204, sign it, and put the official stamp on it — now you are ready for Desk 4 on Monday!
    Respekt!! Sie haben den Tippfehler „Zimmer 205“ sofort gefunden! Ich ändere es auf Zimmer 204, unterschreibe und setze den Stempel darunter — am Montag klappt Ihre Anmeldung perfekt!
}

-> wg_dinner_prep

=== wg_dinner_prep ===
# scene: stusie_dinner
# lighting: dusk_warm
# speaker: narrator
# register: narrator
# vocab: das_abendessen, die_pasta, die_lichterkette, das_anmeldeformular
# english: 7:15 PM. Golden fairy lights glow across the StuSie kitchen window. A steaming pot of pasta, fresh salad, and Apfelschorle cover the wooden table while Mina spreads out your blank Bürgeramt Anmeldeformular.
19:15 Uhr. Warme Lichterketten leuchten am Küchenfenster der StuSie. Auf dem Holztisch stehen dampfende Pasta, frischer Salat und Apfelschorle — und neben deinem Teller liegt das weiße Anmeldeformular für das Bürgeramt.

# speaker: mina
# mood: friendly
# register: du
# xray: v2=sitzt;v2=füllen
# vocab: das_anmeldeformular, der_familienstand, ledig, das_geburtsdatum
# english: Awesome that Herr Hoffmann stamped your Wohnungsgeberbestätigung! Before we eat, let us fill out the Anmeldeformular together — watch out for tricky German bureaucracy words like „Familienstand: ledig“ and „Staatsangehörigkeit“!
Stark, dass Herr Hoffmann deine Wohnungsgeberbestätigung gestempelt hat! Vor dem Essen füllen wir zusammen dein Anmeldeformular aus — achte auf typische Amtswörter wie „Familienstand: ledig“ und „Staatsangehörigkeit“!

# speaker: narrator
# register: narrator
# prop: anmeldeformular_prep
# vocab: der_familienstand, ledig, die_staatsangehoerigkeit, das_geburtsdatum
# english: You decode the real German Bürgeramt registration form fields with Mina.
Du füllst zusammen mit Mina die Felder im deutschen Anmeldeformular aus.

{ not filled_form_cleanly:
    # speaker: mina
    # mood: amused
    # register: du
    # kultur: -4 :: „Familienstand: ledig“ mit „verheiratet“ verwechselt
    # upgrade: decode_familienstand_ledig
    # xray: v2=bedeutet;v2=streichen
    # vocab: ledig, verheiratet, der_familienstand
    # english: Haha, wait — „verheiratet“ means married! „Ledig“ is German for single! Let us check the right box cleanly!
    Haha, halt — „verheiratet“ heißt verheiratet! „Ledig“ bedeutet unverheiratet! Wir kreuzen schnell das richtige Feld an!
}
{ filled_form_cleanly:
    # speaker: mina
    # mood: warm
    # register: du
    # kultur: +6 :: Echtes deutsches Anmeldeformular fehlerfrei ausgefüllt!
    # xray: v2=passt;v2=bist
    # vocab: das_anmeldeformular, ledig, perfekt
    # english: Every single box is spotless — Familienname, Geburtsdatum, Staatsangehörigkeit, ledig, and Einzugsdatum! Put it safely into your blue folder!
    Jedes einzelne Feld stimmt — Familienname, Geburtsdatum, Staatsangehörigkeit, ledig und Einzugsdatum! Ab damit in deine blaue Mappe!
}

# speaker: narrator
# register: narrator
# satzbau: ep14_perfekt_formular
# vocab: ausfuellen, das_formular, pruefen
# english: Confirm proudly in Perfekt that you filled out the form and checked your room number!
Bestätige stolz im Perfekt, dass du das Formular ausgefüllt und deine Zimmernummer geprüft hast!

# speaker: lukas
# mood: warm
# register: du
# xray: v2=ist;v2=kochen
# vocab: das_abendessen, anstossen, nervoes, die_anmeldung
# english: Blue folder zipped and ready — now let us eat!! Raise your glasses everyone! Are you nervous about Desk 4 on Monday morning?
Blaue Mappe zu und fertig — jetzt wird gegessen!! Hebt die Gläser, alle zusammen! Bist du ein bisschen nervös vor Schalter 4 am Montagmorgen?

# speaker: narrator
# register: narrator
# satzbau: ep14_connectors_dinner
# vocab: nervoes, aber, die_unterlagen
# english: Answer Lukas using Position-0 connector „aber“!
Antworte Lukas mit dem Position-0-Konnektor „aber“!

# speaker: jonas
# mood: warm
# register: du
# phone_ping: buergeramt_ep14_finale_ping
# xray: v2=schaffst;v2=fahren
# freeze_hint_1: Your friends are cheering you on before Monday's Season 1 Finale — and Jonas promises a Black Forest celebration train ride right after your Anmeldung!
# freeze_hint_2: Thank your friends warmly in „du“ and raise a toast to Freiburg and Monday's Anmeldung!
# freeze_hint_3: „Danke euch allen! Nach der Anmeldung am Montag fahren wir zusammen in den Schwarzwald — Prost auf Freiburg!“
# english: You are going to crush it on Monday — and look, your Bürgeramt reminder SMS just arrived! Right after you walk out with your Meldebestätigung stamp, we all meet at Freiburg Hbf and take the train into the Black Forest!
Du schaffst das am Montag locker — und schau, deine Termin-Erinnerung vom Bürgeramt kommt gerade rein! Direkt nach deiner Meldebestätigung treffen wir uns am Hauptbahnhof und fahren in den Schwarzwald!

+ [„Danke euch allen! Nach der Anmeldung am Montag fahren wir zusammen in den Schwarzwald — Prost auf Freiburg!“]
    -> dinner_toast_warm
+ [„Auf meinen ersten Monat in Freiburg — und auf Schalter 4 am Montag! Prost!“]
    -> dinner_toast_bold

=== dinner_toast_warm ===
# speaker: mina
# mood: warm
# register: du
# kultur: +5 :: Herzlicher WG-Toast vor dem Finale!
# xray: v2=klingt
# vocab: prost, der_schwarzwald, die_anmeldung
# english: Cheers to Freiburg and the Black Forest — see you at the Hbf right after Desk 4!
Prost auf Freiburg und den Schwarzwald — wir sehen uns am Montag direkt nach Schalter 4 am Hauptbahnhof!

-> ep14_end

=== dinner_toast_bold ===
# speaker: lukas
# mood: amused
# register: du
# kultur: +5 :: Selbstbewusst ins Season-1-Finale!
# xray: v2=ist
# vocab: prost, mutig, der_monat
# english: Haha, that is the spirit — Desk 4 does not stand a chance! Cheers!
Haha, genau so — Schalter 4 hat keine Chance! Prost!

-> ep14_end

=== ep14_end ===
# speaker: thought
# register: thought
# episode_complete: true
Herr Hoffmann's stamped Wohnungsgeberbestätigung secured (with that sneaky Room 205 typo fixed!), Anmeldeformular filled out cleanly, cozy WG dinner with Mina, Jonas & Lukas — and my Bürgeramt reminder SMS for Desk 4 just pinged! One last episode left: Monday, Tag 29 — Die Anmeldung! Episode 14: done!
-> END
