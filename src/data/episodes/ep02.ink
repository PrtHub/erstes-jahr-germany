VAR player_name = "Alex"
VAR fined_on_tram = false
VAR duzed_hoffmann = false
VAR passed_ruhezeit = false
VAR noted_lamp_defect = false
VAR bought_tokens = false

-> corridor_arrival

=== corridor_arrival ===
# scene: stusie_corridor
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: jonas_ep2_hint
# vocab: der_flur, der_stock, das_buero
# english: 10:25 AM. You wheel your suitcases down the bright 2nd-floor corridor of StuSie toward the Hausmeister office.
10:25 Uhr. Du rollst deine Koffer über den hellen Flur im 2. Stock bis zur Tür mit dem Schild „Hausmeisterbüro“.

# speaker: thought
# register: thought
Okay — Episode 2, same morning. My dorm key is right behind that door. Jonas just texted a warning on DeutschPhone — open Phone if you want his tip before knocking. And remember: Hausmeister Herr Hoffmann is STRICTLY formal „Sie“!

# speaker: narrator
# register: narrator
# vocab: klopfen, die_tuer
# english: You knock twice. Immediately the door swings open and a grey-haired man holding a brass key ring and clipboard looks you up and down.
Du klopfst zweimal. Sofort öffnet sich die Tür — ein Mann mit silbergrauem Haar, Schlüsselbund und Klemmbrett schaut dich prüfend an.

# speaker: herr_hoffmann
# mood: stern
# register: Sie
# xray: v1=Haben;acc=den Mietvertrag
# vocab: der_hausmeister, der_mietvertrag, die_kaution, dabei
# english: Morning! New for Room 204? Do you have your rental contract and deposit confirmation with you?
Morgen! Neu für Zimmer 204? Haben Sie den Mietvertrag und die Kautionsbestätigung dabei?

# speaker: thought
# register: thought
Whoa — „Mietvertrag“? „Kautionsbestätigung“?! He didn't even pause for breath! Remember: tap those underlined German compound words to split them into pieces, or use our Day-1 survival escape!

# speaker: herr_hoffmann
# mood: stern
# register: Sie
# freeze_hint_1: NEVER use casual „du“ with Herr Hoffmann! Always formal „Sie“.
# freeze_hint_2: Ask him politely to slow down, or answer with formal „Guten Tag, Herr Hoffmann!“
# freeze_hint_3: „Guten Tag, Herr Hoffmann! Äh… langsamer, bitte? Ich bin heute erst angekommen.“
# english: Well? Do you have the papers?
Na? Haben Sie die Papiere?

+ [„Guten Tag, Herr Hoffmann! Äh… langsamer, bitte? Ich bin heute erst angekommen.“]
    -> hoffmann_slowdown
+ [„Guten Tag, Herr Hoffmann! Ja, hier ist mein Mietvertrag.“]
    -> hoffmann_polite
+ [„Hallo! Ich bin {player_name}. Hast du meinen Zimmerschlüssel?“]
    -> hoffmann_per_du

=== hoffmann_slowdown ===
# speaker: herr_hoffmann
# mood: neutral
# register: Sie
# kultur: +6 :: Respektvolles „Sie“ & ehrliches Nachfragen
# flag: duzed_hoffmann=false
# rel: hoffmann +8
# xray: v2=spreche;v1=Haben
# vocab: ankommen, langsamer, der_mietvertrag, der_ausweis
# english: Ah, arrived just today! Alright, I will speak more slowly: Do you have your contract and your passport?
Ach so, heute erst angekommen! Gut, ich spreche langsamer: Haben Sie Ihren Mietvertrag und Ihren Ausweis?

# speaker: thought
# register: thought
He actually softened a millimeter! Asking „langsamer, bitte?“ with polite „Sie“ works even on a strict German Hausmeister.

+ [„Ja, hier bitte! Das ist mein Mietvertrag und mein Reisepass.“]
    -> hoffmann_spelling

