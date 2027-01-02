VAR player_name = "Alex"
VAR picked_campus_konto = true
VAR picked_prepaid_sim = true

-> sparkasse_arrival

=== sparkasse_arrival ===
# scene: sparkasse_freiburg
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: buergeramt_ep9_confirm
# vocab: die_bank, das_girokonto, die_iban, der_termin
# english: Day 11, Thursday, 10:00 AM. Recovered from your cold and right on time for two Month-1 essentials! First stop: Sparkasse Freiburg on Kaiser-Joseph-Straße — and your phone just buzzed with your confirmed Bürgeramt appointment!
Tag 11, Donnerstag, 10:00 Uhr. Wieder gesund und bereit für zwei wichtige Termine in Woche zwei! Zuerst geht es in die Sparkasse Freiburg an der Kaiser-Joseph-Straße — und dein Handy meldet gerade die Terminbestätigung vom Bürgeramt!

# speaker: thought
# register: thought
Nice — the Bürgeramt confirmed the online request I sent in Week 1 for Monday, Day 29! Now let's open my German student bank account (Girokonto) so I can link my Sperrkonto, pay rent by direct debit (Lastschrift), and stop paying foreign card fees!

# speaker: frau_keller
# mood: friendly
# register: Sie
# xray: v2=bin;v2=kann
# vocab: das_girokonto, eroeffnen, die_gebuehr, kostenlos
# english: Good morning! Welcome to Sparkasse Freiburg — I am Martina Keller. How can I help you today?
Guten Morgen! Herzlich willkommen bei der Sparkasse Freiburg — ich bin Martina Keller. Wie kann ich Ihnen heute helfen?

# speaker: narrator
# register: narrator
# type: ep09_type_konto
# vocab: das_girokonto, eroeffnen, kostenlos
# english: Tell Frau Keller yourself in formal German that you want to open a student bank account!
Schreib Frau Keller selbst auf Deutsch: Du möchtest ein Girokonto für Studierende eröffnen!

# speaker: frau_keller
# mood: warm
# register: Sie
# xray: v1=Schauen;v1=wählen
# vocab: die_unterlagen, der_reisepass, der_mietvertrag, mitbringen
# english: Very gladly! First, look at our two account options on the table — make sure you choose the right one for students!
Sehr gern! Schauen Sie zuerst auf unsere zwei Kontomodelle auf dem Tisch — wählen Sie das richtige Konto für Studierende!

# speaker: narrator
# register: narrator
# prop: sparkasse_konto_info
# vocab: die_kontofuehrung, gebuehrenfrei, die_girocard, die_lastschrift
# english: You compare the two German bank account sheets at Frau Keller's desk.
Du vergleichst die zwei Kontomodelle am Tisch von Frau Keller.

{ not picked_campus_konto:
    # speaker: frau_keller
    # mood: amused
    # register: Sie
    # kultur: -4 :: Teures Klassik-Konto statt kostenlosem Campus-Konto gewählt
    # flag: picked_campus_konto=false
    # upgrade: campus_konto_free
    # xray: v2=kostet;v2=ist
    # vocab: kostenlos, die_gebuehr, sparen
    # english: Wait — stop! The Klassik-Konto costs 6.90 Euros every month! For university students, our Girokonto Campus is 100% free — let me switch that for you right away!
    Moment — stopp! Das Klassik-Konto kostet sechs Euro neunzig im Monat! Für Studierende ist unser Girokonto Campus komplett kostenlos — ich ändere das sofort für Sie!
}
{ picked_campus_konto:
    # speaker: frau_keller
    # mood: warm
    # register: Sie
    # kultur: +6 :: Kostenloses Girokonto Campus clever gewählt
    # flag: picked_campus_konto=true
    # xray: v2=zahlen;v2=bekommen
    # vocab: kostenlos, die_gebuehr, die_iban
    # english: Very smart! With Girokonto Campus you pay zero monthly fees — and you receive your German IBAN immediately today!
    Sehr klug! Beim Girokonto Campus zahlen Sie null Euro Gebühren — und Ihre deutsche IBAN bekommen Sie heute sofort!
}

