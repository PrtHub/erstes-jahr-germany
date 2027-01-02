VAR player_name = "Alex"
VAR activated_semesterticket = true
VAR decoded_ct_correctly = true

-> service_center_arrival

=== service_center_arrival ===
# scene: international_office
# lighting: daylight_crisp
# speaker: narrator
# register: narrator
# phone_ping: mina_ep11_kg1
# vocab: die_immatrikulation, die_zulassung, die_studienbescheinigung, das_semester
# english: Day 16, Tuesday, 10:00 AM. Bright October daylight fills Uni Freiburg's Service Center on Sedanstraße 6. Today you make your student status 100% official!
Tag 16, Dienstag, 10:00 Uhr. Helles Oktoberlicht fällt in das Service Center der Uni Freiburg an der Sedanstraße 6. Heute wird dein Studium offiziell!

# speaker: frau_schulz
# mood: friendly
# register: Sie
# xray: v2=bin;v1=Haben
# vocab: die_immatrikulation, das_service_center, helfen
# english: Good morning! Welcome to the International Office — I am Anja Schulz. Do you have an appointment today?
Guten Morgen! Herzlich willkommen im International Office — ich bin Anja Schulz. Haben Sie heute einen Termin?

# speaker: narrator
# register: narrator
# type: ep11_type_immatrikulation
# vocab: der_termin, die_immatrikulation, um
# english: Tell Frau Schulz yourself in formal German that you have a 10:00 appointment for your enrollment!
Sag Frau Schulz selbst auf Deutsch: Du hast um zehn Uhr einen Termin für deine Immatrikulation!

# speaker: frau_schulz
# mood: warm
# register: Sie
# xray: v2=sehe;v1=Prüfen
# vocab: die_zulassung, der_reisepass, die_krankenkasse, mitbringen
# english: Wonderful! I see your name on the list. Let us check your enrollment file together — would you like to activate your Semesterticket on your UniCard right away?
Wunderbar! Ich sehe Ihren Namen auf der Liste. Prüfen wir kurz Ihre Unterlagen zusammen — möchten Sie das Semesterticket auf Ihrer UniCard sofort aktivieren?

# speaker: narrator
# register: narrator
# prop: uni_immatrikulation_check
# vocab: die_studienbescheinigung, das_semesterticket, die_unicard, die_immatrikulation
# english: You review your official Uni Freiburg enrollment checklist and Semesterticket option.
Du prüfst deine Unterlagen zur Immatrikulation und entscheidest über dein Semesterticket.

{ not activated_semesterticket:
    # speaker: frau_schulz
    # mood: amused
    # register: Sie
    # kultur: -4 :: Semesterticket fast nicht aktiviert
    # flag: has_semesterticket=false
    # upgrade: always_activate_semesterticket
    # xray: v2=kostet;v2=spart
    # vocab: das_semesterticket, die_strassenbahn, sparen
    # english: Wait a moment! Without the Semesterticket every single tram ride costs two Euros eighty — activating it on your UniCard right now saves you a lot of money! Let me activate it for you right away!
    Einen Moment! Ohne Semesterticket kostet jede Einzelfahrt zwei Euro achtzig — das Aktivieren spart Ihnen jeden Monat viel Geld! Ich schalte es sofort für Sie frei!
}
{ activated_semesterticket:
    # speaker: frau_schulz
    # mood: warm
    # register: Sie
    # kultur: +6 :: Immatrikulation & Semesterticket sofort erledigt!
    # flag: has_semesterticket=true
    # xray: v2=ist;v2=fahren
    # vocab: das_semesterticket, die_studienbescheinigung, frei
    # english: Very smart! Your Semesterticket is active immediately — you can ride every VAG tram and bus in Freiburg now! Why is the ticket so practical for you?
    Sehr klug! Ihr Semesterticket ist ab sofort aktiv — Sie fahren jetzt frei mit jeder Straßenbahn in Freiburg! Warum ist das Ticket für Sie besonders praktisch?
}

# speaker: thought
# register: thought
Time for a classic Goethe A1 **Position-0 connector**! After `und`, `aber`, `oder`, or `denn`, German word order stays completely normal: `denn` + Subject (`ich`) + Verb in Position 2 (`fahre`)!

