
import "./style.css";
import { gsap } from "gsap";

// =========================
// ELEMENTS
// =========================

const entrance = document.getElementById("entrance");
const museum = document.getElementById("museum");
const enterButton = document.getElementById("enter-button");

const homeRoom = document.getElementById("room-home");
const placeholderRoom = document.getElementById("room-placeholder");

const navigationButtons = document.querySelectorAll(".nav-item");
const roomCards = document.querySelectorAll(".room-card");

const backgroundMusic = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

// =========================
// ROOM DATA
// =========================

const rooms = {
    home: {
        title: "The Museum",
        number: "WELCOME HOME",
        description: "Welcome to our little museum."
    },

    beginning: {
        title: "The Beginning",
        number: "COLLECTION 01",
        description: "Where our story began."
    },

    memories: {
        title: "Our Memories",
        number: "COLLECTION 02",
        description: "Every moment has a place in my heart."
    },

    "little-things": {
        title: "Little Things About You",
        number: "COLLECTION 03",
        description: "All the little things I adore about you."
    },

    soundtrack: {
        title: "Our Soundtrack",
        number: "COLLECTION 04",
        description: "Songs that remind me of us."
    },

    letter: {
        title: "A Letter for You",
        number: "COLLECTION 05",
        description: "A few words from my heart."
    },

    future: {
        title: "The Next Chapter",
        number: "COLLECTION 06",
        description: "Our story has so much more to tell."
    }
};

// =========================
// BEGINNING ROOM CONTENT
// =========================

function renderBeginningRoom() {
    return `
        <div class="beginning-room">

            <div class="beginning-intro">
                <span class="exhibition-label">
                    EXHIBITION NO. 001 · DECEMBER 2025
                </span>

                <h1>The Beginning of Everything</h1>

                <p class="beginning-subtitle">
                    Some stories begin long before two people
                    realize they are becoming part of each other's lives.
                </p>

                <div class="intro-decoration">✦</div>
            </div>

            <div class="timeline">

                <article class="timeline-item">
                    <div class="timeline-marker">01</div>

                    <div class="timeline-content">
                        <span class="timeline-date">CLASS 10</span>

                        <h2>A Familiar Stranger</h2>

                        <p>
                            Back then, whenever I happened to see her
                            at the minimarket or while we were both
                            getting something to eat, there was always
                            this little feeling of happiness I couldn't
                            quite explain.
                        </p>

                        <p>
                            I never thought of it as something romantic.
                            I simply assumed I admired her, because
                            somehow, Hana felt different.
                        </p>
                    </div>
                </article>

                <article class="timeline-item">
                    <div class="timeline-marker">02</div>

                    <div class="timeline-content">
                        <span class="timeline-date">CLASS 11</span>

                        <h2>A Little Closer</h2>

                        <p>
                            We eventually became classmates. Then,
                            a traditional costume competition called
                            Mojang Jajaka gave us a chance to stand
                            beside each other as partners.
                        </p>

                        <p>
                            We talked, mostly about the competition,
                            and somehow, we won first place. But
                            what I remember most was how happy I felt
                            being her partner that day.
                        </p>

                        <span class="memory-caption">
                            A little victory, and a memory worth keeping.
                        </span>
                    </div>
                </article>

                <article class="timeline-item">
                    <div class="timeline-marker">03</div>

                    <div class="timeline-content">
                        <span class="timeline-date">EARLY CLASS 12</span>

                        <h2>The Feeling I Finally Understood</h2>

                        <p>
                            Eventually, I understood what I had been
                            feeling all along. It wasn't just admiration.
                            I liked her.
                        </p>

                        <p>
                            Getting closer to Hana wasn't easy.
                            Sometimes, it felt as though there was
                            a distance I couldn't quite cross.
                            Still, I tried to find little ways to
                            spend more time with her.
                        </p>

                        <p>
                            I even invited two of my friends, along
                            with Hana and two of her friends, to play
                            Roblox together. It was a simple plan,
                            but to me, it meant a chance to know her
                            a little better.
                        </p>
                    </div>
                </article>

                <article class="timeline-item">
                    <div class="timeline-marker">04</div>

                    <div class="timeline-content">
                        <span class="timeline-date">THE TURNING POINT</span>

                        <h2>Almost Giving Up</h2>

                        <p>
                            There was a time when I almost convinced
                            myself that my efforts wouldn't lead
                            anywhere. I even told one of her friends
                            that maybe I should stop trying to make
                            Hana my girlfriend.
                        </p>

                        <p>
                            But then, I heard something that changed
                            the way I saw things. Hana wasn't usually
                            that close to other guys, but apparently,
                            things were a little different with me.
                        </p>

                        <p>
                            Our late-night calls became one of those
                            little signs that gave me the courage
                            to keep going.
                        </p>

                        <span class="memory-caption">
                            Sometimes, the smallest things give us
                            a reason to keep hoping.
                        </span>
                    </div>
                </article>

                <article class="timeline-item">
                    <div class="timeline-marker">05</div>

                    <div class="timeline-content">
                        <span class="timeline-date">15 DECEMBER 2025</span>

                        <h2>The Day She Said Yes</h2>

                        <p>
                            After all that time, I finally gathered
                            the courage to tell her how I felt.
                            And her answer was yes.
                        </p>

                        <p>
                            I don't think words could ever fully
                            describe how happy I was in that moment.
                            All the little efforts, the uncertainty,
                            and the waiting finally led me here.
                        </p>

                        <p>
                            Someone I had wanted to get closer to
                            for so long had finally become someone
                            I could call mine.
                        </p>

                        <div class="timeline-special-note">
                            <span class="special-note-label">
                                THE DAY OUR STORY CHANGED
                            </span>

                            <h3>And so, it began.</h3>

                            <p>
                                Not just a story about how I found you,
                                but one about how we chose to begin
                                something together.
                            </p>
                        </div>
                    </div>
                </article>

            </div>

            <div class="beginning-closing">
                <span class="closing-decoration">✦</span>

                <p class="closing-label">A NOTE TO REMEMBER</p>

                <blockquote>
                    "I didn't know it back then, but every little
                    encounter was quietly leading me to you."
                </blockquote>

                <span class="closing-signature">
                    — Reivan, for Hana
                </span>
            </div>

            <div class="room-footer">
                <button class="back-home-button" data-action="back-home">
                    ← BACK TO THE MUSEUM
                </button>
            </div>

        </div>
    `;
}

