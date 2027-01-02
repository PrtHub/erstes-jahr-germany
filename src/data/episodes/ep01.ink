VAR player_name = "Alex"
VAR ticket_type = "none"
VAR ticket_validated = false
VAR used_slowdown = false

-> arrival_platform

=== arrival_platform ===
# scene: hbf_platform
# lighting: morning_gold
# speaker: pa
# register: pa
# vocab: der_bahnhof, das_gleis, aussteigen
# english: Next stop: Freiburg Hauptbahnhof, Platform 3. Exit on the right.
„Nächster Halt: Freiburg Hauptbahnhof, Gleis 3. Ausstieg rechts.“

# speaker: thought
# register: thought
Okay… breathe. The ICE doors just slid open. Two giant suitcases, €450 until my bank account unlocks, one full month to get settled (bank, SIM, uni & Anmeldung!) — and a language app that only taught me „Der Apfel ist rot“. Everything out here is in real German. Let's survive Day 1.

# speaker: frau_sommer
# mood: friendly
# register: Sie
# xray: v1=kommen;v1=soll
# vocab: der_koffer, klarkommen, anpacken
# english: Oh, two huge suitcases! Well, can you manage alone, or should I lend a quick hand?
Oh, zwei riesige Koffer! Na, kommen Sie allein klar, oder soll ich kurz mit anpacken?

# speaker: thought
# register: thought
Whoa — that was WAY faster than my A1 course. „klarkommen“? „anpacken“? (Tip: click „Log“ anytime to re-read her line, toggle „Decode Choices“ below to check words before answering, or ask her to slow down!)

# speaker: frau_sommer
# mood: friendly
# register: Sie
# freeze_hint_1: Don't panic! Real newcomers say „Wie bitte? Langsamer, bitte?“ — locals respect that.
# freeze_hint_2: With strangers in Germany, always use formal „Sie“ (never „du“).
# freeze_hint_3: Try „Äh… wie bitte? Langsamer, bitte? Ich bin neu in Deutschland.“
# english: She smiles warmly, waiting for your reply as travelers stream past.
Na, soll ich kurz helfen?

+ [„Äh… wie bitte? Langsamer, bitte? Ich bin neu in Deutschland.“]
    -> station_slowdown
+ [„Entschuldigung… ich suche die Straßenbahn. Wo ist sie, bitte?“]
    -> station_polite
+ [„Hi! Äh… kannst du mir helfen? Wo ist die Tram?“]
    -> station_too_casual

=== station_slowdown ===
~ used_slowdown = true
# speaker: frau_sommer
# mood: warm
# register: Sie
# kultur: +6 :: Echtes Überlebens-Deutsch („Langsamer, bitte!“)
# flag: used_slowdown=true
# xray: v2=spreche;v1=Brauchen;acc=Hilfe
# vocab: entschuldigen, langsamer, brauchen, die_hilfe
# english: Oh, excuse me! I will speak more slowly: Do you need help with your suitcase?
Oh, entschuldigen Sie! Ich spreche langsamer: Brauchen Sie Hilfe mit dem Koffer?

# speaker: thought
# register: thought
Yes!! Asking „Langsamer, bitte?“ actually worked — she didn't switch to English, she just slowed down so I could actually understand „Brauchen Sie Hilfe mit dem Koffer?“. Now ask her where the tram is!

# speaker: frau_sommer
# mood: warm
# register: Sie
# freeze_hint_1: Keep polite formal tone — thank her and ask „Wo ist bitte die Straßenbahn?“
# freeze_hint_2: „Nein, danke, es geht schon. Wo ist bitte…?“
# freeze_hint_3: „Vielen Dank! Ich spreche nur ein bisschen Deutsch. Wo ist bitte die Straßenbahn?“
# english: Take your time — where do you need to go?
Kein Problem — wohin müssen Sie?

+ [„Vielen Dank! Ich spreche nur ein bisschen Deutsch. Wo ist bitte die Straßenbahn?“]
    -> station_directions
+ [„Danke, es geht schon! Wo ist bitte die Straßenbahn?“]
    -> station_directions

=== station_polite ===
# speaker: frau_sommer
# mood: warm
# register: Sie
# kultur: +6 :: Höfliches „Sie“ am Bahnhof
# english: Of course! Let me show you the way.
Aber natürlich! Ich zeige Ihnen gern den Weg.