=== hoffmann_polite ===
# speaker: herr_hoffmann
# mood: neutral
# register: Sie
# kultur: +6 :: Korrektes „Sie“ beim Hausmeister
# flag: duzed_hoffmann=false
# rel: hoffmann +10
# vocab: ordentlich, der_mietvertrag
# english: Very good — properly prepared! Let me check your name on the list.
Sehr gut — ordentlich vorbereitet! Dann prüfe ich kurz Ihren Namen auf der Liste.

-> hoffmann_spelling

=== hoffmann_per_du ===
~ duzed_hoffmann = true
# speaker: herr_hoffmann
# mood: stern
# register: Sie
# kultur: -6 :: „du“ beim Hausmeister („Nicht per Du!“)
# flag: duzed_hoffmann=true
# rel: hoffmann -15
# upgrade: per_du_hoffmann
# xray: v2=sind
# vocab: per, der_herr
# english: One moment, please — we are NOT on informal 'du' terms here! I am Herr Hoffmann. In this building we use formal 'Sie'.
Moment mal — wir sind hier nicht per Du! Ich bin Herr Hoffmann. In diesem Haus sagen wir „Sie“.

# speaker: thought
# register: thought
YIKES — Jonas literally warned me 3 minutes ago!! The whole hallway temperature just dropped 10 degrees. Apologize fast in formal „Sie“!

+ [„Entschuldigung, Herr Hoffmann! Ich bin neu in Deutschland. Hier ist mein Mietvertrag, bitte.“]
    # speaker: herr_hoffmann
    # mood: neutral
    # register: Sie
    # kultur: +2 :: Höfliche Entschuldigung
    # english: Alright, accepted — you are new here. Let us look at your contract.
    Na gut, akzeptiert — Sie sind ja neu hier. Schauen wir uns Ihren Vertrag an.
    -> hoffmann_spelling

=== hoffmann_spelling ===
# speaker: narrator
# register: narrator
# type: ep02_type_key
# english: Type a polite formal German sentence to ask Herr Hoffmann for your key!
Schreib selbst einen höflichen Satz an Herr Hoffmann!

# speaker: herr_hoffmann
# mood: neutral
# register: Sie
# xray: v2=kommen;v2=studieren
# vocab: buchstabieren, der_vorname, woher, kommen
# english: Everything is here. One quick check for the mailbox tag: your name is {player_name} — where do you come from, and what do you study?
Alles da. Kurz für das Schild am Briefkasten: Sie heißen {player_name} — woher kommen Sie und was studieren Sie in Freiburg?

# speaker: thought
# register: thought
Awesome — real Goethe A1 Präsens basics! Notice the verb endings: with „Sie“ it's „kommen Sie / studieren Sie“, and with „ich“ it's „ich komme / ich studiere“.

# speaker: herr_hoffmann
# mood: neutral
# register: Sie
# xray: v2=heißen;v2=studieren
# freeze_hint_1: Answer with „ich komme aus…“ and „ich studiere…“ (verb in Position 2!).
# freeze_hint_2: „Ich heiße {player_name} und ich studiere in Freiburg.“
# freeze_hint_3: „Ich heiße {player_name}, ich komme aus dem Ausland und ich studiere Informatik in Freiburg.“
# english: Well then — what is your name, and what do you study here in Freiburg?
Also — wie heißen Sie genau, und was studieren Sie hier in Freiburg?

+ [„Ich heiße {player_name} und ich studiere hier in Freiburg. Ich lerne jetzt Deutsch!“]
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # kultur: +5 :: Klare Vorstellung auf Deutsch
    # vocab: der_briefkasten, die_sprache
    # english: Very good! Practicing German right from Day 1 — I like that.
    Sehr gut! Gleich ab dem ersten Tag Deutsch sprechen — das gefällt mir.
    -> read_hausordnung
+ [„Mein Name ist {player_name}. Ich studiere an der Universität Freiburg.“]
    # speaker: herr_hoffmann
    # mood: neutral
    # register: Sie
    # kultur: +4 :: Höfliche Vorstellung
    # english: Noted. Everything is entered for your mailbox.
    Notiert. Alles ist für Ihren Briefkasten eingetragen.
    -> read_hausordnung

