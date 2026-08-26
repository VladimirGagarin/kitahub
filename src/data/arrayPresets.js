export const ARRAY_PRESETS = {
  fruits: {
    label: "Fruits",
    icon: "🍎",
    arrays: [
      ["Apple", "Banana", "Cherry", "Date", "Elderberry"],
      ["Mango", "Kiwi", "Orange", "Grape", "Peach"],
      ["Fig", "Lemon", "Plum", "Berry", "Coconut"],
    ],
    defaultIndex: 0,
  },
  pets: {
    label: "Pets",
    icon: "🐾",
    arrays: [
      ["Cat", "Dog", "Rabbit", "Fish", "Bird"],
      ["Hamster", "Turtle", "Parrot", "Ferret", "Guinea Pig"],
      ["Lizard", "Snake", "Puppy", "Kitten", "Goldfish"],
    ],
    defaultIndex: 0,
  },
  colors: {
    label: "Colors",
    icon: "🎨",
    arrays: [
      ["Red", "Blue", "Green", "Yellow", "Purple"],
      ["Orange", "Pink", "Cyan", "Magenta", "Indigo"],
      ["Teal", "Lavender", "Coral", "Turquoise", "Silver"],
    ],
    defaultIndex: 0,
  },
  countries: {
    label: "Countries",
    icon: "🌍",
    arrays: [
      ["France", "Japan", "Brazil", "India", "Canada"],
      ["Egypt", "Italy", "Kenya", "Mexico", "Norway"],
      ["Peru", "Spain", "Turkey", "Vietnam", "Zambia"],
    ],
    defaultIndex: 0,
  },
  alphabet: {
    label: "Alphabet",
    icon: "🔤",
    arrays: [
      ["A", "C", "E", "B", "D"],
      ["M", "A", "T", "H", "S"],
      ["Z", "X", "Q", "J", "V"],
    ],
    defaultIndex: 0,
  },
  numbers: {
    label: "Numbers",
    icon: "🔢",
    arrays: [
      [64, 34, 25, 12, 22, 11, 90],
      [5, 3, 8, 1, 9, 2, 7],
      [15, 42, 8, 23, 67, 31, 50],
    ],
    defaultIndex: 0,
  },
};

export const PRESET_KEYS = Object.keys(ARRAY_PRESETS);

export function getPresetArray(type = "fruits", index = 0) {
  const preset = ARRAY_PRESETS[type];
  if (!preset) return ARRAY_PRESETS.fruits.arrays[0];
  return preset.arrays[index % preset.arrays.length];
}

export function getSuggestText(type = "fruits") {
  const preset = ARRAY_PRESETS[type];
  if (!preset) return "";
  const idx = Math.floor(Math.random() * preset.arrays.length);
  return preset.arrays[idx].join(", ");
}