-> station_directions

=== station_directions ===
# speaker: frau_sommer
# mood: warm
# register: Sie
# xray: v2=ist;acc=den Aufzug
# vocab: die_strassenbahn, der_aufzug, die_bruecke, oben, links
# english: The tram is upstairs on the Stadtbahnbrücke. Take the elevator there on the left — much easier with two suitcases!
Die Straßenbahn ist oben auf der Stadtbahnbrücke. Nehmen Sie dort links den Aufzug — mit zwei Koffern ist das viel leichter!

# speaker: frau_sommer
# mood: friendly
# register: Sie
# vocab: willkommen, der_start, der_erfolg
# english: Welcome to Freiburg — wishing you a great start and lots of success with your studies!
Willkommen in Freiburg — einen guten Start und viel Erfolg beim Studium!

+ [„Vielen Dank! Schönen Tag noch!“]
    -> read_station_sign

=== station_too_casual ===
# speaker: frau_sommer
# mood: confused
# register: Sie
# kultur: -4 :: „du“ bei einer fremden Person
# upgrade: sie_vs_du_stranger
# english: Oh… of course!
Oh… natürlich!

# speaker: narrator
# register: narrator
# english: She blinks briefly at the casual „du“, then smiles kindly and answers back in formal „Sie“.
Sie blinzelt kurz überrascht über das „du“, bleibt aber freundlich beim „Sie“.

# speaker: thought
# register: thought
Oof — did you catch that tiny pause? I used casual „du“ with a stranger in her late 40s. Mental note: in Germany, strangers and older adults are ALWAYS „Sie“!

# speaker: frau_sommer
# mood: friendly
# register: Sie
# xray: v2=ist
# vocab: die_strassenbahn, die_bruecke, der_aufzug, links
# english: The tram is upstairs on the Stadtbahnbrücke. You will find the elevator over there on the left.
Die Straßenbahn ist oben auf der Stadtbahnbrücke. Sie finden den Aufzug dort links.

# speaker: frau_sommer
# mood: warm
# register: Sie
# english: Welcome to Freiburg — and good luck!
Willkommen in Freiburg — und viel Glück!

+ [„Entschuldigung — vielen Dank! Auf Wiedersehen!“]
    -> read_station_sign

=== read_station_sign ===
# speaker: thought
# register: thought
Okay, she said „Aufzug“ and „Stadtbahnbrücke“. There's the big dark-blue DB signboard right ahead — zero English subtitles anywhere. Tap the German words on the sign to make sure we head the right way with these two suitcases!

# speaker: narrator
# register: narrator
# prop: hbf_signboard
# vocab: das_schild, der_ausgang, die_orientierungstafel, barrierefrei
# english: You stand beneath the dark-blue Freiburg Hauptbahnhof signboard.
Du stehst vor der blauen Orientierungstafel am Gleis 3.

# speaker: thought
# register: thought
Aha! „Aufzug“ = elevator, „barrierefrei“ = step-free, „Stadtbahnbrücke“ = city-tram-bridge upstairs. My brain just decoded a real German train sign without guessing!

-> tram_bridge

=== tram_bridge ===
# scene: hbf_tram_bridge
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: jonas_welcome
# vocab: das_handy, die_nachricht, der_akku
# english: Fresh autumn air hits you on the Stühlingerbrücke. Your phone buzzes with a message from Jonas — while the battery drops to 8%!
Frische Luft auf der Stühlingerbrücke! Dein Handy vibriert: eine neue Nachricht von Jonas — und dein Akku zeigt nur noch 8 Prozent.

# speaker: thought
# register: thought
8% battery?! Open DeutschPhone (top right) right now before it dies! Jonas texted in real casual student German — tap the words in his message to check which tram line goes to StuSie, and what on earth an „Entwerter“ is.

# speaker: frau_sommer
# mood: friendly
# register: Sie
# xray: v2=fährt;v1=holen
# vocab: die_linie, der_automat, das_ticket, schnell
# english: Oh, hello again! Watch out — Line 4 leaves in two minutes, grab your ticket quickly at the red machine over there!
Ach, hallo nochmal! Die Vier fährt in zwei Minuten — holen Sie schnell Ihr Ticket am roten Automaten!