=== read_hausordnung ===
# speaker: herr_hoffmann
# mood: stern
# register: Sie
# xray: v1=Lesen;acc=die Hausordnung
# vocab: die_hausordnung, lesen, wichtig
# english: First the rules, then the key! Read the Hausordnung on the hallway board first! Every resident here must know the rules.
Erst die Regeln, dann der Schlüssel! Lesen Sie zuerst die Hausordnung am Brett! Jeder Bewohner hier muss die Regeln kennen.

# speaker: thought
# register: thought
Here comes the legendary German „Hausordnung“! Pure German on the bulletin board — tap the words to decode „Ruhezeit“, „Stoßlüften“, „Waschküche“, and „Mülltrennung“. Herr Hoffmann is 100% going to quiz me on this!

# speaker: narrator
# register: narrator
# prop: stusie_hausordnung
# vocab: die_ruhezeit, das_stosslueften, die_waschkueche, die_muelltrennung
# english: You study the laminated Hausordnung posted right beside Herr Hoffmann's door.
Du liest die laminierte Hausordnung neben der Bürotür.

# speaker: herr_hoffmann
# mood: neutral
# register: Sie
# xray: v2=gilt;nom=die Ruhezeit
# vocab: ab, wann, gelten, die_ruhezeit, der_sonntag
# freeze_hint_1: Check what you just decoded on the Hausordnung!
# freeze_hint_2: In Germany, quiet hours start at 10 PM (22:00) and apply all Sunday!
# freeze_hint_3: Choose „Ab 22 Uhr bis 7 Uhr — und ganztägig am Sonntag!“
# english: Alright — quick test! Starting at what time does quiet hours (Ruhezeit) apply here?
Also gut — kurzer Test! Ab wann gilt hier im Wohnheim die Ruhezeit?

+ [„Ab 22 Uhr bis 7 Uhr — und ganztägig am Sonntag!“]
    ~ passed_ruhezeit = true
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # kultur: +8 :: Hausordnung perfekt verstanden
    # vocab: aufmerksam, perfekt, leise
    # english: Exact! And on Sundays no loud music and no vacuuming. Very attentive!
    Genau richtig! Und am Sonntag keine laute Musik und kein Staubsaugen. Sehr aufmerksam!
    -> ask_waschkueche
+ [„Ab 0 Uhr — also ab Mitternacht, oder?“]
    ~ passed_ruhezeit = false
    # speaker: herr_hoffmann
    # mood: stern
    # register: Sie
    # kultur: -4 :: Ruhezeit falsch geraten
    # upgrade: missed_ruhezeit
    # vocab: leider, die_ruhezeit, leise
    # english: No, no! Not midnight! Quiet hours begin strictly at 22:00 until 07:00 — and all day Sunday. Please remember that!
    Nein, nein! Nicht erst um Mitternacht! Die Ruhezeit gilt strikt ab 22 Uhr bis 7 Uhr — und ganztägig am Sonntag. Bitte merken Sie sich das!
    -> ask_waschkueche

=== ask_waschkueche ===
# speaker: thought
# register: thought
Wait — I saw „Waschküche“ and „Waschmarke“ on the notice board, too. Better ask Herr Hoffmann where the laundry room actually is before he closes his office!

# speaker: narrator
# register: narrator
# satzbau: ep02_ask_waschkueche
# vocab: die_waschkueche, der_keller
# english: Form a polite W-question asking Herr Hoffmann where the laundry room is.
Frag Herr Hoffmann höflich, wo die Waschküche ist!

# speaker: herr_hoffmann
# mood: warm
# register: Sie
# xray: v2=ist;v2=kostet
# vocab: der_keller, die_waschmaschine, die_waschmarke
# freeze_hint_1: Two Waschmarken cost €5.00 from your budget — handy for your first week!
# freeze_hint_2: Say „Ja, gern!“ to buy them now, or „Nein, danke, später“ to save €5.
# freeze_hint_3: „Ja, gern! Ich nehme zwei Waschmarken, bitte.“
# english: The laundry room is downstairs in the basement. A laundry token costs 2.50 Euros. Would you like two tokens right now for 5 Euros?
Die Waschküche ist unten im Keller. Eine Waschmarke kostet 2,50 Euro. Möchten Sie gleich zwei Waschmarken für 5 Euro kaufen?

