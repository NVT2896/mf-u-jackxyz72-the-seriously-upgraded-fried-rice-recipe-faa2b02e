import fs from 'node:fs';

const recipe = `GOLDEN GARLIC SHRIMP FRIED RICE
[Ingredients]
- Sauce: 2 tbsp light soy sauce, 1 tbsp oyster sauce, 1 tsp toasted sesame oil, 1/2 tsp granulated sugar.
- Protein: 200g colossal tiger prawns, 2 large organic eggs.
- Vegetables: 1/2 cup frozen peas and carrots (thawed), 3 finely sliced scallions.
- Aromatics: 4 cloves minced garlic, 1 tbsp freshly grated ginger.
- Rice: 3 cups chilled overnight jasmine rice.

[Steps]
1. Prep Rice: Gently fold 1 raw egg yolk into the cold rice until every grain is evenly coated in gold.
2. Sear Protein: Heat 1 tbsp grapeseed oil on HIGH for 1 min. Flash-sear prawns for 45 seconds per side. Remove and set aside.
3. Sauté Aromatics: Lower heat to MEDIUM. Add 1 tbsp grapeseed oil, garlic, and ginger. Stir-fry for 30 seconds until fragrant.
4. Fry Rice: Crank heat back to HIGH. Add rice; stir-fry for 4 mins, letting it sit untouched for 30-second intervals to create a smoky, scorched crust.
5. Add-ins: Toss in peas, carrots, and the remaining beaten egg. Stir-fry for 2 mins until eggs are fluffy.
6. Finish: Stir in the sauce and prawns. Toss on HIGH for 45 seconds. Finish with scallions, a squeeze of fresh lime, and a sprinkle of toasted white sesame seeds to add a nutty, aromatic depth.

[Variations]
1. Spicy: Stir 1 tbsp of Gochujang into the sauce for a fermented, spicy kick.
2. Pineapple: Fold in 1/2 cup of fresh diced pineapple during the final minute for a tropical, sweet-savory balance.

[Pro Tips]
1. Dry Rice: Use rice chilled for 24 hours; the surface moisture evaporates, ensuring grains stay separate and firm.
2. Wok Hei: Use the highest heat your stove allows and a wide pan to avoid steaming the rice.
3. Cold Start: Never add cold sauce directly to the center; pour it around the edges of the pan to caramelize the sugars instantly.`;

fs.writeFileSync('/output/entry.txt', recipe);