# speaker: thought
# register: thought
Whoa — fast German over the bridge wind! Let's type Germany's #1 survival phrase ourselves so she slows down and confirms clearly!

# speaker: narrator
# register: narrator
# type: ep01_type_slow
# vocab: langsamer, entschuldigen, bitte
# english: Practice Germany's #1 Day-1 survival phrase by typing it yourself!
Schreib selbst den wichtigsten Überlebenssatz für Tag 1 in Deutschland!

# speaker: frau_sommer
# mood: warm
# register: Sie
# xray: v2=spreche;v2=fährt
# vocab: langsamer, die_linie, der_automat, das_ticket
# english: Excuse me, I will speak more slowly! Line 4 leaves in two minutes — buy your ticket at the red machine right there!
Entschuldigung, ich spreche langsamer! Die Linie 4 fährt in zwei Minuten — kaufen Sie Ihr Ticket dort am roten Automaten!

# speaker: narrator
# register: narrator
# satzbau: ep01_ask_tram
# vocab: die_linie, fahren, die_studentensiedlung
# english: A red-and-white VAG tram rolls onto the bridge. Confirm quickly with Frau Sommer: does Line 4 really go to StuSie?
Eine rot-weiße VAG-Straßenbahn fährt ein. Frag Frau Sommer schnell: Fährt diese Linie wirklich zur StuSie?

# speaker: frau_sommer
# mood: warm
# register: Sie
# xray: v2=hält;nom=Die Linie 4
# vocab: die_haltestelle, die_richtung, richtig
# english: Yes, exactly right! Line 4 in the direction of Messe stops right at Berliner Allee / StuSie.
Ja, genau richtig! Die Linie 4 Richtung Messe hält direkt an der Haltestelle Berliner Allee / StuSie.

# speaker: thought
# register: thought
Awesome — Line 4, Richtung Messe! Now for the blue VAG ticket machine. Zero English button in sight… „Preisstufe 1“? „Einzelfahrschein“? „Regio24“? Tap the German words right on the screen so we don't waste €10.80 or risk a €60 fine.

# speaker: narrator
# register: narrator
# prop: vag_ticket_kiosk
# vocab: der_automat, das_ticket, die_preisstufe, der_einzelfahrschein
# english: You stand before the VAG ticket machine on the bridge.
Du stehst vor dem VAG-Fahrkartenautomaten auf der Brücke.

-> after_kiosk

=== after_kiosk ===
{ ticket_type == "single":
    # speaker: thought
    # register: thought
    Yes! „Einzelfahrschein Preisstufe 1“ — €2.80! That little yellow paper slip drops into the tray. Just saved €8.00 by actually decoding the machine.
    # speaker: narrator
    # register: narrator
    # kultur: +5 :: Richtiges Ticket am Automaten gewählt
    # english: The single-ride ticket (€2.80) slips out of the machine just as the tram doors beep open.
    Der Einzelfahrschein (2,80 Euro) kommt aus dem Automaten — die Türen der Linie 4 öffnen sich.
}
{ ticket_type == "day":
    # speaker: thought
    # register: thought
    Whoa — €10.80?! Wait, „Tagesticket Gesamtnetz“ means a 24-hour regional pass for the whole Black Forest! Valid, at least… just way pricier than a 10-minute ride.
    # speaker: narrator
    # register: narrator
    # upgrade: expensive_day_ticket
    # english: The Regio24 day pass (€10.80) prints out as the tram doors beep open.
    Das Regio24-Tagesticket (10,80 Euro) kommt heraus — teuer, aber heute 24 Stunden gültig.
}
{ ticket_type == "none":
    # speaker: thought
    # register: thought
    The doors are closing — I'm just jumping on without a ticket! Wait… there aren't even turnstiles here in Germany. Hopefully nobody checks on a 10-minute ride…
    # speaker: narrator
    # register: narrator
    # kultur: -6 :: Ohne Fahrkarte eingestiegen
    # upgrade: no_ticket_risk
    # english: Your heart races as the tram doors slide shut behind you.
    Die Türen schließen sich. Du fährst ohne Fahrkarte los…
}

-> inside_tram

