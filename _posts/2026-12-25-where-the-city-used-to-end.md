---
entry_type: article
title: "where the city used to end"
date: 2026-12-25
published: true
description: "what a farm on fresh ponds road has to do with the parking lots along route 18."
---

*what a farm on fresh ponds road has to do with the parking lots along route 18.*

i went looking for my hometown of east brunswick, new jersey, in an aerial photograph from the 1930s. i found milltown first.

if you grew up anywhere near me, you’ll appreciate how much this next part threw me. [in 1930, more people lived in milltown than in east brunswick](https://dspace.njstatelib.org/server/api/core/bitstreams/d6dbf121-bcbf-4488-94d3-4f74678813e2/content#page=26). milltown had 2,994 residents. east brunswick had 2,711.

i spent a ridiculous amount of time dragging the slider on [new jersey’s time machine](https://newjersey.maps.arcgis.com/apps/instant/media/index.html?appid=fcad50ae41634cd1aa293e3e47ce1c00) back and forth. i’d find the bend in the raritan river, pick out downtown new brunswick and look across the water at highland park. then i’d follow the much smaller lawrence brook down toward milltown.

try it. watch what happens to the land between the towns.

<figure id="middlesex" style="margin:1.5em auto">
  <div data-views style="display:flex;gap:.5em">
    <div style="flex:1;min-width:0"><div style="position:relative;width:100%;height:0;padding-top:183.8649%;overflow:hidden"><img src="https://niam.gg/media/where-the-city-used-to-end/middlesex-1930s.jpg" alt="in the 1930s, the grid of new brunswick and the smaller settlement at milltown stand out among fields and woods" width="1320" height="2681" style="display:block;height:auto;position:absolute;max-width:none;left:-16.5103%;top:0;margin-top:-23.7977%;width:132.6454%"></div></div>
    <div style="flex:1;min-width:0"><div style="position:relative;width:100%;height:0;padding-top:183.8649%;overflow:hidden"><img src="https://niam.gg/media/where-the-city-used-to-end/middlesex-2020.jpg" alt="in 2020, streets, buildings and wide roads cover much of the land around new brunswick and milltown" width="1320" height="2676" style="display:block;height:auto;position:absolute;max-width:none;left:-16.5103%;top:0;margin-top:-23.2952%;width:132.6454%"></div></div>
  </div>
  <figcaption>new brunswick, highland park, milltown and the surrounding landscape. open the full <a href="https://niam.gg/media/where-the-city-used-to-end/middlesex-1930s.jpg">1930s</a> or <a href="https://niam.gg/media/where-the-city-used-to-end/middlesex-2020.jpg">2020</a> view. imagery from the <a href="https://nj.gov/njgin/edata/imagery/index.shtml">new jersey office of gis</a>.</figcaption>
</figure>
<script>
(function () {
  const figure = document.getElementById('middlesex');
  const views = figure.querySelector('[data-views]');
  const newer = views.children[1];
  const controls = document.createElement('div');
  controls.style.cssText = 'display:flex;justify-content:space-between;align-items:center;font-size:.9em;margin-bottom:.45em';
  controls.innerHTML = '<b>1930s</b><span style="color:#555">drag to compare</span><b>2020</b>';
  figure.style.maxWidth = '398px';
  figure.insertBefore(controls, views);
  views.style.cssText = 'position:relative;overflow:hidden';
  newer.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;top:0;left:0';
  const line = document.createElement('span');
  line.style.cssText = 'position:absolute;top:0;bottom:0;width:2px;background:white;box-shadow:0 0 3px #111;pointer-events:none';
  line.setAttribute('aria-hidden','true');
  line.innerHTML = '<span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);display:block;border-radius:50%;background:white;color:#111;box-shadow:0 1px 5px #444;width:36px;text-align:center;font:bold 21px/34px Georgia,serif;padding-bottom:2px">‹ ›</span>';
  views.appendChild(line);
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.setAttribute('aria-label','share of the map showing the 1930s');
  slider.style.cssText = 'position:absolute;left:-9px;top:0;width:calc(100% + 18px);height:100%;opacity:0;margin:0;cursor:ew-resize;touch-action:pan-y';
  views.appendChild(slider);
  slider.addEventListener('focus', function() { views.style.outline = '2px solid #0000ee'; });
  slider.addEventListener('blur', function() { views.style.outline = ''; });
  function showYear() {
    const value = Number(slider.value);
    newer.style.clipPath = 'inset(0 0 0 ' + value + '%)';
    line.style.left = 'calc(' + value + '% - 1px)';
    line.hidden = value === 0 || value === 100;
    slider.setAttribute('aria-valuetext', value + '% historical, ' + (100-value) + '% modern');
  }
  slider.addEventListener('input', showYear);
  showYear();
})();
</script>

on the black-and-white side, you can make out the last few blocks of a neighborhood. a road carries on past the houses, cuts across a field and disappears into the trees. farther along, the streets bunch up again. i kept trying to find the exact spot where the city ended on the 2020 side.

i found myself wishing more of east brunswick had stayed farmland. coming from somebody who’s spent hours [drawing apartment buildings on east brunswick’s parking lots](https://niam.gg/notes/east-brunswick-beyond-the-parking-lot/), that probably deserves an explanation.

## where would i have bought groceries?

that was my first practical question. if i’d lived in east brunswick in 1930, would i have gone into new brunswick to shop? over to south river? how much could i have picked up right down the road?

east brunswick had been [a township since 1860](https://www.eastbrunswick.org/402/History). the village of old bridge, on the east brunswick side of the south river, had a long history of mills, shops and general stores. i’d also pictured a handful of families farming enormous estates. the [1930 agricultural census](https://usa.ipums.org/usa/resources/voliii/pubdocs/1930/Info/Agriculture/03337983v1ch4.pdf#page=114) counted 140 farms in east brunswick, covering 5,268 acres. that works out to about 38 acres per farm.

one family name jumped out at me. around 1930, [the giamarese family was renting farmland on dunhams corner road](https://www.giamaresefarm.com/our-history.html). in 1941, they bought 20 acres by a pond on fresh ponds road. [six years later, they bought the neighboring 20 acres](https://www.nj.gov/agriculture/news/press/2024/press240209.shtml), where the barn and market stand.

i even found a grocery price. in [an oral history recorded by rutgers](https://oralhistory.rutgers.edu/images/PDFs/nisonoff_alfred.pdf#page=4), alfred nisonoff remembered the butcher shops on ferry street in south river during the depression. his family would put up a sign advertising kielbasa for twelve cents a pound. a competitor would put up a sign offering it for eleven.

i love that i can zoom out far enough to see an entire county change, then get close enough to hear about two butchers fighting over a penny.

and if i’d wanted to go into the city, i could’ve caught a train in milltown.

the [raritan river railroad](https://preservationnj.org/10-most/raritan-river-railroad-freight-station/) linked new brunswick, milltown, south river and south amboy. passenger service in milltown lasted until 1938. a separate [trolley ran down main street in south river](https://southriverhistory.org/Calendar_Photo_Index.html) on its way from milltown to south amboy. that service ended in 1930.

now imagine what we could’ve done with those connections over the next ninety years. apparently, i’m far from the first person to picture a train along route 18. [a study completed in 2001](https://content.njtransit.com/sites/default/files/njtplans/NJ%20TRANSIT%202021%20Capital%20Plan%20Update%20Appendix%20B%20Project%20Sheets%20Final.pdf#page=36) proposed light rail connecting piscataway, new brunswick and east brunswick along that corridor.

## four brunswicks, ninety years apart

i pulled the [1930 population figures](https://dspace.njstatelib.org/server/api/core/bitstreams/d6dbf121-bcbf-4488-94d3-4f74678813e2/content#page=26) and the [2020 census counts](https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2020/2020%20pl94%20Tables/2020_Mun/MCD%200_All.pdf#page=13) for the communities i kept coming back to on the map.

<table style="border-collapse:collapse;width:100%;max-width:33em;margin:0 auto 1.5em;font-variant-numeric:tabular-nums" aria-label="municipal populations in middlesex county">
  <thead><tr><th scope="col" style="padding:.4em .2em;text-align:left;font-weight:bold">municipality</th><th scope="col" style="padding:.4em .2em;text-align:right;font-weight:bold">1930</th><th scope="col" style="padding:.4em .2em;text-align:right;font-weight:bold">2020</th></tr></thead>
  <tbody>
    <tr style="background:#f4f4f4"><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">new brunswick</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">34,555</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">55,266</td></tr>
    <tr><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">highland park</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">8,691</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">15,072</td></tr>
    <tr style="background:#f4f4f4"><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">milltown</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">2,994</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">7,037</td></tr>
    <tr><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">south river</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">10,759</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">16,118</td></tr>
    <tr style="background:#f4f4f4"><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">east brunswick</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">2,711</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">49,715</td></tr>
    <tr><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">north brunswick</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">3,622</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">43,905</td></tr>
    <tr style="background:#f4f4f4"><th scope="row" style="padding:.4em .2em;text-align:left;font-weight:normal">south brunswick</th><td style="padding:.4em .2em;text-align:right;font-weight:normal">2,758</td><td style="padding:.4em .2em;text-align:right;font-weight:normal">47,043</td></tr>
  </tbody>
</table>

in 1930, new brunswick had nearly four times as many residents as east, north and south brunswick combined. by 2020, those three townships had more than two and a half times the city’s population.

the speed of the change back home is what gets me. in [just twenty years, from 1950 to 1970](https://dspace.njstatelib.org/server/api/core/bitstreams/d6dbf121-bcbf-4488-94d3-4f74678813e2/content#page=26), east brunswick went from 5,699 residents to 34,166. imagine starting first grade in a town that size and coming back in your mid-twenties to find nearly six times as many people living there.

across middlesex county, the agricultural census recorded [71,297 acres in farms in 1930](https://usa.ipums.org/usa/resources/voliii/pubdocs/1930/Info/Agriculture/03337983v1ch4.pdf#page=114) and [12,302 in 2022](https://www.nass.usda.gov/Publications/AgCensus/2022/Online_Resources/County_Profiles/New_Jersey/cp34023.pdf#page=1). those totals tell us how much land farmers reported at each point. you’d have to follow individual parcels to know what became of each field.

i want to make room for everybody who came here. my family got to make a home in east brunswick, too. what i keep wondering is how much of that growth we could’ve accommodated within walking distance of a train, a grocery store or an existing main street.

i picture a much larger new brunswick, with taller buildings downtown, apartments above shops and whole blocks of rowhouses, duplexes, small apartment buildings and detached homes beyond it. i picture getting off a modern electric tram in milltown, picking up groceries on the walk home and riding my bike out into the countryside after dinner.

new jersey has a wonderfully ridiculous name for the late nineteenth-century rush to form new municipalities. we call it [boroughitis](https://bergencountynj.gov/wp-content/uploads/2023/07/bergencountyoverview.pdf#page=13). [milltown, south river, helmetta and spotswood](https://www.eastbrunswick.org/402/History) were all once part of east brunswick. i’ve wondered what would’ve happened if middlesex county had organized itself as one city with boroughs.

here’s the practical problem i’d want to solve. if one town approves a thousand homes, the next town controls the intersection on the way to the station, and a third has the station, who’s responsible for making the whole trip work?

## the suburb i wanted to see in dallas

i live in dallas now. i wish i could’ve seen [junius heights](https://dallascityhall.com/departments/sustainabledevelopment/historicpreservation/Pages/junius_heights.aspx) when the streetcars were running. that east dallas neighborhood began as a streetcar development in 1906.

<figure style="margin:1.6em auto;max-width:736px">
  <a href="https://niam.gg/media/where-the-city-used-to-end/downtown-dallas-1931.jpg"><img src="https://niam.gg/media/where-the-city-used-to-end/downtown-dallas-1931.jpg" alt="downtown dallas looking west toward the trinity river, with offices lining the streets and the airline caption printed at lower right" width="736" height="461" loading="lazy" style="display:block;height:auto;width:100%"></a>
  <figcaption>downtown dallas in <a href="https://texashistory.unt.edu/ark:/67531/metapth395241/m2/1/high_res_d/Legacies%20Fall%202013.pdf#page=29">1931, looking west toward the trinity river</a>. fairchild aerial surveys, inc.</figcaption>
</figure>

look at how quickly the buildings step down in height as you move away from the tallest few blocks. what i’d love to have seen in person is the trip from one of those downtown offices to a house with a front porch in east dallas.

<figure style="margin:1.6em auto;max-width:627px">
  <a href="https://niam.gg/media/where-the-city-used-to-end/downtown-dallas.jpg"><img src="https://niam.gg/media/where-the-city-used-to-end/downtown-dallas.jpg" alt="a broader view of downtown dallas with rail lines in the foreground and lower buildings stretching out behind the business district" width="627" height="489" loading="lazy" style="display:block;height:auto;width:100%"></a>
  <figcaption>a wider view of downtown dallas, with the railway tracks in the foreground. fairchild aerial survey, inc., undated.</figcaption>
</figure>

looking farther north, i caught myself wondering whether places like frisco, prosper and celina would even exist if we’d built a denser dallas and invested more heavily in rail.

turns out i had that history backwards. [frisco got its name from the railroad](https://www.tshaonline.org/handbook/entries/frisco-tx). [prosper grew around a rail stop](https://www.tshaonline.org/handbook/entries/prosper-tx). and in 1902, [celina moved an entire mile north](https://www.tshaonline.org/handbook/entries/celina-tx) to meet the tracks.

on another line, electric interurban trains began running between dallas and sherman in 1908. according to the [north central texas council of governments](https://www.nctcog.org/getattachment/123b845b-8fee-44b1-9dbc-c47f5b2e8592/McKinneyCEFS.pdf?lang=en-US#page=18), the stations in plano, allen and mckinney once saw about 30 trains a day on the dallas–denison line. texas electric railway ended passenger service on the last day of 1948.

what would a walk out of the station in mckinney look like today if we’d spent the intervening decades building homes, offices and shops around it? how much open land might you still see from the window on the way there?

## the spaces between the circles

i tried to explain what i had in mind by drawing on a map of the salt lake valley with my finger. please admire the precision of my cartography.

<figure style="max-width:370px;margin:1.6em auto">
  <a href="https://niam.gg/media/where-the-city-used-to-end/salt-lake-valley-sketch.webp" style="display:block"><div style="position:relative;width:100%;height:0;padding-top:165.4880%;overflow:hidden"><img src="https://niam.gg/media/where-the-city-used-to-end/salt-lake-valley-sketch.webp" alt="my sketch of the salt lake valley with a large orange circle over the core and smaller blue circles around places including murray, sandy and west jordan" width="747" height="1536" loading="lazy" style="display:block;height:auto;position:absolute;max-width:none;left:-0.0000%;top:0;margin-top:-13.4691%;width:100.0000%"></div></a>
  <figcaption>my sketch over apple maps. the circles show how i imagine a region could grow. they cross municipal boundaries, including the line between salt lake city and south salt lake.</figcaption>
</figure>

orange is the main city. blue is a collection of smaller places with centers of their own. i’d connect the busiest routes by rail, run frequent buses between neighboring towns and build a continuous network of protected bike routes. some of the places i circled, including murray, sandy and west valley city, [already have light rail](https://www.rideuta.com/-/media/Files/Rider-Tools/Current-System-Maps/Rail_Map_APR2026.pdf#page=1).

the part i care most about is the space i left between the circles. picture a working farm between two of those towns. if the family on that farm wants to keep growing food, what can we do to make that financially possible? and if their kids want homes of their own nearby, where can they afford to live?

[greater copenhagen’s finger plan](https://www.oecd.org/en/publications/improving-transport-planning-for-accessible-cities_fcb2eae0-en/full-report/component-4.html), first drawn up in 1947, gives me one way to think about the land. the plan directs growth along rail corridors and protects wedges of green space between them. the region coordinates that work across dozens of municipalities. we could start doing more together in middlesex county with the town lines exactly where they are.

for the trip home from the station, i keep coming back to houten, in the dutch province of utrecht. in 2020, [houten had 50,146 residents](https://www.cbs.nl/nl-nl/cijfers/detail/37230ned?dl=AAB3E). [east brunswick had 49,715](https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2020/2020%20pl94%20Tables/2020_Mun/MCD%200_All.pdf#page=13).

what i envy about houten is [how the streets fit together](https://www.houten.nl/houten-bouwt/visies/houtens-dna). drivers use a ring road to get between neighborhoods. people on bikes can take direct, separated paths through town and reach either of its two train stations. think about what that does for a teenager who wants to get to a friend’s house across town without asking a parent for a ride.

## back on fresh ponds road

i went looking for what happened to the giamarese farm. this is the part of the story i wish i’d known growing up.

in 2000, [east brunswick paid $1.6 million for a development easement on the farm](https://www.nj.gov/agriculture/news/press/2003/press030115.shtml). the county and state helped cover the cost. when the farm entered the state program, its 35 acres pushed new jersey past **100,000 acres of preserved farmland**.

that’s how a field stays a field in a place where land is valuable. [the family can keep the land and sell the right to develop it](https://www.nj.gov/agriculture/sadc/farmpreserve/). the agricultural restriction stays with the property when it changes hands.

a town can protect a farm that way and still price the farmer’s kids out of town. preserving the land answers one of my two questions. for the other, i’d head a few miles up the road to route 18.

take brunswick square. growing up, that’s where i went to the movies. [the 818 bus to new brunswick](https://mybusnow.njtransit.com/bustime/wireless/html/selectstop.jsp?direction=New+Brunswick&route=818) already has a stop by the cinema. i’d start at that stop and draw the walk to the front door of a new apartment on part of the parking lot. where do you cross the driveways? can you get there in a wheelchair? is there a place to lock a cargo bike? can you catch a bus home after the last showing?

if we’re willing to spend public money to keep homes off a particular piece of land, i think we owe the next generation an equally specific answer about where we’ll welcome them. i’d start by allowing apartments above shops on the land we’ve already paved, building the crossings and funding the bus service that would make living there practical.

when i first dragged that slider across my hometown, i wanted to go back and save more of those fields.

now i keep thinking how much i’d love to rent an apartment on route 18, ride my bike out to fresh ponds road and come home with a bag of [tomatoes i picked myself](https://www.giamaresefarm.com/).

i want the apartment and the farm. that’s why i care so much about where we build.
