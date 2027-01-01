import type { Post } from "./types";
import { post as mossRemoval } from "./how-to-remove-moss-from-a-roof";
import { post as roofFrequency } from "./how-often-should-you-clean-your-roof";
import { post as gutterCost } from "./gutter-cleaning-cost";
import { post as drivewayPatioCost } from "./driveway-and-patio-cleaning-cost";
import { post as blockPaving } from "./how-to-clean-block-paving";
import { post as resand } from "./how-to-resand-block-paving";
import { post as patioSlabs } from "./how-to-clean-patio-slabs";
import { post as conservatory } from "./how-to-clean-a-conservatory-roof";
import { post as solar } from "./how-to-clean-solar-panels";
import { post as oilStain } from "./how-to-clean-oil-stain-from-driveway";
import { post as composite } from "./how-to-clean-composite-decking";
import { post as wooden } from "./how-to-clean-wooden-decking";
import { post as render } from "./render-cleaning-guide";
import { post as commercialRoofCost } from "./commercial-roof-cleaning-cost";
import { post as commercialGutters } from "./commercial-gutter-cleaning";
import { post as carPark } from "./car-park-cleaning";
import { post as graffiti } from "./graffiti-removal-guide";
import { post as fascias } from "./how-to-clean-fascias-and-soffits";
import { post as resin } from "./how-to-clean-a-resin-driveway";
import { post as lichen } from "./lichen-and-black-stains-on-roof-tiles";
import { post as softWash } from "./soft-washing-vs-pressure-washing";
import { post as plan2027 } from "./commercial-exterior-cleaning-plan-2027";
import { post as slippery } from "./why-is-my-paving-slippery";
import { post as gumRemoval } from "./chewing-gum-removal-for-businesses";
import { post as chooseCleaner } from "./how-to-choose-a-roof-cleaner";
import { post as gutterSigns } from "./signs-your-gutters-are-blocked";
import { post as blackSpots } from "./black-spots-on-patio";
import { post as claddingOften } from "./how-often-should-cladding-be-cleaned";
import { post as brickStains } from "./white-stains-on-new-brickwork";

// Post 1, roof-cleaning-cost, has its own page file at app/blog/roof-cleaning-cost.
export const blogPosts: Post[] = [
  chooseCleaner, gutterSigns, blackSpots, claddingOften, brickStains,
  lichen, softWash, plan2027, slippery, gumRemoval,
  mossRemoval, roofFrequency, gutterCost, drivewayPatioCost, blockPaving, resand, patioSlabs,
  conservatory, solar, oilStain, composite, wooden, render, commercialRoofCost, commercialGutters,
  carPark, graffiti, fascias, resin,
];