=== inside_tram ===
# scene: tram_vag_interior
# lighting: warm_tram
# speaker: pa
# register: pa
# vocab: zurueckbleiben, naechster, der_halt
# english: Stand back from the doors, please! Next stop: Technisches Rathaus — Line 4 toward Messe.
„Zurückbleiben bitte! Nächster Halt: Technisches Rathaus — Linie 4 Richtung Messe.“

# speaker: narrator
# register: narrator
# vocab: einsteigen, der_platz, gelb, der_entwerter
# english: You wedge both suitcases beside the door. Right on the grab pole hangs a bright yellow metal box labeled „Hier entwerten!“.
Du stellst deine beiden Koffer neben die Tür. Direkt an der Stange hängt ein kleiner gelber Kasten: „Hier entwerten!“

{ ticket_type == "none":
    # speaker: thought
    # register: thought
    People are sticking paper tickets into that yellow box — *KLICK-KLACK*. Since I didn't buy one, I just grab a window seat and try to look calm…
    -> ticket_inspection
}

# speaker: thought
# register: thought
Hold on… why are locals shoving their paper tickets into that yellow box? Didn't I ALREADY pay at the machine?! Wait — what did Jonas's text say about „entwerten“?

# speaker: narrator
# register: narrator
# freeze_hint_1: Remember Jonas's text! Paper tickets bought at Freiburg machines are NOT valid until stamped.
# freeze_hint_2: „entwerten“ = validate / stamp in the yellow box inside the tram.
# freeze_hint_3: Choose „Die Fahrkarte sofort im gelben Entwerter stempeln!“
# english: The tram pulls smoothly out of the station. What do you do with your paper ticket?
Die Straßenbahn fährt los. Was machst du mit deiner Fahrkarte?

+ [Die Fahrkarte sofort im gelben Entwerter stempeln! (Klick-Klack!)]
    ~ ticket_validated = true
    # speaker: narrator
    # register: narrator
    # kultur: +8 :: Fahrkarte richtig entwertet
    # vocab: entwerten, der_stempel, gueltig
    # english: KLICK-KLACK! Date and time print cleanly onto the paper slip. Now it is officially valid.
    KLICK-KLACK! Datum und Uhrzeit stehen jetzt auf deiner Fahrkarte. Sie ist offiziell gültig.
    # speaker: thought
    # register: thought
    Phew!! Never in a million years would a textbook have saved me from that yellow box. Good thing I actually read Jonas's message!
    -> ticket_inspection
+ [Direkt hinsetzen — ich habe das Ticket ja schon bezahlt!]
    ~ ticket_validated = false
    # speaker: thought
    # register: thought
    I literally just paid at the machine 30 seconds ago — surely that counts! I drop into a seat and rest my arms.
    -> ticket_inspection

=== ticket_inspection ===
# speaker: narrator
# register: narrator
# english: Two stops later, the doors open and a calm man in a dark-navy VAG jacket steps down the aisle holding a ticket scanner.
Zwei Haltestellen später steigt ein Mann in dunkelblauer VAG-Uniform mit einem Scanner ein.

# speaker: herr_richter
# mood: neutral
# register: Sie
# xray: acc=Die Fahrkarten
# vocab: der_kontrolleur, die_fahrkarte, bitte
# english: Good day! Tickets, please.
Guten Tag! Die Fahrkarten, bitte.

# speaker: thought
# register: thought
Oh boy — real German ticket inspection on my VERY FIRST tram ride. Stay calm… formal „Sie“!

{ ticket_type != "none" && ticket_validated:
    -> inspection_valid
}
{ ticket_type != "none" && not ticket_validated:
    -> inspection_unstamped
}
-> inspection_no_ticket

=== inspection_valid ===
# speaker: narrator
# register: narrator
# freeze_hint_1: Greet him politely in formal German and hand over your ticket.
# freeze_hint_2: „Guten Tag! Hier ist meine Fahrkarte, bitte.“
# freeze_hint_3: „Guten Tag! Hier ist meine Fahrkarte, bitte.“
# english: Herr Richter holds out his scanner patiently, waiting for your stamped ticket.
Herr Richter hält seinen Scanner bereit und wartet auf deine entwertete Fahrkarte.

