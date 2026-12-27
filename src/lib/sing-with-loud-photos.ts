// Original concert photography supplied by EBA. Shared by event and case-study pages.
const base = "/images/events/sing-with-loud";
export const singWithLoudPhotos = [
  { src: `${base}/stage-finale.webp`, alt: "The Loud Urban Choir singing together under golden stage sparks", caption: "Sing With Loud 2.0. The finale.", position: "center 55%", width: 2048, height: 1365 },
  { src: `${base}/choir-wide.webp`, alt: "Loud Urban Choir performing against a glowing stage backdrop", caption: "Sing With Loud 2.0. Many voices, one stage.", position: "center 52%", width: 2048, height: 1366 },
  { src: `${base}/arrival.webp`, alt: "Sing With Loud event branding at the venue", caption: "Sing With Loud 2.0. Setting the scene.", position: "center 50%", width: 2048, height: 1365 },
  { src: `${base}/red-stage.webp`, alt: "Choir members performing in red outfits on stage", caption: "Sing With Loud 2.0. Live in Lagos.", position: "center 50%", width: 2048, height: 1365 },
  { src: `${base}/solo.webp`, alt: "A vocalist performing with the choir on stage", caption: "Sing With Loud 2.0. A moment in the spotlight.", position: "center 45%", width: 2048, height: 1366 },
  { src: `${base}/duet.webp`, alt: "Two vocalists performing together", caption: "Sing With Loud 2.0. Harmonies on stage.", position: "center 45%", width: 2048, height: 1366 },
  { src: `${base}/audience.webp`, alt: "Audience members singing along and recording the show", caption: "Sing With Loud 2.0. Voices from the room.", position: "center 40%", width: 2048, height: 1366 },
  { src: `${base}/choral-voices.webp`, alt: "Choir members singing with raised hands amid confetti", caption: "Sing With Loud 2.0. The energy of the room.", position: "center 45%", width: 2048, height: 1365 },
  { src: `${base}/confetti.webp`, alt: "Confetti falling during the live concert", caption: "Sing With Loud 2.0. A night to remember.", position: "center 50%", width: 2048, height: 1365 },
  { src: `${base}/ensemble.webp`, alt: "Choir members holding hands and celebrating together on stage", caption: "Sing With Loud 2.0. A shared celebration.", position: "center 55%", width: 2048, height: 1366 },
  { src: `${base}/closing-bow.webp`, alt: "Loud Urban Choir taking a final bow to the audience", caption: "Sing With Loud 2.0. The closing bow.", position: "center 55%", width: 2048, height: 1366 },
  { src: `${base}/shared-moments.webp`, alt: "Guests and performers sharing a happy moment at the venue", caption: "Sing With Loud 2.0. Beyond the stage.", position: "center 45%", width: 2048, height: 1365 },
  { src: `${base}/event-installation.webp`, alt: "A yellow MTN-branded installation at the event", caption: "Sing With Loud 2.0. Around the venue.", position: "center 50%", width: 2048, height: 1366 },
];

export const singWithLoudCover = singWithLoudPhotos[0];
export const singWithLoudHeroPhotos = [singWithLoudPhotos[0], singWithLoudPhotos[1], singWithLoudPhotos[3]];
export const singWithLoudGalleryPhotos = [0, 2, 3, 4, 6, 5, 7, 8, 9, 10, 11, 12].map(index => singWithLoudPhotos[index]);
