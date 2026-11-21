# Overlaps and interactions (house standard 27)

Where The Classical Journey and another app, or the hub, hold the same data, do the same job, or
could feed each other. A register for the maker to choose from: **an entry is not permission to
build anything.** The hub's own register is `../CoworkSyncHub/OVERLAPS.md`. `build_site.js` copies
this file into `site/`, where the standards check reads it.

    - [state] App + App: what overlaps -> what could be shared, and through what

Reviewed: 2026-11-20

- [idea] classical-journey + long-gallery (ArtGallery): the same single-file shell, build script, Autoplay with spoken notes, year in review, piece or picture of the day, and Cowork morning brief, each written twice -> one shared "catalogue app" module (player-less parts: paging, search, autoplay queue, review) instead of two copies that drift
- [idea] classical-journey + long-gallery + learning-pit: the blind listening quiz and the gallery's hidden-details quiz are separate one-off quizzes -> generated decks in learning-pit, so misses come back on a schedule
- [idea] classical-journey + MusicStudio: a listening history and a taste profile are kept separately -> one `shared-taste.json` in the shared Drive folder that both read, with one owner
- [idea] classical-journey + GuitarPicker: "what to listen for" on one side, playable public-domain arrangements on the other -> link a piece to its playable arrangement and back
- [idea] classical-journey + Tachyread + Mise + learning-pit + LanguageLab: each reads text aloud with its own voice and speed setting (here `cj-voice` and the Autoplay speed) -> one shared voice setting in font.js, like the font and language
- [idea] classical-journey + GymTracker: gym mode here marks pieces between sets while GymTracker times the sets -> GymTracker's rest timer could offer "next piece" from this app's Up next queue (read-only link, no shared data)
- [idea] classical-journey + hub: Drive sign-in and the progress file use this app's own copy of the Drive client -> move onto `appFont.google` (standard 1, "sign in once") when sync is next touched