// =========================
// OUR MEMORIES ROOM CONTENT
// =========================

const memories = [
    {
        image: "memory-01.jpg",
        title: "A Moment to Remember",
        caption: "A little piece of our story."
    },
    {
        image: "memory-02.jpg",
        title: "One of My Favorites",
        caption: "A moment I wish I could revisit."
    },
    {
        image: "memory-03.jpg",
        title: "The Little Things",
        caption: "Even the simplest moments mean so much."
    },
    {
        image: "memory-04.jpg",
        title: "A Day With You",
        caption: "One more memory worth keeping."
    },
    {
        image: "memory-05.jpg",
        title: "Side by Side",
        caption: "Every moment feels a little more special with you."
    },
    {
        image: "memory-06.jpg",
        title: "A Happy Little Memory",
        caption: "Something I never want to forget."
    },
    {
        image: "memory-07.jpg",
        title: "Just Us",
        caption: "A small moment from our little world."
    },
    {
        image: "memory-08.jpg",
        title: "Another Chapter",
        caption: "One of the many memories we have made."
    },
    {
        image: "memory-09.jpg",
        title: "A Precious Day",
        caption: "A day that will always have a place in my heart."
    },
    {
        image: "memory-10.jpg",
        title: "Little Happiness",
        caption: "Happiness, captured in a single frame."
    },
    {
        image: "memory-11.jpg",
        title: "The Way I Remember It",
        caption: "Some moments deserve to be kept forever."
    },
    {
        image: "memory-12.jpg",
        title: "To More Memories",
        caption: "And hopefully, many more moments to come."
    }
];