# speaker: frau_keller
# mood: friendly
# register: Sie
# xray: v2=haben;end=mitgebracht
# vocab: der_reisepass, der_mietvertrag, mitbringen
# english: Now for verification: which documents have you brought with you today?
Jetzt zur Prüfung: Welche Unterlagen haben Sie heute mitgebracht?

# speaker: thought
# register: thought
Here comes our FIRST spoken German Perfekt sentence bracket! Remember: „Ich habe … mitgebracht.“ — helper verb „habe“ in Position 2, and „mitgebracht“ at the very END!

# speaker: narrator
# register: narrator
# satzbau: ep09_perfekt_mitgebracht
# vocab: mitbringen, der_reisepass, der_mietvertrag
# english: Answer Frau Keller in Perfekt („Ich habe … mitgebracht.“)!
Antworte Frau Keller im Perfekt („Ich habe … mitgebracht.“)!

# speaker: frau_keller
# mood: warm
# register: Sie
# xray: v2=ist;v2=kommen
# vocab: die_post, die_pin, die_girocard, der_briefkasten
# freeze_hint_1: Classic German banking surprise! Your new Girocard (debit card) and your 4-digit PIN do NOT arrive together — they come in two separate paper letters by post!
# freeze_hint_2: Ask politely how many days the post takes — „Wie lange dauert die Post?“
# freeze_hint_3: „Vielen Dank! Also kommen Karte und PIN getrennt per Post — wie lange dauert das ungefähr?“
# english: Wonderful, your account is open! Here is your IBAN sheet. Please note: your Girocard and your PIN arrive in two separate letters in your mailbox!
Wunderbar, Ihr Konto ist offen! Hier ist Ihr Blatt mit der IBAN. Wichtig: Ihre Girocard und Ihre PIN kommen aus Sicherheit in zwei getrennten Briefen per Post!

+ [„Vielen Dank! Also kommen Karte und PIN getrennt per Post — wie lange dauert das ungefähr?“]
    -> pin_ask
+ [„Super, alles klar — ich schaue in den nächsten Tagen in meinen Briefkasten!“]
    -> pin_ok

=== pin_ask ===
# speaker: frau_keller
# mood: warm
# register: Sie
# kultur: +5 :: Praktische Rückfrage auf Deutsch
# xray: v2=dauert;v1=steht
# vocab: die_post, der_tag, der_briefkasten
# english: Usually that takes three to five working days — is your name clearly on your mailbox at StuSie? Have a lovely day!
Normalerweise dauert das drei bis fünf Werktage — steht Ihr Name klar am Briefkasten in der StuSie? Einen schönen Tag noch!

-> handy_shop_visit

=== pin_ok ===
# speaker: frau_keller
# mood: warm
# register: Sie
# kultur: +4 :: Höflicher Abschluss in der Bank
# xray: v2=liegen
# vocab: die_post, der_briefkasten
# english: Exactly — in three to five days both letters will be in your StuSie mailbox! Have a lovely day!
Genau — in drei bis fünf Tagen liegen beide Briefe in Ihrem StuSie-Briefkasten! Einen schönen Tag noch!

-> handy_shop_visit

=== handy_shop_visit ===
# scene: handy_shop
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: die_simkarte, das_handy, der_tarif, der_vertrag
# english: 11:15 AM. Ten minutes later you meet Mina inside a sunny phone shop just off Kaiser-Joseph-Straße. Time to ditch expensive roaming and get a real German +49 number!
11:15 Uhr. Zehn Minuten später triffst du Mina in einem sonnigen Handy-Shop in der Altstadt. Endlich Zeit für eine eigene deutsche Nummer mit Plus-Neunundvierzig!

