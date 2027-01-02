VAR player_name = "Alex"
VAR brought_passport = true
VAR checked_label_carefully = true

-> mailbox_discovery

=== mailbox_discovery ===
# scene: stusie_mailboxes
# lighting: morning_gold
# speaker: narrator
# register: narrator
# phone_ping: jonas_ep10_mailbox
# vocab: der_briefkasten, die_abholkarte, das_paket, der_absender
# english: Day 13, Saturday, 10:20 AM. Bright autumn sunlight pours into the StuSie entrance lobby. Jonas stands by the wall of brushed-steel mailboxes holding his coffee mug and pointing at slot 204.
Tag 13, Samstag, 10:20 Uhr. Helles Herbstlicht fällt in den Eingang der StuSie. Jonas steht vor der langen Wand mit den Briefkästen und zeigt grinsend auf Nummer 204.

# speaker: jonas
# mood: amused
# register: du
# xray: v2=ist;end=angekommen;v2=hast
# vocab: die_abholkarte, die_girocard, die_post, der_brief
# english: Good morning! First: your Sparkasse bank letter arrived — probably your Girocard! And second: welcome to real Germany… you got a bright yellow DHL notice slip!
Guten Morgen! Erstens: Dein Brief von der Sparkasse ist angekommen — sicher deine Girocard! Und zweitens: Willkommen im echten Deutschland… du hast eine knallgelbe DHL-Abholkarte!

# speaker: thought
# register: thought
Haha — Frau Keller was right in Episode 9! My Girocard really arrived first (and the 4-digit PIN will follow in a separate letter next week!). Now what is this bright yellow DHL card sticking out of my mailbox?! Let's decode every German line on it!

# speaker: narrator
# register: narrator
# prop: dhl_abholkarte
# vocab: die_abholkarte, abholen, die_frist, der_ausweis
# english: You examine the yellow German DHL Benachrichtigungskarte carefully.
Du liest die gelbe DHL-Benachrichtigungskarte genau durch.

{ not brought_passport:
    # speaker: jonas
    # mood: confused
    # register: du
    # kultur: -4 :: Ausweis für den DHL-Paketshop fast vergessen
    # flag: forgot_dhl_id=true
    # upgrade: dhl_always_bring_id
    # xray: v1=Warte;v2=bekommst;v1=Lauf
    # vocab: der_ausweis, der_reisepass, abholen
    # english: Wait — stop! Without your passport they will NOT give you the parcel at Kiosk Demir! Run upstairs quickly and grab your Reisepass first!
    Warte — stopp! Ohne deinen Ausweis bekommst du das Paket im Kiosk Demir niemals! Lauf schnell hoch und hol zuerst deinen Reisepass!
}
{ brought_passport:
    # speaker: jonas
    # mood: warm
    # register: du
    # kultur: +6 :: Gelbe DHL-Karte & Ausweis-Regel sofort erkannt!
    # flag: forgot_dhl_id=false
    # xray: v2=warst;end=geklingelt
    # vocab: der_reisepass, der_paketshop, die_frist
    # english: Pro move! Passport and yellow card in your pocket, plus you spotted the 7-working-day deadline! By the way — where were you on Thursday? The DHL driver rang!
    Sehr stark! Reisepass und gelbe Karte dabei, und die Frist von sieben Werktagen gesehen! Übrigens — wo warst du am Donnerstag? Der DHL-Bote hat geklingelt!
}

# speaker: thought
# register: thought
Time for **Perfekt with `sein`**! Remember: movement verbs (`gehen → gegangen`, `kommen → gekommen`) use `ich bin … gegangen`, while normal verbs use `ich habe … eröffnet`!

# speaker: narrator
# register: narrator
# satzbau: ep10_perfekt_sein
# vocab: gegangen, eroeffnen, die_bank
# english: Explain to Jonas in Perfekt why you missed the parcel on Thursday!
Erklär Jonas im Perfekt: Du bist am Donnerstag zur Bank gegangen!

# speaker: jonas
# mood: friendly
# register: du
# xray: v2=hat;end=angenommen;v2=ist
# vocab: der_nachbar, abgegeben, das_klingelschild, der_paketshop
# english: Haha, fair enough — bank and SIM were way more important! Oh, and Mina actually accepted a small flat book envelope for you yesterday — she lives in Room 208! Come on, Kiosk Demir is just four minutes down Sundgauallee!
Haha, absolut verständlich — Bank und SIM waren viel wichtiger! Ach, und Mina hat gestern schon einen kleinen Buchbrief für dich als Nachbarin angenommen! Komm, der Kiosk Demir ist nur vier Minuten die Sundgauallee runter!