function renderMemoriesRoom() {
    return `
        <div class="memories-room">

            <div class="memories-intro">
                <span class="exhibition-label">
                    EXHIBITION NO. 002 · OUR LITTLE MOMENTS
                </span>

                <h1>Our Memories</h1>

                <p class="memories-subtitle">
                    A collection of little moments that became
                    some of my favorite parts of life.
                </p>

                <div class="intro-decoration">✦</div>
            </div>

            <div class="memories-heading">
                <div>
                    <span class="memories-section-label">
                        A COLLECTION OF US
                    </span>
                    <h2>Moments worth keeping.</h2>
                </div>

                <span class="memories-count">
                    12 PHOTOGRAPHS
                </span>
            </div>

            <div class="memory-gallery">
                ${memories.map((memory, index) => `
                    <article class="memory-card">

                        <button
                            class="memory-photo-button"
                            type="button"
                            data-memory-image="/images/gallery/${memory.image}"
                            data-memory-title="${memory.title}"
                            aria-label="View ${memory.title}"
                        >
                            <div class="memory-photo-frame">
                                <img
                                    src="/images/gallery/${memory.image}"
                                    alt="${memory.title}"
                                    loading="lazy"
                                >
                                <span class="memory-view-icon">↗</span>
                            </div>
                        </button>

                        <div class="memory-card-info">
                            <span class="memory-index">
                                MEMORY NO. ${String(index + 1).padStart(2, "0")}
                            </span>

                            <h3>${memory.title}</h3>

                            <p>${memory.caption}</p>
                        </div>

                    </article>
                `).join("")}
            </div>

            <div class="memories-closing">
                <span>✦</span>

                <blockquote>
                    "If I could keep every little moment,
                    I would choose to keep them all with you."
                </blockquote>

                <p>— Reivan, for Hana</p>
            </div>

            <div class="room-footer">
                <button class="back-home-button" data-action="back-home">
                    ← BACK TO THE MUSEUM
                </button>
            </div>

        </div>

        <!-- PHOTO LIGHTBOX -->

        <div class="memory-lightbox hidden" role="dialog" aria-modal="true"
             aria-label="Memory photograph">

            <button
                class="lightbox-close"
                type="button"
                data-action="close-lightbox"
                aria-label="Close photograph"
            >
                ×
            </button>

            <div class="lightbox-content">
                <img class="lightbox-image" src="" alt="">
                <p class="lightbox-caption"></p>
            </div>

        </div>
    `;
}


function renderLittleThingsRoom() {
    const littleThings = [
        {
            number: "01",
            title: "The Smile That Stays",
            subtitle: "A smile I could never put into words.",
            content: `There is something about your smile that I could never quite put into words. Sometimes, it leaves me with nothing to say. I love it more than you probably realise. Somehow, your smile has taught mine to be happier than I ever knew it could be. I never thought simply seeing someone smile could make me smile that much.`
        },
        {
            number: "02",
            title: "The Way You See the World",
            subtitle: "A little brightness in the way you see things.",
            content: `I admire the way you see the world. You have this way of finding brightness in things, even after days that haven't been kind to you. And when life feels a little heavier, you somehow find your way to see things differently again. I don't know how you do it, but I find something beautiful in the way you keep discovering the light.`
        },
        {
            number: "03",
            title: "The Stories I Could Listen to Forever",
            subtitle: "Even the most random stories mean something to me.",
            content: `I love hearing about your days, whether you're telling me something important or just sharing the most random little things. I love listening to you talk, seeing your expressions, and hearing your voice as you tell your stories. It doesn't always have to be a special conversation. Sometimes, simply listening to you is already one of my favourite parts of the day.`
        }
    ];

    return `
        <section class="little-things-room">

            <div class="little-things-intro">
                <span class="room-eyebrow">ROOM 03 — A COLLECTION OF YOU</span>

                <h1 class="little-things-heading">
                    Little Things About You
                </h1>

                <p>
                    Perhaps you don't notice them yourself,
                    but there are little things about you
                    that I could never stop admiring.
                </p>

                <span class="little-things-divider">✦</span>
            </div>

            <div class="little-things-collection">

                ${littleThings.map(thing => `
                    <article class="little-thing-card">

                        <button
                            class="little-thing-toggle"
                            data-little-thing
                            aria-expanded="false"
                        >
                            <span class="little-thing-number">
                                ${thing.number}
                            </span>

                            <span class="little-thing-heading-group">
                                <span class="little-thing-title">
                                    ${thing.title}
                                </span>

                                <span class="little-thing-subtitle">
                                    ${thing.subtitle}
                                </span>
                            </span>

                            <span class="little-thing-icon">+</span>
                        </button>

                        <div class="little-thing-content" hidden>
                            <p>${thing.content}</p>
                        </div>

                    </article>
                `).join("")}

            </div>

            <div class="little-note-card">

                <div class="little-note-decoration">✉</div>

                <span class="little-note-eyebrow">
                    A LITTLE SOMETHING FOR YOU
                </span>

                <h2>A Note You Haven't Read</h2>

                <p>
                    There is one more thing I would like you to know.
                </p>

                <button
                    class="little-note-button"
                    data-action="open-note"
                    aria-expanded="false"
                >
                    Open your little note
                </button>

                <div class="little-note-message" hidden>
                    <span class="little-note-star">✧</span>

                    <p>
                        Perhaps you don't notice these little things
                        about yourself. But I do.

                        And if I could keep collecting little things
                        about you, I think I would never run out
                        of reasons to admire you.
                    </p>

                    <span class="little-note-signature">
                        With all my admiration.
                    </span>
                </div>

            </div>

            <div class="little-things-closing">
                <p>
                    "Some of the most beautiful things about a person
                    are the things they never realise they have."
                </p>
            </div>

            <div class="room-footer">
                <button class="back-home-button" data-action="back-home">
                    ← Back to the Museum
                </button>
            </div>

        </section>
    `;
}