# speaker: narrator
# register: narrator
# satzbau: ep11_connector_denn
# vocab: denn, das_semesterticket, die_strassenbahn
# english: Answer Frau Schulz using „denn“ (because)!
Antworte Frau Schulz mit dem Konnektor „denn“!

# speaker: frau_schulz
# mood: warm
# register: Sie
# xray: v2=ist;v2=wünsche
# vocab: die_studienbescheinigung, das_semester, der_start
# english: Exactly — especially from StuSie! Here is your official Studienbescheinigung with stamp and seal. Welcome to Uni Freiburg — I wish you a wonderful first semester!
Genau — besonders von der StuSie aus! Hier ist Ihre offizielle Studienbescheinigung mit Stempel. Herzlich willkommen an der Uni Freiburg — ich wünsche Ihnen ein tolles erstes Semester!

-> kg1_timetable

=== kg1_timetable ===
# scene: kg1_hallway
# lighting: morning_gold
# speaker: narrator
# register: narrator
# vocab: das_kollegiengebaeude, der_hoersaal, das_obergeschoss, das_erdgeschoss
# english: 11:05 AM. You cross the sunny campus into the grand sandstone halls of Kollegiengebäude I (KG I), where Mina and Lukas are waiting by the wooden lecture-hall board.
11:05 Uhr. Du gehst über den sonnigen Campus in die hohen Sandstein-Flure vom Kollegiengebäude I. Mina und Lukas warten schon neben der großen Übersichtstafel.

# speaker: mina
# mood: warm
# register: du
# xray: v2=schauen;v1=Achte
# vocab: die_immatrikulation, der_stundenplan, der_kurs
# english: Officially enrolled — congratulations!! Now let us look at your real German university timetable together! Watch out for two tiny Latin letters: „c.t.“ and „s.t.“!
Offiziell immatrikuliert — herzlichen Glückwunsch!! Jetzt schauen wir zusammen auf deinen echten deutschen Stundenplan! Achte gut auf zwei kleine Buchstaben: „c.t.“ und „s.t.“!

# speaker: lukas
# mood: amused
# register: du
# xray: v2=bedeutet;v2=ist
# vocab: das_viertel, puenktlich, das_obergeschoss, das_erdgeschoss
# english: Classic freshman trap! In Germany „c.t.“ means the academic quarter — fifteen minutes later! And watch out for floors too: „EG“ is ground floor, and „1. OG“ is one flight UP!
Klassische Erstsemester-Falle! An deutschen Unis bedeutet „c.t.“ akademisches Viertel — also fünfzehn Minuten später! Und pass bei den Etagen auf: „EG“ ist das Erdgeschoss, und „1. OG“ ist eine Treppe höher!

# speaker: narrator
# register: narrator
# prop: uni_stundenplan_ct
# vocab: der_stundenplan, der_hoersaal, das_obergeschoss, puenktlich
# english: You decode your pure-German Uni Freiburg timetable and check when your German course starts.
Du entschlüsselst deinen deutschen Stundenplan an der Uni Freiburg.

{ not decoded_ct_correctly:
    # speaker: lukas
    # mood: amused
    # register: du
    # kultur: -4 :: „c.t.“ (akademisches Viertel +15 Min.) verwechselt
    # upgrade: uni_ct_academic_quarter
    # xray: v2=sitzt;v2=beginnt
    # vocab: das_viertel, puenktlich, der_kurs
    # english: Haha, almost! At 12:00 you sit all alone in an empty room — because „12:00 c.t.“ starts at 12:15! Only „s.t.“ means sharp!
    Haha, fast! Um zwölf Uhr sitzt du allein im leeren Raum — denn „12:00 c.t.“ beginnt erst um zwölf Uhr fünfzehn! Nur „s.t.“ bedeutet ganz pünktlich!
}
{ decoded_ct_correctly:
    # speaker: lukas
    # mood: warm
    # register: du
    # kultur: +6 :: „c.t.“ (+15 Min.) & „1. OG“ wie ein Profi entschlüsselt!
    # xray: v2=liest
    # vocab: das_viertel, das_obergeschoss, der_kurs
    # english: Spot on!! 12:15 in Room 1015 on the first floor up — you already read German university timetables like a 4th-semester local!
    Volltreffer!! Zwölf Uhr fünfzehn in Raum 1015 im ersten Obergeschoss — du liest deutsche Stundenpläne schon wie im vierten Semester!
}

