document.addEventListener('DOMContentLoaded', function() {
    const songs = [
        /*
        {
            title: "",
            artist: "",
            youtubeLink: "",
            description: "",
            tags: "",
            id:,
            favorite: false
        },
        */
        {
            title: "Blister in the Sun",
            artist: "Violent Femmes",
            youtubeLink: "https://www.youtube.com/watch?v=uCfTtHZ0Yd4",
            description: "Blister in the Sun by the Violent Femmes 3-string cigar box guitar walkthrough in open G (GDG).",
            tags: "#CBGitty, #AlternativeRock, #Rock, #3String, #CBG, #GDG",
            id: 334,
            favorite: false
        },
        {
            title: "Hallelujah",
            artist: "Leonard Cohen",
            youtubeLink: "https://www.youtube.com/watch?v=G0fRBc8V1Hk",
            description: "Leonard Cohen's Hallelujah 3-string cigar box guitar tablature walkthrough in open G (GDG).",
            tags: "#CBGitty, #Folk, #3String, #CBG, #GDG",
            id: 333,
            favorite: false
        },
        {
            title: "Smoke on the Water (Riff)",
            artist: "Deep Purple",
            youtubeLink: "https://www.youtube.com/watch?v=1ASOv8-FTr0",
            description: "Fret-by-fret 3-string cigar box guitar walkthrough of the Smoke on the Water riff in open G (GDG).",
            tags: "#CBGitty, #ClassicRock, #Rock, #3String, #CBG, #GDG, #Beginner",
            id: 332,
            favorite: false
        },
        {
            title: "Suzanne Beware of the Devil",
            artist: "Dandy Livingstone",
            youtubeLink: "https://www.youtube.com/watch?v=YqYDp6Z-YtY",
            description: "Dandy Livingstone's Suzanne Beware of the Devil ska chop breakdown on cigar box guitar.",
            tags: "#ChickenboneJohn, #Ska, #Reggae, #CBG",
            id: 331,
            favorite: false
        },
        {
            title: "Roadrunner",
            artist: "Bo Diddley / The Animals",
            youtubeLink: "https://www.youtube.com/watch?v=ITuZrfmkzqw",
            description: "How to play Roadrunner on cigar box guitar with Chickenbone John.",
            tags: "#ChickenboneJohn, #Blues, #Rock, #CBG",
            id: 330,
            favorite: false
        },
        {
            title: "A Message to You, Rudy",
            artist: "Dandy Livingstone / The Specials",
            youtubeLink: "https://www.youtube.com/watch?v=XN1XLnah-nI",
            description: "Ska chop rhythm breakdown for A Message to You, Rudy on cigar box guitar.",
            tags: "#ChickenboneJohn, #Ska, #Reggae, #CBG",
            id: 329,
            favorite: false
        },
        {
            title: "Trouble in Mind",
            artist: "Richard M. Jones",
            youtubeLink: "https://www.youtube.com/watch?v=ab6ujuXbVqo",
            description: "Trouble in Mind blues cigar box guitar lesson by Chickenbone John.",
            tags: "#ChickenboneJohn, #Blues, #CBG",
            id: 328,
            favorite: false
        },
        {
            title: "Hill Stomp",
            artist: "Robert Belfour",
            youtubeLink: "https://www.youtube.com/watch?v=XGT0Ze1XprE",
            description: "Robert Belfour's Hill Stomp cigar box guitar lesson by Chickenbone John.",
            tags: "#ChickenboneJohn, #Blues, #CBG",
            id: 327,
            favorite: false
        },
        {
            title: "Sharp Dressed Man",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=MzL4RX2G1S4",
            description: "ZZ Top's Sharp Dressed Man lesson on a 3-string guitar in GDG tuning.",
            tags: "#ChickenboneJohn, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 326,
            favorite: false
        },
        {
            title: "Pride and Joy",
            artist: "Stevie Ray Vaughan",
            youtubeLink: "https://www.youtube.com/watch?v=O1XKPvA5nUQ",
            description: "Stevie Ray Vaughan Texas-style blues shuffle Pride and Joy lesson on a 3-string cigar box guitar.",
            tags: "#ChickenboneJohn, #Blues, #ClassicRock, #Rock, #3String, #CBG",
            id: 325,
            favorite: false
        },
        {
            title: "I Gotsta Get Paid",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=VMEymsX7Zuo",
            description: "ZZ Top's I Gotsta Get Paid on a 3-string cigar box guitar.",
            tags: "#ChickenboneJohn, #Blues, #Rock, #3String, #CBG",
            id: 324,
            favorite: false
        },
        {
            title: "La Grange",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=K3Q-Q2bDHlU",
            description: "Learn to play ZZ Top's La Grange on a 3-string cigar box guitar with Chickenbone John.",
            tags: "#ChickenboneJohn, #ClassicRock, #Blues, #Rock, #3String, #CBG",
            id: 323,
            favorite: false
        },
        {
            title: "In the Pines",
            artist: "Lead Belly / Nirvana",
            youtubeLink: "https://www.youtube.com/watch?v=4G7xa5RtasQ",
            description: "Quick rundown on how to play In the Pines (Where Did You Sleep Last Night) on a 3-string cigar box guitar.",
            tags: "#ChickenboneJohn, #Blues, #Folk, #Rock, #3String, #CBG",
            id: 322,
            favorite: false
        },
        {
            title: "You Gotta Move",
            artist: "Mississippi Fred McDowell",
            youtubeLink: "https://www.youtube.com/watch?v=NpReBTjGaI0",
            description: "How to play Fred McDowell's You Gotta Move on a 3-string cigar box guitar.",
            tags: "#ChickenboneJohn, #Blues, #3String, #CBG",
            id: 321,
            favorite: false
        },
        {
            title: "Bad to the Bone",
            artist: "George Thorogood",
            youtubeLink: "https://www.youtube.com/watch?v=J0ot7D192h4",
            description: "How to play Bad to the Bone on cigar box guitar by Shane Speal.",
            tags: "#ShaneSpeal, #ClassicRock, #Blues, #Rock, #CBG",
            id: 320,
            favorite: false
        },
        {
            title: "Poor But Satisfied",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=cAleaGavDEA",
            description: "How to play the cigar box guitar hoedown song Poor But Satisfied in G7 tuning.",
            tags: "#ShaneSpeal, #Blues, #Folk, #CBG",
            id: 319,
            favorite: false
        },
        {
            title: "Dance",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=HQmx1o5a69Q",
            description: "How to play a Beatlesque cigar box guitar riff for Shane Speal's Dance.",
            tags: "#ShaneSpeal, #Rock, #CBG",
            id: 318,
            favorite: false
        },
        {
            title: "Drinkin' Beer",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=FYn4aM8IJRE",
            description: "How to play Drinkin' Beer by Shane Speal on a 4-string cigar box guitar in open F tuning.",
            tags: "#ShaneSpeal, #Blues, #4String, #CBG",
            id: 317,
            favorite: false
        },
        {
            title: "Easy (Like Sunday Morning)",
            artist: "Commodores / Lionel Richie",
            youtubeLink: "https://www.youtube.com/watch?v=R003cBikKOI",
            description: "Shane Speal cigar box guitar chord tutorial for Easy Like Sunday Morning.",
            tags: "#ShaneSpeal, #Soul, #Pop, #CBG",
            id: 316,
            favorite: false
        },
        {
            title: "Big Leg Woman",
            artist: "Freddie King",
            youtubeLink: "https://www.youtube.com/watch?v=v1EFS0zXu9c",
            description: "How to play Big Leg Woman on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 315,
            favorite: false
        },
        {
            title: "Misirlou",
            artist: "Dick Dale",
            youtubeLink: "https://www.youtube.com/watch?v=hoECiFZwudY",
            description: "How to play surf rock classic Misirlou on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #SurfRock, #Rock, #3String, #CBG",
            id: 314,
            favorite: false
        },
        {
            title: "Louie Louie",
            artist: "The Kingsmen",
            youtubeLink: "https://www.youtube.com/watch?v=S2OBQLU_S1w",
            description: "Beginner cigar box guitar picking hand lesson featuring Louie Louie.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #Beginner, #CBG",
            id: 313,
            favorite: false
        },
        {
            title: "You Shook Me All Night Long",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=TCMrzU19sZs",
            description: "How to play AC/DC's You Shook Me All Night Long on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #3String, #CBG",
            id: 312,
            favorite: false
        },
        {
            title: "Jack & Diane",
            artist: "John Mellencamp",
            youtubeLink: "https://www.youtube.com/watch?v=jSGDS0GJAAo",
            description: "How to play Jack & Diane on a 4-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #4String, #CBG",
            id: 311,
            favorite: false
        },
        {
            title: "Willie Knows",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=4LQBIVdrd-o",
            description: "Moveable bass line cigar box guitar lesson featuring Willie Knows on a 3-string CBG.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 310,
            favorite: false
        },
        {
            title: "I Ain't Superstitious",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=QqjD6lU-Rck",
            description: "How to play I Ain't Superstitious by Howlin' Wolf on cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #CBG",
            id: 309,
            favorite: false
        },
        {
            title: "Dancing Days",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=0tYVdJeRTJ4",
            description: "How to play Led Zeppelin's Dancing Days on a 4-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #4String, #CBG",
            id: 308,
            favorite: false
        },
        {
            title: "Purple Rain",
            artist: "Prince",
            youtubeLink: "https://www.youtube.com/watch?v=peZzQhfc_mw",
            description: "How to play Purple Rain using partial stubby slide chords on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Rock, #Pop, #Slide, #3String, #CBG",
            id: 307,
            favorite: false
        },
        {
            title: "Strung Out, Drunk and Busted",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=rQpiHGZArO4",
            description: "How to play Strung Out, Drunk and Busted on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 306,
            favorite: false
        },
        {
            title: "Internet Cowboys",
            artist: "Seasick Steve",
            youtubeLink: "https://www.youtube.com/watch?v=bzWP16AEsCU",
            description: "How to play Seasick Steve's Internet Cowboys on cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #Rock, #CBG",
            id: 305,
            favorite: false
        },
        {
            title: "Poor Black Mattie",
            artist: "R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=_nBXlxjBkms",
            description: "How to play R.L. Burnside's Poor Black Mattie on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 304,
            favorite: false
        },
        {
            title: "Nine Days in Jail",
            artist: "R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=W5AhzmZlBIE",
            description: "How to play R.L. Burnside's Nine Days in Jail on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 303,
            favorite: false
        },
        {
            title: "Ten Years Gone",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=VdZJwiIdXFg",
            description: "How to play Led Zeppelin's Ten Years Gone on a 4-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #4String, #CBG",
            id: 302,
            favorite: false
        },
        {
            title: "Rollin' and Tumblin' (Pt. 2)",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=MKy96JOnZaQ",
            description: "How to play Rollin' and Tumblin' on cigar box guitar part 2 by Shane Speal.",
            tags: "#ShaneSpeal, #Blues, #CBG",
            id: 301,
            favorite: false
        },
        {
            title: "Midnight Rambler",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=bNH2gs_yxMU",
            description: "How to play The Rolling Stones' Midnight Rambler on a 4-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Blues, #Rock, #4String, #CBG",
            id: 300,
            favorite: false
        },
        {
            title: "I Want to Be Loved",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=iYdPM7l5u6U",
            description: "How to play Muddy Waters' I Want to Be Loved on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 299,
            favorite: false
        },
        {
            title: "Tattoo of You",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=CsjuUjCKEc4",
            description: "Shane Speal demonstrates how to play Tattoo of You on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 298,
            favorite: false
        },
        {
            title: "I Can't Be Satisfied",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=IvR1hYCgQqI",
            description: "How to play Muddy Waters' I Can't Be Satisfied on cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #CBG",
            id: 297,
            favorite: false
        },
        {
            title: "I'm So Lonesome I Could Cry",
            artist: "Hank Williams",
            youtubeLink: "https://www.youtube.com/watch?v=bhn6SQCcnbo",
            description: "Lesson for Hank Williams' I'm So Lonesome I Could Cry on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Country, #3String, #CBG",
            id: 296,
            favorite: false
        },
        {
            title: "Back Door Man",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=0w3BjoXIzOc",
            description: "How to play Howlin' Wolf's Back Door Man on a 3-string cigar box guitar in open E (EBE).",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG, #EBE",
            id: 295,
            favorite: false
        },
        {
            title: "Honky Tonk Women",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=_dI3OAO25lE",
            description: "How to play Honky Tonk Women on a 3-string cigar box guitar by Shane Speal.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #3String, #CBG",
            id: 294,
            favorite: false
        },
        {
            title: "Smokestack Lightnin'",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=6oBunVuRSZc",
            description: "How to play Howlin' Wolf's Smokestack Lightnin' on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 293,
            favorite: false
        },
        {
            title: "Jesus Is Coming Soon",
            artist: "Blind Willie Johnson",
            youtubeLink: "https://www.youtube.com/watch?v=8kAM8jH8PF0",
            description: "3-string cigar box guitar riff lesson for Jesus Is Coming Soon.",
            tags: "#ShaneSpeal, #Blues, #Gospel, #3String, #CBG",
            id: 292,
            favorite: false
        },
        {
            title: "That's All",
            artist: "Seasick Steve",
            youtubeLink: "https://www.youtube.com/watch?v=BAT2GS4TT5I",
            description: "How to play Seasick Steve's That's All on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 291,
            favorite: false
        },
        {
            title: "Preaching Blues",
            artist: "Robert Johnson",
            youtubeLink: "https://www.youtube.com/watch?v=yeMMLDFImws",
            description: "How to play Robert Johnson's Preaching Blues on a 3-string cigar box guitar in open E (EBE).",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG, #EBE",
            id: 290,
            favorite: false
        },
        {
            title: "Mother Leeds",
            artist: "Shane Speal",
            youtubeLink: "https://www.youtube.com/watch?v=vUstl8PMlY0",
            description: "EEB tuning 3-string cigar box guitar lesson with Mother Leeds by Shane Speal.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 289,
            favorite: false
        },
        {
            title: "Cut My Wings",
            artist: "Seasick Steve",
            youtubeLink: "https://www.youtube.com/watch?v=tpmIb2u-5LI",
            description: "How to play Seasick Steve's Cut My Wings on cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #CBG",
            id: 288,
            favorite: false
        },
        {
            title: "When the Levee Breaks",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=LoN193lehos",
            description: "How to play Led Zeppelin's When the Levee Breaks on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Blues, #Rock, #3String, #CBG",
            id: 287,
            favorite: false
        },
        {
            title: "Born Under a Bad Sign",
            artist: "Albert King",
            youtubeLink: "https://www.youtube.com/watch?v=5b6mL-0r8Bk",
            description: "How to play Born Under a Bad Sign on cigar box guitar by Shane Speal.",
            tags: "#ShaneSpeal, #Blues, #CBG",
            id: 286,
            favorite: false
        },
        {
            title: "Slow Ride",
            artist: "Foghat",
            youtubeLink: "https://www.youtube.com/watch?v=MLClmIf4FnI",
            description: "How to play Foghat's Slow Ride (rhythm lesson) on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #3String, #CBG",
            id: 285,
            favorite: false
        },
        {
            title: "Asked Her for Water",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=hnIU6Pu_yMI",
            description: "How to play Howlin' Wolf's Asked Her for Water on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 284,
            favorite: false
        },
        {
            title: "Little Red Rooster",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=1kGruh09fIM",
            description: "How to play Little Red Rooster on a 3-string cigar box guitar by Shane Speal.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 283,
            favorite: false
        },
        {
            title: "Shake 'Em on Down",
            artist: "R.L. Burnside / Samantha Fish",
            youtubeLink: "https://www.youtube.com/watch?v=VLVFRUVHIWQ",
            description: "How to play Shake 'Em on Down on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 282,
            favorite: false
        },
        {
            title: "The Star-Spangled Banner",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=K9faTUOFI6c",
            description: "How to play The Star-Spangled Banner on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Traditional, #Patriotic, #3String, #CBG",
            id: 281,
            favorite: false
        },
        {
            title: "Thunderstruck",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=0KR916LW_OU",
            description: "How to play AC/DC's Thunderstruck on cigar box guitar.",
            tags: "#ShaneSpeal, #ClassicRock, #Rock, #CBG",
            id: 280,
            favorite: false
        },
        {
            title: "Rollin' and Tumblin' (Pt. 1)",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=BoPXQRIfglk",
            description: "How to play Rollin' and Tumblin' on cigar box guitar part 1 by Shane Speal.",
            tags: "#ShaneSpeal, #Blues, #CBG",
            id: 279,
            favorite: false
        },
        {
            title: "Dog House Boogie",
            artist: "Seasick Steve",
            youtubeLink: "https://www.youtube.com/watch?v=snxPv5Z_8PQ",
            description: "How to play Seasick Steve's Dog House Boogie on a 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #3String, #CBG",
            id: 278,
            favorite: false
        },
        {
            title: "Don't Know Why She Love Me But She Do",
            artist: "Seasick Steve",
            youtubeLink: "https://www.youtube.com/watch?v=2oBHbmXzrTo",
            description: "How to play Seasick Steve's Don't Know Why She Love Me But She Do on a 4-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #4String, #CBG",
            id: 277,
            favorite: false
        },
        {
            title: "Personal Jesus",
            artist: "Depeche Mode",
            youtubeLink: "https://www.youtube.com/watch?v=PZ4MkJCGn-E",
            description: "Personal Jesus played John Lee Hooker style on an open G (GDG) 3-string cigar box guitar.",
            tags: "#ShaneSpeal, #Blues, #Rock, #3String, #CBG, #GDG",
            id: 276,
            favorite: false
        },
        {
            title: "Sweet Caroline",
            artist: "Neil Diamond",
            youtubeLink: "https://www.youtube.com/watch?v=S6IgcYFxqvo",
            description: "Neil Diamond Sweet Caroline cover and 4-string cigar box guitar lesson.",
            tags: "#ThatBeardedGuitarGuy, #ClassicRock, #Pop, #Rock, #4String, #CBG",
            id: 275,
            favorite: false
        },
        {
            title: "Here Comes the Sun",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=-cuQ0gR3uk8",
            description: "The Beatles Here Comes the Sun cover and tutorial for 4-string cigar box guitar.",
            tags: "#ThatBeardedGuitarGuy, #ClassicRock, #Rock, #4String, #CBG",
            id: 274,
            favorite: false
        },
        {
            title: "Kryptonite",
            artist: "3 Doors Down",
            youtubeLink: "https://www.youtube.com/watch?v=RNpY5AxZgtM",
            description: "Learn how to play Kryptonite by 3 Doors Down on a 4-string cigar box guitar.",
            tags: "#ThatBeardedGuitarGuy, #AlternativeRock, #Rock, #4String, #CBG",
            id: 273,
            favorite: false
        },
        {
            title: "Imagine",
            artist: "John Lennon",
            youtubeLink: "https://www.youtube.com/watch?v=0z3yMcqsQa8",
            description: "John Lennon Imagine 4-string cigar box guitar cover and tutorial with tabs.",
            tags: "#ThatBeardedGuitarGuy, #ClassicRock, #Rock, #4String, #CBG",
            id: 272,
            favorite: false
        },
        {
            title: "Lookin' Out My Back Door",
            artist: "Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=7ZFESVrnnUY",
            description: "Easy 4-string cigar box guitar lesson for Creedence Clearwater Revival's Lookin' Out My Back Door.",
            tags: "#ThatBeardedGuitarGuy, #ClassicRock, #Country, #Rock, #4String, #CBG, #Beginner",
            id: 271,
            favorite: false
        },
        {
            title: "Kiss from a Rose",
            artist: "Seal",
            youtubeLink: "https://www.youtube.com/watch?v=1YWrLWR6pOI",
            description: "Seal's Kiss from a Rose 4-string cigar box guitar tutorial with tabs.",
            tags: "#ThatBeardedGuitarGuy, #Pop, #Rock, #4String, #CBG",
            id: 270,
            favorite: false
        },
        {
            title: "Bad Moon Rising (4-String)",
            artist: "Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=rz8BSc6MoqM",
            description: "Bad Moon Rising 4-string cigar box guitar lesson with on-screen tabs.",
            tags: "#ThatBeardedGuitarGuy, #ClassicRock, #Rock, #4String, #CBG, #Beginner",
            id: 269,
            favorite: false
        },
        {
            title: "Take Me Home, Country Roads (4-String)",
            artist: "John Denver",
            youtubeLink: "https://www.youtube.com/watch?v=c_9PlVw0s8w",
            description: "Easy 4-string slide cigar box guitar lesson for Take Me Home, Country Roads with on-screen tabs.",
            tags: "#ThatBeardedGuitarGuy, #Country, #Folk, #Slide, #4String, #CBG, #Beginner",
            id: 268,
            favorite: false
        },
        {
            title: "Greensleeves",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=0Ofcs4YMcB8",
            description: "4-string cigar box guitar arrangement of Greensleeves in GDGB tuning with tab.",
            tags: "#BrentRobitaille, #Traditional, #Celtic, #4String, #CBG, #GDGB",
            id: 267,
            favorite: false
        },
        {
            title: "Rock and Roll, Hoochie Koo",
            artist: "Rick Derringer",
            youtubeLink: "https://www.youtube.com/watch?v=HJwt_TE_Hns",
            description: "Rick Derringer Rock and Roll, Hoochie Koo on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 266,
            favorite: false
        },
        {
            title: "Hawaii Five-O Theme",
            artist: "The Ventures",
            youtubeLink: "https://www.youtube.com/watch?v=xU6LdRAUjqU",
            description: "Hawaii Five-O TV theme on a 3-string cigar box guitar with tabs, notes, and chords.",
            tags: "#BrentRobitaille, #SurfRock, #TVTheme, #Rock, #3String, #CBG",
            id: 265,
            favorite: false
        },
        {
            title: "Blackbird",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=UmdmRsfwluQ",
            description: "The Beatles' Blackbird arranged for 3-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #ClassicRock, #Folk, #Rock, #3String, #CBG",
            id: 264,
            favorite: false
        },
        {
            title: "Hewlett",
            artist: "Turlough O'Carolan",
            youtubeLink: "https://www.youtube.com/watch?v=Yc_6VEV2eYQ",
            description: "Celtic Collection: Hewlett arranged for 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #Celtic, #Traditional, #3String, #CBG, #GDG",
            id: 263,
            favorite: false
        },
        {
            title: "Black Dog",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=Z8DXRTpx2B8",
            description: "Led Zeppelin Black Dog on a 4-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #4String, #CBG",
            id: 262,
            favorite: false
        },
        {
            title: "Ticket to Ride",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=RgRQO-n6Eoo",
            description: "The Beatles Ticket to Ride on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 261,
            favorite: false
        },
        {
            title: "Thank God I'm a Country Boy",
            artist: "John Denver",
            youtubeLink: "https://www.youtube.com/watch?v=7NY-6p-bJ7A",
            description: "John Denver Thank God I'm a Country Boy on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #Country, #3String, #CBG, #GDG",
            id: 260,
            favorite: false
        },
        {
            title: "Braveheart Theme",
            artist: "James Horner",
            youtubeLink: "https://www.youtube.com/watch?v=h1EuTdj3l68",
            description: "Braveheart movie theme arranged for 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #MovieTheme, #Celtic, #3String, #CBG, #GDG",
            id: 259,
            favorite: false
        },
        {
            title: "Gold on the Ceiling",
            artist: "The Black Keys",
            youtubeLink: "https://www.youtube.com/watch?v=sWsOzzJ9LTk",
            description: "The Black Keys Gold on the Ceiling for 3-string and 4-string cigar box guitar.",
            tags: "#BrentRobitaille, #Rock, #Blues, #3String, #4String, #CBG",
            id: 258,
            favorite: false
        },
        {
            title: "Pipeline",
            artist: "The Chantays",
            youtubeLink: "https://www.youtube.com/watch?v=2C1YXqXh1IU",
            description: "The Chantays Pipeline on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #SurfRock, #Rock, #3String, #CBG, #GDG",
            id: 257,
            favorite: false
        },
        {
            title: "Basin Street Blues",
            artist: "Spencer Williams",
            youtubeLink: "https://www.youtube.com/watch?v=LsarVpPXg6s",
            description: "Basin Street Blues arranged for 4-string cigar box guitar in GDGB.",
            tags: "#BrentRobitaille, #Blues, #Jazz, #4String, #CBG, #GDGB",
            id: 256,
            favorite: false
        },
        {
            title: "Rebel Rouser",
            artist: "Duane Eddy",
            youtubeLink: "https://www.youtube.com/watch?v=E4Vkfg0eFGo",
            description: "Duane Eddy Rebel Rouser on a 3-string cigar box guitar.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG",
            id: 255,
            favorite: false
        },
        {
            title: "Hey Hey, My My (Into the Black)",
            artist: "Neil Young",
            youtubeLink: "https://www.youtube.com/watch?v=AkCKKq9naOA",
            description: "Neil Young Hey Hey, My My on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 254,
            favorite: false
        },
        {
            title: "Skye Boat Song",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=P51RHOa0Jeo",
            description: "Skye Boat Song arranged for 4-string cigar box guitar in GDGB.",
            tags: "#BrentRobitaille, #Celtic, #Traditional, #4String, #CBG, #GDGB",
            id: 253,
            favorite: false
        },
        {
            title: "Kesh Jig",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=KbHuugYZT7w",
            description: "Traditional Irish Kesh Jig on a 3-string cigar box guitar.",
            tags: "#BrentRobitaille, #Celtic, #Traditional, #3String, #CBG",
            id: 252,
            favorite: false
        },
        {
            title: "The Last of Us Theme",
            artist: "Gustavo Santaolalla",
            youtubeLink: "https://www.youtube.com/watch?v=pmOwqh8KH54",
            description: "The Last of Us theme on a 3-string cigar box guitar in GBE tuning.",
            tags: "#BrentRobitaille, #MovieTheme, #TVTheme, #3String, #CBG, #GBE",
            id: 251,
            favorite: false
        },
        {
            title: "Oh, Pretty Woman",
            artist: "Roy Orbison",
            youtubeLink: "https://www.youtube.com/watch?v=OBkb6bLo238",
            description: "Roy Orbison Oh, Pretty Woman on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 250,
            favorite: false
        },
        {
            title: "Amazing Grace (4-String)",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=xXcRot2Cjxs",
            description: "Amazing Grace arranged for 4-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #Gospel, #Traditional, #4String, #CBG",
            id: 249,
            favorite: false
        },
        {
            title: "Saint Louis Blues",
            artist: "W.C. Handy",
            youtubeLink: "https://www.youtube.com/watch?v=tmP9yBe5nyE",
            description: "Saint Louis Blues arranged for 4-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #Blues, #Jazz, #4String, #CBG",
            id: 248,
            favorite: false
        },
        {
            title: "Creep",
            artist: "Radiohead",
            youtubeLink: "https://www.youtube.com/watch?v=FoYspkqc5uI",
            description: "Radiohead Creep arranged for 4-string cigar box guitar in GDGB.",
            tags: "#BrentRobitaille, #AlternativeRock, #Rock, #4String, #CBG, #GDGB",
            id: 247,
            favorite: false
        },
        {
            title: "Wish You Were Here (4-String)",
            artist: "Pink Floyd",
            youtubeLink: "https://www.youtube.com/watch?v=N37DIm297xU",
            description: "Pink Floyd Wish You Were Here 4-string cigar box guitar tab and chords in GDGB.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #4String, #CBG, #GDGB",
            id: 246,
            favorite: false
        },
        {
            title: "Stand by Me",
            artist: "Ben E. King",
            youtubeLink: "https://www.youtube.com/watch?v=AOhJUlsmc-s",
            description: "Ben E. King Stand by Me on a 3-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #Soul, #ClassicRock, #3String, #CBG",
            id: 245,
            favorite: false
        },
        {
            title: "Hoochie Coochie Man",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=y3j6tZDH9-E",
            description: "Muddy Waters I'm Your Hoochie Coochie Man 3-string cigar box guitar tab and chords.",
            tags: "#BrentRobitaille, #Blues, #3String, #CBG",
            id: 244,
            favorite: false
        },
        {
            title: "After the Battle of Aughrim",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=cwrBW8DI308",
            description: "Celtic Collection: After the Battle of Aughrim on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #Celtic, #Traditional, #3String, #CBG, #GDG",
            id: 243,
            favorite: false
        },
        {
            title: "Tennessee Waltz",
            artist: "Patti Page",
            youtubeLink: "https://www.youtube.com/watch?v=rpb1Crl-bAM",
            description: "Tennessee Waltz cigar box guitar tab, chords, and lyrics.",
            tags: "#BrentRobitaille, #Country, #Traditional, #3String, #4String, #CBG",
            id: 242,
            favorite: false
        },
        {
            title: "Whiskey in the Jar",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=1YmslwkDL-0",
            description: "Whiskey in the Jar arranged for 4-string cigar box guitar.",
            tags: "#BrentRobitaille, #Celtic, #Folk, #4String, #CBG",
            id: 241,
            favorite: false
        },
        {
            title: "The Long Black Veil",
            artist: "Lefty Frizzell / Johnny Cash",
            youtubeLink: "https://www.youtube.com/watch?v=NhtyK3fCfSo",
            description: "The Long Black Veil cigar box guitar tab, chords, and lyrics.",
            tags: "#BrentRobitaille, #Country, #Folk, #3String, #4String, #CBG",
            id: 240,
            favorite: false
        },
        {
            title: "What a Wonderful World",
            artist: "Louis Armstrong",
            youtubeLink: "https://www.youtube.com/watch?v=K5lVR1QY0xI",
            description: "What a Wonderful World cigar box guitar tab, notes, chords, and lyrics in GDG.",
            tags: "#BrentRobitaille, #Jazz, #Pop, #3String, #CBG, #GDG",
            id: 239,
            favorite: false
        },
        {
            title: "Purple Haze (4-String)",
            artist: "Jimi Hendrix",
            youtubeLink: "https://www.youtube.com/watch?v=-eiq0I65lyw",
            description: "Jimi Hendrix Purple Haze 4-string cigar box guitar in GDGB tuning.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #4String, #CBG, #GDGB",
            id: 238,
            favorite: false
        },
        {
            title: "Midnight",
            artist: "John Dowland",
            youtubeLink: "https://www.youtube.com/watch?v=P8bDs9qyYHc",
            description: "John Dowland's Midnight classical arrangement for cigar box guitar.",
            tags: "#BrentRobitaille, #Classical, #CBG",
            id: 237,
            favorite: false
        },
        {
            title: "Danny Boy",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=Z2yY8_HZ4RQ",
            description: "Celtic Collection: Danny Boy on a 3-string cigar box guitar.",
            tags: "#BrentRobitaille, #Celtic, #Traditional, #3String, #CBG",
            id: 236,
            favorite: false
        },
        {
            title: "Walk, Don't Run",
            artist: "The Ventures",
            youtubeLink: "https://www.youtube.com/watch?v=JWoCBnLiRi4",
            description: "The Ventures Walk, Don't Run on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #SurfRock, #Rock, #3String, #CBG, #GDG",
            id: 235,
            favorite: false
        },
        {
            title: "Nobody Knows the Trouble I've Seen",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=VKlrpCj5O2w",
            description: "Nobody Knows the Trouble I've Seen on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #Blues, #Gospel, #Traditional, #3String, #CBG, #GDG",
            id: 234,
            favorite: false
        },
        {
            title: "Hallelujah",
            artist: "Leonard Cohen",
            youtubeLink: "https://www.youtube.com/watch?v=Xkfh7fPu6Y4",
            description: "Leonard Cohen Hallelujah cigar box guitar tab and chords in GDG.",
            tags: "#BrentRobitaille, #Folk, #3String, #CBG, #GDG",
            id: 233,
            favorite: false
        },
        {
            title: "Sunshine of Your Love",
            artist: "Cream",
            youtubeLink: "https://www.youtube.com/watch?v=1hL3512H1P4",
            description: "Cream Sunshine of Your Love 3-string cigar box guitar tab in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 232,
            favorite: false
        },
        {
            title: "Hide Away",
            artist: "Freddie King",
            youtubeLink: "https://www.youtube.com/watch?v=7jiXSWgyUQU",
            description: "Freddie King Hide Away 3-string cigar box guitar lesson in open E tuning.",
            tags: "#BrentRobitaille, #Blues, #3String, #CBG, #EBE",
            id: 231,
            favorite: false
        },
        {
            title: "Another Brick in the Wall",
            artist: "Pink Floyd",
            youtubeLink: "https://www.youtube.com/watch?v=_zewAYchqLQ",
            description: "Pink Floyd Another Brick in the Wall on a 3-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG",
            id: 230,
            favorite: false
        },
        {
            title: "I Walk the Line",
            artist: "Johnny Cash",
            youtubeLink: "https://www.youtube.com/watch?v=nmC576O7W1M",
            description: "Johnny Cash I Walk the Line 3-string cigar box guitar tab and chords.",
            tags: "#BrentRobitaille, #Country, #3String, #CBG",
            id: 229,
            favorite: false
        },
        {
            title: "Wicked Game",
            artist: "Chris Isaak",
            youtubeLink: "https://www.youtube.com/watch?v=lwNk5Asokfw",
            description: "Chris Isaak Wicked Game on a 3-string cigar box guitar with tab.",
            tags: "#BrentRobitaille, #Rock, #3String, #CBG",
            id: 228,
            favorite: false
        },
        {
            title: "Albatross",
            artist: "Fleetwood Mac",
            youtubeLink: "https://www.youtube.com/watch?v=2bQeV2UXWUs",
            description: "Fleetwood Mac Albatross arranged for 3-string cigar box guitar.",
            tags: "#BrentRobitaille, #ClassicRock, #Blues, #Rock, #3String, #CBG",
            id: 227,
            favorite: false
        },
        {
            title: "Dust in the Wind",
            artist: "Kansas",
            youtubeLink: "https://www.youtube.com/watch?v=iqxrQhNs2fc",
            description: "Kansas Dust in the Wind 3-string cigar box guitar tab and notes in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 226,
            favorite: false
        },
        {
            title: "Spanish Romance",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=V5lIv2hIumk",
            description: "Spanish Romance classical arrangement for 3-string and 4-string cigar box guitar.",
            tags: "#BrentRobitaille, #Classical, #3String, #4String, #CBG",
            id: 225,
            favorite: false
        },
        {
            title: "Worried Man Blues",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=LxWvhNMfhdo",
            description: "Worried Man Blues cigar box guitar tab, notes, and chords.",
            tags: "#BrentRobitaille, #Blues, #Folk, #Traditional, #CBG",
            id: 224,
            favorite: false
        },
        {
            title: "The Thrill Is Gone",
            artist: "B.B. King",
            youtubeLink: "https://www.youtube.com/watch?v=oLUYLLtAILo",
            description: "B.B. King The Thrill Is Gone 3-string cigar box guitar lesson in GDG.",
            tags: "#BrentRobitaille, #Blues, #3String, #CBG, #GDG",
            id: 223,
            favorite: false
        },
        {
            title: "The Water Is Wide",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=MgwxyCZnWKo",
            description: "The Water Is Wide cigar box guitar tab, notes, and chords.",
            tags: "#BrentRobitaille, #Folk, #Traditional, #3String, #4String, #CBG",
            id: 222,
            favorite: false
        },
        {
            title: "Cross Road Blues",
            artist: "Cream",
            youtubeLink: "https://www.youtube.com/watch?v=92wqf8OG03Q",
            description: "Cream Cross Road Blues on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #Blues, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 221,
            favorite: false
        },
        {
            title: "Back in Black",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=qfUarG5PmbQ",
            description: "AC/DC Back in Black on a 3-string cigar box guitar in GDG.",
            tags: "#BrentRobitaille, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 220,
            favorite: false
        },
        {
            title: "Tennessee Whiskey",
            artist: "Chris Stapleton",
            youtubeLink: "https://www.youtube.com/watch?v=UPpeBwtMDTw",
            description: "Chris Stapleton Tennessee Whiskey 3-string cigar box guitar tab.",
            tags: "#BrentRobitaille, #Country, #3String, #CBG",
            id: 219,
            favorite: false
        },
        {
            title: "House of the Rising Sun",
            artist: "The Animals",
            youtubeLink: "https://www.youtube.com/watch?v=regefIKQsw0",
            description: "House of the Rising Sun slide cigar box guitar tab, notes, and chords.",
            tags: "#BrentRobitaille, #ClassicRock, #Folk, #Slide, #Rock, #3String, #4String, #CBG",
            id: 218,
            favorite: false
        },
        {
            title: "Swing Low, Sweet Chariot",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=fxt6mWeriLg",
            description: "How to play Swing Low, Sweet Chariot on a 3-string cigar box guitar.",
            tags: "#GlennWatt, #Gospel, #Traditional, #3String, #CBG",
            id: 217,
            favorite: false
        },
        {
            title: "Friend of the Devil (Main Riff)",
            artist: "Grateful Dead",
            youtubeLink: "https://www.youtube.com/watch?v=EOiU60jLlww",
            description: "Learn to play the main riff of Friend of the Devil on a 3-string cigar box guitar.",
            tags: "#GlennWatt, #ClassicRock, #Folk, #Rock, #3String, #CBG",
            id: 216,
            favorite: false
        },
        {
            title: "Auld Lang Syne",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=1tAlch_6R4M",
            description: "1-finger beginner 3-string cigar box guitar lesson for Auld Lang Syne.",
            tags: "#GlennWatt, #Holiday, #Traditional, #3String, #CBG, #Beginner",
            id: 215,
            favorite: false
        },
        {
            title: "Little Bitty",
            artist: "Alan Jackson",
            youtubeLink: "https://www.youtube.com/watch?v=LdSuwQ0BFvI",
            description: "1-finger 3-string cigar box guitar lesson for Alan Jackson's Little Bitty.",
            tags: "#GlennWatt, #Country, #3String, #CBG, #Beginner",
            id: 214,
            favorite: false
        },
        {
            title: "Buy Me a Boat",
            artist: "Chris Janson",
            youtubeLink: "https://www.youtube.com/watch?v=LO727lf90I8",
            description: "1-finger 3-string cigar box guitar lesson for Chris Janson's Buy Me a Boat.",
            tags: "#GlennWatt, #Country, #3String, #CBG, #Beginner",
            id: 213,
            favorite: false
        },
        {
            title: "Body Like a Back Road",
            artist: "Sam Hunt",
            youtubeLink: "https://www.youtube.com/watch?v=EgwpFE9Dvns",
            description: "3-string cigar box guitar lesson for Sam Hunt's Body Like a Back Road.",
            tags: "#GlennWatt, #Country, #3String, #CBG",
            id: 212,
            favorite: false
        },
        {
            title: "Mama Tried",
            artist: "Merle Haggard",
            youtubeLink: "https://www.youtube.com/watch?v=KympyI39uTU",
            description: "1-finger 3-string cigar box guitar lesson for Merle Haggard's Mama Tried.",
            tags: "#GlennWatt, #Country, #3String, #CBG, #Beginner",
            id: 211,
            favorite: false
        },
        {
            title: "Hero",
            artist: "Foo Fighters",
            youtubeLink: "https://www.youtube.com/watch?v=uDQMxcpFsjs",
            description: "60-second 1-finger 3-string cigar box guitar lesson for Hero.",
            tags: "#GlennWatt, #Rock, #3String, #CBG, #Beginner",
            id: 210,
            favorite: false
        },
        {
            title: "Shotgun Rider",
            artist: "Tim McGraw",
            youtubeLink: "https://www.youtube.com/watch?v=UyKLkk-1MHo",
            description: "1-finger 3-string cigar box guitar lesson for Tim McGraw's Shotgun Rider.",
            tags: "#GlennWatt, #Country, #3String, #CBG, #Beginner",
            id: 209,
            favorite: false
        },
        {
            title: "Take It on the Run",
            artist: "REO Speedwagon",
            youtubeLink: "https://www.youtube.com/watch?v=3kxje1MMMb8",
            description: "1-finger 3-string cigar box guitar lesson for REO Speedwagon's Take It on the Run.",
            tags: "#GlennWatt, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 208,
            favorite: false
        },
        {
            title: "Jingle Bells",
            artist: "James Lord Pierpont",
            youtubeLink: "https://www.youtube.com/watch?v=0lT_4TPOwMA",
            description: "1-finger 3-string cigar box guitar lesson for Jingle Bells.",
            tags: "#GlennWatt, #Christmas, #Holiday, #3String, #CBG, #Beginner",
            id: 207,
            favorite: false
        },
        {
            title: "Your Cheatin' Heart (1-Finger)",
            artist: "Hank Williams",
            youtubeLink: "https://www.youtube.com/watch?v=hHAFW_PSVuM",
            description: "1-finger 3-string cigar box guitar lesson for Hank Williams' Your Cheatin' Heart.",
            tags: "#GlennWatt, #Country, #3String, #CBG, #Beginner",
            id: 206,
            favorite: false
        },
        {
            title: "You'll Never Leave Harlan Alive",
            artist: "Darrell Scott",
            youtubeLink: "https://www.youtube.com/watch?v=3PLQt3KksS0",
            description: "1-finger 3-string cigar box guitar lesson for You'll Never Leave Harlan Alive.",
            tags: "#GlennWatt, #Country, #Folk, #3String, #CBG, #Beginner",
            id: 205,
            favorite: false
        },
        {
            title: "I'll Fly Away",
            artist: "Albert E. Brumley",
            youtubeLink: "https://www.youtube.com/watch?v=ybYcR80fdtE",
            description: "3-string cigar box guitar lesson for I'll Fly Away.",
            tags: "#GlennWatt, #Gospel, #Traditional, #3String, #CBG",
            id: 204,
            favorite: false
        },
        {
            title: "Teach Your Children",
            artist: "Crosby, Stills, Nash & Young",
            youtubeLink: "https://www.youtube.com/watch?v=xEC60qfz1Dw",
            description: "1-finger 3-string cigar box guitar lesson for Teach Your Children.",
            tags: "#GlennWatt, #ClassicRock, #Folk, #Rock, #3String, #CBG, #Beginner",
            id: 203,
            favorite: false
        },
        {
            title: "Cotton Fields",
            artist: "Lead Belly / Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=ed0GMd9_E28",
            description: "3-string cigar box guitar lesson for Cotton Fields.",
            tags: "#GlennWatt, #Folk, #Country, #Blues, #3String, #CBG",
            id: 202,
            favorite: false
        },
        {
            title: "Blackbird",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=v38L9VBgj7c",
            description: "How to play The Beatles' Blackbird on a 3-string cigar box guitar.",
            tags: "#GlennWatt, #ClassicRock, #Folk, #Rock, #3String, #CBG",
            id: 201,
            favorite: false
        },
        {
            title: "Your Cheatin' Heart",
            artist: "Hank Williams",
            youtubeLink: "https://www.youtube.com/watch?v=bswbG5ZQT3Q",
            description: "How to play Hank Williams' Your Cheatin' Heart on a 3-string cigar box guitar.",
            tags: "#GlennWatt, #Country, #3String, #CBG",
            id: 200,
            favorite: false
        },
        {
            title: "Down to the River to Pray",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=nOLNaKgroEI",
            description: "3-string cigar box guitar lesson for Down to the River to Pray.",
            tags: "#GlennWatt, #Gospel, #Folk, #Traditional, #3String, #CBG",
            id: 199,
            favorite: false
        },
        {
            title: "Amazing Grace",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=avicKFaig2c",
            description: "1-finger 3-string cigar box guitar lesson for Amazing Grace.",
            tags: "#GlennWatt, #Gospel, #Traditional, #3String, #CBG, #Beginner",
            id: 198,
            favorite: false
        },
        {
            title: "I'm So Lonesome I Could Cry",
            artist: "Hank Williams",
            youtubeLink: "https://www.youtube.com/watch?v=AwiS_tOrHxg",
            description: "How to play Hank Williams' I'm So Lonesome I Could Cry on a 3-string cigar box guitar.",
            tags: "#GlennWatt, #Country, #3String, #CBG",
            id: 197,
            favorite: false
        },
        {
            title: "Yesterday",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=5EtirEuZda4",
            description: "1-finger 3-string cigar box guitar lesson for The Beatles' Yesterday.",
            tags: "#GlennWatt, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 196,
            favorite: false
        },
        {
            title: "Sanford and Son Theme",
            artist: "Quincy Jones",
            youtubeLink: "https://www.youtube.com/watch?v=1f6H8hi1i2Q",
            description: "3-string cigar box guitar lesson for the Sanford & Son TV theme.",
            tags: "#GlennWatt, #TVTheme, #Funk, #Blues, #3String, #CBG",
            id: 195,
            favorite: false
        },
        {
            title: "Summer of '69",
            artist: "Bryan Adams",
            youtubeLink: "https://www.youtube.com/watch?v=Exhxqvuat2Q",
            description: "1-finger 3-string cigar box guitar lesson for Bryan Adams' Summer of '69.",
            tags: "#GlennWatt, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 194,
            favorite: false
        },
        {
            title: "Take Me Home, Country Roads",
            artist: "John Denver",
            youtubeLink: "https://www.youtube.com/watch?v=4SllWzPwXF4",
            description: "1-finger 3-string cigar box guitar lesson for John Denver's Take Me Home, Country Roads.",
            tags: "#GlennWatt, #Country, #Folk, #3String, #CBG, #Beginner",
            id: 193,
            favorite: false
        },
        {
            title: "Wagon Wheel",
            artist: "Old Crow Medicine Show",
            youtubeLink: "https://www.youtube.com/watch?v=kg2FX6lk09g",
            description: "1-finger 3-string cigar box guitar lesson for Wagon Wheel.",
            tags: "#GlennWatt, #Country, #Folk, #3String, #CBG, #Beginner",
            id: 192,
            favorite: false
        },
        {
            title: "House of the Rising Sun",
            artist: "The Animals",
            youtubeLink: "https://www.youtube.com/watch?v=pv_SsX-Cdfo",
            description: "How to play House of the Rising Sun on a 3-string cigar box guitar.",
            tags: "#GlennWatt, #ClassicRock, #Folk, #Rock, #3String, #CBG",
            id: 191,
            favorite: false
        },
        {
            title: "Bad Moon Rising",
            artist: "Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=ydfH69uqJ9Q",
            description: "1-finger 3-string cigar box guitar lesson for Creedence Clearwater Revival's Bad Moon Rising.",
            tags: "#GlennWatt, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 190,
            favorite: false
        },
        {
            title: "Porch Song",
            artist: "Mike Snowden",
            youtubeLink: "https://www.youtube.com/watch?v=EyFijbfwJEM",
            description: "Mike Snowden Porch Song right-hand / pick-hand cigar box guitar lesson.",
            tags: "#MikeSnowden, #Blues, #3String, #CBG",
            id: 189,
            favorite: false
        },
        {
            title: "Mercy, Mercy, Mercy",
            artist: "Cannonball Adderley",
            youtubeLink: "https://www.youtube.com/watch?v=m9nGngzXqxY",
            description: "How to play Mercy, Mercy, Mercy by Cannonball Adderley on a 3-string cigar box guitar in open G (GDG).",
            tags: "#MikeSnowden, #Jazz, #Soul, #3String, #CBG, #GDG",
            id: 188,
            favorite: false
        },
        {
            title: "Shred the Gnar",
            artist: "Mike Snowden",
            youtubeLink: "https://www.youtube.com/watch?v=9XgDj7VYO7M",
            description: "How to play Shred the Gnar on a 3-string cigar box guitar tuned to open G (GDG).",
            tags: "#MikeSnowden, #Rock, #3String, #CBG, #GDG",
            id: 187,
            favorite: false
        },
        {
            title: "Georgia Mountain Train",
            artist: "Mike Snowden",
            youtubeLink: "https://www.youtube.com/watch?v=y05GFzLRHiA",
            description: "How to play Georgia Mountain Train on a 3-string cigar box guitar with Mike Snowden.",
            tags: "#MikeSnowden, #Blues, #3String, #CBG",
            id: 186,
            favorite: false
        },
        {
            title: "Free Fallin'",
            artist: "Tom Petty",
            youtubeLink: "https://www.youtube.com/watch?v=IN83SeCt8Tg",
            description: "How to play Free Fallin' by Tom Petty on a 3-string cigar box guitar in open G (GDG).",
            tags: "#MikeSnowden, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 185,
            favorite: false
        },
        {
            title: "Cissy Strut",
            artist: "The Meters",
            youtubeLink: "https://www.youtube.com/watch?v=BI5KR9EN1P0",
            description: "How to play The Cissy Strut by The Meters on a 3-string cigar box guitar with Mike Snowden.",
            tags: "#MikeSnowden, #Funk, #Blues, #3String, #CBG",
            id: 184,
            favorite: false
        },
        {
            title: "I'm a King Bee",
            artist: "Slim Harpo",
            youtubeLink: "https://www.youtube.com/watch?v=6UkktmTNhZY",
            description: "How to play I'm a King Bee by Slim Harpo in open G on a 3-string cigar box guitar.",
            tags: "#MikeSnowden, #Blues, #3String, #CBG, #GDG",
            id: 183,
            favorite: false
        },
        {
            title: "I Won't Back Down",
            artist: "Tom Petty",
            youtubeLink: "https://www.youtube.com/watch?v=YLMWqSp2r4M",
            description: "How to play I Won't Back Down by Tom Petty on a 3-string cigar box guitar in open G (GDG).",
            tags: "#MikeSnowden, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 182,
            favorite: false
        },
        {
            title: "All Along the Watchtower",
            artist: "Bob Dylan",
            youtubeLink: "https://www.youtube.com/watch?v=uMOq11nFHYA",
            description: "How to play All Along the Watchtower in open E (EBE) on a 3-string cigar box guitar.",
            tags: "#MikeSnowden, #ClassicRock, #Rock, #3String, #CBG, #EBE",
            id: 181,
            favorite: false
        },
        {
            title: "Dirty Deeds Done Dirt Cheap",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=ILAQRtT8JHo",
            description: "How to play Dirty Deeds by AC/DC on a 3-string cigar box guitar in open G (GDG).",
            tags: "#MikeSnowden, #ClassicRock, #Rock, #3String, #CBG, #GDG",
            id: 180,
            favorite: false
        },
        {
            title: "Take It Easy",
            artist: "Eagles",
            youtubeLink: "https://www.youtube.com/watch?v=N2TY7Npf8ms",
            description: "How to play Take It Easy on a 3-string cigar box guitar in open G (GDG).",
            tags: "#MikeSnowden, #ClassicRock, #Country, #Rock, #3String, #CBG, #GDG",
            id: 179,
            favorite: false
        },
        {
            title: "Gimme Three Steps",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=VCLVphrX-Ik",
            description: "How to play Gimme Three Steps on 3-String Thursday with Mike Snowden.",
            tags: "#MikeSnowden, #SouthernRock, #Rock, #3String, #3StringThursday, #CBG",
            id: 178,
            favorite: false
        },
        {
            title: "Nutbush City Limits",
            artist: "Ike & Tina Turner",
            youtubeLink: "https://www.youtube.com/watch?v=ZC1Brki6tvE",
            description: "How to play Nutbush City Limits by Tina Turner in D-A-D tuning on a 3-string cigar box guitar.",
            tags: "#MikeSnowden, #ClassicRock, #Soul, #Rock, #3String, #CBG, #DAD",
            id: 177,
            favorite: false
        },
        {
            title: "Auld Lang Syne",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=ZE2IAkSiJEI",
            description: "How to play Auld Lang Syne on a 3-string cigar box guitar.",
            tags: "#MikeSnowden, #Holiday, #Traditional, #3String, #CBG",
            id: 176,
            favorite: false
        },
        {
            title: "Stray Cat Strut",
            artist: "Stray Cats",
            youtubeLink: "https://www.youtube.com/watch?v=YxRAt5xWlWE",
            description: "How to play Stray Cat Strut on a 3-string cigar box guitar in open G (GDG).",
            tags: "#MikeSnowden, #Rockabilly, #Rock, #3String, #CBG, #GDG",
            id: 175,
            favorite: false
        },
        {
            title: "Higher Ground",
            artist: "Stevie Wonder",
            youtubeLink: "https://www.youtube.com/watch?v=4Jcb9V5x43o",
            description: "How to play Higher Ground on a 3-string cigar box guitar tuned to open E (EBE).",
            tags: "#MikeSnowden, #Funk, #Soul, #Rock, #3String, #CBG, #EBE",
            id: 174,
            favorite: false
        },
        {
            title: "Jesus Just Left Chicago",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=8k8lz43FPas",
            description: "How to play Jesus Just Left Chicago by ZZ Top on 3-String Thursday with Mike Snowden.",
            tags: "#MikeSnowden, #Blues, #ClassicRock, #Rock, #3String, #3StringThursday, #CBG",
            id: 173,
            favorite: false
        },
        {
            title: "Cross Road Blues",
            artist: "Robert Johnson",
            youtubeLink: "https://www.youtube.com/watch?v=HhuBeI5h1co",
            description: "How to play Cross Road Blues on a 3-string cigar box guitar in E-B-E tuning.",
            tags: "#MikeSnowden, #Blues, #3String, #CBG, #EBE",
            id: 172,
            favorite: false
        },
        {
            title: "Hoochie Coochie Man",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=6BQu8XjZDJk",
            description: "How to play Hoochie Coochie Man on 3-String Thursday with Mike Snowden.",
            tags: "#MikeSnowden, #Blues, #3String, #3StringThursday, #CBG",
            id: 171,
            favorite: false
        },
        {
            title: "Chicken Coop Blues",
            artist: "Mike Snowden",
            youtubeLink: "https://www.youtube.com/watch?v=rYtNbx4hV8s",
            description: "How to play Chicken Coop Blues on a 3-string cigar box guitar with Mike Snowden.",
            tags: "#MikeSnowden, #Blues, #3String, #CBG",
            id: 170,
            favorite: false
        },
        {
            title: "You're a Mean One, Mr. Grinch",
            artist: "Thurl Ravenscroft",
            youtubeLink: "https://www.youtube.com/watch?v=XfzboGDifMI",
            description: "Del Puckett lesson on how to play You're a Mean One, Mr. Grinch on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 169,
            favorite: false
        },
        {
            title: "Hark! The Herald Angels Sing",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=BpJ--Re3ly0",
            description: "Christmas cigar box guitar lesson for Hark! The Herald Angels Sing.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 168,
            favorite: false
        },
        {
            title: "Swing Low, Sweet Chariot",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=0_aGDdfNDLc",
            description: "Swing Low, Sweet Chariot upstrokes lesson on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 167,
            favorite: false
        },
        {
            title: "Für Elise",
            artist: "Ludwig van Beethoven",
            youtubeLink: "https://www.youtube.com/watch?v=LjhsJ_gX0Tg",
            description: "Cigar box guitar lesson for Beethoven's Für Elise.",
            tags: "#DelPuckett, #Classical, #3String, #CBG",
            id: 166,
            favorite: false
        },
        {
            title: "Blue Christmas",
            artist: "Elvis Presley",
            youtubeLink: "https://www.youtube.com/watch?v=5MrfOUXkTvo",
            description: "Blue Christmas cigar box guitar lesson by Del Puckett.",
            tags: "#DelPuckett, #Christmas, #Holiday, #Elvis, #3String, #CBG",
            id: 165,
            favorite: false
        },
        {
            title: "This Little Light of Mine",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=HDLkD6nQqbs",
            description: "This Little Light of Mine tutorial on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 164,
            favorite: false
        },
        {
            title: "The First Noel",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=x_38kkE5Jw0",
            description: "The First Noel cigar box guitar lesson.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 163,
            favorite: false
        },
        {
            title: "Christmas Time Is Here",
            artist: "Vince Guaraldi Trio",
            youtubeLink: "https://www.youtube.com/watch?v=Ui92qslK5yo",
            description: "Christmas Time cigar box guitar tutorial by Del Puckett.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 162,
            favorite: false
        },
        {
            title: "Mary, Did You Know?",
            artist: "Mark Lowry",
            youtubeLink: "https://www.youtube.com/watch?v=PnVqQ79f650",
            description: "Mary, Did You Know? lesson for 3-string cigar box guitar.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 161,
            favorite: false
        },
        {
            title: "10,000 Reasons (Bless the Lord)",
            artist: "Matt Redman",
            youtubeLink: "https://www.youtube.com/watch?v=y6aHVPn33Xw",
            description: "10,000 Reasons (Bless the Lord) lesson on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Worship, #3String, #CBG",
            id: 160,
            favorite: false
        },
        {
            title: "I'll Fly Away",
            artist: "Albert E. Brumley",
            youtubeLink: "https://www.youtube.com/watch?v=Z6An2fjfPgk",
            description: "I'll Fly Away gospel lesson on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 159,
            favorite: false
        },
        {
            title: "I Been Redeemed",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=TeXDYG4ikak",
            description: "I Been Redeemed on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 158,
            favorite: false
        },
        {
            title: "Get Smart Theme",
            artist: "Irving Szathmary",
            youtubeLink: "https://www.youtube.com/watch?v=YHFt7vfLdI8",
            description: "Get Smart TV theme lesson for the 3-string cigar box guitar.",
            tags: "#DelPuckett, #TVTheme, #3String, #CBG",
            id: 157,
            favorite: false
        },
        {
            title: "Grandma's Hands",
            artist: "Bill Withers",
            youtubeLink: "https://www.youtube.com/watch?v=tKfFss3IVtk",
            description: "Bill Withers Grandma's Hands on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Soul, #Blues, #3String, #CBG",
            id: 156,
            favorite: false
        },
        {
            title: "The Farmer in the Dell",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=Ei89qeH2RCI",
            description: "The Farmer in the Dell on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Traditional, #Beginner, #3String, #CBG",
            id: 155,
            favorite: false
        },
        {
            title: "Call Me the Breeze",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=gp7oKrGfSeI",
            description: "Lynyrd Skynyrd They Call Me the Breeze on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #SouthernRock, #Rock, #3String, #CBG",
            id: 154,
            favorite: false
        },
        {
            title: "Autumn Leaves",
            artist: "Joseph Kosma",
            youtubeLink: "https://www.youtube.com/watch?v=ZajaiABSPQQ",
            description: "The Autumn Leaves jazz standard on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Jazz, #3String, #CBG",
            id: 153,
            favorite: false
        },
        {
            title: "While My Guitar Gently Weeps",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=YK2xcwT56Bg",
            description: "The Beatles While My Guitar Gently Weeps on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #ClassicRock, #Rock, #3String, #CBG",
            id: 152,
            favorite: false
        },
        {
            title: "Pink Panther Theme",
            artist: "Henry Mancini",
            youtubeLink: "https://www.youtube.com/watch?v=SpvjHUoCOUs",
            description: "Pink Panther Theme cigar box guitar lesson by Del Puckett.",
            tags: "#DelPuckett, #MovieTheme, #Jazz, #3String, #CBG",
            id: 151,
            favorite: false
        },
        {
            title: "Jingle Bells",
            artist: "James Lord Pierpont",
            youtubeLink: "https://www.youtube.com/watch?v=KYJ4Eu_VBWM",
            description: "Jingle Bells played on the 3-string cigar box guitar with tab.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 150,
            favorite: false
        },
        {
            title: "Mammas Don't Let Your Babies Grow Up to Be Cowboys",
            artist: "Waylon Jennings & Willie Nelson",
            youtubeLink: "https://www.youtube.com/watch?v=z9sHjNDcUuc",
            description: "Mammas Don't Let Your Babies Grow Up to Be Cowboys on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Country, #3String, #CBG",
            id: 149,
            favorite: false
        },
        {
            title: "Godzilla",
            artist: "Blue Öyster Cult",
            youtubeLink: "https://www.youtube.com/watch?v=Jh1WUeu0oyo",
            description: "Blue Öyster Cult Godzilla 3-string cigar box guitar lesson.",
            tags: "#DelPuckett, #ClassicRock, #Rock, #3String, #CBG",
            id: 148,
            favorite: false
        },
        {
            title: "Carol of the Bells",
            artist: "Mykola Leontovych",
            youtubeLink: "https://www.youtube.com/watch?v=pi9Ap1U2P7Y",
            description: "Carol of the Bells tutorial for 3-string cigar box guitar with tab.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 147,
            favorite: false
        },
        {
            title: "How Great Thou Art",
            artist: "Carl Boberg",
            youtubeLink: "https://www.youtube.com/watch?v=jOqJZo3JiwE",
            description: "How Great Thou Art tutorial lesson on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 146,
            favorite: false
        },
        {
            title: "Old Town Road (Pt. 1)",
            artist: "Lil Nas X",
            youtubeLink: "https://www.youtube.com/watch?v=lLpZOr5edPM",
            description: "Old Town Road cigar box guitar lesson part 1.",
            tags: "#DelPuckett, #Country, #Pop, #3String, #CBG",
            id: 145,
            favorite: false
        },
        {
            title: "Happy Trails",
            artist: "Roy Rogers & Dale Evans",
            youtubeLink: "https://www.youtube.com/watch?v=Bce-IKmos-U",
            description: "Happy Trails to You on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Country, #3String, #CBG",
            id: 144,
            favorite: false
        },
        {
            title: "Snowbird",
            artist: "Anne Murray",
            youtubeLink: "https://www.youtube.com/watch?v=BYRl1I6CcuY",
            description: "Snowbird on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Country, #3String, #CBG",
            id: 143,
            favorite: false
        },
        {
            title: "Folsom Prison Blues",
            artist: "Johnny Cash",
            youtubeLink: "https://www.youtube.com/watch?v=yuqO1wrfdMc",
            description: "Johnny Cash Folsom Prison Blues on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Country, #3String, #CBG",
            id: 142,
            favorite: false
        },
        {
            title: "Wish I Was in Heaven Sitting Down",
            artist: "Mississippi Fred McDowell",
            youtubeLink: "https://www.youtube.com/watch?v=B3ISA147aEo",
            description: "Wish I Was in Heaven Sitting Down blues lesson on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Blues, #3String, #CBG",
            id: 141,
            favorite: false
        },
        {
            title: "The Red",
            artist: "Chevelle",
            youtubeLink: "https://www.youtube.com/watch?v=Puun1-t33Us",
            description: "The Red cigar box guitar lesson by Del Puckett.",
            tags: "#DelPuckett, #AlternativeRock, #Rock, #3String, #CBG",
            id: 140,
            favorite: false
        },
        {
            title: "Gloom, Despair, and Agony on Me",
            artist: "Hee Haw",
            youtubeLink: "https://www.youtube.com/watch?v=hdpSfpO9wY0",
            description: "Gloom, Despair, and Agony on Me cigar box guitar lesson.",
            tags: "#DelPuckett, #Country, #3String, #CBG",
            id: 139,
            favorite: false
        },
        {
            title: "Linus and Lucy",
            artist: "Vince Guaraldi Trio",
            youtubeLink: "https://www.youtube.com/watch?v=7i9EMMnv28U",
            description: "How to play Linus and Lucy (Peanuts Theme) on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Jazz, #TVTheme, #3String, #CBG",
            id: 138,
            favorite: false
        },
        {
            title: "Joy to the World",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=lBNSth0v4Ok",
            description: "Joy to the World tutorial for the 3-string cigar box guitar.",
            tags: "#DelPuckett, #Christmas, #Holiday, #3String, #CBG",
            id: 137,
            favorite: false
        },
        {
            title: "Amazing Grace",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=T1HbyMD6RKM",
            description: "Amazing Grace cigar box guitar lesson by Del Puckett.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 136,
            favorite: false
        },
        {
            title: "Started Out with Nothin'",
            artist: "Seasick Steve",
            youtubeLink: "https://www.youtube.com/watch?v=nbSG_E6eOpk",
            description: "Seasick Steve Started Out with Nothin' on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Blues, #3String, #CBG",
            id: 135,
            favorite: false
        },
        {
            title: "Walk This Way",
            artist: "Aerosmith",
            youtubeLink: "https://www.youtube.com/watch?v=V20clkYa9vA",
            description: "Aerosmith Walk This Way lesson for the 3-string cigar box guitar.",
            tags: "#DelPuckett, #ClassicRock, #Rock, #3String, #CBG",
            id: 134,
            favorite: false
        },
        {
            title: "Hey Hey",
            artist: "Big Bill Broonzy / Eric Clapton",
            youtubeLink: "https://www.youtube.com/watch?v=HvMVZDvn3Uo",
            description: "How to play Hey Hey on the cigar box guitar, Eric Clapton style.",
            tags: "#DelPuckett, #Blues, #3String, #CBG",
            id: 133,
            favorite: false
        },
        {
            title: "Smokestack Lightnin'",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=3FC7HodHxy0",
            description: "Howlin' Wolf Smokestack Lightnin' on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Blues, #3String, #CBG",
            id: 132,
            favorite: false
        },
        {
            title: "Lost Highway",
            artist: "Hank Williams",
            youtubeLink: "https://www.youtube.com/watch?v=F6-T7LuEmDs",
            description: "Hank Williams Lost Highway on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Country, #3String, #CBG",
            id: 131,
            favorite: false
        },
        {
            title: "Joy to the World (Jeremiah Was a Bullfrog)",
            artist: "Three Dog Night",
            youtubeLink: "https://www.youtube.com/watch?v=a3dCOJ5Wfg8",
            description: "Three Dog Night Jeremiah Was a Bullfrog on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #ClassicRock, #Rock, #3String, #CBG",
            id: 130,
            favorite: false
        },
        {
            title: "The Good, the Bad and the Ugly",
            artist: "Ennio Morricone",
            youtubeLink: "https://www.youtube.com/watch?v=328zAjzaGvo",
            description: "The Good, the Bad and the Ugly movie theme on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #MovieTheme, #3String, #CBG",
            id: 129,
            favorite: false
        },
        {
            title: "What a Friend We Have in Jesus",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=8o3J0K167Rg",
            description: "Gospel hymn What a Friend We Have in Jesus on a 3-string cigar box guitar.",
            tags: "#DelPuckett, #Gospel, #Traditional, #3String, #CBG",
            id: 128,
            favorite: false
        },
        {
            title: "Pipeline",
            artist: "The Chantays",
            youtubeLink: "https://www.youtube.com/watch?v=zWoLaKxTWic",
            description: "Surf rock classic Pipeline on the 3-string cigar box guitar.",
            tags: "#DelPuckett, #SurfRock, #Rock, #3String, #CBG",
            id: 127,
            favorite: false
        },
        {
            title: "Stray Cat Strut",
            artist: "Stray Cats",
            youtubeLink: "https://www.youtube.com/watch?v=pWhgn_mFUTE",
            description: "Stray Cats Stray Cat Strut cigar box guitar lesson by Del Puckett.",
            tags: "#DelPuckett, #Rockabilly, #Rock, #3String, #CBG",
            id: 126,
            favorite: false
        },
        {
            title: "Hallelujah",
            artist: "Leonard Cohen",
            youtubeLink: "https://www.youtube.com/watch?v=4yo-vDL_dkk",
            description: "How to play Hallelujah on the 3-string cigar box guitar.",
            tags: "#DelPuckett, #Folk, #3String, #CBG",
            id: 125,
            favorite: false
        },
        {
            title: "Take Me Home, Country Roads",
            artist: "John Denver",
            youtubeLink: "https://www.youtube.com/watch?v=7miKLTDh-OU",
            description: "John Denver Take Me Home, Country Roads cigar box guitar lesson.",
            tags: "#DelPuckett, #Country, #Folk, #3String, #CBG",
            id: 124,
            favorite: false
        },
        {
            title: "Amazing Grace",
            artist: "Traditional",
            youtubeLink: "https://www.youtube.com/watch?v=JTHRgulTi2s",
            description: "How to play Amazing Grace slide guitar lesson on a 3-string cigar box guitar.",
            tags: "#SouthernFireGuitars, #Traditional, #Slide, #3String, #CBG",
            id: 122,
            favorite: false
        },
        {
            title: "Proud Mary",
            artist: "Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=_YRSHU1dhmo",
            description: "Creedence Clearwater Revival Proud Mary 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #4String, #CBG",
            id: 121,
            favorite: false
        },
        {
            title: "I Walk the Line",
            artist: "Johnny Cash",
            youtubeLink: "https://www.youtube.com/watch?v=v7cwzJr9se0",
            description: "Johnny Cash I Walk the Line 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Country, #3String, #CBG",
            id: 120,
            favorite: false
        },
        {
            title: "Around and Around",
            artist: "Chuck Berry",
            youtubeLink: "https://www.youtube.com/watch?v=uLvfwIYZF-U",
            description: "Chuck Berry Around and Around 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 119,
            favorite: false
        },
        {
            title: "Catfish Blues",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=ZekGohhnRVE",
            description: "Muddy Waters Catfish Blues 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 118,
            favorite: false
        },
        {
            title: "Spirit in the Sky",
            artist: "Norman Greenbaum",
            youtubeLink: "https://www.youtube.com/watch?v=OyB3Yn3SCFU",
            description: "Norman Greenbaum Spirit in the Sky 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 117,
            favorite: false
        },
        {
            title: "Keep Your Hands to Yourself",
            artist: "The Georgia Satellites",
            youtubeLink: "https://www.youtube.com/watch?v=d1yVl9bsdW8",
            description: "Georgia Satellites Keep Your Hands to Yourself 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 116,
            favorite: false
        },
        {
            title: "Tennessee Whiskey (4-String)",
            artist: "Chris Stapleton",
            youtubeLink: "https://www.youtube.com/watch?v=cCu_ZdR4JsU",
            description: "Chris Stapleton Tennessee Whiskey 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Country, #4String, #CBG",
            id: 115,
            favorite: false
        },
        {
            title: "Dust My Broom",
            artist: "Robert Johnson",
            youtubeLink: "https://www.youtube.com/watch?v=BaQQYWLfAQA",
            description: "Robert Johnson Dust My Broom 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 114,
            favorite: false
        },
        {
            title: "Copperhead Road",
            artist: "Steve Earle",
            youtubeLink: "https://www.youtube.com/watch?v=9fHqpsry39U",
            description: "Steve Earle Copperhead Road beginner 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Country, #Rock, #3String, #CBG, #Beginner",
            id: 113,
            favorite: false
        },
        {
            title: "Jesus Just Left Chicago",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=MyZkZ-6nhiU",
            description: "ZZ Top Jesus Just Left Chicago 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #ClassicRock, #Rock, #3String, #CBG",
            id: 112,
            favorite: false
        },
        {
            title: "Baby What You Want Me to Do",
            artist: "Jimmy Reed",
            youtubeLink: "https://www.youtube.com/watch?v=2uhJWPGWoWY",
            description: "Jimmy Reed Baby What You Want Me to Do 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 111,
            favorite: false
        },
        {
            title: "Hoochie Coochie Man",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=Zi_N3eJyjiM",
            description: "Muddy Waters Hoochie Coochie Man 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 110,
            favorite: false
        },
        {
            title: "Suzie Q",
            artist: "Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=5JFBnjAbOio",
            description: "Creedence Clearwater Revival Suzie Q 3-string beginner cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 109,
            favorite: false
        },
        {
            title: "Shake 'Em on Down",
            artist: "R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=lzzK9sjRhFQ",
            description: "Shake 'Em on Down 3-string slide cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #Slide, #3String, #CBG",
            id: 108,
            favorite: false
        },
        {
            title: "Honky Tonk Women",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=bM9FHsoWGh0",
            description: "The Rolling Stones Honky Tonk Women cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #CBG",
            id: 107,
            favorite: false
        },
        {
            title: "You Gotta Move",
            artist: "Mississippi Fred McDowell",
            youtubeLink: "https://www.youtube.com/watch?v=Tjcma9UwwnU",
            description: "Fred McDowell You Gotta Move cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #CBG",
            id: 106,
            favorite: false
        },
        {
            title: "Last Two Dollars",
            artist: "Johnnie Taylor",
            youtubeLink: "https://www.youtube.com/watch?v=HI2wtXMW5I0",
            description: "Johnnie Taylor Last Two Dollars 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #Soul, #4String, #CBG",
            id: 105,
            favorite: false
        },
        {
            title: "Simple Man",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=_RObpzpo7qo",
            description: "Lynyrd Skynyrd Simple Man 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #SouthernRock, #Rock, #3String, #CBG",
            id: 104,
            favorite: false
        },
        {
            title: "Twice as Hard",
            artist: "The Black Crowes",
            youtubeLink: "https://www.youtube.com/watch?v=BhtF25RDE7o",
            description: "The Black Crowes Twice as Hard cigar box guitar lesson.",
            tags: "#BluesboyJag, #Rock, #CBG",
            id: 103,
            favorite: false
        },
        {
            title: "Sweet Home Chicago",
            artist: "Robert Johnson",
            youtubeLink: "https://www.youtube.com/watch?v=yNQNU0ZXZkI",
            description: "Robert Johnson Sweet Home Chicago 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #4String, #CBG",
            id: 102,
            favorite: false
        },
        {
            title: "Sweet Home Alabama",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=Tc_sRBPafms",
            description: "Lynyrd Skynyrd Sweet Home Alabama 3-string beginner cigar box guitar lesson.",
            tags: "#BluesboyJag, #SouthernRock, #Rock, #3String, #CBG, #Beginner",
            id: 101,
            favorite: false
        },
        {
            title: "Poor Black Mattie",
            artist: "R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=wFxT6WVB9iY",
            description: "R.L. Burnside Poor Black Mattie 3-string beginner cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG, #Beginner",
            id: 100,
            favorite: false
        },
        {
            title: "High Heel Sneakers",
            artist: "Tommy Tucker",
            youtubeLink: "https://www.youtube.com/watch?v=fgX5E16dpho",
            description: "Tommy Tucker High Heel Sneakers cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #CBG",
            id: 99,
            favorite: false
        },
        {
            title: "Got My Mojo Working",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=uRtreyQsW5Q",
            description: "Muddy Waters Got My Mojo Working 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 98,
            favorite: false
        },
        {
            title: "Jumper on the Line",
            artist: "R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=j9eV1hG-uZI",
            description: "R.L. Burnside Jumper on the Line 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 97,
            favorite: false
        },
        {
            title: "Purple Haze",
            artist: "Jimi Hendrix",
            youtubeLink: "https://www.youtube.com/watch?v=TsnlyuZapUU",
            description: "Jimi Hendrix Purple Haze 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 96,
            favorite: false
        },
        {
            title: "Baby Please Don't Go",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=Ebvl5kIXj5Y",
            description: "Baby Please Don't Go 3-string slide cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #Slide, #3String, #CBG",
            id: 95,
            favorite: false
        },
        {
            title: "(I Can't Get No) Satisfaction (Riff)",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=VVHpHiAY-QQ",
            description: "The Rolling Stones Satisfaction riff 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 94,
            favorite: false
        },
        {
            title: "Little Red Rooster",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=7Zqo6RWclMk",
            description: "Howlin' Wolf Little Red Rooster 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 93,
            favorite: false
        },
        {
            title: "T.N.T.",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=ZvJCu7h9bJ0",
            description: "AC/DC T.N.T. beginner 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 92,
            favorite: false
        },
        {
            title: "When the Levee Breaks",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=7ghVXTe3Iqc",
            description: "Led Zeppelin When the Levee Breaks beginner 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Blues, #Rock, #3String, #CBG, #Beginner",
            id: 91,
            favorite: false
        },
        {
            title: "Dimples",
            artist: "John Lee Hooker",
            youtubeLink: "https://www.youtube.com/watch?v=s71cvcMtS88",
            description: "John Lee Hooker Dimples 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 90,
            favorite: false
        },
        {
            title: "Kashmir",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=2FLP24s0caI",
            description: "Led Zeppelin Kashmir 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 89,
            favorite: false
        },
        {
            title: "Purple Rain",
            artist: "Prince",
            youtubeLink: "https://www.youtube.com/watch?v=u_yV2ZM2QUg",
            description: "Prince Purple Rain 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Rock, #Pop, #3String, #CBG",
            id: 88,
            favorite: false
        },
        {
            title: "Bad Moon Rising",
            artist: "Creedence Clearwater Revival",
            youtubeLink: "https://www.youtube.com/watch?v=M45nm8YAuQ4",
            description: "Creedence Clearwater Revival Bad Moon Rising 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 87,
            favorite: false
        },
        {
            title: "Poor Boy",
            artist: "R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=OV1S7kDpg60",
            description: "R.L. Burnside Poor Boy 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 86,
            favorite: false
        },
        {
            title: "All Along the Watchtower",
            artist: "Jimi Hendrix",
            youtubeLink: "https://www.youtube.com/watch?v=mR-EjKY48os",
            description: "Jimi Hendrix All Along the Watchtower 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 85,
            favorite: false
        },
        {
            title: "Smooth (Riff)",
            artist: "Santana ft. Rob Thomas",
            youtubeLink: "https://www.youtube.com/watch?v=jwk_eDksz_E",
            description: "Santana / Rob Thomas Smooth riff-only 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Rock, #4String, #CBG",
            id: 84,
            favorite: false
        },
        {
            title: "Can't You Hear Me Knocking",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=wR-PP6lmkWA",
            description: "The Rolling Stones Can't You Hear Me Knocking 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #4String, #CBG",
            id: 83,
            favorite: false
        },
        {
            title: "On the Road Again",
            artist: "Canned Heat",
            youtubeLink: "https://www.youtube.com/watch?v=c3iLyt6Kq4U",
            description: "Canned Heat On the Road Again 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #ClassicRock, #Rock, #3String, #CBG",
            id: 82,
            favorite: false
        },
        {
            title: "Brown Sugar",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=unqu3V6e0W4",
            description: "The Rolling Stones Brown Sugar 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #4String, #CBG",
            id: 81,
            favorite: false
        },
        {
            title: "All Right Now",
            artist: "Free",
            youtubeLink: "https://www.youtube.com/watch?v=KLz5ZnDBENo",
            description: "Free All Right Now 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 80,
            favorite: false
        },
        {
            title: "Boogie Chillen",
            artist: "John Lee Hooker",
            youtubeLink: "https://www.youtube.com/watch?v=gvFCVDtP0m8",
            description: "John Lee Hooker Boogie Chillen 3-string beginner cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG, #Beginner",
            id: 79,
            favorite: false
        },
        {
            title: "Cocaine",
            artist: "Eric Clapton",
            youtubeLink: "https://www.youtube.com/watch?v=_du-TzOEe3A",
            description: "Eric Clapton Cocaine 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 78,
            favorite: false
        },
        {
            title: "The Thrill Is Gone",
            artist: "B.B. King",
            youtubeLink: "https://www.youtube.com/watch?v=w1RvFZCW1O0",
            description: "B.B. King The Thrill Is Gone cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #CBG",
            id: 77,
            favorite: false
        },
        {
            title: "Sympathy for the Devil",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=6QjEgz3lWRc",
            description: "The Rolling Stones Sympathy for the Devil 4-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #4String, #CBG",
            id: 76,
            favorite: false
        },
        {
            title: "Hey Joe",
            artist: "Jimi Hendrix",
            youtubeLink: "https://www.youtube.com/watch?v=_Lf7PVT7Fsk",
            description: "Jimi Hendrix Hey Joe 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #3String, #CBG",
            id: 75,
            favorite: false
        },
        {
            title: "Rollin' and Tumblin'",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=bAzW4xxs24U",
            description: "Muddy Waters Rollin' and Tumblin' 3-string cigar box guitar lesson.",
            tags: "#BluesboyJag, #Blues, #3String, #CBG",
            id: 74,
            favorite: false
        },
        {
            title: "Folsom Prison Blues",
            artist: "Johnny Cash",
            youtubeLink: "https://www.youtube.com/watch?v=i1e3P35jLgQ",
            description: "Johnny Cash Folsom Prison Blues beginner cigar box guitar lesson.",
            tags: "#BluesboyJag, #Country, #CBG, #Beginner",
            id: 73,
            favorite: false
        },
        {
            title: "You Shook Me All Night Long",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=pW6MiyMWrUU",
            description: "AC/DC You Shook Me All Night Long cigar box guitar lesson.",
            tags: "#BluesboyJag, #ClassicRock, #Rock, #CBG",
            id: 72,
            favorite: false
        },
        {
            title: "All Along the Watchtower",
            artist: "Bob Dylan / Jimi Hendrix",
            youtubeLink: "https://www.youtube.com/watch?v=9gzlr0qG4Ok",
            description: "Easy beginner Bob Dylan / Jimi Hendrix lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 71,
            favorite: false
        },
        {
            title: "Paranoid",
            artist: "Black Sabbath",
            youtubeLink: "https://www.youtube.com/watch?v=5uz4Y1FT0pI",
            description: "Learn how to play Black Sabbath's Paranoid on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG",
            id: 70,
            favorite: false
        },
        {
            title: "Bulletproof",
            artist: "Samantha Fish",
            youtubeLink: "https://www.youtube.com/watch?v=Sn2McyebiUw",
            description: "Samantha Fish's Bulletproof lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #Blues, #Rock, #3String, #CBG",
            id: 69,
            favorite: false
        },
        {
            title: "Come Together",
            artist: "The Beatles",
            youtubeLink: "https://www.youtube.com/watch?v=t6nEKk5IzPU",
            description: "Easy beginner Beatles / John Lennon lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 68,
            favorite: false
        },
        {
            title: "Brown Sugar",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=YeEptvzOTXk",
            description: "Easy beginner Rolling Stones lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 67,
            favorite: false
        },
        {
            title: "Three Little Birds",
            artist: "Bob Marley",
            youtubeLink: "https://www.youtube.com/watch?v=cPeOX6gU0BQ",
            description: "Bob Marley reggae rhythm lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #Reggae, #3String, #CBG, #Beginner",
            id: 66,
            favorite: false
        },
        {
            title: "Dueling Banjos",
            artist: "Eric Weissberg & Steve Mandell",
            youtubeLink: "https://www.youtube.com/watch?v=lCnTADg1Ra4",
            description: "Dueling Banjos lesson for the solo 3-string cigar box guitar player.",
            tags: "#UncleMark, #Bluegrass, #3String, #CBG",
            id: 65,
            favorite: false
        },
        {
            title: "Simple Man",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=-HQUm_6sRHY",
            description: "Beginner Lynyrd Skynyrd Simple Man lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG, #Beginner",
            id: 64,
            favorite: false
        },
        {
            title: "Wild Thing",
            artist: "The Troggs",
            youtubeLink: "https://www.youtube.com/watch?v=eyr2lXiePsI",
            description: "Wild Thing lesson and easy beginner guide to your new 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 63,
            favorite: false
        },
        {
            title: "Copperhead Road",
            artist: "Steve Earle",
            youtubeLink: "https://www.youtube.com/watch?v=aDvk2RjGq38",
            description: "Steve Earle's Copperhead Road lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #Country, #Rock, #3String, #CBG",
            id: 62,
            favorite: false
        },
        {
            title: "Stray Cat Strut (Pt. 1)",
            artist: "Stray Cats",
            youtubeLink: "https://www.youtube.com/watch?v=NWfImJ7uxf8",
            description: "Stray Cat Strut lesson part 1 for 3-string cigar box guitars.",
            tags: "#UncleMark, #Rockabilly, #Rock, #3String, #CBG",
            id: 61,
            favorite: false
        },
        {
            title: "House of the Rising Sun",
            artist: "The Animals",
            youtubeLink: "https://www.youtube.com/watch?v=p6iDXCSfR0c",
            description: "The Animals' House of the Rising Sun lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG",
            id: 60,
            favorite: false
        },
        {
            title: "Hells Bells",
            artist: "AC/DC",
            youtubeLink: "https://www.youtube.com/watch?v=rBeYZI_EFAk",
            description: "AC/DC Hells Bells lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG",
            id: 59,
            favorite: false
        },
        {
            title: "Tush",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=8GSG80orZ1s",
            description: "ZZ Top Tush lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #ClassicRock, #Blues, #Rock, #3String, #CBG",
            id: 58,
            favorite: false
        },
        {
            title: "Sharp Dressed Man",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=K7kCOoajmxo",
            description: "ZZ Top Sharp Dressed Man easy beginner lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 57,
            favorite: false
        },
        {
            title: "One Bourbon, One Scotch, One Beer",
            artist: "George Thorogood",
            youtubeLink: "https://www.youtube.com/watch?v=LsfumGq1ay0",
            description: "George Thorogood lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #Blues, #Rock, #3String, #CBG",
            id: 56,
            favorite: false
        },
        {
            title: "Sweet Home Alabama (Pt. 2)",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=JRLLyCC8laY",
            description: "Lynyrd Skynyrd Sweet Home Alabama lesson part 2 on a 3-string cigar box guitar.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG",
            id: 55,
            favorite: false
        },
        {
            title: "Folsom Prison Blues",
            artist: "Johnny Cash",
            youtubeLink: "https://www.youtube.com/watch?v=Dypku_k26jo",
            description: "Beginner Johnny Cash Folsom Prison Blues lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #Country, #3String, #CBG, #Beginner",
            id: 54,
            favorite: false
        },
        {
            title: "Radar Love",
            artist: "Golden Earring",
            youtubeLink: "https://www.youtube.com/watch?v=T5gFY71sNCo",
            description: "Golden Earring Radar Love easy beginner lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 53,
            favorite: false
        },
        {
            title: "Little Wing",
            artist: "Jimi Hendrix",
            youtubeLink: "https://www.youtube.com/watch?v=9ANegfludTM",
            description: "Jimi Hendrix Little Wing beginner fretless lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #Fretless, #3String, #CBG, #Beginner",
            id: 52,
            favorite: false
        },
        {
            title: "Sweet Home Alabama (Pt. 3 - Solos)",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=l6lqXm9qVhQ",
            description: "Lynyrd Skynyrd Sweet Home Alabama solos lesson part 3 on a 3-string cigar box guitar.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG",
            id: 51,
            favorite: false
        },
        {
            title: "Dust My Broom",
            artist: "Elmore James",
            youtubeLink: "https://www.youtube.com/watch?v=OdsgCTyXDF0",
            description: "Easy beginner Dust My Broom lesson for fretless 3-string cigar box guitars.",
            tags: "#UncleMark, #Blues, #Fretless, #3String, #CBG, #Beginner",
            id: 50,
            favorite: false
        },
        {
            title: "Can't You See",
            artist: "Marshall Tucker Band",
            youtubeLink: "https://www.youtube.com/watch?v=2DFKet13VuM",
            description: "1-finger beginner Marshall Tucker Band lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG, #Beginner",
            id: 49,
            favorite: false
        },
        {
            title: "Rollin' and Tumblin'",
            artist: "Larkin Poe / Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=5rJMdfubmUM",
            description: "Larkin Poe / Muddy Waters beginner blues lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #Blues, #3String, #CBG, #Beginner",
            id: 48,
            favorite: false
        },
        {
            title: "When the Levee Breaks",
            artist: "Led Zeppelin",
            youtubeLink: "https://www.youtube.com/watch?v=_QlKkUZ0Q0c",
            description: "Led Zeppelin When the Levee Breaks lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Blues, #Rock, #3String, #CBG",
            id: 47,
            favorite: false
        },
        {
            title: "Smoke on the Water",
            artist: "Deep Purple",
            youtubeLink: "https://www.youtube.com/watch?v=UimfHxMLhK0",
            description: "Whole song Deep Purple Smoke on the Water beginner lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 46,
            favorite: false
        },
        {
            title: "(Sittin' On) The Dock of the Bay",
            artist: "Otis Redding",
            youtubeLink: "https://www.youtube.com/watch?v=jJjl2lVlqx4",
            description: "Otis Redding beginner lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #Soul, #3String, #CBG, #Beginner",
            id: 45,
            favorite: false
        },
        {
            title: "Shake 'Em on Down",
            artist: "Samantha Fish / R.L. Burnside",
            youtubeLink: "https://www.youtube.com/watch?v=nbbaMZuPFX4",
            description: "Samantha Fish / R.L. Burnside fretless lesson for 3-string fretless cigar box guitar.",
            tags: "#UncleMark, #Blues, #Fretless, #3String, #CBG",
            id: 44,
            favorite: false
        },
        {
            title: "Wish You Were Here",
            artist: "Pink Floyd",
            youtubeLink: "https://www.youtube.com/watch?v=IzNbNrjyPMg",
            description: "Easy beginner Pink Floyd lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 43,
            favorite: false
        },
        {
            title: "Free Bird (Pt. 1)",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=nXV01KwlV5Y",
            description: "Free Bird beginner lesson part 1 for 3-string cigar box guitars.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG, #Beginner",
            id: 42,
            favorite: false
        },
        {
            title: "Call Me the Breeze",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=pasfu9dG8kw",
            description: "Call Me the Breeze easy beginner lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG, #Beginner",
            id: 41,
            favorite: false
        },
        {
            title: "Sunshine of Your Love",
            artist: "Cream",
            youtubeLink: "https://www.youtube.com/watch?v=nGso1GKvICw",
            description: "Classic Cream / Eric Clapton lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG",
            id: 40,
            favorite: false
        },
        {
            title: "Who Do You Love",
            artist: "Bo Diddley",
            youtubeLink: "https://www.youtube.com/watch?v=DpXuTwbBVY8",
            description: "Bo Diddley easy beginner one-chord lesson for fretless 3-string cigar box guitars.",
            tags: "#UncleMark, #Blues, #Rock, #Fretless, #3String, #CBG, #Beginner",
            id: 39,
            favorite: false
        },
        {
            title: "Ghost Riders in the Sky",
            artist: "The Outlaws",
            youtubeLink: "https://www.youtube.com/watch?v=4bWJdKXPUYk",
            description: "Beginner Outlaws Ghost Riders in the Sky lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #Country, #Rock, #3String, #CBG, #Beginner",
            id: 38,
            favorite: false
        },
        {
            title: "Boom Boom",
            artist: "John Lee Hooker",
            youtubeLink: "https://www.youtube.com/watch?v=yj05NanXvqc",
            description: "John Lee Hooker Boom Boom lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #Blues, #3String, #CBG",
            id: 37,
            favorite: false
        },
        {
            title: "Sweet Home Alabama (Pt. 1)",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=nGz2thUzqSE",
            description: "Lynyrd Skynyrd Sweet Home Alabama easy beginner lesson part 1 on a 3-string cigar box guitar.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG, #Beginner",
            id: 36,
            favorite: false
        },
        {
            title: "Johnny B. Goode",
            artist: "Chuck Berry",
            youtubeLink: "https://www.youtube.com/watch?v=Nj-meYE9JRM",
            description: "Chuck Berry easy 1-finger lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 35,
            favorite: false
        },
        {
            title: "Baby Please Don't Go",
            artist: "Muddy Waters",
            youtubeLink: "https://www.youtube.com/watch?v=axlbKm8s1nM",
            description: "Muddy Waters easy beginner blues lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #Blues, #3String, #CBG, #Beginner",
            id: 34,
            favorite: false
        },
        {
            title: "Little Red Rooster",
            artist: "Howlin' Wolf",
            youtubeLink: "https://www.youtube.com/watch?v=cbizYq0UxDI",
            description: "Memphis Minnie / Willie Dixon / Howlin' Wolf lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #Blues, #3String, #CBG",
            id: 33,
            favorite: false
        },
        {
            title: "Honky Tonk Women",
            artist: "The Rolling Stones",
            youtubeLink: "https://www.youtube.com/watch?v=GbYgXXMHsi0",
            description: "Rolling Stones easy beginner lesson on the 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 32,
            favorite: false
        },
        {
            title: "Locomotive Breath",
            artist: "Jethro Tull",
            youtubeLink: "https://www.youtube.com/watch?v=HjNBW1d0k1s",
            description: "Jethro Tull easy beginner one-finger lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 31,
            favorite: false
        },
        {
            title: "Born to Be Wild",
            artist: "Steppenwolf",
            youtubeLink: "https://www.youtube.com/watch?v=A5Ab5XsUVRY",
            description: "Steppenwolf / John Kay lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG",
            id: 30,
            favorite: false
        },
        {
            title: "It Hurts Me Too",
            artist: "Elmore James",
            youtubeLink: "https://www.youtube.com/watch?v=7ZgCWRZ_RAc",
            description: "Elmore James slow blues lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #Blues, #3String, #CBG",
            id: 29,
            favorite: false
        },
        {
            title: "Bad to the Bone",
            artist: "George Thorogood",
            youtubeLink: "https://www.youtube.com/watch?v=tjQis0BfcjU",
            description: "George Thorogood easy beginner lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #ClassicRock, #Blues, #Rock, #3String, #CBG, #Beginner",
            id: 28,
            favorite: false
        },
        {
            title: "Crossroads Blues",
            artist: "Robert Johnson",
            youtubeLink: "https://www.youtube.com/watch?v=wym1R9NPRG4",
            description: "Beginner Crossroads Blues lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #Blues, #3String, #CBG, #Beginner",
            id: 27,
            favorite: false
        },
        {
            title: "Preacher Blues",
            artist: "Larkin Poe",
            youtubeLink: "https://www.youtube.com/watch?v=jjlVTe91aI4",
            description: "Larkin Poe Preacher Blues lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #Blues, #3String, #CBG",
            id: 26,
            favorite: false
        },
        {
            title: "Roadhouse Blues",
            artist: "The Doors",
            youtubeLink: "https://www.youtube.com/watch?v=A3LeLHC88gg",
            description: "Easy beginner Doors Roadhouse Blues lesson for 3-string cigar box guitars.",
            tags: "#UncleMark, #ClassicRock, #Blues, #Rock, #3String, #CBG, #Beginner",
            id: 25,
            favorite: false
        },
        {
            title: "Simple Man (Picking Pattern)",
            artist: "Lynyrd Skynyrd",
            youtubeLink: "https://www.youtube.com/watch?v=4uQR6Tg0HTk",
            description: "Lynyrd Skynyrd Simple Man picking pattern for 3-string cigar box guitars.",
            tags: "#UncleMark, #SouthernRock, #Rock, #3String, #CBG",
            id: 24,
            favorite: false
        },
        {
            title: "Money for Nothing",
            artist: "Dire Straits",
            youtubeLink: "https://www.youtube.com/watch?v=aUMuOfH7juk",
            description: "Dire Straits easy beginner 1-finger lesson on a 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Rock, #3String, #CBG, #Beginner",
            id: 23,
            favorite: false
        },
        {
            title: "La Grange",
            artist: "ZZ Top",
            youtubeLink: "https://www.youtube.com/watch?v=4UhoGWzPYJU",
            description: "ZZ Top La Grange lesson for 3-string cigar box guitar.",
            tags: "#UncleMark, #ClassicRock, #Blues, #Rock, #3String, #CBG",
            id: 22,
            favorite: false
        },
        {
            title: "Happy Birthday",
            artist: "Mildred and Patty Smith Hill",
            youtubeLink: "https://youtu.be/7aRQRsby9eM?si=xgCngBW9qUuNiWRy",
            description: "Learn the most popular song in the world!",
            tags: "#SouthernFireGuitars, #3String, #GDG",
            id: 21,
            favorite: false
        },
          
        {
            title: "Hey Joe",
            artist: "Jimi Hendrix",
            youtubeLink: "https://youtu.be/5Gy6Y364AYY?si=IWZ9OITxHF54l_Mh",
            description: "How to Play Jimi Hendrix’s Hey Joe on the Cigar Box Guitar",
            tags: "#DelPuckett, #ClassicRock, #3String, #Rock, #CBG, #EBE",
            id: 20,
            favorite: false
        },
          
        {
            title: "Shine",
            artist: "Collective Soul",
            youtubeLink: "http://www.youtube.com/watch?v=a5oXFwygnJM",
            description: "Easy Beginner Lesson for 3 String Cigar Box Guitars Only 3 One Finger Chords",
            tags: "#UncleMark, #AlternativeRock, #3String, #Rock, #F#C#F#",
            id: 19,
            favorite: false
        },
          
        {
            title: "Shine",
            artist: "Collective Soul", // Using channel name
            youtubeLink: "https://youtu.be/Bt68NkPixTM?si=PxNvPPY_Ql_H9I1N",
            description: "This lesson is divided into 3 sections:  Verse/Main Riff/Chorus",
            tags: "#DelPuckett, #AlternativeRock, #3String, #Rock, #CBG, #G#C#G#",
            id: 18,
            favorite: false
        },
          
        {
            title: "Jumping Jack Flash",
            artist: "The Rolling Stones",
            youtubeLink: "https://youtu.be/Bn2BF6eCYHo?si=_ucqwJz_UgQlrtmT",
            description: "Bluesboy Jag Cigar Box Guitar Lessons - 3 String Cigar Box Guitar Lesson", 
            tags: "#BluesboyJag, #3String, #Rock",
            id: 17,
            favorite: false
        },
          
        {
            title: "Little Sister",
            artist: "Elvis Presley",
            youtubeLink: "https://youtu.be/lurWIqeoEM8?si=HHKqrXz-hs7V1Gef",
            description: "Bluesboy Jag Cigar Box Guitar Lessons - Little Sister",
            tags: "#BluesboyJag, #3String, #Elvis, #Rock, #EAD",
            id: 16,
            favorite: false
        },
          
        {
            title: "Boom Boom",
            artist: "John Lee Hooker",
            youtubeLink: "https://youtu.be/r5Y9MqEwbAI?si=4VWew9ol6AupFtIU",
            description: "Bluesboy Jag Cigar Box Guitar Lessons - Boom Boom",
            tags: "#BluesboyJag, #3String, #CigarBoxGuitar, #Blues, #Beginner",
            id: 15,
            favorite: false
        },
          
        {
            title: "Still Haven't Found What I'm Looking For",
            artist: "U2",
            youtubeLink: "https://youtu.be/vEKcKkoRKtU?si=UaNwQ-aSPGbNIuiR",
            description: "U2 on a four string? Yup!",
            tags: "#ThatBeardedGuitarGuy, #Rock, #4string",
            id:7,
            favorite: false
        },
        {
            title: "Tennessee Whiskey",
            artist: "Chris Stapleton",
            youtubeLink: "https://youtu.be/Nc2ehWOBNTA?si=kZ75a7OgV12KCab5",
            description: "Tennessee Whiskey by Chris Stapleton on a 3-string cigar box guitar",
            tags: "#BluesboyJag, #Country, #3String",
            id:6,
            favorite: false
        },
        {
            title: "Fast Car",
            artist: "Tracy Chapman",
            youtubeLink: "https://youtu.be/ps9cBeZ43r8?si=oMle8jjQmnF_YSF2",
            description: "Fast Car by Tracy Chapman on a four string",
            tags: "#ThatBeardedGuitarGuy, #Rock, #4string, #fingerpicking",
            id:5,
            favorite: false
        },
        {
            title: "Radioactive",
            artist: "Imagine Dragons",
            youtubeLink: "https://youtu.be/Z9VlFHHb7vk?si=8xt3Pdo8R_0SxzoD",
            description: "Radioactive by Imagine Dragons.",
            tags: "#ThatBeardedGuitarGuy, #pop, #4string, #fingerpicking",
            id:4,
            favorite: false
        },
        {
            title: "Hey Joe",
            artist: "Jimi Hendrix",
            youtubeLink: "https://youtu.be/E_vQaZ3Dr20?si=9Acuj4WdsZ_yB8GT",
            description: "Jimi Hendrix tune in D.",
            tags: "#unclemark, #rock, #cbg, #3String",
            id:3,
            favorite: false
        },
        {
            title: "Honky Tonk Women",
            artist: "The Rolling Stones",
            youtubeLink: "https://youtu.be/9FX1vPTwrwo?si=2XuBZdIlj-aiW5h2",
            description: "The Rolling Stones on a three string guitar.",
            tags: "#MikeSnowden, #Rock, #3String, #3StringThursday, #CBG",
            id:2,
            favorite: false
        },
        {
            title: "Can't You See",
            artist: "Marshall Tucker Band",
            youtubeLink: "https://youtu.be/ETrinUfkGfk?si=WO415nzEalPz4byF",
            description: "3 String Cigar Box Guitar Lesson. Cigar box guitar tuned to an open G (GDG)",
            tags: "#southernfireguitars, #Rock, #SouthernRock, #3String",
            id:1,
            favorite: false
        }
    ];

    // Sort songs array alphabetically by title
    songs.sort((a, b) => {
        // Convert titles to lowercase for case-insensitive comparison
        const titleA = a.title.toLowerCase();
        const titleB = b.title.toLowerCase();
        if (titleA < titleB) return -1;
        if (titleA > titleB) return 1;
        return 0;
    });

    const songList = document.getElementById('songList');
    const videoContainer = document.getElementById('videoContainer');
    const songInfo = document.getElementById('songInfo');
    const searchInput = document.getElementById('searchInput');
    let currentSongId = null;

    // Display all songs initially
    displaySongs(songs);

    // Filter songs based on search query
    searchInput.addEventListener('input', function(event) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        const query = event.target.value.trim().toLowerCase();
        const filteredSongs = songs.filter(song => {
            return (
                song.title.toLowerCase().includes(query) ||
                song.artist.toLowerCase().includes(query) ||
                song.description.toLowerCase().includes(query) ||
                song.tags.toLowerCase().includes(query)
            );
        });
        displaySongs(filteredSongs);
    });

    // Function to display songs in the list
    function displaySongs(songsToDisplay) {
        songList.innerHTML = ''; // Clear existing list

        // Retrieve favorited songs from localStorage or initialize an empty array
        let favoritedSongs = JSON.parse(localStorage.getItem('favoritedSongs')) || [];

        songsToDisplay.forEach(song => {
            const listItem = document.createElement('li');
            listItem.classList.add('list-group-item');
            listItem.dataset.songId = song.id;
            if (song.id === currentSongId) {
                listItem.classList.add('playing');
            }

            // Create a div to hold title and artist
            const titleArtistDiv = document.createElement('div');
            titleArtistDiv.style.display = 'inline-block'; // Display inline-block
            titleArtistDiv.textContent = `${song.title} - ${song.artist}`; // Display title and artist

            // Create a span for tags
            const tagsSpan = document.createElement('span');
            tagsSpan.style.display = 'inline'; // Display inline
            tagsSpan.style.fontSize = '80%'; // Smaller font size for tags
            tagsSpan.style.fontWeight = 'lighter'; // Lighter font weight for tags
            tagsSpan.textContent = song.tags; // Display tags

            // Create a span for the favorite icon
            const favoriteIconSpan = document.createElement('span');
            favoriteIconSpan.style.float = 'right'; // Float to the right for alignment

            // Check if the song is favorited to display the appropriate star icon
            if (favoritedSongs.includes(song.id)) {
                // Song is favorited, display filled star icon
                favoriteIconSpan.innerHTML = '<i class="bi bi-star-fill text-warning"></i>';
            } else {
                // Song is not favorited, display empty star icon
                favoriteIconSpan.innerHTML = '<i class="bi bi-star text-secondary"></i>';
            }

            // Append title, artist, tags, and favorite icon to the list item
            listItem.appendChild(titleArtistDiv);
            listItem.appendChild(favoriteIconSpan);
            listItem.appendChild(document.createElement('br')); // Add line break
            listItem.appendChild(tagsSpan);

            // Click event listener for the list item
            listItem.addEventListener('click', (event) => {
                // Check if the click target is the favorite icon
                if (!event.target.closest('.bi-star, .bi-star-fill')) {
                    // Play the song only if the click target is not the favorite icon
                    playSong(song);
                }
            });

            // Click event listener to toggle favorite status
            favoriteIconSpan.addEventListener('click', (event) => {
                event.stopPropagation(); // Prevent list item click event when the star icon is clicked

                // Toggle the favorite status of the song
                const index = favoritedSongs.indexOf(song.id);
                if (index !== -1) {
                    // Song is currently favorited, unfavorite it
                    favoritedSongs.splice(index, 1); // Remove song ID from favoritedSongs
                } else {
                    // Song is currently not favorited, favorite it
                    favoritedSongs.push(song.id); // Add song ID to favoritedSongs
                }

                // Update local storage with updated favoritedSongs array
                localStorage.setItem('favoritedSongs', JSON.stringify(favoritedSongs));

                // Toggle the icon to reflect the updated favorite status
                if (favoritedSongs.includes(song.id)) {
                    // Song is favorited, display filled star icon
                    favoriteIconSpan.innerHTML = '<i class="bi bi-star-fill text-warning"></i>';
                } else {
                    // Song is not favorited, display empty star icon
                    favoriteIconSpan.innerHTML = '<i class="bi bi-star text-secondary"></i>';
                }
            });

            // Append the list item to the song list
            songList.appendChild(listItem);
        });
    }






    // Function to play selected song
    function playSong(song, pushHistory = true) {
        currentSongId = song.id;
        document.querySelectorAll('#songList .list-group-item').forEach(item => {
            item.classList.toggle('playing', item.dataset.songId === String(song.id));
        });

        const videoId = getYouTubeVideoId(song.youtubeLink);
        const embedUrl = `https://www.youtube.com/embed/${videoId}`;

        // Update video player
        videoContainer.innerHTML = `
            <iframe class="embed-responsive-item" src="${embedUrl}" frameborder="0" allowfullscreen></iframe>
        `;

        // Update song info
        songInfo.innerHTML = `
            <strong>Title:</strong> ${song.title}<br>
            <strong>Artist:</strong> ${song.artist}<br>
            <strong>Description:</strong> ${song.description}<br>
            <strong>Tags:</strong> ${song.tags}
        `;

        // Add song ID as a query parameter to the URL
        const urlParams = new URLSearchParams(window.location.search);
        urlParams.set('id', song.id); // Set 'id' query parameter with song ID
        const newUrl = `${window.location.origin}${window.location.pathname}?${urlParams.toString()}`;
        if (pushHistory) {
            window.history.pushState({ path: newUrl }, '', newUrl); // Update URL without reloading
        } else {
            window.history.replaceState({ path: newUrl }, '', newUrl);
        }
    }

    // Helper function to extract YouTube video ID from URL
    function getYouTubeVideoId(url) {
        const regExp = /^.*(youtu\.be\/|v\/|e\/|u\/\w+\/|embed\/|v=)([^#\&\?]*).*/;
        const match = url.match(regExp);

        if (match && match[2].length === 11) {
            return match[2];
        } else {
            return 'Invalid video URL';
        }
    }

    // Function to filter songs by tag
    window.filterByTag = function(tag) {
        const filterButton = document.querySelector(`button[data-tag="${tag}"]`);
        if (!filterButton) return;

        const isActive = filterButton.classList.contains('active');
        const filterButtons = document.querySelectorAll('.filter-btn');

        // Clear active state on all filter buttons
        filterButtons.forEach(button => button.classList.remove('active'));

        if (isActive) {
            // Clicking an active filter resets to all songs
            displaySongs(songs);
            return;
        }

        if (tag === 'favorited') {
            const favoritedSongs = JSON.parse(localStorage.getItem('favoritedSongs')) || [];
            const filteredSongs = songs.filter(song => favoritedSongs.includes(song.id));
            displaySongs(filteredSongs);
        } else {
            const filteredSongs = songs.filter(song => {
                return song.tags.toLowerCase().includes(tag.toLowerCase());
            });
            displaySongs(filteredSongs);
        }

        filterButton.classList.add('active');
    };

    // Event listener for filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tag = button.dataset.tag;
            filterByTag(tag);
        });
    });


    // Check if there is a song ID in the URL query string onload; otherwise load a random song
    const urlParams = new URLSearchParams(window.location.search);
    const songId = urlParams.get('id');
    const selectedSong = songId ? songs.find(song => song.id.toString() === songId) : null;
    if (selectedSong) {
        playSong(selectedSong, false);
    } else if (songs.length > 0) {
        const randomSong = songs[Math.floor(Math.random() * songs.length)];
        playSong(randomSong, false);
    }

    const shareButton = document.getElementById('shareButton');
    //const url = window.location.href;
    const baseUrl = window.location.origin + window.location.pathname; // Get base URL without query parameters
    const queryParams = window.location.search; // Get query parameters if they exist

    const shareMessage = `Check out this cigar box guitar lesson: ${baseUrl}${queryParams}`;

    shareButton.addEventListener('click', function() {
        //const url = window.location.href;
        const baseUrl = window.location.origin + window.location.pathname; // Get base URL without query parameters
        const queryParams = window.location.search; // Get query parameters if they exist
        const shareMessage = `Check out this cigar box guitar lesson: ${baseUrl}${queryParams}`;
        if (navigator.share) {
            // Share using Web Share API (mobile)
            navigator.share({
                title: document.title,
                text: `Check out this cigar box guitar lesson: ${baseUrl}${queryParams}`
            })
        } else {
            // Copy URL to clipboard (non-mobile)
            copyToClipboard(shareMessage);
        }
    });

    // Function to display a message on the webpage
    function displayMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.textContent = message;
        messageElement.style.backgroundColor = 'rgba(0, 123, 255, 1)';
        messageElement.style.color = '#fff';
        messageElement.style.padding = '10px';
        messageElement.style.position = 'fixed';
        messageElement.style.top = '70px';
        messageElement.style.left = '50%';
        messageElement.style.transform = 'translate(-50%, -50%)';
        messageElement.style.zIndex = '9999';
        document.body.appendChild(messageElement);

        // Remove the message after a few seconds (e.g., 3 seconds)
        setTimeout(() => {
            messageElement.remove();
        }, 3000); // Remove after 3 seconds
    }

    // Function to copy text to clipboard
    function copyToClipboard(text) {
        const textField = document.createElement('textarea');
        textField.value = text;
        document.body.appendChild(textField);
        textField.select();
        document.execCommand('copy');
        document.body.removeChild(textField);
        displayMessage("Link copied to clipboard!");
    }
});


//Hello Bar
function hideHelloBar() {
    document.getElementById('helloBar').style.display = 'none';
}