# speaker: mina
# mood: friendly
# register: du
# xray: v1=Unterschreib;v1=nimm
# vocab: prepaid, der_vertrag, die_laufzeit, der_ausweis
# english: Awesome — your bank account is already done! Now watch out in German phone shops: NEVER sign a 24-month contract on Week 2 — always take a Prepaid SIM without a contract, and keep your passport ready for ID verification!
Stark — dein Konto ist schon fertig! Pass hier aber gut auf: Unterschreib niemals einen Vertrag über vierundzwanzig Monate — nimm immer Prepaid ohne Vertrag, und halt deinen Reisepass für die Ausweis-Prüfung bereit!

# speaker: thought
# register: thought
Gold advice from Mina — German 24-month telecom contracts are legendary traps! Let's read the pure-German SIM plan card, choose the right tariff, and activate our new +49 number!

# speaker: narrator
# register: narrator
# prop: sim_tarif_karte
# vocab: prepaid, das_datenvolumen, kuendbar, die_ausweispruefung
# english: You inspect the German mobile plans and choose your SIM card.
Du vergleichst die Handy-Tarife und wählst deine neue SIM-Karte.

{ not picked_prepaid_sim:
    # speaker: mina
    # mood: confused
    # register: du
    # kultur: -4 :: 24-Monate-Vertrag statt flexiblem Prepaid gewählt
    # flag: picked_prepaid_sim=false
    # upgrade: telecom_24m_trap
    # xray: v2=bindet;v2=nehmen
    # vocab: der_vertrag, prepaid, teuer
    # english: Whoa — cancel that before signing! A 24-month contract locks you in for two years at 29.99 Euros! Let us switch straight to the 9.99 Euro Prepaid starter pack!
    Oha — stopp vor der Unterschrift! Ein Vertrag über vierundzwanzig Monate bindet dich zwei Jahre lang für neunundzwanzig Euro neunundneunzig! Wir nehmen lieber direkt Prepaid für neun Euro neunundneunzig!
}
{ picked_prepaid_sim:
    # speaker: mina
    # mood: warm
    # register: du
    # kultur: +6 :: Prepaid ohne Vertrag clever gewählt!
    # flag: picked_prepaid_sim=true
    # rel: mina +6
    # xray: v1=Sag
    # vocab: prepaid, sparen, die_simkarte
    # english: Boom — 15 GB for 9.99 Euros, zero contract, activated right after your passport check! Tell the clerk cleanly in German!
    Stark — fünfzehn Gigabyte für neun Euro neunundneunzig, kein Vertrag, und nach der Ausweis-Prüfung sofort aktiv! Sag es einmal sauber auf Deutsch!
}

# speaker: narrator
# register: narrator
# satzbau: ep09_sim_prepaid
# vocab: prepaid, der_vertrag, die_simkarte
# english: Order your Prepaid SIM without a contract cleanly in German!
Bestell deine Prepaid-Karte ohne Vertrag sauber auf Deutsch!

# speaker: mina
# mood: warm
# register: du
# phone_ping: dhl_ep9_parcel_teaser
# xray: v2=bist;v2=schreibt
# vocab: die_iban, die_nummer, das_paket
# english: German IBAN in your pocket, +49 mobile number live, and your Bürgeramt appointment confirmed — you are officially set up in Germany! Wait… Jonas just texted your brand-new number about a yellow DHL card in your mailbox?!
Deutsche IBAN in der Tasche, neue Nummer mit Plus-Neunundvierzig aktiv und dein Bürgeramt-Termin bestätigt — jetzt bist du wirklich angekommen! Moment… Jonas schreibt schon an deine neue Nummer wegen einer gelben DHL-Karte?!

# speaker: thought
# register: thought
# episode_complete: true
Free German student bank account opened, +49 Prepaid SIM live, Bürgeramt appointment locked in for Day 29 — Month-1 survival essentials conquered! And now my brand-new German phone is already buzzing about a missed DHL parcel waiting in a Paketshop. Episode 9: done!
-> END