function renderSoundtrackRoom() {
    return `
        <section class="soundtrack-room">

            <div class="soundtrack-intro">
                <span class="room-eyebrow">
                    ROOM 04 — A SONG FOR US
                </span>

                <h1 class="soundtrack-heading">
                    Our Soundtrack
                </h1>

                <p>
                    Some songs are more than just melodies.
                    They become little places where memories live.
                </p>
            </div>

            <div class="record-player">

                <div class="record-player-label">
                    <span>NOW PLAYING</span>
                    <span>NO. 001</span>
                </div>

                <div class="vinyl-record">
                    <div class="vinyl-grooves">
                        <div class="vinyl-center">
                            <span class="vinyl-label-top">HONNE</span>
                            <span class="vinyl-label-center">✦</span>
                            <span class="vinyl-label-bottom">COMING HOME</span>
                        </div>
                    </div>
                </div>

                <div class="record-player-bottom">
                    <span class="record-player-brand">
                        THE LITTLE MUSEUM
                    </span>
                    <span class="record-player-light"></span>
                </div>

            </div>

            <div class="track-information">

                <span class="track-number">
                    TRACK 01
                </span>

                <h2>COMING HOME</h2>

                <p class="track-artist">
                    HONNE feat. NIKI
                    <span>·</span>
                    Long Distance Recording
                </p>

                <div class="track-divider"></div>

                <p class="track-description">
                    A song that reminds me that distance
                    doesn't make a connection any less meaningful.
                    Even when we're far apart, there are still
                    little things that make us feel close.
                </p>

                <audio
                    id="soundtrack-audio"
                    src="/music/coming-home.mp3"
                    preload="metadata"
                ></audio>

                <button
                    class="soundtrack-play-button"
                    data-action="toggle-track"
                >
                    <span class="play-icon">▶</span>
                    <span class="play-label">Play this song</span>
                </button>

                <p class="track-status">
                    A little melody from our collection.
                </p>

            </div>

            <div class="soundtrack-closing">
                <span>✧</span>
                <p>
                    "Maybe home isn't always a place.
                    Sometimes, it's a feeling we find in someone."
                </p>
            </div>

            <div class="room-footer">
                <button class="back-home-button" data-action="back-home">
                    ← Back to the Museum
                </button>
            </div>

        </section>
    `;
}


function setupSoundtrackPlayer() {
    const audio = placeholderRoom.querySelector("#soundtrack-audio");
    const button = placeholderRoom.querySelector('[data-action="toggle-track"]');
    const record = placeholderRoom.querySelector(".vinyl-record");
    const playIcon = button.querySelector(".play-icon");
    const playLabel = button.querySelector(".play-label");
    const status = placeholderRoom.querySelector(".track-status");

    button.addEventListener("click", async () => {
        if (audio.paused) {
            try {
                await audio.play();
            } catch (error) {
                status.textContent =
                    "The song couldn't be played. Please check the audio file.";
            }
        } else {
            audio.pause();
        }
    });

    audio.addEventListener("play", () => {
        record.classList.add("is-playing");
        playIcon.textContent = "Ⅱ";
        playLabel.textContent = "Pause this song";
        status.textContent = "Now playing — enjoy the little melody.";
    });

    audio.addEventListener("pause", () => {
        record.classList.remove("is-playing");
        playIcon.textContent = "▶";
        playLabel.textContent = "Play this song";
        status.textContent = "The music is taking a little rest.";
    });

    audio.addEventListener("ended", () => {
        record.classList.remove("is-playing");
        playIcon.textContent = "▶";
        playLabel.textContent = "Play this song";
        status.textContent = "The song has ended. Play it again?";
    });

    audio.addEventListener("error", () => {
        status.textContent =
            "Audio file not found. Please check public/music/coming-home.mp3.";
    });
}