+ [„Ja, gern! Ich nehme zwei Waschmarken, bitte.“ (5,00 €)]
    ~ bought_tokens = true
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # euro: -5.00 :: 2 Waschmarken (StuSie Keller)
    # kultur: +4 :: Gut vorbereitet für die erste Woche
    # english: Smart thinking — here are two tokens! Now come with me to Room 204 for the handover.
    Klug gedacht — bitte schön, zwei Waschmarken! Jetzt kommen Sie mit zu Zimmer 204 für die Übergabe.
    -> room_handover
+ [„Nein, danke — ich kaufe sie später.“ (0,00 €)]
    # speaker: herr_hoffmann
    # mood: neutral
    # register: Sie
    # english: No problem, my office is open every morning from 8 to 11. Come with me to Room 204!
    Kein Problem, mein Büro ist jeden Morgen von 8 bis 11 Uhr offen. Kommen Sie mit zu Zimmer 204!
    -> room_handover

=== room_handover ===
# scene: stusie_room
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: das_zimmer, der_schreibtisch, das_bett, das_fenster, die_lampe
# english: Golden sunlight floods into Zimmer 204. Compact wooden desk, single bed, wardrobe, a big German tilt window overlooking autumn trees — your very first room in Germany!
Goldene Herbstsonne füllt Zimmer 204. Schreibtisch, Bett, Schrank und ein großes Fenster mit Blick auf bunte Bäume — dein allererstes eigenes Zimmer in Deutschland!

# speaker: thought
# register: thought
Wait a second… it's actually SO cozy!! Hold on — I click the desk lamp switch just to test it: *click… click…* nothing. The desk lamp is totally dead!

# speaker: herr_hoffmann
# mood: neutral
# register: Sie
# xray: v2=ist;nom=das Übergabeprotokoll
# vocab: das_uebergabeprotokoll, pruefen, die_unterschrift, der_mangel
# english: Here is your room handover report (Übergabeprotokoll). Please check the room list carefully and sign at the bottom before I hand over both keys!
Hier ist das Übergabeprotokoll. Bitte prüfen Sie die Zimmerliste genau und unterschreiben Sie unten — dann bekommen Sie beide Schlüssel!

# speaker: thought
# register: thought
REAL GERMANY RULE ALERT: Never blindly sign an „Übergabeprotokoll“! If I don't mark that the desk lamp („die Schreibtischlampe“) is broken, they could charge me from my Kaution deposit when I move out. Tap the German words on the form and check everything carefully!

# speaker: narrator
# register: narrator
# prop: uebergabe_form
# vocab: kaputt, funktionieren, unterschreiben, erhalten
# english: You inspect the German Übergabeprotokoll clipboard in your hands.
Du prüfst das Übergabeprotokoll auf dem Klemmbrett.

-> after_uebergabe

=== after_uebergabe ===
{ noted_lamp_defect:
    # speaker: herr_hoffmann
    # mood: warm
    # register: Sie
    # kultur: +8 :: Mangel im Übergabeprotokoll gemeldet
    # rel: hoffmann +8
    # vocab: aufmerksam, reparieren, der_schluessel
    # english: Aha — the desk lamp does not work! Good eye! I will note it right away and repair it tomorrow. Here are your room key and mailbox key!
    Aha — die Schreibtischlampe funktioniert nicht! Sehr aufmerksam! Ich notiere den Mangel sofort und repariere sie morgen. Hier sind Ihr Zimmerschlüssel und Ihr Briefkastenschlüssel!
    # speaker: thought
    # register: thought
    BOOM! Herr Hoffmann actually smiled! Catching „Die Schreibtischlampe funktioniert nicht“ just protected my Kaution deposit AND earned his respect.
}
{ not noted_lamp_defect:
    # speaker: herr_hoffmann
    # mood: neutral
    # register: Sie
    # kultur: -4 :: Kaputte Schreibtischlampe im Übergabeprotokoll übersehen
    # upgrade: missed_lamp_defect
    # vocab: der_schluessel, der_briefkasten
    # english: Everything checked as okay? Alright — signed and filed. Here are your room key and mailbox key. Have a good start!
    Alles als „in Ordnung“ unterschrieben? Gut, abgeheftet. Hier sind Ihr Zimmerschlüssel und Ihr Briefkastenschlüssel. Guten Einzug!
    # speaker: thought
    # register: thought
    Wait… I signed „alles in Ordnung“ without reporting the dead desk lamp! Mental note: in Germany, ALWAYS write every flaw onto the Übergabeprotokoll!
}