+ [„Guten Tag! Hier ist meine Fahrkarte, bitte.“]
    # speaker: herr_richter
    # mood: warm
    # register: Sie
    # kultur: +5 :: Alles korrekt bei der Kontrolle
    # flag: fined_on_tram=false
    # xray: v2=wünsche;acc=einen schönen Tag
    # vocab: ordentlich, die_ordnung, wuenschen
    # english: Thank you very much! Properly bought and stamped — everything is in order. Have a lovely day!
    Vielen Dank! Ordentlich gekauft und entwertet — alles in Ordnung. Ich wünsche Ihnen noch einen schönen Tag!
    # speaker: thought
    # register: thought
    „Ordentlich gekauft und entwertet“ — he literally praised me in German!! That felt SO good.
    -> arrive_stusie
+ [„Hier.“ (Stumm die Karte zeigen)]
    # speaker: herr_richter
    # mood: neutral
    # register: Sie
    # upgrade: greet_inspector_politely
    # english: Valid, thank you. Have a good journey.
    Alles gültig, danke. Gute Weiterfahrt.
    -> arrive_stusie

=== inspection_unstamped ===
# speaker: herr_richter
# mood: stern
# register: Sie
# xray: v2=ist
# vocab: leider, nicht, entwerten, gueltig
# english: One moment, please. Your ticket is unfortunately not validated. Without a stamp it is invalid.
Einen Moment, bitte. Ihre Fahrkarte ist leider nicht entwertet. Ohne Stempel ist sie ungültig.

# speaker: thought
# register: thought
WAIT WHAT?! „Ungültig“?! My heart just dropped — I literally paid for it! Don't get defensive — stay polite, use „Sie“, and admit I'm brand new here!

# speaker: herr_richter
# mood: stern
# register: Sie
# vocab: die_strafe, sechzig, der_euro
# freeze_hint_1: Stay calm and polite with „Sie“ — explain you arrived today and didn't understand the stamper!
# freeze_hint_2: „Entschuldigung! Ich bin heute neu in Freiburg. Ich verstehe nicht ganz…“
# freeze_hint_3: „Äh… Entschuldigung! Ich bin heute neu in Freiburg. Ich verstehe nicht ganz — muss ich das stempeln?“
# english: Normally that costs 60 Euros. Why is there no stamp on your ticket?
Das kostet normalerweise sechzig Euro. Warum ist kein Stempel auf Ihrer Karte?

+ [„Äh… Entschuldigung! Ich bin heute neu in Freiburg. Ich verstehe nicht ganz — muss ich das stempeln?“]
    # speaker: herr_richter
    # mood: neutral
    # register: Sie
    # kultur: -2 :: Stempel vergessen (Verwarnung)
    # flag: fined_on_tram=false
    # upgrade: always_entwerten
    # vocab: ausnahmsweise, hoeflich
    # english: Hmm — I see those two giant suitcases. Alright: today is your first day and you are very polite — so I will stamp the ticket for you as a one-time exception!
    Hm… ich sehe die zwei riesigen Koffer. Also gut: Heute ist Ihr erster Tag und Sie sind sehr höflich — also stemple ich die Karte ausnahmsweise für Sie!
    # speaker: herr_richter
    # mood: warm
    # register: Sie
    # english: Next time always validate immediately when boarding! Welcome to Freiburg.
    Nächstes Mal bitte immer sofort beim Einsteigen entwerten! Willkommen in Freiburg.
    # speaker: thought
    # register: thought
    OH THANK GOODNESS. Staying polite and speaking honest beginner German just saved me €60!! I am NEVER forgetting that yellow Entwerter again.
    -> arrive_stusie
+ [„Aber ich habe schon bezahlt! Das ist doch kein Problem!“]
    # speaker: herr_richter
    # mood: stern
    # register: Sie
    # euro: -60.00 :: VAG Erhöhtes Beförderungsentgelt (Strafe)
    # kultur: -8 :: Unhöflich bei der Kontrolle
    # flag: fined_on_tram=true
    # upgrade: always_entwerten
    # vocab: die_regel, der_ausweis
    # english: Rules are rules: an unstamped ticket is invalid. Your ID, please — that will be 60 Euros.
    Regeln sind Regeln: Ein ungestempeltes Ticket ist ungültig. Ihren Ausweis, bitte — das macht sechzig Euro.
    # speaker: thought
    # register: thought
    €60 gone in 10 seconds… Welcome to Germany. Arguing with „Regeln sind Regeln“ NEVER wins.
    -> arrive_stusie