function renderLetterRoom() {
    return `
        <section class="letter-room">

            <div class="letter-intro">
                <span class="room-eyebrow">
                    ROOM 05 — WORDS FROM THE HEART
                </span>

                <h1 class="letter-heading">
                    A Letter for You
                </h1>

                <p>
                    Some things are easier to write down,
                    especially when they mean more than words can say.
                </p>
            </div>

            <div class="letter-envelope-area">

                <div class="letter-envelope" id="anniversary-envelope">
                    <div class="envelope-back"></div>

                    <div class="envelope-paper">
                        <span>To Ma chérie ,</span>
                    </div>

                    <div class="envelope-front"></div>
                    <div class="envelope-flap"></div>

                    <div class="envelope-seal">✦</div>
                </div>

                <p class="envelope-caption">
                    A little letter, written just for you.
                </p>

                <button
                    class="letter-open-button"
                    data-action="open-letter"
                    aria-expanded="false"
                >
                    Open this letter
                </button>

            </div>

            <article class="anniversary-letter" hidden>

                <div class="letter-paper">

                    <div class="letter-paper-header">
                        <span>THE LITTLE MUSEUM OF US</span>
                        <span>15 DECEMBER 2026</span>
                    </div>

                    <div class="letter-paper-divider"></div>

                    <p class="letter-salutation">
                        To my dearest Hana,
                    </p>

                    <div class="letter-body">

                        <p>
                            One year. Somehow, those two words carry
                            so many little moments, conversations,
                            laughter, and memories that I never want
                            to lose.
                        </p>

                        <p>
                            When I look back at how everything began,
                            I find it beautiful how something that
                            once felt so ordinary slowly became
                            one of the most meaningful parts of my life.
                            I never knew that all those little encounters
                            would eventually lead me here, celebrating
                            a year with you.
                        </p>

                        <p>
                            Thank you for letting me know you,
                            for sharing your days with me,
                            for all the random stories,
                            and for the little moments that might seem
                            ordinary to you but mean so much to me.
                        </p>

                        <p>
                            I hope you never feel that you have to be
                            someone else to be loved and appreciated.
                            I admire you not only on your brightest days,
                            but also in the moments when things feel
                            a little less easy. You are allowed to grow,
                            to change, to have difficult days,
                            and to discover the world in your own way.
                        </p>

                        <p>
                            I don't know exactly what every chapter
                            ahead of us will look like. But I hope
                            we keep learning, understanding,
                            and choosing to make beautiful memories
                            together, one day at a time.
                        </p>

                        <p>
                            If there is one thing I want you to take
                            from this letter, it is this:
                            I am grateful that our paths crossed,
                            and even more grateful that I get to
                            call this little story ours.
                        </p>

                    </div>

                    <div class="letter-sign-off">
                        <p>With all my love,</p>
                        <span>Reivan</span>
                    </div>

                    <div class="letter-paper-footer">
                        <span>ONE YEAR OF US</span>
                        <span>✦</span>
                        <span>AND MANY CHAPTERS TO COME</span>
                    </div>

                </div>

            </article>

            <div class="letter-closing">
                <p>
                    "Some words may take a while to find their way
                    onto paper, but that doesn't make them any less true."
                </p>
            </div>

            <div class="room-footer">
                <button class="back-home-button" data-action="back-home">
                    ← Back to the Museum
                </button>
            </div>

        </section>
    `;
}