# speaker: thought
# register: thought
Now let's lock in **German ordinal dates**! Remember: after `Am`, numbers 1–19 take `-ten` (`am sechzehnten Oktober`), and `erst-` gives `mein erster Deutschkurs`!

# speaker: narrator
# register: narrator
# satzbau: ep11_ordinal_datum
# vocab: der_oktober, beginnen, der_kurs
# english: Tell Lukas in clean German when your first German course starts!
Sag Lukas sauber auf Deutsch: Wann beginnt dein erster Deutschkurs?

# speaker: mina
# mood: friendly
# register: du
# xray: v2=haben;v1=Wollen
# freeze_hint_1: Your first Deutschkurs starts at 12:15 (12:00 c.t.) — so you have almost an hour free right now!
# freeze_hint_2: Answer casually in „du“ using „oder“ or „aber“ — e.g. grab coffee now and find Room 1015 together!
# freeze_hint_3: „Perfekt! Wir haben noch Zeit — wir können erst einen Kaffee trinken und dann Raum 1015 suchen!“
# english: We still have almost an hour until 12:15! Do you want to grab a quick espresso downstairs, or check out Room 1015 on the first floor first?
Wir haben noch fast eine Stunde bis zwölf Uhr fünfzehn! Wollen wir unten schnell einen Espresso trinken, oder schauen wir zuerst Raum 1015 im ersten Obergeschoss an?

+ [„Perfekt! Wir haben noch Zeit — wir können erst Raum 1015 suchen und dann einen Kaffee trinken!“]
    -> campus_plan_organized
+ [„Super Idee! Erst einen Espresso — denn mit Kaffee lerne ich viel besser Deutsch!“]
    -> campus_plan_coffee

=== campus_plan_organized ===
# speaker: mina
# mood: warm
# register: du
# kultur: +5 :: Organisierter Uni-Start auf Deutsch
# rel: mina +6
# xray: v2=suchen;v2=gibt
# vocab: das_obergeschoss, suchen, der_kaffee
# english: Very German and super organized — let us find Room 1015 first and then grab coffee!
Sehr deutsch und super organisiert — erst suchen wir Raum 1015, und dann gibt es Kaffee!

-> campus_wrapup

=== campus_plan_coffee ===
# speaker: lukas
# mood: amused
# register: du
# kultur: +6 :: Perfekter „denn“-Satz + Studenten-Humor!
# rel: lukas +6
# xray: v2=lerne;v2=geht
# vocab: denn, der_kaffee, lernen
# english: Haha, „because with coffee I learn much better“ — best German sentence of the week! Let us go!
Haha, „denn mit Kaffee lerne ich viel besser“ — bester deutscher Satz der Woche! Los geht es!

-> campus_wrapup

=== campus_wrapup ===
# speaker: mina
# mood: warm
# register: du
# phone_ping: mina_ep11_dreisam_teaser
# xray: v1=Schau;v2=feiern
# vocab: die_studienbescheinigung, die_dreisam, feiern
# english: Official Freiburg student with Semesterticket and timetable in hand! Check your phone — on Saturday we are celebrating with coffee and cake by the Dreisam river!
Offiziell an der Uni Freiburg mit Semesterticket und Stundenplan in der Hand! Schau auf dein Handy — am Samstag feiern wir mit Kaffee und Kuchen an der Dreisam!

# speaker: thought
# register: thought
# episode_complete: true
Immatrikulation stamped, Semesterticket active, Position-0 connector „denn“ mastered, and Germany's cryptic „c.t.“ (+15 min) timetable decoded! Next up: a pure Freiburg Saturday wonder episode — Kaffee & Kuchen by the Dreisam river! Episode 11: done!
-> END