-> paketshop_visit

=== paketshop_visit ===
# scene: dhl_paketshop
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# vocab: der_paketshop, der_kiosk, die_pakete, der_inhaber
# english: 10:50 AM. A brass bell chimes at the entrance of Kiosk & DHL-Paketshop Demir on Sundgauallee 42. Shelves of neatly stacked brown parcels line the back wall behind the warm wooden counter.
10:50 Uhr. Eine kleine Klingel läutet beim Eingang vom Kiosk und DHL-Paketshop Demir an der Sundgauallee 42. Hinter der Holztheke stapeln sich ordentliche braune Pakete bis zur Decke.

# speaker: herr_demir
# mood: friendly
# register: Sie
# xray: v2=kann;end=helfen
# vocab: abholen, das_paket, der_kiosk
# english: Good morning! Welcome to Kiosk Demir! How can I help you today?
Guten Morgen! Willkommen im Kiosk Demir! Wie kann ich Ihnen heute helfen?

# speaker: narrator
# register: narrator
# type: ep10_type_paket
# vocab: das_paket, abholen, die_abholkarte
# english: Tell Herr Demir yourself in polite German that you would like to pick up a parcel!
Sag Herr Demir selbst höflich auf Deutsch: Du möchtest ein Paket abholen!

# speaker: herr_demir
# mood: warm
# register: Sie
# xray: v1=Geben;v2=hole
# vocab: die_abholkarte, der_ausweis, der_familienname, suchen
# english: Gladly! Give me your yellow card and your passport briefly — ah, Room 204 in StuSie! Just a second, I will fetch it from the back shelf!
Sehr gern! Geben Sie mir bitte kurz Ihre gelbe Karte und Ihren Ausweis — ah, Zimmer 204 in der StuSie! Einen Moment, ich hole es aus dem Regal!

# speaker: herr_demir
# mood: friendly
# register: Sie
# xray: v1=Prüfen;v1=unterschreiben
# vocab: der_empfaenger, der_absender, die_unterschrift, der_scanner
# english: Here it is — quite heavy! Please check the recipient and address on the label briefly, and then sign right here on my scanner!
Hier ist es — ganz schön schwer! Prüfen Sie bitte kurz Empfänger und Adresse auf dem Etikett, und unterschreiben Sie dann hier auf meinem Scanner!

# speaker: narrator
# register: narrator
# prop: dhl_paket_etikett
# vocab: der_empfaenger, der_absender, die_sendungsnummer, die_unterschrift
# english: You check the pure-German DHL shipping label and sign on Herr Demir's scanner.
Du prüfst das DHL-Etikett und unterschreibst auf dem Scanner von Herr Demir.

{ not checked_label_carefully:
    # speaker: herr_demir
    # mood: amused
    # register: Sie
    # kultur: -4 :: Etikett vor der Unterschrift nicht genau geprüft
    # upgrade: dhl_check_sender_label
    # xray: v1=Prüfen;v2=gibt;v2=ist
    # vocab: der_empfaenger, die_unterschrift, pruefen
    # english: Haha, slow down! Always check the name on the label first — in StuSie we have three students with similar surnames! Luckily this one really is yours!
    Haha, immer langsam! Prüfen Sie zuerst kurz den Namen auf dem Etikett — in der StuSie gibt es drei Studierende mit ähnlichem Nachnamen! Zum Glück ist dieses wirklich Ihres!
}
{ checked_label_carefully:
    # speaker: herr_demir
    # mood: warm
    # register: Sie
    # kultur: +6 :: Etikett sorgfältig geprüft & sauber unterschrieben!
    # xray: v2=passt;v2=kommt
    # vocab: der_empfaenger, die_unterschrift, genau
    # english: Everything matches down to Room 204 — super careful! And your parcel comes all the way from home!
    Alles passt bis zur Zimmernummer 204 — sehr ordentlich! Und das Paket kommt sogar direkt aus Ihrer Heimat!
}