# speaker: herr_hoffmann
# mood: warm
# register: Sie
# xray: acc=das Fenster
# vocab: das_stosslueften, das_fenster, ganz
# english: One last tip: always do Stoßlüften — open the window wide twice a day for 10 minutes, not tilted all day! Good day, {player_name}.
Noch ein letzter Tipp: Immer schön Stoßlüften — zweimal täglich das Fenster zehn Minuten ganz öffnen, nicht dauerhaft auf Kipp! Schönen Tag noch, {player_name}.

-> jonas_visits

=== jonas_visits ===
# speaker: narrator
# register: narrator
# vocab: klopfen, auspacken
# english: Five minutes later, two lively knocks hit your open door. Jonas peeks in holding two mugs of coffee.
Fünf Minuten später klopft es fröhlich an deiner offenen Tür. Jonas schaut mit zwei Tassen Kaffee herein.

# speaker: jonas
# mood: warm
# register: du
# xray: v1=Hast;acc=deinen Schlüssel
# vocab: der_hausmeister, das_wlan, der_kaffee
# english: You survived Herr Hoffmann! Do you have your key? And here — the dorm Wi-Fi password is right on this slip!
Du schaffst sogar Herr Hoffmann! Hast du deinen Schlüssel? Und hier — das WLAN-Passwort steht direkt auf diesem Zettel!

{ fined_on_tram:
    # speaker: jonas
    # mood: amused
    # register: du
    # xray: v2=geht
    # vocab: die_strassenbahn, der_kaffee, die_strafe
    # english: Oh, and after that 60-Euro tram fine this morning, this first coffee is on me — welcome to real Germany!
    Ach, und nach den sechzig Euro Strafe in der Straßenbahn heute Morgen geht dieser Kaffee natürlich auf mich!
}

# speaker: thought
# register: thought
„Das WLAN-Passwort“ — Jonas is an actual lifesaver! Notice how relaxed it feels switching back from strict „Sie“ with Herr Hoffmann to casual „du“ with Jonas. Let's answer him in real German!

# speaker: narrator
# register: narrator
# satzbau: ep02_tell_jonas
# vocab: wohnen, lernen, jeden, das_deutsch
# english: Tell Jonas warmly about settling into Room 204!
Antworte Jonas auf Deutsch!

# speaker: jonas
# mood: friendly
# register: du
# kultur: +5 :: Einzug geschafft & Nachbarschaft gepflegt
# phone_ping: mina_ep2_welcome
# vocab: die_baeckerei, das_fruehstueck, morgen_adv
# english: Awesome! Oh, a message from Mina down the hall — tomorrow morning she is taking you to Bäckerei Becker for your first real German breakfast!
Mega! Oh, eine Nachricht von Mina vom Flur — morgen früh geht sie mit dir zu Bäckerei Becker für dein erstes echtes deutsches Frühstück!

# speaker: thought
# register: thought
# episode_complete: true
Keys on my desk, Wi-Fi connected, two suitcases ready to unpack, and I actually survived a German Hausmeister, a Hausordnung quiz, and an Übergabeprotokoll! Tomorrow morning: real German bakery counter at Bäckerei Becker. Episode 2: done!
-> END