=== inspection_no_ticket ===
# speaker: herr_richter
# mood: stern
# register: Sie
# vocab: ohne, die_fahrkarte, der_ausweis, die_strafe
# english: No ticket? Then I unfortunately need your passport or ID. Riding without a valid ticket costs 60 Euros.
Keine Fahrkarte? Dann brauche ich leider Ihren Ausweis. Fahren ohne gültiges Ticket kostet sechzig Euro.

+ [„Entschuldigung… ich bin neu in Deutschland. Hier ist mein Ausweis.“]
    # speaker: herr_richter
    # mood: stern
    # register: Sie
    # euro: -60.00 :: VAG Erhöhtes Beförderungsentgelt (Ohne Ticket)
    # kultur: -10 :: Schwarzfahren (€60 Strafe)
    # flag: fined_on_tram=true
    # vocab: die_lektion, teuer
    # english: An expensive lesson on Day 1. Please always buy and validate a ticket before riding.
    Eine teure Lektion am ersten Tag. Kaufen und entwerten Sie bitte immer ein Ticket vor der Fahrt.
    # speaker: thought
    # register: thought
    Ouch… €60 on Day 1. No turnstiles in Germany definitely does NOT mean free rides.
    -> arrive_stusie

=== arrive_stusie ===
# scene: stusie_exterior
# lighting: morning_gold
# speaker: pa
# register: pa
# vocab: naechster, der_halt, die_studentensiedlung
# english: Next stop: Berliner Allee / Studentensiedlung. Exit on the right.
„Nächster Halt: Berliner Allee / Studentensiedlung. Ausstieg rechts.“

# speaker: narrator
# register: narrator
# english: You haul both suitcases out into the golden autumn sunlight of the StuSie dorm courtyard.
Du ziehst deine beiden Koffer aus der Bahn und stehst endlich im sonnigen Hof der StuSie.

# speaker: jonas
# mood: warm
# register: du
# xray: v1=Bist
# vocab: hallo, willkommen, das_wohnheim, der_koffer
# english: Hey! Are you {player_name}? With those two giant suitcases — definitely! Welcome to StuSie!
Hey! Bist du {player_name}? Mit den zwei riesigen Koffern — auf jeden Fall! Willkommen in der StuSie!

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=bin;v2=wohne
# vocab: heissen, wohnen, studieren, die_biologie
# english: I am Jonas, I live right next to your room and study Biology. Among students we always use casual 'du'!
Ich bin Jonas, ich wohne direkt neben deinem Zimmer und studiere Biologie. Unter Studierenden sagen wir immer „du“!

# speaker: thought
# register: thought
Wait — finally a friendly face my own age! And notice the shift: with Frau Sommer and Herr Richter it was formal „Sie“, with Jonas it's casual „du“. Okay, I can do this — time to introduce myself in real German!

# speaker: narrator
# register: narrator
# satzbau: ep01_intro_jonas
# vocab: kommen, neu, das_studium
# english: Put together a warm, natural German introduction for Jonas.
Stell dich Jonas auf Deutsch vor!

# speaker: jonas
# mood: warm
# register: du
# kultur: +6 :: Erster Kontakt im Wohnheim („du“)
# rel: jonas +10
# vocab: freuen, der_hausmeister, der_schluessel, unbedingt
# english: Nice to meet you! Come on, I will grab one suitcase. Caretaker Herr Hoffmann has your room key — quick tip: definitely use formal 'Sie' with him!
Freut mich total! Komm, ich nehme einen Koffer. Hausmeister Herr Hoffmann hat deinen Zimmerschlüssel — kleiner Tipp: Sag bei ihm unbedingt „Sie“!

# speaker: jonas
# mood: friendly
# register: du
# phone_ping: jonas_coffee_invite
# vocab: spaeter, trinken, zusammen, der_kaffee
# english: Later we will grab a coffee together in the kitchen. First mission survived — welcome to Freiburg!
Später trinken wir zusammen einen Kaffee in der Küche. Erste Mission geschafft — willkommen in Freiburg!

# speaker: thought
# register: thought
# episode_complete: true
I didn't understand every word today — not even close. My heart raced at the ticket machine and during the inspection. But I decoded real German signs word by word, survived real locals, and made it to my dorm. Day 1 in Freiburg: survived.
-> END
