// The gallery, in the order it appears. To add a photograph, put the file in
// public/images/ and add an entry here.
//
//   file    file name inside public/images/
//   w, h    size of that file in pixels (the layout uses it, so keep it right)
//   small   true if a version 1100px wide is in public/images/small/ under the same name
//   series  which filter it belongs to; a new name makes a new filter
//   alt     what the picture shows, for people who can't see it
export const PHOTOS = [
  { file: "laughter.jpg", w: 960, h: 640, series: "People", title: "Laughter", note: "Afternoon by the fence", alt: "Young woman with braids and hoop earrings laughing in the sun" },
  { file: "whiskers.jpg", w: 960, h: 640, series: "Animals", title: "Whiskers", note: "Something overhead", alt: "Grey kitten looking up against a black background" },
  { file: "ridgeline.jpg", w: 2400, h: 1500, small: true, series: "Mountains", title: "Ridgeline", note: "First light, valley haze", alt: "Mountain ridges receding into warm haze at first light" },
  { file: "leather.jpg", w: 1200, h: 1408, series: "People", title: "Leather jacket", note: "Waiting on the city", alt: "Man in round sunglasses, a brown leather jacket and a tie, looking off to one side" },
  { file: "ponies.jpg", w: 960, h: 640, series: "Animals", title: "Ponies", note: "Close company in the cold", alt: "Two shaggy ponies resting their heads together in the snow" },
  { file: "redcoat.jpg", w: 960, h: 640, series: "People", title: "Orange coat", note: "Winter woods", alt: "Woman with long curly hair in an orange coat among snowy trees" },
  { file: "borealis.jpg", w: 1280, h: 1600, small: true, series: "Night", title: "Borealis", note: "Still water, midnight", alt: "Green aurora over snowy peaks reflected in a dark lake" },
  { file: "yawn.jpg", w: 960, h: 640, series: "Animals", title: "Yawn", note: "End of the session", alt: "Golden retriever yawning against a white background" },
  { file: "keys.jpg", w: 960, h: 720, series: "People", title: "Keys", note: "Smoke and stage light", alt: "Musician singing at a red keyboard in coloured smoke" },
  { file: "ginger.jpg", w: 960, h: 1438, series: "Animals", title: "Ginger", note: "Upside-down look", alt: "Ginger cat tipping its head right back to look at the camera" },
  { file: "headland.jpg", w: 1800, h: 1200, small: true, series: "Water", title: "Headland", note: "Sunset, falling tide", alt: "Steep cliffs in silhouette beside a bright sunset sea" },
  { file: "herd.jpg", w: 960, h: 636, series: "Animals", title: "Herd", note: "Wind off the hills", alt: "Three horses with windblown manes in a green valley" },
  { file: "windward.jpg", w: 1280, h: 1600, small: true, series: "Desert", title: "Windward", note: "Early sun on ripples", alt: "Wind ripples running up the face of an orange dune" },
  { file: "accordion.jpg", w: 960, h: 640, series: "People", title: "Accordion", note: "A tune for the street", alt: "Man playing an accordion on a chair beneath a shuttered window" },
  { file: "bundled.jpg", w: 960, h: 640, series: "Animals", title: "Bundled up", note: "Not a morning dog", alt: "Pug wrapped in a tartan blanket on a woodland path" },
  { file: "shoreline.jpg", w: 960, h: 1444, series: "People", title: "Shoreline", note: "Low tide, no hurry", alt: "Woman in a long yellow dress standing at the edge of a pale green sea" },
  { file: "summit.jpg", w: 1800, h: 1200, small: true, series: "Mountains", title: "Summit", note: "Clear morning after snow", alt: "Jagged snow-covered peaks under a blue sky" },
  { file: "slack.jpg", w: 2000, h: 1000, small: true, series: "Water", title: "Slack water", note: "Last of the sun", alt: "Low sun over an open sea with a path of light on the water" },
  { file: "valley.jpg", w: 1800, h: 1125, small: true, series: "Mountains", title: "Valley", note: "Low cloud, no wind", alt: "Green hills with mist lying in the valleys between them" },
  { file: "stillwater.jpg", w: 1280, h: 1600, small: true, series: "Water", title: "Stillwater", note: "Before the wind picked up", alt: "Mountains mirrored in a calm blue lake" },
  { file: "crest.jpg", w: 1800, h: 1200, small: true, series: "Desert", title: "Crest", note: "Low sun, long shadows", alt: "Dune crests dividing light from shadow" },
  { file: "saddle.jpg", w: 1280, h: 1600, small: true, series: "Mountains", title: "Saddle", note: "Sunrise from the col", alt: "Snowy mountain pass in soft morning light" },
  { file: "longnight.jpg", w: 1800, h: 1200, small: true, series: "Night", title: "Long night", note: "New moon, clear air", alt: "The Milky Way above a snowy mountain range" },
  { file: "skerries.jpg", w: 1500, h: 1500, small: true, series: "Water", title: "Skerries", note: "Sea fog at noon", alt: "Low islands fading into fog on a flat grey sea" },
];