# speaker: herr_demir
# mood: warm
# register: Sie
# xray: v2=scheint
# freeze_hint_1: Herr Demir notices the sunny Saturday weather and mentions the Seepark right behind StuSie — respond warmly in formal „Sie“!
# freeze_hint_2: Thank him warmly for his help and wish him a lovely weekend („Vielen Dank für Ihre Hilfe und ein schönes Wochenende!“).
# freeze_hint_3: „Vielen Dank für Ihre Hilfe, Herr Demir! Ich wünsche Ihnen ein schönes Wochenende!“
# english: Enjoy your package from home! Do you have time today? The autumn sun is shining over Seepark right behind StuSie — gorgeous walk!
Viel Freude mit dem Paket aus der Heimat! Haben Sie heute Zeit? Am Seepark direkt hinter der StuSie scheint heute wunderbar die Herbstsonne!

+ [„Vielen Dank für Ihre Hilfe, Herr Demir! Ich wünsche Ihnen ein schönes Wochenende!“]
    -> demir_warm_bye
+ [„Super, danke! Bis zum nächsten Paket — schönes Wochenende!“]
    -> demir_casual_bye

=== demir_warm_bye ===
# speaker: herr_demir
# mood: warm
# register: Sie
# kultur: +5 :: Herzliche Verabschiedung im Nachbarschafts-Kiosk
# xray: v2=wünsche
# vocab: das_wochenende, der_seepark, der_nachbar
# english: Thank you very much — I wish you a wonderful weekend too! See you around the neighborhood!
Vielen lieben Dank — ich wünsche Ihnen auch ein wunderschönes Wochenende! Bis bald in der Nachbarschaft!

-> parcel_wrapup

=== demir_casual_bye ===
# speaker: herr_demir
# mood: amused
# register: Sie
# kultur: +4 :: Freundlicher Abschied bei Herr Demir
# xray: v2=freue
# vocab: das_wochenende, naechsten, bis_bald
# english: Haha, I look forward to the next parcel! Have a lovely sunny Saturday!
Haha, ich freue mich schon auf das nächste Paket! Einen sonnigen Samstag noch!

-> parcel_wrapup

=== parcel_wrapup ===
# scene: stusie_mailboxes
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: der_schal, die_heimat, abgeholt, der_seepark
# english: Outside in the crisp autumn sunshine, you tear open the cardboard box: favorite snacks from home, a handwritten postcard, and a thick warm wool scarf — right in time after last week's Schlossberg wind!
Draußen in der klaren Herbstsonne öffnest du den Karton: Lieblingssnacks aus der Heimat, eine Postkarte und ein dicker, warmer Wollschal — genau richtig nach dem Wind am Schlossberg!

# speaker: jonas
# mood: warm
# register: du
# xray: v1=Schreib;v2=freut
# vocab: der_schal, die_heimat, freuen, riesig
# english: Whoa, a super warm wool scarf and treats from home! Text Mina right away — she will be thrilled!
Oha, ein richtig warmer Wollschal und Snacks aus der Heimat! Schreib sofort Mina — sie freut sich riesig!

# speaker: narrator
# register: narrator
# satzbau: ep10_paket_abgeholt
# vocab: abgeholt, gezeigt, der_paketshop, der_ausweis
# english: Text Mina proudly in Perfekt that you picked up your parcel and showed your passport!
Schreib Mina stolz im Perfekt: Paket abgeholt und Ausweis gezeigt!

# speaker: jonas
# mood: warm
# register: du
# phone_ping: intl_office_ep10_teaser
# xray: v2=warten;v2=meldet
# vocab: der_seepark, das_semesterticket, der_stundenplan
# english: Awesome scarf! Come on, Mina and Lukas are waiting by the Seepark lake with coffee — oh, and your phone just pinged from Uni Freiburg's International Office about Tuesday's enrollment!
Cooler Schal! Komm, Mina und Lukas warten schon mit Kaffee am Seepark — oh, und dein Handy meldet sich gerade vom International Office zu deinem Termin am Dienstag!

# speaker: thought
# register: thought
# episode_complete: true
Sparkasse Girocard in my pocket, yellow DHL card decoded, parcel rescued from Kiosk Demir, and Perfekt with BOTH `sein` and `haben` unlocked! And now it's sunny Saturday coffee by Seepark before Tuesday's International Office appointment. Episode 10: done!
-> END