function renderFutureRoom() {
    return `
        <section class="future-room">

            <div class="future-intro">
                <span class="room-eyebrow">
                    ROOM 06 — THE STORY CONTINUES
                </span>

                <h1 class="future-heading">
                    The Next Chapter
                </h1>

                <p>
                    We've made it this far, and there are still
                    so many pages waiting to be written.
                </p>
            </div>

            <div class="future-countdown-section">

                <span class="future-eyebrow">
                    UNTIL OUR NEXT ANNIVERSARY
                </span>

                <h2>Another Year With You</h2>

                <p class="future-date">
                    15 December 2027
                </p>

                <div class="countdown-container" id="anniversary-countdown">

                    <div class="countdown-item">
                        <span id="countdown-days">---</span>
                        <small>DAYS</small>
                    </div>

                    <span class="countdown-separator">:</span>

                    <div class="countdown-item">
                        <span id="countdown-hours">--</span>
                        <small>HOURS</small>
                    </div>

                    <span class="countdown-separator">:</span>

                    <div class="countdown-item">
                        <span id="countdown-minutes">--</span>
                        <small>MINUTES</small>
                    </div>

                    <span class="countdown-separator">:</span>

                    <div class="countdown-item">
                        <span id="countdown-seconds">--</span>
                        <small>SECONDS</small>
                    </div>

                </div>

                <p class="countdown-caption" id="countdown-caption">
                    Until another little milestone in our story.
                </p>

            </div>

            <div class="future-message">

                <span class="future-star">✧</span>

                <h2>For All That Is Yet to Come</h2>

                <p>
                    There are still places we haven't been,
                    stories we haven't shared,
                    ordinary days we haven't experienced,
                    and memories we haven't made.
                </p>

                <p>
                    I know the future won't always be perfect.
                    There may be unfamiliar roads,
                    unexpected turns, and days that ask a little
                    more of us. But I hope we keep making room
                    for understanding, patience, and kindness.
                </p>

                <p>
                    I hope we get to look back one day and realise
                    just how much we've grown, not only as individuals,
                    but through everything we've learned along the way.
                </p>

                <p>
                    And until those days arrive,
                    let's keep writing this story,
                    one little moment at a time. I love you most, baby.
                </p>

            </div>

            <div class="future-divider">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
            </div>

            <div class="museum-ending">

                <span class="museum-ending-eyebrow">
                    THE END OF THIS LITTLE MUSEUM
                </span>

                <h2>
                    But Never the End<br>
                    of Our Story.
                </h2>

                <p>
                    Thank you for being part of every little
                    memory collected here.
                </p>

                <p class="museum-ending-signature">
                    Here's to everything we've been,
                    everything we are, and everything
                    still waiting for us.
                </p>

                <span class="museum-ending-star">✧</span>

            </div>

            <div class="future-actions">

                <button
                    class="explore-again-button"
                    data-action="explore-again"
                >
                    Explore the Museum Again
                </button>

                <p>
                    A little museum, with a story that keeps growing.
                </p>

            </div>

        </section>
    `;
}


let futureCountdownInterval = null;

function setupFutureCountdown() {
    // Prevent multiple countdown intervals
    if (futureCountdownInterval) {
        clearInterval(futureCountdownInterval);
    }

    const daysElement = placeholderRoom.querySelector("#countdown-days");
    const hoursElement = placeholderRoom.querySelector("#countdown-hours");
    const minutesElement = placeholderRoom.querySelector("#countdown-minutes");
    const secondsElement = placeholderRoom.querySelector("#countdown-seconds");
    const captionElement = placeholderRoom.querySelector("#countdown-caption");

    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement ||
        !captionElement
    ) return;

    // December 15, 2027 at midnight, local time
    const anniversaryDate = new Date(2027, 11, 15, 0, 0, 0).getTime();

    function updateCountdown() {
        const now = Date.now();
        const difference = anniversaryDate - now;

        if (difference <= 0) {
            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            captionElement.textContent =
                "Another anniversary has arrived. Here's to our next chapter.";

            clearInterval(futureCountdownInterval);
            futureCountdownInterval = null;
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );
        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );
        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        daysElement.textContent = String(days).padStart(2, "0");
        hoursElement.textContent = String(hours).padStart(2, "0");
        minutesElement.textContent = String(minutes).padStart(2, "0");
        secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();

    futureCountdownInterval = setInterval(updateCountdown, 1000);
}


// =========================
// PLACEHOLDER ROOM CONTENT
// =========================

function renderPlaceholderRoom(room) {
    return `
        <div class="placeholder-content">
            <span class="placeholder-number">${room.number}</span>
            <h1>${room.title}</h1>
            <p>${room.description}</p>

            <button class="back-home-button" data-action="back-home">
                ← BACK TO THE MUSEUM
            </button>
        </div>
    `;
}

// =========================
// ENTRANCE ANIMATION
// =========================

enterButton.addEventListener("click", () => {
    gsap.to(entrance, {
        opacity: 0,
        scale: 1.04,
        duration: 0.8,
        ease: "power2.inOut",

        onComplete: () => {
            entrance.classList.add("hidden");
            museum.classList.remove("hidden");

            gsap.fromTo(
                museum,
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    ease: "power2.out"
                }
            );
        }
    });
});

// =========================
// ROOM NAVIGATION
// =========================

function openRoom(roomName) {
    const room = rooms[roomName];

    if (futureCountdownInterval) {
    clearInterval(futureCountdownInterval);
    futureCountdownInterval = null;
}
    if (!room) return;

    navigationButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.room === roomName
        );
    });

    if (roomName === "home") {
        homeRoom.classList.remove("hidden");
        homeRoom.classList.add("active-room");

        placeholderRoom.classList.add("hidden");

        animateRoom(homeRoom);
    } else {
        homeRoom.classList.add("hidden");

        placeholderRoom.classList.remove("hidden");

        if (roomName === "beginning") {
    placeholderRoom.innerHTML = renderBeginningRoom();

} else if (roomName === "memories") {
    placeholderRoom.innerHTML = renderMemoriesRoom();

} else if (roomName === "little-things") {
    placeholderRoom.innerHTML = renderLittleThingsRoom();

} else if (roomName === "soundtrack") {
    placeholderRoom.innerHTML = renderSoundtrackRoom();
    setupSoundtrackPlayer();

}  else if (roomName === "letter") {
    placeholderRoom.innerHTML = renderLetterRoom();
}  else if (roomName === "future") {
    placeholderRoom.innerHTML = renderFutureRoom();
    setupFutureCountdown();
}
else {
    renderPlaceholderRoom(room);
}

        animateRoom(placeholderRoom);

        if (roomName === "beginning") {
            gsap.fromTo(
                ".timeline-item",
                { opacity: 0, y: 25 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.15,
                    ease: "power2.out",
                    delay: 0.2
                }
            );
        }
    }

    if (roomName === "memories") {
    gsap.fromTo(
        ".memory-card",
        { opacity: 0, y: 25 },
        {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power2.out",
            delay: 0.2
        }
    );
} else if (roomName === "little-things") {
    gsap.from(".little-thing-card", {
        opacity: 0,
        y: 25,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out"
    });

    gsap.from(".little-note-card", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.5,
        ease: "power2.out"
    });
} else if (roomName === "soundtrack") {
    gsap.from(".record-player", {
        opacity: 0,
        scale: 0.9,
        duration: 0.9,
        ease: "power2.out"
    });

    gsap.from(".track-information", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out"
    });

    gsap.from(".soundtrack-closing", {
        opacity: 0,
        y: 15,
        duration: 0.8,
        delay: 0.4
    });
} else if (roomName === "letter") {
    gsap.from(".letter-intro", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power2.out"
    });

    gsap.from(".letter-envelope-area", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out"
    });

    gsap.from(".letter-closing", {
        opacity: 0,
        y: 15,
        duration: 0.7,
        delay: 0.4
    });
} else if (roomName === "future") {
    gsap.from(".future-intro", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power2.out"
    });

    gsap.from(".future-countdown-section", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        delay: 0.2,
        ease: "power2.out"
    });

    gsap.from(".future-message", {
        opacity: 0,
        y: 25,
        duration: 0.8,
        delay: 0.35,
        ease: "power2.out"
    });

    gsap.from(".museum-ending", {
        opacity: 0,
        y: 25,
        duration: 0.9,
        delay: 0.5,
        ease: "power2.out"
    });
}

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// =========================
// ROOM ANIMATION
// =========================

function animateRoom(element) {
    gsap.fromTo(
        element,
        { opacity: 0, y: 15 },
        {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out"
        }
    );
}

// =========================
// NAVIGATION BUTTONS
// =========================

navigationButtons.forEach(button => {
    button.addEventListener("click", () => {
        openRoom(button.dataset.room);
    });
});

// =========================
// ROOM CARDS
// =========================

roomCards.forEach(card => {
    card.addEventListener("click", () => {
        openRoom(card.dataset.room);
    });
});

// =========================
// ROOM INTERACTIONS
// =========================

placeholderRoom.addEventListener("click", event => {

    // Back to museum home
    if (event.target.closest('[data-action="back-home"]')) {
        openRoom("home");
        return;
    }
const exploreButton = event.target.closest(
    '[data-action="explore-again"]'
);

if (exploreButton) {
    openRoom("home");
    return;
}

const openLetterButton = event.target.closest(
    '[data-action="open-letter"]'
);

if (openLetterButton) {
    const envelope = placeholderRoom.querySelector(
        "#anniversary-envelope"
    );

    const letter = placeholderRoom.querySelector(
        ".anniversary-letter"
    );

    const isOpen =
        openLetterButton.getAttribute("aria-expanded") === "true";

    if (isOpen) {
        envelope.classList.remove("is-open");

        gsap.to(letter, {
            opacity: 0,
            y: 20,
            duration: 0.3,
            onComplete: () => {
                letter.hidden = true;
            }
        });

        openLetterButton.textContent = "Open this letter";
        openLetterButton.setAttribute("aria-expanded", "false");

    } else {
        envelope.classList.add("is-open");

        openLetterButton.textContent = "Close this letter";
        openLetterButton.setAttribute("aria-expanded", "true");

        letter.hidden = false;

        gsap.fromTo(
            letter,
            {
                opacity: 0,
                y: 25
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: 0.35,
                ease: "power2.out"
            }
        );
    }

    return;
}


// Open and close the little things cards
const littleThingButton = event.target.closest("[data-little-thing]");

if (littleThingButton) {
    const card = littleThingButton.closest(".little-thing-card");
    const content = card.querySelector(".little-thing-content");
    const icon = card.querySelector(".little-thing-icon");

    const isOpen = littleThingButton.getAttribute("aria-expanded") === "true";

    littleThingButton.setAttribute("aria-expanded", String(!isOpen));

    if (isOpen) {
        gsap.to(content, {
            height: 0,
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                content.hidden = true;
                content.style.height = "";
            }
        });

        icon.textContent = "+";
        card.classList.remove("is-open");

    } else {
        content.hidden = false;
        gsap.fromTo(content,
            { height: 0, opacity: 0 },
            {
                height: "auto",
                opacity: 1,
                duration: 0.4,
                ease: "power2.out"
            }
        );

        icon.textContent = "−";
        card.classList.add("is-open");
    }

    return;
}

// Open the hidden note
const noteButton = event.target.closest('[data-action="open-note"]');

if (noteButton) {
    const note = placeholderRoom.querySelector(".little-note-message");

    const isOpen = noteButton.getAttribute("aria-expanded") === "true";

    noteButton.setAttribute("aria-expanded", String(!isOpen));

    if (isOpen) {
        gsap.to(note, {
            opacity: 0,
            y: 10,
            duration: 0.25,
            onComplete: () => {
                note.hidden = true;
            }
        });

        noteButton.textContent = "Open your little note";

    } else {
        note.hidden = false;

        gsap.fromTo(note,
            { opacity: 0, y: 15 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out"
            }
        );

        noteButton.textContent = "Close your little note";
    }

    return;
}


    // Open photograph
    const photoButton = event.target.closest("[data-memory-image]");

    if (photoButton) {
        const lightbox = placeholderRoom.querySelector(".memory-lightbox");
        const lightboxImage = placeholderRoom.querySelector(".lightbox-image");
        const lightboxCaption = placeholderRoom.querySelector(".lightbox-caption");

        lightboxImage.src = photoButton.dataset.memoryImage;
        lightboxImage.alt = photoButton.dataset.memoryTitle;
        lightboxCaption.textContent = photoButton.dataset.memoryTitle;

        lightbox.classList.remove("hidden");

        gsap.fromTo(
            ".lightbox-content",
            { opacity: 0, scale: 0.94, y: 10 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.35,
                ease: "power2.out"
            }
        );

        return;
    }

    // Close photograph by clicking outside it
    if (event.target.classList.contains("memory-lightbox")) {
        closeMemoryLightbox();
        return;
    }

    // Close photograph using close button
    if (event.target.closest('[data-action="close-lightbox"]')) {
        closeMemoryLightbox();
    }
});

function closeMemoryLightbox() {
    const lightbox = placeholderRoom.querySelector(".memory-lightbox");

    if (!lightbox || lightbox.classList.contains("hidden")) return;

    gsap.to(".lightbox-content", {
        opacity: 0,
        scale: 0.94,
        duration: 0.2,
        onComplete: () => {
            lightbox.classList.add("hidden");
        }
    });
}

// Close photograph using Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMemoryLightbox();
    }
});

// =========================
// MUSEUM BRAND
// =========================

document.querySelector(".museum-brand").addEventListener(
    "click",
    event => {
        event.preventDefault();
        openRoom("home");
    }
);

// =========================
// BACKGROUND MUSIC
// =========================

let musicPlaying = false;

musicToggle.addEventListener("click", async () => {
    if (!musicPlaying) {
        try {
            await backgroundMusic.play();

            musicPlaying = true;
            musicLabel.textContent = "MUSIC ON";
        } catch (error) {
            console.error("Music could not be played:", error);
            musicLabel.textContent = "UNAVAILABLE";
        }
    } else {
        backgroundMusic.pause();

        musicPlaying = false;
        musicLabel.textContent = "MUSIC OFF";
    }
});

// =========================
// INITIALIZATION
// =========================

console.log("The Little Museum of Us is ready. Welcome, Hana.");
