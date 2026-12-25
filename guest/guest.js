/* Whale's Dream, guest sample. Made by tools/guest/build.js: do not edit. */
(function () {
'use strict';
var DATA = {"tables":{"Topics":[["topic_id","theme","level_of_org","title","sl_ahl","order","active","version"],["A1.1","A",1,"Water","SL",1,true,1],["A1.2","A",1,"Nucleic acids","SL",2,true,1],["A2.1","A",2,"Origins of cells","HL",3,true,1],["A2.2","A",2,"Cell structure","SL",4,true,1],["A2.3","A",2,"Viruses","HL",5,true,1],["A3.1","A",3,"Diversity of organisms","SL",6,true,1],["A3.2","A",3,"Classification and cladistics","HL",7,true,1],["A4.1","A",4,"Evolution and speciation","SL",8,true,1],["A4.2","A",4,"Conservation of biodiversity","SL",9,true,1],["B1.1","B",1,"Carbohydrates and lipids","SL",10,true,1],["B1.2","B",1,"Proteins","SL",11,true,1],["B2.1","B",2,"Membranes and membrane transport","SL",12,true,1],["B2.2","B",2,"Organelles and compartmentalization","SL",13,true,1],["B2.3","B",2,"Cell specialization","SL",14,true,1],["B3.1","B",3,"Gas exchange","SL",15,true,1],["B3.2","B",3,"Transport","SL",16,true,1],["B3.3","B",3,"Muscle and motility","HL",17,true,1],["B4.1","B",4,"Adaptation to environment","SL",18,true,1],["B4.2","B",4,"Ecological niches","SL",19,true,1],["C1.1","C",1,"Enzymes and metabolism","SL",20,true,1],["C1.2","C",1,"Cell respiration","SL",21,true,1],["C1.3","C",1,"Photosynthesis","SL",22,true,1],["C2.1","C",2,"Chemical signalling","HL",23,true,1],["C2.2","C",2,"Neural signalling","SL",24,true,1],["C3.1","C",3,"Integration of body systems","SL",25,true,1],["C3.2","C",3,"Defence against disease","SL",26,true,1],["C4.1","C",4,"Populations and communities","SL",27,true,1],["C4.2","C",4,"Transfers of energy and matter","SL",28,true,1],["D1.1","D",1,"DNA replication","SL",29,true,1],["D1.2","D",1,"Protein synthesis","SL",30,true,1],["D1.3","D",1,"Mutations and gene editing","SL",31,true,1],["D2.1","D",2,"Cell and nuclear division","SL",32,true,1],["D2.2","D",2,"Gene expression","HL",33,true,1],["D2.3","D",2,"Water potential","SL",34,true,1],["D3.1","D",3,"Reproduction","SL",35,true,1],["D3.2","D",3,"Inheritance","SL",36,true,1],["D3.3","D",3,"Homeostasis","SL",37,true,1],["D4.1","D",4,"Natural selection","SL",38,true,1],["D4.2","D",4,"Stability and change","SL",39,true,1],["D4.3","D",4,"Climate change","SL",40,true,1]],"Themes":[["theme_id","name","color","tagline"],["A","Unity and diversity","#6BBF8A","Shared ancestry, endless variety"],["B","Form and function","#F2B84B","Every shape has a purpose"],["C","Interaction and interdependence","#5FA8D3","Living systems working together"],["D","Continuity and change","#C98BD9","Life keeps balance and keeps changing"]],"Questions":[["q_id","topic_id","paper_style","sl_ahl","type","stem_md","options_json","answer_json","tolerance","units","marks","difficulty","command_term","tags","active","version","reading_id","understanding","visual_id","is_checkpoint"],["Q-A1.1-001","A1.1","P1A","SL","mcq","Why is water described as the medium for life?","{\"A\": \"Every living cell is made only of water molecules\", \"B\": \"Most of the processes of life happen in aqueous solution\", \"C\": \"Water molecules are the main source of chemical energy for cells\", \"D\": \"Water is the only substance that cells can absorb\"}","{\"correct\": \"B\"}","","","1","1","identify","","TRUE","1","R-A1.1-01","","V-A1.1-01","TRUE"],["Q-A1.1-003","A1.1","P1A","SL","mcq","A water strider can stand on the surface of a pond. Which property of water makes this possible?","{\"A\": \"Its high buoyancy\", \"B\": \"Its high specific heat capacity\", \"C\": \"Its ability to dissolve polar substances\", \"D\": \"The cohesion of its surface molecules\"}","{\"correct\": \"D\"}","","","1","1","identify","","TRUE","1","R-A1.1-02","","V-A1.1-05","TRUE"],["Q-A1.1-005","A1.1","P1A","SL","mcq","Water rises higher in a narrow glass tube than in a wide one. Which statement explains this?","{\"A\": \"Water adheres to the glass and cohesion pulls more water up\", \"B\": \"Water is repelled by glass and squeezed up the narrow tube\", \"C\": \"The glass warms the water, so the water expands upwards\", \"D\": \"Water dissolves the glass, so the tube becomes partly hollow\"}","{\"correct\": \"A\"}","","","1","2","identify","","TRUE","1","R-A1.1-03","","V-A1.1-09","TRUE"],["Q-A1.1-007","A1.1","P1A","SL","mcq","Which feature explains why sodium chloride dissolves in water?","{\"A\": \"Water molecules are non-polar and fit between the ions\", \"B\": \"Sodium and chloride ions are both repelled by water\", \"C\": \"The ions attract the oppositely charged ends of water molecules\", \"D\": \"Water forms covalent bonds with the sodium and chloride ions\"}","{\"correct\": \"C\"}","","","1","2","identify","","TRUE","1","R-A1.1-04","","V-A1.1-13","TRUE"],["Q-A1.1-009","A1.1","P1A","SL","mcq","Which property of water explains why the temperature of a lake changes much more slowly than the temperature of the air above it?","{\"A\": \"Its high viscosity compared with air\", \"B\": \"Its low density\", \"C\": \"Its high thermal conductivity\", \"D\": \"Its high specific heat capacity\"}","{\"correct\": \"D\"}","","","1","1","identify","","TRUE","1","R-A1.1-05","","V-A1.1-17","TRUE"],["Q-A1.1-011","A1.1","P1A","AHL","mcq","Which observation supports the hypothesis that Earth's water came from asteroids?","{\"A\": \"Ocean water has a similar D/H ratio to water in many asteroids\", \"B\": \"Asteroids hit the Earth more often today than in the past\", \"C\": \"Earth was cold enough to keep its water when it first formed as a planet\", \"D\": \"Most comets have the same D/H ratio as ocean water\"}","{\"correct\": \"A\"}","","","1","2","identify","","TRUE","1","R-A1.1-06","","V-A1.1-21","TRUE"],["Q-A1.1-013","A1.1","P1A","SL","mcq","Where do most scientists think the first cells arose?","{\"A\": \"On dry land, in hot volcanic rock\", \"B\": \"In the upper atmosphere, inside water droplets\", \"C\": \"In water, most likely in the oceans\", \"D\": \"Inside ice at the poles of the early Earth\"}","{\"correct\": \"C\"}","","","1","1","identify","","TRUE","1","R-A1.1-01","","","FALSE"],["Q-A1.1-017","A1.1","P1A","SL","mcq","What is the cause of the partial charges in a water molecule?","{\"A\": \"The hydrogen atoms give their electrons to the oxygen atom\", \"B\": \"Oxygen attracts the shared electrons more strongly than hydrogen\", \"C\": \"The water molecule has gained one extra electron from another\", \"D\": \"Hydrogen atoms are larger than oxygen atoms and hold more charge\"}","{\"correct\": \"B\"}","","","1","1","identify","","TRUE","1","R-A1.1-01","","","FALSE"],["Q-A1.1-018","A1.1","P1A","SL","mcq","The diagram shows four water molecules. Bond P is a solid line between an oxygen and a hydrogen in one molecule. Bond Q is a dashed line between the hydrogen of one molecule and the oxygen of another. Which row identifies P and Q?","{\"A\": \"P: covalent bond. Q: hydrogen bond\", \"B\": \"P: hydrogen bond. Q: covalent bond\", \"C\": \"P: ionic bond. Q: hydrogen bond\", \"D\": \"P: covalent bond. Q: ionic bond\"}","{\"correct\": \"A\"}","","","1","1","identify","","TRUE","1","R-A1.1-01","","V-A1.1-03","FALSE"],["Q-A1.1-019","A1.1","P1A","SL","mcq","In methane (CH₄), carbon and hydrogen share electrons almost equally. Why can methane molecules **not** form hydrogen bonds with each other, while water molecules can?","{\"A\": \"Methane molecules are much larger than water molecules\", \"B\": \"Methane has more hydrogen atoms than a water molecule has\", \"C\": \"Methane contains covalent bonds, but water has ionic bonds\", \"D\": \"Methane has no partial charges to attract other molecules\"}","{\"correct\": \"D\"}","","","1","3","identify","","TRUE","1","R-A1.1-01","","","FALSE"],["Q-A1.1-025","A1.1","P1A","SL","mcq","Which are consequences of the cohesion of water molecules?\\nI. Insects can stand on the surface of a pond\\nII. Water columns in xylem do not break under tension\\nIII. Oil floats as a separate layer on water","{\"A\": \"I only\", \"B\": \"I and II only\", \"C\": \"II and III only\", \"D\": \"I, II and III\"}","{\"correct\": \"B\"}","","","1","2","identify","","TRUE","1","R-A1.1-02","","","FALSE"],["Q-A1.1-026","A1.1","P1A","SL","mcq","Xylem vessels have walls thickened with lignin. Which statement best explains why this thickening is needed?","{\"A\": \"The water inside pushes outwards because it is under high pressure\", \"B\": \"Lignin is hydrophobic and stops water from leaving the vessel\", \"C\": \"Water under tension pulls the walls inwards, which could collapse them\", \"D\": \"The lignin reacts with water to make the column cohesive\"}","{\"correct\": \"C\"}","","","1","3","identify","","TRUE","1","R-A1.1-02","","","FALSE"],["Q-A1.1-031","A1.1","P1A","SL","mcq","What is adhesion?","{\"A\": \"Attraction between water and a different polar substance\", \"B\": \"Attraction between molecules of the same substance\", \"C\": \"Repulsion between water and non-polar substances\", \"D\": \"Movement of water from a dilute to a concentrated solution\"}","{\"correct\": \"A\"}","","","1","1","identify","","TRUE","1","R-A1.1-03","","","FALSE"],["Q-A1.1-036","A1.1","P1A","SL","mcq","Which substance would dissolve **least** well in water?","{\"A\": \"Glucose\", \"B\": \"Sodium chloride\", \"C\": \"An amino acid\", \"D\": \"A triglyceride (fat)\"}","{\"correct\": \"D\"}","","","1","1","identify","","TRUE","1","R-A1.1-04","","","FALSE"],["Q-A1.1-037","A1.1","P1A","SL","mcq","Which molecules can carry out their function **because** they are hydrophobic?\\nI. Waxes in the cuticle of a leaf\\nII. Phospholipid tails in a cell membrane\\nIII. Glucose in blood plasma","{\"A\": \"I only\", \"B\": \"II only\", \"C\": \"I and II only\", \"D\": \"I, II and III\"}","{\"correct\": \"C\"}","","","1","2","identify","","TRUE","1","R-A1.1-04","","","FALSE"],["Q-A1.1-042","A1.1","P1A","SL","mcq","What is buoyancy?","{\"A\": \"The resistance of a fluid to the movement of an object through it\", \"B\": \"The upward force of a fluid on an object in it\", \"C\": \"The rate at which heat passes from an object to a fluid\", \"D\": \"The energy needed to raise a fluid's temperature by 1 °C\"}","{\"correct\": \"B\"}","","","1","1","identify","","TRUE","1","R-A1.1-05","","","FALSE"],["Q-A1.1-043","A1.1","P1A","SL","mcq","The table shows the thermal conductivity of three materials.\\n\\n| Material | Thermal conductivity / W m⁻¹ K⁻¹ |\\n|---|---|\\n| Water | 0.60 |\\n| Body fat (blubber) | 0.20 |\\n| Air | 0.026 |\\n\\nApproximately how many times faster does heat pass through water than through air?","{\"A\": \"23 times\", \"B\": \"3 times\", \"C\": \"0.04 times\", \"D\": \"230 times\"}","{\"correct\": \"A\"}","","","1","2","identify","","TRUE","1","R-A1.1-05","","V-A1.1-17","FALSE"],["Q-A1.1-049","A1.1","P1A","AHL","mcq","Which factors help Earth to keep its water?\\nI. Earth's gravity holds on to its atmosphere\\nII. Surface temperatures are low enough for water vapour to condense\\nIII. Earth is close enough to the Sun for water to boil away","{\"A\": \"I only\", \"B\": \"II only\", \"C\": \"I and II only\", \"D\": \"I, II and III\"}","{\"correct\": \"C\"}","","","1","1","identify","","TRUE","1","R-A1.1-06","","","FALSE"],["Q-A1.1-053","A1.1","P1A","AHL","mcq","A diagram shows a star with three planets. Planet X orbits inside the \"too hot\" zone, planet Y orbits inside the habitable zone, and planet Z orbits outside the habitable zone, far from the star. Which statement is correct?","{\"A\": \"Only planet X could have liquid water, as it receives most heat\", \"B\": \"Planet Y could have liquid water on its surface\", \"C\": \"Planet Z must have liquid water, since it is cold\", \"D\": \"All three planets will have liquid water on their surfaces\"}","{\"correct\": \"B\"}","","","1","2","identify","","TRUE","1","R-A1.1-06","","V-A1.1-23","FALSE"],["Q-A1.1-054","A1.1","P1A","AHL","mcq","**Fictional data.** Four rocky exoplanets are described below.\\n\\n| Planet | Mean surface temperature / °C | Atmosphere |\\n|---|---|---|\\n| P | 460 | thick |\\n| Q | 15 | none |\\n| R | −120 | thin |\\n| S | 8 | thick |\\n\\nWhich planet is most likely to have liquid water on its surface?","{\"A\": \"P, because a thick atmosphere traps water\", \"B\": \"Q, because it has the most Earth-like temperature\", \"C\": \"R, because ice can be found in many places\", \"D\": \"S, because it has a suitable temperature and air\"}","{\"correct\": \"D\"}","","","1","3","identify","","TRUE","1","R-A1.1-06","","","FALSE"]],"Readings":[["reading_id","topic_id","section_order","title","body_md","diagram_id","checkpoint_q_ids","sl_ahl","active","version"],["R-A1.1-01","A1.1","1","Water: the medium for life","Seen from space, Earth is blue. About 71% of its surface is covered by water, and every living thing on it depends on that water. Your own body is roughly 60% water. Why is this one small molecule so important?\\n\\n{{V-A1.1-01}}\\n\\n### Where life began\\n\\nThe first cells almost certainly arose in water, most likely in the oceans, more than 3.5 billion years ago. The chemical reactions that keep cells alive evolved in water, with water as the **solvent**. That is still true today: almost every process of life, from respiration to copying DNA, happens in an **aqueous** solution (a solution in water). Even organisms that live on land carry their own water around inside their cells. For this reason water is called the **medium for life**.\\n\\n### A polar molecule\\n\\nA water molecule (H₂O) is one oxygen atom joined to two hydrogen atoms by **covalent bonds**. In a covalent bond, atoms share a pair of electrons. But the sharing in water is not equal.\\n\\nOxygen pulls the shared electrons more strongly than hydrogen does. (Chemists say oxygen is more **electronegative**.) So the electrons spend more time near the oxygen. This gives:\\n\\n- the oxygen a small **partial negative charge**, written **δ–** (say \"delta minus\"),\\n- each hydrogen a small **partial positive charge**, written **δ+**.\\n\\nA bond with unequal sharing like this is a **polar covalent bond**. The molecule is also bent, with an angle of about 104.5° between the two bonds, so one end of the molecule is slightly negative and the other slightly positive. Water is a **polar molecule**.\\n\\n{{V-A1.1-02}}\\n\\n### Hydrogen bonds\\n\\nOpposite charges attract. The δ+ hydrogen of one water molecule is attracted to the δ– oxygen of a neighbouring molecule. This attraction is a **hydrogen bond**.\\n\\nA hydrogen bond is an **intermolecular** force: it acts *between* molecules, not inside them. It is much weaker than a covalent bond. But water molecules are tiny, so a single drop contains billions of billions of them, joined by enormous numbers of hydrogen bonds. Together these weak bonds have a strong effect. They explain almost every special property of water in this topic: cohesion, adhesion, its power as a solvent, and its high specific heat capacity.\\n\\nHydrogen bonds are always breaking and re-forming in liquid water. Each lasts only a tiny fraction of a second, but at any moment most molecules are bonded to several neighbours.\\n\\n{{V-A1.1-03}}\\n\\n### How to draw hydrogen bonds for full marks\\n\\n1. Draw each water molecule as an O with two H atoms attached by solid lines (covalent bonds), in a bent \"V\" shape.\\n2. Label the oxygen δ– and each hydrogen δ+.\\n3. Draw the hydrogen bond as a **dashed line** from a δ+ hydrogen of one molecule to the δ– oxygen of *another* molecule.\\n4. Never draw a hydrogen bond from H to H or from O to O, and never inside one molecule.\\n\\n{{V-A1.1-04}}\\n\\n> **Exam tip:** Questions often ask you to *explain* hydrogen bonding. Give the full chain: unequal sharing of electrons → polar covalent bond → partial charges → attraction between δ+ H and δ– O of different molecules.\\n\\n> **Watch out:** The bond *inside* a water molecule (O–H) is covalent. The hydrogen bond is the weak attraction *between* molecules.\\n\\n**Key terms:**\\n- **Polar covalent bond:** a covalent bond in which electrons are shared unequally, giving partial charges.\\n- **Partial charge (δ+ / δ–):** a small charge, less than the charge of one electron, on an atom in a polar molecule.\\n- **Hydrogen bond:** a weak attraction between a δ+ hydrogen atom of one molecule and a δ– atom (such as oxygen) of another.\\n- **Intermolecular force:** an attraction between separate molecules.\\n- **Aqueous solution:** a solution in which water is the solvent.\\n\\n**Summary:** Life began in water and still runs on it; because oxygen pulls electrons more strongly than hydrogen, water is polar, and its molecules attract each other by many weak hydrogen bonds.","[\"V-A1.1-01\", \"V-A1.1-02\", \"V-A1.1-03\", \"V-A1.1-04\"]","[\"Q-A1.1-001\"]","SL","TRUE","1"],["R-A1.1-02","A1.1","2","Cohesion: water holds together","A water strider weighs almost nothing and spreads its weight over long, water-repelling legs. It stands on a pond as if the surface were a thin rubber sheet. The surface is not solid, so what is holding it up?\\n\\n{{V-A1.1-05}}\\n\\n### Cohesion\\n\\n**Cohesion** is the attraction between molecules of the *same* kind. Water is very cohesive because each molecule can form hydrogen bonds with up to four neighbours. These bonds make water molecules \"stick together\", so liquid water resists being pulled apart.\\n\\n### Surface tension\\n\\nInside a body of water, each molecule is pulled equally in all directions by its neighbours. At the surface there are no water molecules above, only air. So surface molecules are pulled **sideways and inwards** by cohesion, and the surface behaves like a stretched skin that resists being broken. This is **surface tension**. Water's surface tension is higher than that of almost any other common liquid.\\n\\n{{V-A1.1-06}}\\n\\nSurface tension makes the water surface a **habitat**. Water striders, some spiders (such as the raft spider, which hunts on ponds by sensing ripples) and the larvae of some insects live on or hang from it. They are small, spread their weight, and have unwettable hairs, so they dimple the surface without breaking through. Large animals are far too heavy: a duck or a loon floats by **buoyancy** (Reading 5), not by surface tension.\\n\\n### Pulling water up a tree\\n\\nPlants lose water vapour from their leaves by **transpiration**. As water evaporates from cell walls in the leaf, more water is pulled out of the nearest **xylem** vessels, the narrow tubes that carry water up from the roots.\\n\\nBecause water is cohesive, the water in a xylem vessel forms a continuous column. Pulling at the top drags the whole column upwards, like pulling a rope. The water is under **tension** (a negative pressure): it is being stretched, not pushed. For the column to break, huge numbers of hydrogen bonds would have to break at once, and this rarely happens.\\n\\n{{V-A1.1-07}}\\n\\nThis is how the tallest trees, such as coast redwoods over 115 m tall, lift water to their top leaves without a pump. Measurements show that the tension in the xylem increases with height. Near the top of the tallest trees it approaches the limit at which the water columns start to break. This may be one reason why trees cannot grow much taller.\\n\\n{{V-A1.1-08}}\\n\\n> **Watch out:** Water is **pulled** up the xylem from above by transpiration, not pushed up from the roots. The xylem water is under tension, which is why the vessels have strong, thickened walls that stop them from collapsing inwards.\\n\\n> **Exam tip:** When you explain xylem transport, link three things: evaporation from leaves → tension → cohesion keeps the column unbroken.\\n\\n**Key terms:**\\n- **Cohesion:** attraction between molecules of the same substance, in water due to hydrogen bonds.\\n- **Surface tension:** the tendency of a liquid surface to resist breaking, caused by cohesion pulling surface molecules inwards.\\n- **Transpiration:** the loss of water vapour from the leaves and stems of plants.\\n- **Xylem:** plant tissue made of tubes that carry water and mineral ions up from the roots.\\n- **Tension:** a pulling force; in xylem, a negative pressure that draws water upwards.\\n\\n**Summary:** Hydrogen bonds make water cohesive, which gives it surface tension (a habitat for small animals) and lets transpiration pull unbroken columns of water up the xylem under tension.","[\"V-A1.1-05\", \"V-A1.1-06\", \"V-A1.1-07\", \"V-A1.1-08\"]","[\"Q-A1.1-003\"]","SL","TRUE","1"],["R-A1.1-03","A1.1","3","Adhesion: water sticks to surfaces","Dip the corner of a paper towel into a puddle and watch: the water climbs up the paper, against gravity. Nothing is pumping it. The water is being drawn up because it sticks to the paper.\\n\\n### Adhesion\\n\\n**Adhesion** is the attraction between molecules of *different* substances. Water forms hydrogen bonds with any surface that is **polar** or **charged**, such as glass, cellulose and many minerals in soil. So water sticks to these surfaces and spreads over them. Water does not stick to non-polar surfaces such as wax or oil; on a waxy leaf it forms round droplets that roll off.\\n\\nIn a narrow glass tube, adhesion pulls water up the walls, and cohesion drags the rest of the water up behind it. The surface curves upwards at the edges, forming a **meniscus**. The narrower the tube, the higher the water climbs, because a larger share of the water is in contact with the walls.\\n\\n{{V-A1.1-09}}\\n\\nThis movement of water through narrow spaces, even against gravity, is called **capillary action**. It depends on both adhesion (to the walls) and cohesion (between water molecules).\\n\\n### Capillary action in soil\\n\\nSoil is full of tiny spaces between particles. Clay and humus particles are charged, so water adheres to them as thin films. This holds water in the soil against the pull of gravity instead of letting it all drain away, and capillary action moves water from wetter to drier parts of the soil, including towards the root hairs of plants.\\n\\n{{V-A1.1-10}}\\n\\n### Capillary action in plant cell walls\\n\\nPlant cell walls are made of **cellulose**, which is polar. Water adheres to the cellulose fibres and is drawn into the tiny spaces between them. So a cell wall that starts to dry out is re-wetted automatically, as long as water is available nearby.\\n\\nThis matters most in leaves. Water evaporates from the moist walls of cells inside the leaf. Capillary action draws water back into the walls from the nearest xylem vessel. Keeping the walls wet lets carbon dioxide dissolve and enter the cells for photosynthesis. The same water loss is what starts the transpiration pull in Reading 2.\\n\\n{{V-A1.1-11}}\\n\\nAdhesion also helps in the xylem itself: water adheres to the walls of the narrow vessels, which helps to stop the water column from pulling away from the walls or slipping back down. In some trees, adhesion helps xylem vessels that filled with air during winter to refill with water in spring.\\n\\n{{V-A1.1-12}}\\n\\n> **Watch out:** **Co**hesion is between the **same** molecules (water–water). **Ad**hesion is between **different** molecules (water–glass, water–cellulose, water–soil). Capillary action needs both.\\n\\n> **Exam tip:** If asked for a consequence of adhesion for organisms, name a specific place: soil water held near roots, or cell walls in leaves kept moist.\\n\\n**Key terms:**\\n- **Adhesion:** attraction between water molecules and the molecules of a different substance that is polar or charged.\\n- **Capillary action:** the movement of water through narrow spaces, including against gravity, caused by adhesion and cohesion.\\n- **Meniscus:** the curved surface of water in a narrow tube.\\n- **Cellulose:** the polar carbohydrate that forms plant cell walls.\\n\\n**Summary:** Water adheres to polar and charged surfaces; together with cohesion this causes capillary action, which holds water in soil and keeps plant cell walls moist.","[\"V-A1.1-09\", \"V-A1.1-10\", \"V-A1.1-11\", \"V-A1.1-12\"]","[\"Q-A1.1-005\"]","SL","TRUE","1"],["R-A1.1-04","A1.1","4","Water as a solvent","Stir a spoon of salt into water and it disappears. Stir in a spoon of cooking oil and it floats on top as a separate layer, however hard you stir. Why does water treat these two substances so differently?\\n\\n### Hydrophilic substances dissolve\\n\\nWater is polar, so it is attracted to anything that is charged or polar. When salt (sodium chloride) is added to water:\\n\\n- the δ– oxygens of water molecules are attracted to the positive sodium ions (Na⁺),\\n- the δ+ hydrogens are attracted to the negative chloride ions (Cl⁻).\\n\\nWater molecules crowd around each ion and pull it away from the crystal. Each ion ends up surrounded by a shell of water molecules, and the salt **dissolves**. Polar molecules such as glucose and amino acids dissolve in a similar way, by forming hydrogen bonds with water.\\n\\n{{V-A1.1-13}}\\n\\nSubstances that are attracted to water and dissolve in it are **hydrophilic** (\"water-loving\"). Water dissolves more substances than almost any other liquid, so it is often called a very good **solvent**.\\n\\n### Hydrophobic substances do not\\n\\nFats, oils and waxes are made mostly of carbon and hydrogen, which share electrons almost equally. These molecules are **non-polar**. Water molecules are not attracted to them; they are more attracted to each other. So the oil is pushed together into droplets or a layer. Substances like this are **hydrophobic** (\"water-fearing\"). They are not repelled by water: water simply bonds to itself instead of to them.\\n\\n{{V-A1.1-14}}\\n\\n### A medium for metabolism\\n\\nBecause so many substances dissolve in water, the cytoplasm of a cell is a crowded aqueous solution. Reactants can move around and collide in it, and **most enzymes catalyse reactions in aqueous solution**. Water also takes part in many reactions itself: it is used in hydrolysis and produced in condensation.\\n\\n### A medium for transport\\n\\nIn animals, **blood plasma** carries many substances in solution: glucose, amino acids, mineral ions, urea and some hormones. In plants, **xylem sap** carries mineral ions in solution, and **phloem sap** carries sucrose.\\n\\nSome substances dissolve poorly, so they need help:\\n\\n- **Oxygen** is non-polar and only slightly soluble. It also becomes less soluble as temperature rises. Plasma at body temperature can dissolve only a small amount, so most oxygen is carried bound to haemoglobin in red blood cells.\\n- **Fats and cholesterol** are hydrophobic. They travel in blood inside lipoproteins: tiny droplets coated with a single layer of phospholipid and protein, with the hydrophilic parts facing the water.\\n\\n{{V-A1.1-15}}\\n\\n### Why hydrophobic can be useful\\n\\nSome molecules work *because* they do not dissolve:\\n\\n- **Cell membranes** have a hydrophobic core of phospholipid tails, which forms a barrier to ions and polar molecules.\\n- The **waxy cuticle** on leaves keeps water in.\\n- **Fat stores** in animals do not dissolve in body fluids, so they stay where they are stored.\\n\\n{{V-A1.1-16}}\\n\\n> **Watch out:** Hydrophobic means \"not attracted to water\", not \"pushed away by water\".\\n\\n> **Exam tip:** To explain why a substance dissolves, mention its charges or polarity **and** the attraction or hydrogen bonds it forms with water molecules.\\n\\n**Key terms:**\\n- **Solvent:** a liquid in which other substances (solutes) dissolve.\\n- **Solute:** a substance dissolved in a solvent.\\n- **Hydrophilic:** attracted to water; polar or charged substances that dissolve in water.\\n- **Hydrophobic:** not attracted to water; non-polar substances that do not dissolve in water.\\n- **Metabolism:** all the chemical reactions that happen in a living organism.\\n\\n**Summary:** Polar and charged (hydrophilic) substances dissolve in water, so water is the medium for metabolism and transport, while hydrophobic substances such as membrane lipids and cuticle wax are useful because they stay out of solution.","[\"V-A1.1-13\", \"V-A1.1-14\", \"V-A1.1-15\", \"V-A1.1-16\"]","[\"Q-A1.1-007\"]","SL","TRUE","1"],["R-A1.1-05","A1.1","5","Life in water vs life in air","A black-throated loon and a ringed seal share the same cold northern waters. Both breathe air and both hunt fish underwater. But the loon also flies, while the seal spends its time in the sea or on the ice. Living in water and living in air are very different challenges, because water and air have very different physical properties.\\n\\n{{V-A1.1-17}}\\n\\n### Four properties compared\\n\\n| Property | What it means | Water compared with air |\\n|---|---|---|\\n| **Buoyancy** | The upward force a fluid exerts on an object in it, equal to the weight of fluid pushed aside | Water is about 800 times denser, so it gives far more buoyancy |\\n| **Viscosity** | How much a fluid resists flowing; how \"thick\" it is | Water is about 50 times more viscous, so moving through it takes more effort |\\n| **Thermal conductivity** | How fast heat passes through a material | Water conducts heat about 23 times faster, so warm bodies lose heat quickly in it |\\n| **Specific heat capacity** | Energy needed to raise the temperature of 1 g by 1 °C | Water: 4.18 J g⁻¹ °C⁻¹, about 4 times air's, so water temperature changes slowly |\\n\\nThese differences come from water's hydrogen bonds and from how closely its molecules are packed compared with gas molecules in air.\\n\\n### The black-throated loon\\n\\n- **Buoyancy:** the loon floats easily on the surface, because its body (with air in its feathers and lungs) is less dense than water. To dive it presses air out of its feathers, and unlike most birds its bones are fairly solid, so it can sink and chase fish.\\n- **Viscosity:** a streamlined body, with powerful webbed feet set far back, drives it through the thick water. On land the same legs make it clumsy.\\n- **In air:** air gives almost no buoyancy, so the loon must flap hard to create **lift**, and it needs a long \"runway\" across the water to take off.\\n- **Thermal conductivity:** dense, waterproof feathers trap a layer of air, which conducts heat poorly. Preen oil keeps the feathers waterproof so the air layer stays.\\n\\n{{V-A1.1-18}}\\n\\n### The ringed seal\\n\\n- **Buoyancy:** water supports the seal's weight, so it can be large and still rest at the surface with its nostrils out to breathe.\\n- **Viscosity:** a torpedo-shaped body and flippers reduce drag.\\n- **Thermal conductivity:** a thick layer of **blubber** (fat) under the skin conducts heat slowly and insulates the body in near-freezing water. Blubber is also less dense than water, which adds buoyancy.\\n- **Specific heat capacity:** the sea stays at a fairly steady temperature, close to −1.8 °C to 0 °C under the ice, even when the air above swings to −30 °C. The seal lives in a cold but stable habitat and keeps breathing holes open in the ice.\\n\\n{{V-A1.1-19}}\\n\\nHigh specific heat capacity matters for all aquatic life: lakes and seas warm and cool slowly, so their temperature is far more stable than the air's. Note that it is a *different* property, the energy needed to evaporate water, that explains cooling by sweating.\\n\\n{{V-A1.1-20}}\\n\\n> **Exam tip:** For each property, give a *consequence for a named animal*: \"Water has a high thermal conductivity, so the ringed seal loses heat quickly; its blubber insulates it.\"\\n\\n> **Watch out:** A loon floats by buoyancy, not by surface tension. Surface tension supports only very small, light animals.\\n\\n**Key terms:**\\n- **Buoyancy:** the upward force on an object in a fluid, equal to the weight of the fluid displaced.\\n- **Viscosity:** the resistance of a fluid to flow.\\n- **Thermal conductivity:** the rate at which heat passes through a material.\\n- **Specific heat capacity:** the energy needed to raise the temperature of 1 g of a substance by 1 °C (1 K).\\n- **Blubber:** a thick layer of fat under the skin of marine mammals.\\n\\n**Summary:** Compared with air, water gives more buoyancy, more drag, faster heat loss and more stable temperatures, and the loon and the ringed seal are adapted to each of these.","[\"V-A1.1-17\", \"V-A1.1-18\", \"V-A1.1-19\", \"V-A1.1-20\"]","[\"Q-A1.1-009\"]","SL","TRUE","1"],["R-A1.1-06","A1.1","6","Where did Earth's water come from?","Earth holds about 1.4 billion cubic kilometres of water. Over billions of years that water has let life arise and evolve. Yet most scientists think the young Earth was too hot to keep any water at all. So where did it come from, and why has it stayed?\\n\\n### A hot start\\n\\nEarth formed about 4.5 billion years ago from colliding rocks and dust. The young planet was hot, with a surface far above 100 °C, so any water would have been vapour, and much of it would have been lost to space. This suggests that much of Earth's water came later, from outside the planet: an **extraplanetary origin**.\\n\\n### Delivered by asteroids\\n\\nThe leading hypothesis is that water arrived on **asteroids**: rocky bodies from the asteroid belt, some of which contain water locked in their minerals. In the early solar system, collisions were far more common than today. Many water-rich asteroids hit the young Earth between about 4.5 and 3.8 billion years ago.\\n\\n{{V-A1.1-21}}\\n\\nHow can scientists test this? Water contains a little **deuterium**, a heavy form of hydrogen. The ratio of deuterium to ordinary hydrogen (the **D/H ratio**) acts like a fingerprint. The D/H ratio of ocean water closely matches that of water in carbon-rich asteroids, but most comets measured so far have a higher ratio.\\n\\n{{V-A1.1-22}}\\n\\n> **Current research:** The source of Earth's water is still debated. Comets may have added some, and some water may have come from hydrogen in the cloud of gas the planets formed from. New samples, such as those brought back from asteroid Bennu in 2023, are helping to test these ideas.\\n\\n### Why Earth kept its water\\n\\nTwo factors let Earth hold on to its water:\\n\\n1. **Gravity.** Earth is massive enough that its gravity holds on to its atmosphere, including water vapour, so most water does not escape into space.\\n2. **Temperature.** Earth's surface is cool enough for water vapour to **condense** into liquid (and freeze into ice). Water molecules in liquid are held together by hydrogen bonds and are much harder to lose than fast-moving vapour molecules high in the atmosphere.\\n\\nSmaller or hotter planets do worse. Mars has weaker gravity, and lost much of its early water.\\n\\n### Looking for life elsewhere\\n\\nAll known life needs liquid water. So when astronomers search for life beyond Earth, they \"follow the water\". The region around a star where a planet's surface could be the right temperature for liquid water is called the **habitable zone**, or **Goldilocks zone**: not too hot, not too cold, but just right.\\n\\n{{V-A1.1-23}}\\n\\nThe zone's position depends on how much energy the star gives out. A planet must also be large enough to keep an atmosphere. Thousands of planets around other stars (exoplanets) have now been found, and some lie in their star's habitable zone. Finding water vapour in their atmospheres is a major goal of telescopes such as JWST.\\n\\nWater can also exist outside the zone. Saturn's moon **Enceladus** and Jupiter's moon **Europa** are far from the Sun, but tidal heating keeps oceans of liquid water under their icy crusts. Jets of water spray from Enceladus into space. This makes these moons prime places to search for life.\\n\\n{{V-A1.1-24}}\\n\\n> **Watch out:** Being in the Goldilocks zone does not prove a planet has water or life. It only means the temperature *could* allow liquid water.\\n\\n**Key terms:**\\n- **Extraplanetary:** coming from outside the planet.\\n- **Asteroid:** a rocky body orbiting the Sun, mostly in the belt between Mars and Jupiter.\\n- **D/H ratio:** the ratio of deuterium to ordinary hydrogen atoms in water, used to trace its source.\\n- **Habitable (Goldilocks) zone:** the range of distances from a star at which liquid water could exist on a planet's surface.\\n- **Exoplanet:** a planet that orbits a star other than the Sun.\\n\\n**Summary:** Earth's water probably arrived on asteroids after the planet cooled, and it was kept by gravity and by temperatures low enough to condense it; the search for life elsewhere therefore focuses on places where liquid water can exist.","[\"V-A1.1-21\", \"V-A1.1-22\", \"V-A1.1-23\", \"V-A1.1-24\"]","[\"Q-A1.1-011\"]","AHL","TRUE","1"]],"Visuals":[["visual_id","topic_id","reading_id","visual_type","title","description","labels_json","alt_text","caption","source_type","linked_q_ids","sl_ahl","priority","active","version","svg_code"],["V-A1.1-01","A1.1","R-A1.1-01","photo","The blue planet","","","Earth seen from space, mostly blue oceans with white clouds","The blue planet.","licensed_photo","","SL","","TRUE","1",""],["V-A1.1-02","A1.1","R-A1.1-01","diagram","A polar water molecule","","","A bent water molecule with a partial negative charge on oxygen and partial positive charges on the hydrogens","A polar water molecule.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 620 370\" width=\"620\" height=\"370\" role=\"img\" aria-labelledby=\"title-02\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-02\">A polar water molecule: oxygen is partially negative, the hydrogens partially positive, bond angle 104.5°\u003c/title>\u003crect id=\"bg-02\" x=\"0\" y=\"0\" width=\"620\" height=\"370\" fill=\"#FFFFFF\"/>\u003cellipse id=\"cloud-02\" cx=\"300\" cy=\"175\" rx=\"150\" ry=\"120\" fill=\"#E8F1FF\" opacity=\"0.7\"/>\u003cellipse id=\"cloudO-02\" cx=\"300\" cy=\"150\" rx=\"70\" ry=\"60\" fill=\"#C9DBFF\" opacity=\"0.8\"/>\u003cline x1=\"300.0\" y1=\"140.0\" x2=\"383.5\" y2=\"204.7\" stroke=\"#222222\" stroke-width=\"6.6000000000000005\" />\u003cline x1=\"300.0\" y1=\"140.0\" x2=\"216.5\" y2=\"204.7\" stroke=\"#222222\" stroke-width=\"6.6000000000000005\" />\u003ccircle id=\"O-02\" cx=\"300.0\" cy=\"140.0\" r=\"44.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"300.0\" y=\"153.2\" font-size=\"37.400000000000006\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0-02\" cx=\"383.5\" cy=\"204.7\" r=\"26.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"383.5\" y=\"215.7\" font-size=\"28.6\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1-02\" cx=\"216.5\" cy=\"204.7\" r=\"26.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"216.5\" y=\"215.7\" font-size=\"28.6\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cpath id=\"angle-02\" d=\"M339.5,170.6 A50,50 0 0,1 260.5,170.6\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\"/>\u003ctext x=\"300.0\" y=\"215.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#444\" font-weight=\"normal\" >104.5°\u003c/text>\u003ctext x=\"300.0\" y=\"70.0\" font-size=\"30\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"423.5\" y=\"238.7\" font-size=\"26\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"176.5\" y=\"238.7\" font-size=\"26\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"470.0\" y=\"110.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"normal\" >oxygen\u003c/text>\u003cline x1=\"465.0\" y1=\"105.0\" x2=\"352.0\" y2=\"132.0\" stroke=\"#222222\" stroke-width=\"1.2\" />\u003ctext x=\"500.0\" y=\"300.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"normal\" >hydrogen\u003c/text>\u003cline x1=\"495.0\" y1=\"295.0\" x2=\"397.5\" y2=\"226.7\" stroke=\"#222222\" stroke-width=\"1.2\" />\u003ctext x=\"30.0\" y=\"120.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"normal\" >polar covalent bond\u003c/text>\u003cline x1=\"150.0\" y1=\"128.0\" x2=\"260.0\" y2=\"176.0\" stroke=\"#222222\" stroke-width=\"1.2\" />\u003ctext x=\"300.0\" y=\"350.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#444\" font-weight=\"normal\" >Shared electrons spend more time near oxygen\u003c/text>\u003c/svg>"],["V-A1.1-03","A1.1","R-A1.1-01","diagram","Drawing hydrogen bonds","","","Four water molecules joined by dashed hydrogen bonds from hydrogen to oxygen","Drawing hydrogen bonds.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 700 500\" width=\"700\" height=\"500\" role=\"img\" aria-labelledby=\"title-03\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-03\">Four water molecules joined by hydrogen bonds drawn as dashed lines from hydrogen to oxygen\u003c/title>\u003crect id=\"bg-03\" x=\"0\" y=\"0\" width=\"700\" height=\"500\" fill=\"#FFFFFF\"/>\u003cline x1=\"150.0\" y1=\"120.0\" x2=\"191.6\" y2=\"125.7\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003cline x1=\"150.0\" y1=\"120.0\" x2=\"134.1\" y2=\"158.9\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003ccircle id=\"O0-03\" cx=\"150.0\" cy=\"120.0\" r=\"20.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"150.0\" y=\"126.0\" font-size=\"17.0\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H00-03\" cx=\"191.6\" cy=\"125.7\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"191.6\" y=\"130.7\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H10-03\" cx=\"134.1\" cy=\"158.9\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"134.1\" y=\"163.9\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"133.0\" y=\"95.6\" font-size=\"16.0\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"213.4\" y=\"133.6\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"125.8\" y=\"184.2\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003cline x1=\"330.0\" y1=\"230.0\" x2=\"294.5\" y2=\"252.4\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003cline x1=\"330.0\" y1=\"230.0\" x2=\"317.2\" y2=\"190.0\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003ccircle id=\"O1-03\" cx=\"330.0\" cy=\"230.0\" r=\"20.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"330.0\" y=\"236.0\" font-size=\"17.0\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H01-03\" cx=\"294.5\" cy=\"252.4\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"294.5\" y=\"257.4\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H11-03\" cx=\"317.2\" cy=\"190.0\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"317.2\" y=\"195.0\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"361.9\" y=\"246.6\" font-size=\"16.0\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"275.9\" y=\"269.2\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"310.5\" y=\"174.0\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003cline x1=\"520.0\" y1=\"130.0\" x2=\"548.2\" y2=\"161.1\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003cline x1=\"520.0\" y1=\"130.0\" x2=\"482.8\" y2=\"149.6\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003ccircle id=\"O2-03\" cx=\"520.0\" cy=\"130.0\" r=\"20.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"520.0\" y=\"136.0\" font-size=\"17.0\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H02-03\" cx=\"548.2\" cy=\"161.1\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"548.2\" y=\"166.1\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H12-03\" cx=\"482.8\" cy=\"149.6\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"482.8\" y=\"154.6\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"525.9\" y=\"101.5\" font-size=\"16.0\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"563.0\" y=\"182.4\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"463.4\" y=\"164.8\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003cline x1=\"360.0\" y1=\"420.0\" x2=\"358.4\" y2=\"378.0\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003cline x1=\"360.0\" y1=\"420.0\" x2=\"401.0\" y2=\"428.9\" stroke=\"#222222\" stroke-width=\"3.0\" />\u003ccircle id=\"O3-03\" cx=\"360.0\" cy=\"420.0\" r=\"20.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"360.0\" y=\"426.0\" font-size=\"17.0\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H03-03\" cx=\"358.4\" cy=\"378.0\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"358.4\" y=\"383.0\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H13-03\" cx=\"401.0\" cy=\"428.9\" r=\"12.0\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"401.0\" y=\"433.9\" font-size=\"13.0\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"334.0\" y=\"446.9\" font-size=\"16.0\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"357.5\" y=\"361.0\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"422.5\" y=\"438.6\" font-size=\"14.0\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003cline x1=\"202.0\" y1=\"133.5\" x2=\"313.2\" y2=\"217.4\" stroke=\"#888888\" stroke-width=\"3\" stroke-dasharray=\"6,5\" />\u003ctext x=\"243.6\" y=\"197.4\" font-size=\"14\" text-anchor=\"end\" fill=\"#555\" font-weight=\"normal\" >hydrogen bond\u003c/text>\u003cline x1=\"471.3\" y1=\"155.6\" x2=\"348.6\" y2=\"220.2\" stroke=\"#888888\" stroke-width=\"3\" stroke-dasharray=\"6,5\" />\u003cline x1=\"299.2\" y1=\"264.5\" x2=\"352.4\" y2=\"400.4\" stroke=\"#888888\" stroke-width=\"3\" stroke-dasharray=\"6,5\" />\u003ctext x=\"560.0\" y=\"300.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#555\" font-weight=\"normal\" >covalent bond\u003c/text>\u003cline x1=\"556.0\" y1=\"295.0\" x2=\"534.1\" y2=\"145.5\" stroke=\"#222222\" stroke-width=\"1.2\" />\u003ctext x=\"340.0\" y=\"30.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#444\" font-weight=\"normal\" >Dashed lines: hydrogen bonds (between molecules). Solid lines: covalent bonds (within a molecule)\u003c/text>\u003c/svg>"],["V-A1.1-04","A1.1","R-A1.1-01","diagram","Many weak links","","","Two panels: a single thread snapped with a 10 kg weight on the floor, labelled one hydrogen bond; a thick rope holding a 1000 kg weight, labelled billions of hydrogen bonds","Many weak links.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 500\" width=\"900\" height=\"500\" role=\"img\" aria-labelledby=\"t-V-A1.1-04\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t-V-A1.1-04\">Many weak links: one thread vs a rope\u003c/title>\u003crect x=\"0\" y=\"0\" width=\"900\" height=\"500\" fill=\"#FFFFFF\"/>\u003crect x=\"0\" y=\"0\" width=\"900\" height=\"500\" fill=\"#EAF4F8\"/>\u003crect x=\"30\" y=\"30\" width=\"400\" height=\"400\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" />\u003crect x=\"470\" y=\"30\" width=\"400\" height=\"400\" rx=\"12\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" />\u003crect x=\"70\" y=\"60\" width=\"320\" height=\"18\" rx=\"4\" fill=\"#9A6B4A\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" />\u003cpath d=\"M230,78 Q226,120 232,160 Q236,185 228,205\" fill=\"none\" stroke=\"#8A94A6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M233,250 Q238,268 230,290\" fill=\"none\" stroke=\"#8A94A6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M215,218 l-10,-8 M245,222 l12,-6 M222,236 l-12,6\" fill=\"none\" stroke=\"#F08A5D\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M190,385 L270,385 L258,325 L202,325 Z\" fill=\"#8A94A6\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003ctext x=\"230\" y=\"365\" font-size=\"18\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >10 kg\u003c/text>\u003cpath d=\"M60,388 L400,388\" fill=\"none\" stroke=\"#1B2D4F\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003ctext x=\"150\" y=\"215\" font-size=\"22\" text-anchor=\"middle\" fill=\"#F08A5D\" font-weight=\"bold\" >snap!\u003c/text>\u003ctext x=\"230\" y=\"412\" font-size=\"19\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >\u003ctspan x=\"230\" dy=\"0\">one hydrogen bond\u003c/tspan>\u003c/text>\u003crect x=\"510\" y=\"60\" width=\"320\" height=\"18\" rx=\"4\" fill=\"#9A6B4A\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" />\u003cpath d=\"M655,78 Q647,90 655,105 Q663,120 655,135 Q647,150 655,165 Q663,180 655,195 Q647,210 655,225 Q663,240 655,255 Q647,270 655,285\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M660,78 Q652,90 660,105 Q668,120 660,135 Q652,150 660,165 Q668,180 660,195 Q652,210 660,225 Q668,240 660,255 Q652,270 660,285\" fill=\"none\" stroke=\"#E8B04B\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M665,78 Q657,90 665,105 Q673,120 665,135 Q657,150 665,165 Q673,180 665,195 Q657,210 665,225 Q673,240 665,255 Q657,270 665,285\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M670,78 Q662,90 670,105 Q678,120 670,135 Q662,150 670,165 Q678,180 670,195 Q662,210 670,225 Q678,240 670,255 Q662,270 670,285\" fill=\"none\" stroke=\"#E8B04B\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M675,78 Q667,90 675,105 Q683,120 675,135 Q667,150 675,165 Q683,180 675,195 Q667,210 675,225 Q683,240 675,255 Q667,270 675,285\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M680,78 Q672,90 680,105 Q688,120 680,135 Q672,150 680,165 Q688,180 680,195 Q672,210 680,225 Q688,240 680,255 Q672,270 680,285\" fill=\"none\" stroke=\"#E8B04B\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M685,78 Q677,90 685,105 Q693,120 685,135 Q677,150 685,165 Q693,180 685,195 Q677,210 685,225 Q693,240 685,255 Q677,270 685,285\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003crect x=\"651\" y=\"280\" width=\"38\" height=\"12\" rx=\"3\" fill=\"#1B2D4F\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" />\u003cpath d=\"M610,360 L730,360 L716,292 L624,292 Z\" fill=\"#8A94A6\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003ctext x=\"670\" y=\"338\" font-size=\"18\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >1000 kg\u003c/text>\u003cpath d=\"M500,388 L840,388\" fill=\"none\" stroke=\"#1B2D4F\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003ctext x=\"670\" y=\"412\" font-size=\"19\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >\u003ctspan x=\"670\" dy=\"0\">billions of hydrogen bonds\u003c/tspan>\u003c/text>\u003ctext x=\"770\" y=\"170\" font-size=\"20\" text-anchor=\"middle\" fill=\"#6BAF6B\" font-weight=\"bold\" >holds!\u003c/text>\u003ctext x=\"450\" y=\"470\" font-size=\"18\" text-anchor=\"middle\" fill=\"#2E4E7E\" font-weight=\"bold\" font-style=\"italic\">Each link is weak; together they are strong.\u003c/text>\u003c/svg>"],["V-A1.1-05","A1.1","R-A1.1-02","photo","Standing on water","","","A water strider standing on a pond surface, its feet making small dents","Standing on water.","licensed_photo","","SL","","TRUE","1",""],["V-A1.1-06","A1.1","R-A1.1-02","diagram","Why there is surface tension","","","A molecule inside water pulled equally in all directions and a surface molecule pulled only sideways and down","Why there is surface tension.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 410\" width=\"640\" height=\"410\" role=\"img\" aria-labelledby=\"title-06\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-06\">Surface tension: a surface molecule is pulled sideways and inwards, a molecule inside is pulled equally in all directions\u003c/title>\u003crect id=\"bg-06\" x=\"0\" y=\"0\" width=\"640\" height=\"410\" fill=\"#FFFFFF\"/>\u003cdefs>\u003cmarker id=\"arrow-06\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\">\u003cpath d=\"M0,0 L10,5 L0,10 z\" fill=\"#222222\"/>\u003c/marker>\u003c/defs>\u003crect id=\"air-06\" x=\"0\" y=\"0\" width=\"640\" height=\"110\" fill=\"#F4F4F4\"/>\u003crect id=\"water-06\" x=\"0\" y=\"110\" width=\"640\" height=\"300\" fill=\"#6EC6F0\" opacity=\"0.45\"/>\u003cline x1=\"0.0\" y1=\"110.0\" x2=\"640.0\" y2=\"110.0\" stroke=\"#2A7DB0\" stroke-width=\"3\" />\u003ctext x=\"20.0\" y=\"60.0\" font-size=\"18\" text-anchor=\"start\" fill=\"#555\" font-weight=\"normal\" >air\u003c/text>\u003ctext x=\"20.0\" y=\"150.0\" font-size=\"18\" text-anchor=\"start\" fill=\"#1F5F8A\" font-weight=\"normal\" >water\u003c/text>\u003ccircle cx=\"60\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"130\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"200\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"270\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"340\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"410\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"480\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"550\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"620\" cy=\"125\" r=\"13\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle id=\"surf-06\" cx=\"200\" cy=\"125\" r=\"16\" fill=\"#1F7FBF\" stroke=\"#222222\" stroke-width=\"2\"/>\u003cline x1=\"182.0\" y1=\"125.0\" x2=\"140.0\" y2=\"125.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"218.0\" y1=\"125.0\" x2=\"260.0\" y2=\"125.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"200.0\" y1=\"143.0\" x2=\"200.0\" y2=\"185.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"187.3\" y1=\"137.7\" x2=\"157.6\" y2=\"167.4\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"212.7\" y1=\"137.7\" x2=\"242.4\" y2=\"167.4\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003ctext x=\"200.0\" y=\"240.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >surface molecule:\u003c/text>\u003ctext x=\"200.0\" y=\"260.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >pulled sideways and inwards\u003c/text>\u003ccircle id=\"inner-06\" cx=\"460\" cy=\"280\" r=\"16\" fill=\"#1F7FBF\" stroke=\"#222222\" stroke-width=\"2\"/>\u003cline x1=\"478.0\" y1=\"280.0\" x2=\"520.0\" y2=\"280.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"469.0\" y1=\"295.6\" x2=\"490.0\" y2=\"332.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"451.0\" y1=\"295.6\" x2=\"430.0\" y2=\"332.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"442.0\" y1=\"280.0\" x2=\"400.0\" y2=\"280.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"451.0\" y1=\"264.4\" x2=\"430.0\" y2=\"228.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003cline x1=\"469.0\" y1=\"264.4\" x2=\"490.0\" y2=\"228.0\" stroke=\"#222222\" stroke-width=\"3\" marker-end=\"url(#arrow-06)\"/>\u003ctext x=\"460.0\" y=\"375.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >molecule inside: pulled equally in all directions\u003c/text>\u003ctext x=\"430.0\" y=\"60.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#555\" font-weight=\"normal\" >no water molecules above to pull upwards\u003c/text>\u003c/svg>"],["V-A1.1-07","A1.1","R-A1.1-02","animation","Transpiration pull","","","A chain of water molecules being pulled up a xylem vessel as water evaporates from the leaf","Transpiration pull.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 500\" width=\"800\" height=\"500\" role=\"img\" aria-labelledby=\"t-V-A1.1-07\" font-family=\"Arial, Helvetica, sans-serif\" data-dur=\"10.5\" data-steps=\"[{&quot;t&quot;: 0, &quot;cap&quot;: &quot;Water evaporates inside the leaf and leaves through a stoma as water vapour.&quot;, &quot;still&quot;: 2.2}, {&quot;t&quot;: 3.0, &quot;cap&quot;: &quot;The top water molecule in the xylem moves up into the leaf to replace it.&quot;, &quot;still&quot;: 4.2}, {&quot;t&quot;: 4.6, &quot;cap&quot;: &quot;Hydrogen bonds hold the molecules together (cohesion), so the whole column is pulled up like a rope: tension.&quot;, &quot;still&quot;: 6.4}, {&quot;t&quot;: 7.2, &quot;cap&quot;: &quot;Water enters at the root from the soil to fill the space.&quot;, &quot;still&quot;: 9.0}]\">\u003ctitle id=\"t-V-A1.1-07\">Transpiration pull: a chain of water molecules is pulled up a xylem vessel\u003c/title>\u003crect x=\"0\" y=\"0\" width=\"800\" height=\"500\" fill=\"#FFFFFF\"/>\u003crect x=\"176\" y=\"190\" width=\"30\" height=\"250\" fill=\"#8B5E3C\"/>\u003cpath d=\"M191,438 Q160,460 120,470\" fill=\"none\" stroke=\"#8B5E3C\" stroke-width=\"6\" stroke-linecap=\"round\"/>\u003cpath d=\"M191,438 Q220,462 262,472\" fill=\"none\" stroke=\"#8B5E3C\" stroke-width=\"6\" stroke-linecap=\"round\"/>\u003cpath d=\"M191,438 Q190,465 186,490\" fill=\"none\" stroke=\"#8B5E3C\" stroke-width=\"6\" stroke-linecap=\"round\"/>\u003crect x=\"40\" y=\"440\" width=\"320\" height=\"60\" fill=\"#E8D9C0\"/>\u003ccircle cx=\"191\" cy=\"120\" r=\"85\" fill=\"#6BAF5B\" stroke=\"#3F7F34\" stroke-width=\"2\"/>\u003ccircle cx=\"125\" cy=\"165\" r=\"60\" fill=\"#6BAF5B\" stroke=\"#3F7F34\" stroke-width=\"2\"/>\u003ccircle cx=\"258\" cy=\"165\" r=\"60\" fill=\"#6BAF5B\" stroke=\"#3F7F34\" stroke-width=\"2\"/>\u003cline x1=\"191\" y1=\"140\" x2=\"191\" y2=\"470\" stroke=\"#4FA3E0\" stroke-width=\"3\"/>\u003cline x1=\"222\" y1=\"330\" x2=\"222\" y2=\"270\" stroke=\"#1F6FAF\" stroke-width=\"4\"/>\u003cpolygon points=\"213,272 231,272 222,256\" fill=\"#1F6FAF\"/>\u003ctext x=\"232\" y=\"300\" font-size=\"16\" text-anchor=\"start\" fill=\"#1F6FAF\" font-weight=\"bold\" >water\u003c/text>\u003ctext x=\"70\" y=\"480\" font-size=\"16\" text-anchor=\"start\" fill=\"#7D6A45\" font-weight=\"normal\" >soil\u003c/text>\u003crect x=\"178\" y=\"250\" width=\"26\" height=\"60\" fill=\"none\" stroke=\"#222222\" stroke-width=\"2.5\"/>\u003cline x1=\"204\" y1=\"250\" x2=\"540\" y2=\"95\" stroke=\"#888888\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\u003cline x1=\"204\" y1=\"310\" x2=\"540\" y2=\"445\" stroke=\"#888888\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/>\u003crect x=\"430\" y=\"18\" width=\"350\" height=\"76\" rx=\"10\" fill=\"#DFF0D2\" stroke=\"#3F7F34\" stroke-width=\"2.5\"/>\u003ctext x=\"445\" y=\"42\" font-size=\"17\" text-anchor=\"start\" fill=\"#2F5F24\" font-weight=\"bold\" >leaf\u003c/text>\u003ctext x=\"445\" y=\"62\" font-size=\"15\" text-anchor=\"start\" fill=\"#2F5F24\" font-weight=\"normal\" >air space\u003c/text>\u003cellipse cx=\"760\" cy=\"40\" rx=\"9\" ry=\"20\" fill=\"#7DBE5F\" stroke=\"#3F7F34\" stroke-width=\"2\"/>\u003cellipse cx=\"760\" cy=\"76\" rx=\"9\" ry=\"20\" fill=\"#7DBE5F\" stroke=\"#3F7F34\" stroke-width=\"2\"/>\u003crect x=\"752\" y=\"52\" width=\"40\" height=\"12\" fill=\"#FFFFFF\"/>\u003ctext x=\"760\" y=\"116\" font-size=\"16\" text-anchor=\"middle\" fill=\"#2F5F24\" font-weight=\"bold\" >stoma\u003c/text>\u003crect x=\"555\" y=\"94\" width=\"40\" height=\"352\" fill=\"#EEF7FD\"/>\u003cline x1=\"555\" y1=\"94\" x2=\"555\" y2=\"446\" stroke=\"#6B4F2A\" stroke-width=\"4\"/>\u003cline x1=\"595\" y1=\"94\" x2=\"595\" y2=\"446\" stroke=\"#6B4F2A\" stroke-width=\"4\"/>\u003cline x1=\"549\" y1=\"110\" x2=\"555\" y2=\"116\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"110\" x2=\"601\" y2=\"116\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"140\" x2=\"555\" y2=\"146\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"140\" x2=\"601\" y2=\"146\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"170\" x2=\"555\" y2=\"176\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"170\" x2=\"601\" y2=\"176\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"200\" x2=\"555\" y2=\"206\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"200\" x2=\"601\" y2=\"206\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"230\" x2=\"555\" y2=\"236\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"230\" x2=\"601\" y2=\"236\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"260\" x2=\"555\" y2=\"266\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"260\" x2=\"601\" y2=\"266\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"290\" x2=\"555\" y2=\"296\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"290\" x2=\"601\" y2=\"296\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"320\" x2=\"555\" y2=\"326\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"320\" x2=\"601\" y2=\"326\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"350\" x2=\"555\" y2=\"356\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"350\" x2=\"601\" y2=\"356\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"380\" x2=\"555\" y2=\"386\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"380\" x2=\"601\" y2=\"386\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"549\" y1=\"410\" x2=\"555\" y2=\"416\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003cline x1=\"595\" y1=\"410\" x2=\"601\" y2=\"416\" stroke=\"#6B4F2A\" stroke-width=\"3\"/>\u003ctext x=\"540\" y=\"150\" font-size=\"17\" text-anchor=\"end\" fill=\"#222222\" font-weight=\"bold\" >\u003ctspan x=\"540\" dy=\"0\">xylem\u003c/tspan>\u003ctspan x=\"540\" dy=\"21.25\">vessel\u003c/tspan>\u003c/text>\u003crect x=\"420\" y=\"446\" width=\"360\" height=\"54\" fill=\"#E8D9C0\"/>\u003ctext x=\"440\" y=\"480\" font-size=\"16\" text-anchor=\"start\" fill=\"#7D6A45\" font-weight=\"bold\" >root, in the soil\u003c/text>\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0762;0.2476;1\" values=\"0,0;0,0;215,-12;215,-12\"/>\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2095;0.2571;1\" values=\"1;1;0;0\"/>\u003ccircle cx=\"575\" cy=\"70\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"66\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0762;0.1048;0.2667;0.2952;1\" values=\"0;0;1;1;0;0\"/>\u003cpath d=\"M610,64 H735\" stroke=\"#1F6FAF\" stroke-width=\"3\" stroke-dasharray=\"6 5\" fill=\"none\"/>\u003cpolygon points=\"735,57 750,64 735,71\" fill=\"#1F6FAF\"/>\u003ctext x=\"680\" y=\"132\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1F6FAF\" font-weight=\"bold\" >evaporation\u003c/text>\u003c/g>\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2857;0.4000;1\" values=\"0,0;0,0;0,-40;0,-40\"/>\u003ccircle cx=\"575\" cy=\"110\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"106\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2857;0.3048;1\" values=\"1;1;0;0\"/>\u003cline x1=\"575\" y1=\"123\" x2=\"575\" y2=\"137\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003c/g>\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4381;0.6476;1\" values=\"0,0;0,0;0,-40;0,-40\"/>\u003ccircle cx=\"575\" cy=\"150\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"146\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"163\" x2=\"575\" y2=\"177\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"190\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"186\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"203\" x2=\"575\" y2=\"217\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"230\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"226\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"243\" x2=\"575\" y2=\"257\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"270\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"266\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"283\" x2=\"575\" y2=\"297\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"310\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"306\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"323\" x2=\"575\" y2=\"337\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"350\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"346\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"363\" x2=\"575\" y2=\"377\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"390\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"386\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003cline x1=\"575\" y1=\"403\" x2=\"575\" y2=\"417\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003ccircle cx=\"575\" cy=\"430\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"426\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.8190;0.8476;1\" values=\"0;0;1;1\"/>\u003cline x1=\"575\" y1=\"403\" x2=\"575\" y2=\"417\" stroke=\"#1F6FAF\" stroke-width=\"2.5\" stroke-dasharray=\"3 3\"/>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.6857;0.7143;1\" values=\"0;0;1;1\"/>\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.6952;0.8190;1\" values=\"0,0;0,0;0,-50;0,-50\"/>\u003ccircle cx=\"575\" cy=\"480\" r=\"12\" fill=\"#4FA3E0\" stroke=\"#1F6FAF\" stroke-width=\"2\"/>\u003ccircle cx=\"571\" cy=\"476\" r=\"3.5\" fill=\"#FFFFFF\" opacity=\"0.8\"/>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.6857;0.7143;0.8952;0.9238;1\" values=\"0;0;1;1;0;0\"/>\u003cpath d=\"M650,480 Q620,480 606,466\" fill=\"none\" stroke=\"#1F6FAF\" stroke-width=\"3\"/>\u003cpolygon points=\"600,470 612,458 614,474\" fill=\"#1F6FAF\"/>\u003ctext x=\"660\" y=\"486\" font-size=\"16\" text-anchor=\"start\" fill=\"#1F6FAF\" font-weight=\"bold\" >water enters\u003c/text>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4381;0.4667;0.7048;0.7429;1\" values=\"0;0;1;1;0;0\"/>\u003cline x1=\"625\" y1=\"330\" x2=\"625\" y2=\"290\" stroke=\"#C0392B\" stroke-width=\"4\"/>\u003cpolygon points=\"616,292 634,292 625,276\" fill=\"#C0392B\"/>\u003cline x1=\"625\" y1=\"250\" x2=\"625\" y2=\"210\" stroke=\"#C0392B\" stroke-width=\"4\"/>\u003cpolygon points=\"616,212 634,212 625,196\" fill=\"#C0392B\"/>\u003cline x1=\"625\" y1=\"170\" x2=\"625\" y2=\"130\" stroke=\"#C0392B\" stroke-width=\"4\"/>\u003cpolygon points=\"616,132 634,132 625,116\" fill=\"#C0392B\"/>\u003ctext x=\"645\" y=\"255\" font-size=\"20\" text-anchor=\"start\" fill=\"#C0392B\" font-weight=\"bold\" >tension\u003c/text>\u003ctext x=\"645\" y=\"278\" font-size=\"16\" text-anchor=\"start\" fill=\"#C0392B\" font-weight=\"normal\" >(pulled up)\u003c/text>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4190;0.4476;1\" values=\"0;0;1;1\"/>\u003cline x1=\"497\" y1=\"285\" x2=\"572\" y2=\"285\" stroke=\"#222222\" stroke-width=\"1.5\"/>\u003ctext x=\"492\" y=\"270\" font-size=\"16\" text-anchor=\"end\" fill=\"#222222\" font-weight=\"bold\" >\u003ctspan x=\"492\" dy=\"0\">cohesion:\u003c/tspan>\u003ctspan x=\"492\" dy=\"20\">hydrogen\u003c/tspan>\u003ctspan x=\"492\" dy=\"20\">bonds\u003c/tspan>\u003c/text>\u003c/g>\u003crect x=\"0\" y=\"0\" width=\"800\" height=\"500\" fill=\"#FFFFFF\" opacity=\"0\">\u003canimate attributeName=\"opacity\" dur=\"10.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0333;0.9571;1\" values=\"1;0;0;1\"/>\u003c/rect>\u003c/svg>"],["V-A1.1-08","A1.1","R-A1.1-02","graph","Tension rises with height","","","Line graph: xylem pressure becomes more negative with height in a tall tree","Tension rises with height.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 430\" width=\"640\" height=\"430\" role=\"img\" aria-labelledby=\"t\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t\">Line graph: xylem pressure becomes more negative with height in a tall tree\u003c/title>\u003crect width=\"640\" height=\"430\" fill=\"#ffffff\"/>\u003ctext x=\"14.0\" y=\"22.0\" font-size=\"15\" fill=\"#555555\">Fictional data, in the style of studies on tall redwoods\u003c/text>\u003cline x1=\"84.8\" y1=\"48.0\" x2=\"612.0\" y2=\"48.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"76.8\" y=\"54.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">0\u003c/text>\u003cline x1=\"84.8\" y1=\"119.8\" x2=\"612.0\" y2=\"119.8\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"76.8\" y=\"125.8\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">−0.5\u003c/text>\u003cline x1=\"84.8\" y1=\"191.6\" x2=\"612.0\" y2=\"191.6\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"76.8\" y=\"197.6\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">−1\u003c/text>\u003cline x1=\"84.8\" y1=\"263.5\" x2=\"612.0\" y2=\"263.5\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"76.8\" y=\"269.5\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">−1.5\u003c/text>\u003cline x1=\"84.8\" y1=\"335.3\" x2=\"612.0\" y2=\"335.3\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"76.8\" y=\"341.3\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">−2\u003c/text>\u003ctext x=\"18.0\" y=\"206.0\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\" transform=\"rotate(-90 18.0 206.0)\">Xylem pressure before dawn / MPa\u003c/text>\u003cline x1=\"84.8\" y1=\"364.0\" x2=\"84.8\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"84.8\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">0\u003c/text>\u003cline x1=\"172.7\" y1=\"364.0\" x2=\"172.7\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"172.7\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">20\u003c/text>\u003cline x1=\"260.5\" y1=\"364.0\" x2=\"260.5\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"260.5\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">40\u003c/text>\u003cline x1=\"348.4\" y1=\"364.0\" x2=\"348.4\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"348.4\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">60\u003c/text>\u003cline x1=\"436.3\" y1=\"364.0\" x2=\"436.3\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"436.3\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">80\u003c/text>\u003cline x1=\"524.1\" y1=\"364.0\" x2=\"524.1\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"524.1\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">100\u003c/text>\u003cline x1=\"612.0\" y1=\"364.0\" x2=\"612.0\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"612.0\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">120\u003c/text>\u003ctext x=\"348.4\" y=\"416.0\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\">Height above ground / m\u003c/text>\u003cpath d=\"M128.7,112.6 L216.6,148.5 L304.5,184.5 L392.3,220.4 L480.2,256.3 L568.1,299.4\" fill=\"none\" stroke=\"#257de0\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\u003ccircle cx=\"128.7\" cy=\"112.6\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"216.6\" cy=\"148.5\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"304.5\" cy=\"184.5\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"392.3\" cy=\"220.4\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"480.2\" cy=\"256.3\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"568.1\" cy=\"299.4\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003cline x1=\"84.8\" y1=\"364.0\" x2=\"612.0\" y2=\"364.0\" stroke=\"#9a9a9a\" stroke-width=\"1.5\"/>\u003cline x1=\"84.8\" y1=\"364.0\" x2=\"84.8\" y2=\"48.0\" stroke=\"#9a9a9a\" stroke-width=\"1.5\"/>\u003cline x1=\"84.8\" y1=\"335.3\" x2=\"612.0\" y2=\"335.3\" stroke=\"#d63a3b\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/>\u003ctext x=\"92.8\" y=\"327.3\" font-size=\"15\" fill=\"#191919\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">water columns start to break\u003c/text>\u003c/svg>"],["V-A1.1-09","A1.1","R-A1.1-03","diagram","Capillary rise","","","Three glass tubes in water; water climbs highest in the narrowest tube","Capillary rise.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 680 420\" width=\"680\" height=\"420\" role=\"img\" aria-labelledby=\"title-09\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-09\">Capillary rise: water climbs highest in the narrowest glass tube, by adhesion and cohesion\u003c/title>\u003crect id=\"bg-09\" x=\"0\" y=\"0\" width=\"680\" height=\"420\" fill=\"#FFFFFF\"/>\u003crect id=\"dish-09\" x=\"40\" y=\"300\" width=\"560\" height=\"80\" rx=\"10\" fill=\"#6EC6F0\" opacity=\"0.6\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ctext x=\"320.0\" y=\"400.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >dish of water\u003c/text>\u003crect id=\"tube0-09\" x=\"120\" y=\"60\" width=\"46\" height=\"300\" fill=\"none\" stroke=\"#666\" stroke-width=\"3\"/>\u003cpath id=\"col0-09\" d=\"M121.5,254 Q143.0,276.1 164.5,254 L164.5,360 L121.5,360 Z\" fill=\"#6EC6F0\" opacity=\"0.85\"/>\u003ctext x=\"143.0\" y=\"50.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >wide\u003c/text>\u003crect id=\"tube1-09\" x=\"280\" y=\"60\" width=\"24\" height=\"300\" fill=\"none\" stroke=\"#666\" stroke-width=\"3\"/>\u003cpath id=\"col1-09\" d=\"M281.5,204 Q292.0,218.4 302.5,204 L302.5,360 L281.5,360 Z\" fill=\"#6EC6F0\" opacity=\"0.85\"/>\u003ctext x=\"292.0\" y=\"50.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >medium\u003c/text>\u003crect id=\"tube2-09\" x=\"420\" y=\"60\" width=\"10\" height=\"300\" fill=\"none\" stroke=\"#666\" stroke-width=\"3\"/>\u003cpath id=\"col2-09\" d=\"M421.5,104 Q425.0,113.5 428.5,104 L428.5,360 L421.5,360 Z\" fill=\"#6EC6F0\" opacity=\"0.85\"/>\u003ctext x=\"425.0\" y=\"50.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >narrow\u003c/text>\u003ctext x=\"445.0\" y=\"100.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#1F5F8A\" font-weight=\"normal\" >highest rise\u003c/text>\u003ctext x=\"170.0\" y=\"230.0\" font-size=\"14\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"normal\" >meniscus\u003c/text>\u003cline x1=\"168.0\" y1=\"226.0\" x2=\"160.0\" y2=\"254.0\" stroke=\"#222222\" stroke-width=\"1.2\" />\u003ccircle id=\"inset-09\" cx=\"560\" cy=\"170\" r=\"70\" fill=\"#FFFFFF\" stroke=\"#999\" stroke-width=\"2\"/>\u003crect x=\"490\" y=\"100\" width=\"14\" height=\"140\" fill=\"#BBB\"/>\u003ccircle cx=\"520\" cy=\"140\" r=\"8\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"1.5\"/>\u003ccircle cx=\"520\" cy=\"175\" r=\"8\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"1.5\"/>\u003ccircle cx=\"520\" cy=\"210\" r=\"8\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"1.5\"/>\u003ccircle cx=\"555\" cy=\"185\" r=\"8\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"1.5\"/>\u003ccircle cx=\"555\" cy=\"220\" r=\"8\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"1.5\"/>\u003ccircle cx=\"590\" cy=\"205\" r=\"8\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"1.5\"/>\u003cline x1=\"504.0\" y1=\"140.0\" x2=\"512.0\" y2=\"140.0\" stroke=\"#888888\" stroke-width=\"2\" stroke-dasharray=\"3,3\" />\u003cline x1=\"504.0\" y1=\"175.0\" x2=\"512.0\" y2=\"175.0\" stroke=\"#888888\" stroke-width=\"2\" stroke-dasharray=\"3,3\" />\u003cline x1=\"504.0\" y1=\"210.0\" x2=\"512.0\" y2=\"210.0\" stroke=\"#888888\" stroke-width=\"2\" stroke-dasharray=\"3,3\" />\u003cline x1=\"528.0\" y1=\"175.0\" x2=\"547.0\" y2=\"185.0\" stroke=\"#888888\" stroke-width=\"2\" stroke-dasharray=\"3,3\" />\u003cline x1=\"563.0\" y1=\"220.0\" x2=\"582.0\" y2=\"205.0\" stroke=\"#888888\" stroke-width=\"2\" stroke-dasharray=\"3,3\" />\u003ctext x=\"560.0\" y=\"262.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#555\" font-weight=\"normal\" >adhesion to glass\u003c/text>\u003ctext x=\"600.0\" y=\"160.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#555\" font-weight=\"normal\" >cohesion\u003c/text>\u003c/svg>"],["V-A1.1-10","A1.1","R-A1.1-03","diagram","Water in soil","","","Soil particles coated in thin films of water near a root hair","Water in soil.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 450\" width=\"640\" height=\"450\" role=\"img\" aria-labelledby=\"t\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t\">Soil cross-section: soil particles with negative charges hold thin water films, air spaces lie between, a root hair reaches in, and water moves from wet to dry soil by capillary action\u003c/title>\u003crect width=\"640\" height=\"450\" fill=\"#ffffff\"/>\u003ctext x=\"14.0\" y=\"24.0\" font-size=\"15\" fill=\"#555555\">Water clings to soil particles and moves from wet to dry soil\u003c/text>\u003crect x=\"10\" y=\"40\" width=\"620\" height=\"330\" rx=\"10\" fill=\"#f4efe6\"/>\u003ccircle cx=\"53.1\" cy=\"80.7\" r=\"25.0\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"181.5\" cy=\"83.0\" r=\"28.8\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"255.2\" cy=\"80.6\" r=\"25.0\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"315.2\" cy=\"84.5\" r=\"24.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"381.5\" cy=\"81.0\" r=\"22.9\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"464.8\" cy=\"70.3\" r=\"20.9\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"526.2\" cy=\"71.5\" r=\"27.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"586.3\" cy=\"76.8\" r=\"21.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"86.4\" cy=\"136.6\" r=\"28.9\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"286.0\" cy=\"140.7\" r=\"28.2\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"353.7\" cy=\"134.5\" r=\"25.6\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"433.5\" cy=\"144.6\" r=\"23.0\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"495.8\" cy=\"144.8\" r=\"21.3\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"557.3\" cy=\"142.2\" r=\"26.2\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"618.6\" cy=\"147.2\" r=\"23.5\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"44.4\" cy=\"204.8\" r=\"26.7\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"110.1\" cy=\"206.8\" r=\"25.2\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"176.7\" cy=\"202.4\" r=\"26.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"245.0\" cy=\"205.3\" r=\"25.5\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"321.5\" cy=\"213.3\" r=\"27.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"383.4\" cy=\"212.8\" r=\"23.0\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"74.2\" cy=\"262.6\" r=\"28.3\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"162.0\" cy=\"270.1\" r=\"24.2\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"225.7\" cy=\"275.3\" r=\"28.5\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"288.5\" cy=\"269.6\" r=\"28.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"364.9\" cy=\"276.3\" r=\"21.6\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"431.5\" cy=\"266.5\" r=\"27.1\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"48.4\" cy=\"329.9\" r=\"27.0\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"119.2\" cy=\"336.0\" r=\"30.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"191.2\" cy=\"332.7\" r=\"28.1\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"259.8\" cy=\"335.3\" r=\"26.4\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"326.7\" cy=\"335.0\" r=\"24.1\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"398.1\" cy=\"338.8\" r=\"26.8\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"458.7\" cy=\"338.6\" r=\"23.2\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"590.2\" cy=\"340.9\" r=\"25.3\" fill=\"#9ccbf5\" opacity=\"0.9\"/>\u003ccircle cx=\"53.1\" cy=\"80.7\" r=\"19.0\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"53.1\" y=\"85.7\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"181.5\" cy=\"83.0\" r=\"22.8\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"181.5\" y=\"88.0\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"255.2\" cy=\"80.6\" r=\"19.0\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"255.2\" y=\"85.6\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"315.2\" cy=\"84.5\" r=\"18.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"315.2\" y=\"89.5\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"381.5\" cy=\"81.0\" r=\"20.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"381.5\" y=\"86.0\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"464.8\" cy=\"70.3\" r=\"18.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"464.8\" y=\"75.3\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"526.2\" cy=\"71.5\" r=\"24.9\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"526.2\" y=\"76.5\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"586.3\" cy=\"76.8\" r=\"18.9\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"586.3\" y=\"81.8\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"86.4\" cy=\"136.6\" r=\"22.9\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"86.4\" y=\"141.6\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"286.0\" cy=\"140.7\" r=\"22.2\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"286.0\" y=\"145.7\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"353.7\" cy=\"134.5\" r=\"23.1\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"353.7\" y=\"139.5\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"433.5\" cy=\"144.6\" r=\"20.5\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"433.5\" y=\"149.6\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"495.8\" cy=\"144.8\" r=\"18.8\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"495.8\" y=\"149.8\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"557.3\" cy=\"142.2\" r=\"23.7\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"557.3\" y=\"147.2\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"618.6\" cy=\"147.2\" r=\"21.0\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"618.6\" y=\"152.2\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"44.4\" cy=\"204.8\" r=\"20.7\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"44.4\" y=\"209.8\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"110.1\" cy=\"206.8\" r=\"19.2\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"110.1\" y=\"211.8\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"176.7\" cy=\"202.4\" r=\"20.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"176.7\" y=\"207.4\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"245.0\" cy=\"205.3\" r=\"19.5\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"245.0\" y=\"210.3\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"321.5\" cy=\"213.3\" r=\"21.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"321.5\" y=\"218.3\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"383.4\" cy=\"212.8\" r=\"20.5\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"383.4\" y=\"217.8\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"74.2\" cy=\"262.6\" r=\"22.3\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"74.2\" y=\"267.6\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"162.0\" cy=\"270.1\" r=\"18.2\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"162.0\" y=\"275.1\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"225.7\" cy=\"275.3\" r=\"22.5\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"225.7\" y=\"280.3\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"288.5\" cy=\"269.6\" r=\"22.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"288.5\" y=\"274.6\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"364.9\" cy=\"276.3\" r=\"19.1\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"364.9\" y=\"281.3\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"431.5\" cy=\"266.5\" r=\"24.6\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"431.5\" y=\"271.5\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"48.4\" cy=\"329.9\" r=\"21.0\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"48.4\" y=\"334.9\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"119.2\" cy=\"336.0\" r=\"24.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"119.2\" y=\"341.0\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"191.2\" cy=\"332.7\" r=\"22.1\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"191.2\" y=\"337.7\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"259.8\" cy=\"335.3\" r=\"20.4\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"259.8\" y=\"340.3\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"326.7\" cy=\"335.0\" r=\"18.1\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"326.7\" y=\"340.0\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"398.1\" cy=\"338.8\" r=\"24.3\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"398.1\" y=\"343.8\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"458.7\" cy=\"338.6\" r=\"20.7\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"458.7\" y=\"343.6\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003ccircle cx=\"590.2\" cy=\"340.9\" r=\"22.8\" fill=\"#b5835a\" stroke=\"#8a5a2b\" stroke-width=\"1.5\"/>\u003ctext x=\"590.2\" y=\"345.9\" font-size=\"15\" fill=\"#ffffff\" text-anchor=\"middle\" font-weight=\"bold\">–\u003c/text>\u003cpath d=\"M640,250 C600,250 560,240 520,232 C495,228 478,232 470,240\" stroke=\"#c9a96e\" stroke-width=\"22\" fill=\"none\" stroke-linecap=\"round\"/>\u003cpath d=\"M640,250 C600,250 560,240 520,232 C495,228 478,232 470,240\" stroke=\"#efe0b8\" stroke-width=\"15\" fill=\"none\" stroke-linecap=\"round\"/>\u003cpath d=\"M260.0,395.0L414.0,395.0\" stroke=\"#1757ac\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\u003cpath d=\"M410.1,399.8L420.0,395.0L410.1,390.2Z\" fill=\"#1757ac\"/>\u003ctext x=\"340.0\" y=\"420.0\" font-size=\"16\" fill=\"#1757ac\" text-anchor=\"middle\" font-weight=\"bold\">capillary action: wet → dry\u003c/text>\u003ctext x=\"40.0\" y=\"395.0\" font-size=\"16\" fill=\"#1757ac\" font-weight=\"bold\">wet\u003c/text>\u003ctext x=\"600.0\" y=\"395.0\" font-size=\"16\" fill=\"#8a5a2b\" text-anchor=\"end\" font-weight=\"bold\">dry\u003c/text>\u003cline x1=\"102.4\" y1=\"120.6\" x2=\"200.0\" y2=\"52.0\" stroke=\"#191919\" stroke-width=\"1.5\"/>\u003ctext x=\"204.0\" y=\"56.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">soil particle (– charges)\u003c/text>\u003cline x1=\"47.8\" y1=\"262.6\" x2=\"30.0\" y2=\"352.0\" stroke=\"#191919\" stroke-width=\"1.5\"/>\u003ctext x=\"16.0\" y=\"366.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">water film\u003c/text>\u003ccircle cx=\"395\" cy=\"250\" r=\"4\" fill=\"#555555\"/>\u003cline x1=\"395.0\" y1=\"250.0\" x2=\"420.0\" y2=\"352.0\" stroke=\"#191919\" stroke-width=\"1.5\"/>\u003ctext x=\"424.0\" y=\"366.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">air space\u003c/text>\u003cline x1=\"560.0\" y1=\"240.0\" x2=\"575.0\" y2=\"290.0\" stroke=\"#191919\" stroke-width=\"1.5\"/>\u003ctext x=\"575.0\" y=\"306.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">root hair\u003c/text>\u003c/svg>"],["V-A1.1-11","A1.1","R-A1.1-03","photo","Climbing colour","","","A white flower turning blue after standing in blue-dyed water","Climbing colour.","licensed_photo","","SL","","TRUE","1",""],["V-A1.1-12","A1.1","R-A1.1-03","diagram","Cohesion vs adhesion","","","Card comparing cohesion between water molecules with adhesion between water and a surface","Cohesion vs adhesion.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 660 350\" width=\"660\" height=\"350\" role=\"img\" aria-labelledby=\"title-12\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-12\">Cohesion is attraction between water molecules; adhesion is attraction between water and a polar surface\u003c/title>\u003crect id=\"bg-12\" x=\"0\" y=\"0\" width=\"660\" height=\"350\" fill=\"#FFFFFF\"/>\u003crect id=\"left-12\" x=\"20\" y=\"20\" width=\"300\" height=\"260\" rx=\"12\" fill=\"#EAF6FD\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003crect id=\"right-12\" x=\"340\" y=\"20\" width=\"300\" height=\"260\" rx=\"12\" fill=\"#EEF7EF\" stroke=\"#4C9A6A\" stroke-width=\"2\"/>\u003ctext x=\"170.0\" y=\"55.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >Cohesion\u003c/text>\u003ctext x=\"490.0\" y=\"55.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >Adhesion\u003c/text>\u003ccircle cx=\"110\" cy=\"130\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"170\" cy=\"170\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"230\" cy=\"125\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"140\" cy=\"220\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003ccircle cx=\"215\" cy=\"225\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003cline x1=\"122.0\" y1=\"138.0\" x2=\"158.0\" y2=\"162.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003cline x1=\"184.0\" y1=\"162.0\" x2=\"218.0\" y2=\"133.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003cline x1=\"148.0\" y1=\"207.0\" x2=\"162.0\" y2=\"185.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003cline x1=\"182.0\" y1=\"183.0\" x2=\"205.0\" y2=\"212.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003ctext x=\"170.0\" y=\"268.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >water – water\u003c/text>\u003crect id=\"wall-12\" x=\"360\" y=\"90\" width=\"40\" height=\"160\" fill=\"#8BC79A\"/>\u003ctext x=\"358.0\" y=\"82.0\" font-size=\"13\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"normal\" >cellulose / glass\u003c/text>\u003ccircle cx=\"440\" cy=\"115\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003cline x1=\"402.0\" y1=\"115.0\" x2=\"424.0\" y2=\"115.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003ccircle cx=\"440\" cy=\"160\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003cline x1=\"402.0\" y1=\"160.0\" x2=\"424.0\" y2=\"160.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003ccircle cx=\"440\" cy=\"205\" r=\"15\" fill=\"#6EC6F0\" stroke=\"#2A7DB0\" stroke-width=\"2\"/>\u003cline x1=\"402.0\" y1=\"205.0\" x2=\"424.0\" y2=\"205.0\" stroke=\"#888888\" stroke-width=\"2.5\" stroke-dasharray=\"5,4\" />\u003ctext x=\"490.0\" y=\"268.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >water – polar or charged surface\u003c/text>\u003crect id=\"band-12\" x=\"20\" y=\"295\" width=\"620\" height=\"44\" rx=\"10\" fill=\"#FFF4E0\" stroke=\"#F2A541\" stroke-width=\"2\"/>\u003ctext x=\"330.0\" y=\"323.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >Capillary action needs both: adhesion pulls up, cohesion follows\u003c/text>\u003c/svg>"],["V-A1.1-13","A1.1","R-A1.1-04","diagram","Dissolving salt","","","A sodium ion and a chloride ion, each surrounded by water molecules facing them with their opposite partial charge","Dissolving salt.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 370\" width=\"640\" height=\"370\" role=\"img\" aria-labelledby=\"title-13\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-13\">Dissolving salt: water molecules surround sodium ions with oxygen inwards and chloride ions with hydrogen inwards\u003c/title>\u003crect id=\"bg-13\" x=\"0\" y=\"0\" width=\"640\" height=\"370\" fill=\"#FFFFFF\"/>\u003ccircle id=\"ionO-13\" cx=\"170\" cy=\"190\" r=\"34\" fill=\"#8E5BD6\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"170.0\" y=\"198.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >Na⁺\u003c/text>\u003cline x1=\"262.0\" y1=\"190.0\" x2=\"279.1\" y2=\"167.9\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"262.0\" y1=\"190.0\" x2=\"279.1\" y2=\"212.1\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OO0-13\" cx=\"262.0\" cy=\"190.0\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"262.0\" y=\"194.2\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0O0-13\" cx=\"279.1\" cy=\"167.9\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"279.1\" y=\"171.4\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1O0-13\" cx=\"279.1\" cy=\"212.1\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"279.1\" y=\"215.6\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"238.2\" y=\"195.0\" font-size=\"11.2\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"288.6\" y=\"160.7\" font-size=\"9.799999999999999\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"288.6\" y=\"229.3\" font-size=\"9.799999999999999\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003cline x1=\"216.0\" y1=\"269.7\" x2=\"243.7\" y2=\"273.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"216.0\" y1=\"269.7\" x2=\"205.4\" y2=\"295.6\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OO1-13\" cx=\"216.0\" cy=\"269.7\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"216.0\" y=\"273.9\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0O1-13\" cx=\"243.7\" cy=\"273.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"243.7\" y=\"277.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1O1-13\" cx=\"205.4\" cy=\"295.6\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"205.4\" y=\"299.1\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"124.0\" y1=\"269.7\" x2=\"134.6\" y2=\"295.6\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"124.0\" y1=\"269.7\" x2=\"96.3\" y2=\"273.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OO2-13\" cx=\"124.0\" cy=\"269.7\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"124.0\" y=\"273.9\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0O2-13\" cx=\"134.6\" cy=\"295.6\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"134.6\" y=\"299.1\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1O2-13\" cx=\"96.3\" cy=\"273.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"96.3\" y=\"277.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"78.0\" y1=\"190.0\" x2=\"60.9\" y2=\"212.1\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"78.0\" y1=\"190.0\" x2=\"60.9\" y2=\"167.9\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OO3-13\" cx=\"78.0\" cy=\"190.0\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"78.0\" y=\"194.2\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0O3-13\" cx=\"60.9\" cy=\"212.1\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"60.9\" y=\"215.6\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1O3-13\" cx=\"60.9\" cy=\"167.9\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"60.9\" y=\"171.4\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"124.0\" y1=\"110.3\" x2=\"96.3\" y2=\"106.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"124.0\" y1=\"110.3\" x2=\"134.6\" y2=\"84.4\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OO4-13\" cx=\"124.0\" cy=\"110.3\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"124.0\" y=\"114.5\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0O4-13\" cx=\"96.3\" cy=\"106.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"96.3\" y=\"110.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1O4-13\" cx=\"134.6\" cy=\"84.4\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"134.6\" y=\"87.9\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"216.0\" y1=\"110.3\" x2=\"205.4\" y2=\"84.4\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"216.0\" y1=\"110.3\" x2=\"243.7\" y2=\"106.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OO5-13\" cx=\"216.0\" cy=\"110.3\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"216.0\" y=\"114.5\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0O5-13\" cx=\"205.4\" cy=\"84.4\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"205.4\" y=\"87.9\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1O5-13\" cx=\"243.7\" cy=\"106.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"243.7\" y=\"110.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"170.0\" y=\"345.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >sodium ion: oxygen ends face it\u003c/text>\u003ccircle id=\"ionH-13\" cx=\"470\" cy=\"190\" r=\"34\" fill=\"#3FAE5A\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"470.0\" y=\"198.0\" font-size=\"22\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >Cl⁻\u003c/text>\u003cline x1=\"580.0\" y1=\"190.0\" x2=\"562.9\" y2=\"212.1\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"580.0\" y1=\"190.0\" x2=\"562.9\" y2=\"167.9\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OH0-13\" cx=\"580.0\" cy=\"190.0\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"580.0\" y=\"194.2\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0H0-13\" cx=\"562.9\" cy=\"212.1\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"562.9\" y=\"215.6\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1H0-13\" cx=\"562.9\" cy=\"167.9\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"562.9\" y=\"171.4\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"603.8\" y=\"195.0\" font-size=\"11.2\" text-anchor=\"middle\" fill=\"#1F5FBF\" font-weight=\"bold\" >δ–\u003c/text>\u003ctext x=\"553.4\" y=\"229.3\" font-size=\"9.799999999999999\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003ctext x=\"553.4\" y=\"160.7\" font-size=\"9.799999999999999\" text-anchor=\"middle\" fill=\"#D62828\" font-weight=\"bold\" >δ+\u003c/text>\u003cline x1=\"525.0\" y1=\"285.3\" x2=\"497.3\" y2=\"281.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"525.0\" y1=\"285.3\" x2=\"535.6\" y2=\"259.3\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OH1-13\" cx=\"525.0\" cy=\"285.3\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"525.0\" y=\"289.5\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0H1-13\" cx=\"497.3\" cy=\"281.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"497.3\" y=\"285.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1H1-13\" cx=\"535.6\" cy=\"259.3\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"535.6\" y=\"262.8\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"415.0\" y1=\"285.3\" x2=\"404.4\" y2=\"259.3\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"415.0\" y1=\"285.3\" x2=\"442.7\" y2=\"281.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OH2-13\" cx=\"415.0\" cy=\"285.3\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"415.0\" y=\"289.5\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0H2-13\" cx=\"404.4\" cy=\"259.3\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"404.4\" y=\"262.8\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1H2-13\" cx=\"442.7\" cy=\"281.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"442.7\" y=\"285.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"360.0\" y1=\"190.0\" x2=\"377.1\" y2=\"167.9\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"360.0\" y1=\"190.0\" x2=\"377.1\" y2=\"212.1\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OH3-13\" cx=\"360.0\" cy=\"190.0\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"360.0\" y=\"194.2\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0H3-13\" cx=\"377.1\" cy=\"167.9\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"377.1\" y=\"171.4\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1H3-13\" cx=\"377.1\" cy=\"212.1\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"377.1\" y=\"215.6\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"415.0\" y1=\"94.7\" x2=\"442.7\" y2=\"98.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"415.0\" y1=\"94.7\" x2=\"404.4\" y2=\"120.7\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OH4-13\" cx=\"415.0\" cy=\"94.7\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"415.0\" y=\"98.9\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0H4-13\" cx=\"442.7\" cy=\"98.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"442.7\" y=\"102.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1H4-13\" cx=\"404.4\" cy=\"120.7\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"404.4\" y=\"124.2\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003cline x1=\"525.0\" y1=\"94.7\" x2=\"535.6\" y2=\"120.7\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003cline x1=\"525.0\" y1=\"94.7\" x2=\"497.3\" y2=\"98.5\" stroke=\"#222222\" stroke-width=\"2.0999999999999996\" />\u003ccircle id=\"OH5-13\" cx=\"525.0\" cy=\"94.7\" r=\"14.0\" fill=\"#E4572E\" stroke=\"#222222\" stroke-width=\"2\"/>\u003ctext x=\"525.0\" y=\"98.9\" font-size=\"11.899999999999999\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-weight=\"bold\" >O\u003c/text>\u003ccircle id=\"H0H5-13\" cx=\"535.6\" cy=\"120.7\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"535.6\" y=\"124.2\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ccircle id=\"H1H5-13\" cx=\"497.3\" cy=\"98.5\" r=\"8.4\" fill=\"#FFFFFF\" stroke=\"#777\" stroke-width=\"2\"/>\u003ctext x=\"497.3\" y=\"102.0\" font-size=\"9.1\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >H\u003c/text>\u003ctext x=\"470.0\" y=\"345.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >chloride ion: hydrogen ends face it\u003c/text>\u003ctext x=\"320.0\" y=\"30.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#444\" font-weight=\"normal\" >Each ion is surrounded by a shell of water molecules (hydration shell)\u003c/text>\u003c/svg>"],["V-A1.1-14","A1.1","R-A1.1-04","diagram","Oil and water","","","Glass of oil on water with a zoomed circle: zig-zag oil molecules above, water molecules joined by dashed hydrogen bonds below; labels hydrophobic oil, hydrophilic water, not attracted","Oil and water.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 520\" width=\"900\" height=\"520\" role=\"img\" aria-labelledby=\"t-V-A1.1-14\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t-V-A1.1-14\">Oil and water\u003c/title>\u003crect x=\"0\" y=\"0\" width=\"900\" height=\"520\" fill=\"#FFFFFF\"/>\u003crect x=\"0\" y=\"0\" width=\"900\" height=\"520\" fill=\"#EAF4F8\"/>\u003cpath d=\"M110,90 L130,440 L330,440 L350,90\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M121,270 L130,440 L330,440 L339,270 Z\" fill=\"#CFE6F2\" stroke=\"none\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M114,160 L121,270 L339,270 L346,160 Z\" fill=\"#F4D27A\" stroke=\"none\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M110,90 L130,440 L330,440 L350,90\" fill=\"none\" stroke=\"#1B2D4F\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M121,270 L339,270\" fill=\"none\" stroke=\"#E8B04B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003ctext x=\"230\" y=\"220\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2D4F\" font-weight=\"bold\" >oil\u003c/text>\u003ctext x=\"230\" y=\"370\" font-size=\"20\" text-anchor=\"middle\" fill=\"#1B2D4F\" font-weight=\"bold\" >water\u003c/text>\u003ccircle cx=\"300\" cy=\"270\" r=\"30\" fill=\"none\" stroke=\"#F08A5D\" stroke-width=\"3\" />\u003cpath d=\"M326,255 L470,140\" fill=\"none\" stroke=\"#F08A5D\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 5\"/>\u003cpath d=\"M326,287 L470,420\" fill=\"none\" stroke=\"#F08A5D\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 5\"/>\u003cclipPath id=\"zc\">\u003ccircle cx=\"650\" cy=\"280\" r=\"200\"/>\u003c/clipPath>\u003ccircle cx=\"650\" cy=\"280\" r=\"200\" fill=\"#FFFFFF\" stroke=\"#F08A5D\" stroke-width=\"4\" />\u003cg clip-path=\"url(#zc)\">\u003crect x=\"440\" y=\"280\" width=\"420\" height=\"220\" fill=\"#E3F1F8\"/>\u003crect x=\"440\" y=\"60\" width=\"420\" height=\"220\" fill=\"#FBF0CF\"/>\u003cpath d=\"M490,150 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M555,120 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M620,160 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M690,130 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M530,215 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M610,225 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M690,210 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003cpath d=\"M760,180 l12,-10 l12,10 l12,-10 l12,10 l12,-10\" fill=\"none\" stroke=\"#9A6B4A\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003ccircle cx=\"485\" cy=\"320\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"515\" cy=\"320\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"500\" cy=\"330\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"555\" cy=\"300\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"585\" cy=\"300\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"570\" cy=\"310\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"625\" cy=\"320\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"655\" cy=\"320\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"640\" cy=\"330\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"695\" cy=\"300\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"725\" cy=\"300\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"710\" cy=\"310\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"765\" cy=\"320\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"795\" cy=\"320\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"780\" cy=\"330\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"515\" cy=\"390\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"545\" cy=\"390\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"530\" cy=\"400\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"595\" cy=\"385\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"625\" cy=\"385\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"610\" cy=\"395\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"675\" cy=\"390\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"705\" cy=\"390\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"690\" cy=\"400\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"755\" cy=\"385\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"785\" cy=\"385\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"770\" cy=\"395\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003ccircle cx=\"635\" cy=\"450\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"665\" cy=\"450\" r=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ccircle cx=\"650\" cy=\"460\" r=\"13\" fill=\"#F08A5D\" stroke=\"#1B2D4F\" stroke-width=\"2\" />\u003cpath d=\"M521,324 L549,316\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M591,316 L619,324\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M661,324 L689,316\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M731,316 L759,324\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M509,351 L521,379\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M582,335.5 L598,369.5\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M631,349.5 L619,375.5\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M704,337 L696,373\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M777,349.5 L773,375.5\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M622,414.5 L638,440.5\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M678,418 L662,442\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M554,398.5 L586,396.5\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M714,398.5 L746,396.5\" fill=\"none\" stroke=\"#4A6FB5\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"4 4\"/>\u003cpath d=\"M440,280 L860,280\" fill=\"none\" stroke=\"#E8B04B\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" />\u003c/g>\u003crect x=\"571.6\" y=\"87.85\" width=\"156.8\" height=\"23.8\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ctext x=\"650\" y=\"104\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2D4F\" font-weight=\"bold\" >hydrophobic oil\u003c/text>\u003crect x=\"562.08\" y=\"438.85\" width=\"175.84\" height=\"23.8\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ctext x=\"650\" y=\"455\" font-size=\"17\" text-anchor=\"middle\" fill=\"#1B2D4F\" font-weight=\"bold\" >hydrophilic water\u003c/text>\u003crect x=\"694.76\" y=\"246.8\" width=\"130.48\" height=\"22.4\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ctext x=\"760\" y=\"262\" font-size=\"16\" text-anchor=\"middle\" fill=\"#F08A5D\" font-weight=\"bold\" >not attracted\u003c/text>\u003crect x=\"482.04\" y=\"248.7\" width=\"115.92\" height=\"19.6\" rx=\"7\" fill=\"#FFFFFF\" stroke=\"#1B2D4F\" stroke-width=\"1.5\" />\u003ctext x=\"540\" y=\"262\" font-size=\"14\" text-anchor=\"middle\" fill=\"#4A6FB5\" font-weight=\"bold\" >H-bonds - - -\u003c/text>\u003ctext x=\"450\" y=\"505\" font-size=\"17\" text-anchor=\"middle\" fill=\"#2E4E7E\" font-weight=\"bold\" font-style=\"italic\">Water molecules bond to each other and leave the oil out.\u003c/text>\u003c/svg>"],["V-A1.1-15","A1.1","R-A1.1-04","graph","Warm water holds less oxygen","","","Line graph: the amount of oxygen that dissolves in water falls as temperature rises","Warm water holds less oxygen.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 430\" width=\"640\" height=\"430\" role=\"img\" aria-labelledby=\"t\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t\">Line graph: the amount of oxygen that dissolves in water falls as temperature rises\u003c/title>\u003crect width=\"640\" height=\"430\" fill=\"#ffffff\"/>\u003ctext x=\"14.0\" y=\"22.0\" font-size=\"15\" fill=\"#555555\">Approximate real values: fresh water at sea-level pressure\u003c/text>\u003cline x1=\"70.7\" y1=\"364.0\" x2=\"612.0\" y2=\"364.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"62.7\" y=\"370.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">0\u003c/text>\u003cline x1=\"70.7\" y1=\"285.0\" x2=\"612.0\" y2=\"285.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"62.7\" y=\"291.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">4\u003c/text>\u003cline x1=\"70.7\" y1=\"206.0\" x2=\"612.0\" y2=\"206.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"62.7\" y=\"212.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">8\u003c/text>\u003cline x1=\"70.7\" y1=\"127.0\" x2=\"612.0\" y2=\"127.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"62.7\" y=\"133.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">12\u003c/text>\u003cline x1=\"70.7\" y1=\"48.0\" x2=\"612.0\" y2=\"48.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"62.7\" y=\"54.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">16\u003c/text>\u003ctext x=\"18.0\" y=\"206.0\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\" transform=\"rotate(-90 18.0 206.0)\">Dissolved O₂ at saturation / mg dm⁻³\u003c/text>\u003cline x1=\"70.7\" y1=\"364.0\" x2=\"70.7\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"70.7\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">0\u003c/text>\u003cline x1=\"206.0\" y1=\"364.0\" x2=\"206.0\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"206.0\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">10\u003c/text>\u003cline x1=\"341.3\" y1=\"364.0\" x2=\"341.3\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"341.3\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">20\u003c/text>\u003cline x1=\"476.7\" y1=\"364.0\" x2=\"476.7\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"476.7\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">30\u003c/text>\u003cline x1=\"612.0\" y1=\"364.0\" x2=\"612.0\" y2=\"370.0\" stroke=\"#9a9a9a\"/>\u003ctext x=\"612.0\" y=\"389.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"middle\">40\u003c/text>\u003ctext x=\"341.4\" y=\"416.0\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\">Temperature / °C\u003c/text>\u003cpath d=\"M70.7,75.7 L206.0,140.8 L341.3,184.3 L476.7,213.9 L571.4,231.7 L612.0,237.6\" fill=\"none\" stroke=\"#257de0\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/>\u003ccircle cx=\"70.7\" cy=\"75.7\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"206.0\" cy=\"140.8\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"341.3\" cy=\"184.3\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"476.7\" cy=\"213.9\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"571.4\" cy=\"231.7\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003ccircle cx=\"612.0\" cy=\"237.6\" r=\"5\" fill=\"#257de0\" stroke=\"#ffffff\" stroke-width=\"2\"/>\u003cline x1=\"70.7\" y1=\"364.0\" x2=\"612.0\" y2=\"364.0\" stroke=\"#9a9a9a\" stroke-width=\"1.5\"/>\u003cline x1=\"70.7\" y1=\"364.0\" x2=\"70.7\" y2=\"48.0\" stroke=\"#9a9a9a\" stroke-width=\"1.5\"/>\u003ctext x=\"565.4\" y=\"217.7\" font-size=\"15\" fill=\"#191919\" text-anchor=\"end\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">body temperature 37 °C\u003c/text>\u003c/svg>"],["V-A1.1-16","A1.1","R-A1.1-04","diagram","What blood carries","","","A blood vessel showing substances dissolved in plasma, oxygen in red blood cells, and fat carried in lipoproteins","What blood carries.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 470\" width=\"640\" height=\"470\" role=\"img\" aria-labelledby=\"t\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t\">Inside a blood vessel: plasma carries dissolved glucose, amino acids, sodium and chloride ions and urea; red blood cells carry most oxygen bound to haemoglobin; lipoproteins carry fats and cholesterol\u003c/title>\u003crect width=\"640\" height=\"470\" fill=\"#ffffff\"/>\u003cpath d=\"M10,90 H630 V350 H10 Z\" fill=\"#fff3c4\"/>\u003cpath d=\"M10,70 H630 V90 H10 Z M10,350 H630 V370 H10 Z\" fill=\"#e7a0a0\"/>\u003ctext x=\"14.0\" y=\"30.0\" font-size=\"15\" fill=\"#555555\">Blood plasma (mostly water) carries substances in two ways\u003c/text>\u003ctext x=\"14.0\" y=\"58.0\" font-size=\"14\" fill=\"#555555\">blood vessel wall\u003c/text>\u003cpolygon points=\"63.0,140.0 59.0,146.9 51.0,146.9 47.0,140.0 51.0,133.1 59.0,133.1\" fill=\"#00b894\"/>\u003cpolygon points=\"85.0,156.0 81.0,162.9 73.0,162.9 69.0,156.0 73.0,149.1 81.0,149.1\" fill=\"#00b894\"/>\u003cpolygon points=\"107.0,140.0 103.0,146.9 95.0,146.9 91.0,140.0 95.0,133.1 103.0,133.1\" fill=\"#00b894\"/>\u003ctext x=\"80.0\" y=\"182.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">glucose\u003c/text>\u003ccircle cx=\"180.0\" cy=\"135.0\" r=\"6\" fill=\"#6a4ce2\"/>\u003ccircle cx=\"190.0\" cy=\"135.0\" r=\"6\" fill=\"#6a4ce2\"/>\u003ccircle cx=\"202.0\" cy=\"151.0\" r=\"6\" fill=\"#6a4ce2\"/>\u003ccircle cx=\"212.0\" cy=\"151.0\" r=\"6\" fill=\"#6a4ce2\"/>\u003ccircle cx=\"224.0\" cy=\"135.0\" r=\"6\" fill=\"#6a4ce2\"/>\u003ccircle cx=\"234.0\" cy=\"135.0\" r=\"6\" fill=\"#6a4ce2\"/>\u003ctext x=\"210.0\" y=\"177.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">amino acids\u003c/text>\u003ccircle cx=\"305.0\" cy=\"140.0\" r=\"7\" fill=\"#257de0\"/>\u003ccircle cx=\"327.0\" cy=\"156.0\" r=\"7\" fill=\"#257de0\"/>\u003ccircle cx=\"349.0\" cy=\"140.0\" r=\"7\" fill=\"#257de0\"/>\u003ctext x=\"330.0\" y=\"182.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">Na⁺\u003c/text>\u003ccircle cx=\"365.0\" cy=\"140.0\" r=\"7\" fill=\"#f2a600\"/>\u003ccircle cx=\"387.0\" cy=\"156.0\" r=\"7\" fill=\"#f2a600\"/>\u003ccircle cx=\"409.0\" cy=\"140.0\" r=\"7\" fill=\"#f2a600\"/>\u003ctext x=\"390.0\" y=\"182.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">Cl⁻\u003c/text>\u003ccircle cx=\"470.0\" cy=\"140.0\" r=\"6\" fill=\"#555555\"/>\u003ccircle cx=\"480.0\" cy=\"140.0\" r=\"6\" fill=\"#555555\"/>\u003ccircle cx=\"492.0\" cy=\"156.0\" r=\"6\" fill=\"#555555\"/>\u003ccircle cx=\"502.0\" cy=\"156.0\" r=\"6\" fill=\"#555555\"/>\u003ccircle cx=\"514.0\" cy=\"140.0\" r=\"6\" fill=\"#555555\"/>\u003ccircle cx=\"524.0\" cy=\"140.0\" r=\"6\" fill=\"#555555\"/>\u003ctext x=\"500.0\" y=\"182.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">urea\u003c/text>\u003ctext x=\"320.0\" y=\"200.0\" font-size=\"15\" fill=\"#555555\" text-anchor=\"middle\">dissolved in plasma (polar or charged)\u003c/text>\u003cellipse cx=\"150\" cy=\"285\" rx=\"62\" ry=\"34\" fill=\"#e04848\"/>\u003cellipse cx=\"150\" cy=\"285\" rx=\"30\" ry=\"14\" fill=\"#c23636\"/>\u003ctext x=\"150.0\" y=\"386.0\" font-size=\"14\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">red blood cell: most oxygen,\u003c/text>\u003ctext x=\"150.0\" y=\"404.0\" font-size=\"14\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">bound to haemoglobin\u003c/text>\u003cline x1=\"496.0\" y1=\"280.0\" x2=\"480.0\" y2=\"280.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"496.0\" cy=\"280.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"494.8\" y1=\"290.2\" x2=\"479.2\" y2=\"286.7\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"494.8\" cy=\"290.2\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"491.4\" y1=\"300.0\" x2=\"477.0\" y2=\"293.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"491.4\" cy=\"300.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"486.0\" y1=\"308.7\" x2=\"473.5\" y2=\"298.7\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"486.0\" cy=\"308.7\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"478.7\" y1=\"316.0\" x2=\"468.7\" y2=\"303.5\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"478.7\" cy=\"316.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"470.0\" y1=\"321.4\" x2=\"463.0\" y2=\"307.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"470.0\" cy=\"321.4\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"460.2\" y1=\"324.8\" x2=\"456.7\" y2=\"309.2\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"460.2\" cy=\"324.8\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"450.0\" y1=\"326.0\" x2=\"450.0\" y2=\"310.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"450.0\" cy=\"326.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"439.8\" y1=\"324.8\" x2=\"443.3\" y2=\"309.2\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"439.8\" cy=\"324.8\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"430.0\" y1=\"321.4\" x2=\"437.0\" y2=\"307.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"430.0\" cy=\"321.4\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"421.3\" y1=\"316.0\" x2=\"431.3\" y2=\"303.5\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"421.3\" cy=\"316.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"414.0\" y1=\"308.7\" x2=\"426.5\" y2=\"298.7\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"414.0\" cy=\"308.7\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"408.6\" y1=\"300.0\" x2=\"423.0\" y2=\"293.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"408.6\" cy=\"300.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"405.2\" y1=\"290.2\" x2=\"420.8\" y2=\"286.7\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"405.2\" cy=\"290.2\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"404.0\" y1=\"280.0\" x2=\"420.0\" y2=\"280.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"404.0\" cy=\"280.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"405.2\" y1=\"269.8\" x2=\"420.8\" y2=\"273.3\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"405.2\" cy=\"269.8\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"408.6\" y1=\"260.0\" x2=\"423.0\" y2=\"267.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"408.6\" cy=\"260.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"414.0\" y1=\"251.3\" x2=\"426.5\" y2=\"261.3\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"414.0\" cy=\"251.3\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"421.3\" y1=\"244.0\" x2=\"431.3\" y2=\"256.5\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"421.3\" cy=\"244.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"430.0\" y1=\"238.6\" x2=\"437.0\" y2=\"253.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"430.0\" cy=\"238.6\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"439.8\" y1=\"235.2\" x2=\"443.3\" y2=\"250.8\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"439.8\" cy=\"235.2\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"450.0\" y1=\"234.0\" x2=\"450.0\" y2=\"250.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"450.0\" cy=\"234.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"460.2\" y1=\"235.2\" x2=\"456.7\" y2=\"250.8\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"460.2\" cy=\"235.2\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"470.0\" y1=\"238.6\" x2=\"463.0\" y2=\"253.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"470.0\" cy=\"238.6\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"478.7\" y1=\"244.0\" x2=\"468.7\" y2=\"256.5\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"478.7\" cy=\"244.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"486.0\" y1=\"251.3\" x2=\"473.5\" y2=\"261.3\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"486.0\" cy=\"251.3\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"491.4\" y1=\"260.0\" x2=\"477.0\" y2=\"267.0\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"491.4\" cy=\"260.0\" r=\"5\" fill=\"#257de0\"/>\u003cline x1=\"494.8\" y1=\"269.8\" x2=\"479.2\" y2=\"273.3\" stroke=\"#d28e05\" stroke-width=\"2\"/>\u003ccircle cx=\"494.8\" cy=\"269.8\" r=\"5\" fill=\"#257de0\"/>\u003ccircle cx=\"450\" cy=\"280\" r=\"28\" fill=\"#f9e3a3\"/>\u003ctext x=\"450.0\" y=\"285.0\" font-size=\"13\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">fats\u003c/text>\u003ctext x=\"450.0\" y=\"386.0\" font-size=\"14\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">lipoprotein: fats and\u003c/text>\u003ctext x=\"450.0\" y=\"404.0\" font-size=\"14\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">cholesterol packaged\u003c/text>\u003cline x1=\"500.0\" y1=\"260.0\" x2=\"560.0\" y2=\"240.0\" stroke=\"#191919\" stroke-width=\"1.5\"/>\u003ctext x=\"564.0\" y=\"236.0\" font-size=\"13\" fill=\"#191919\">phospholipid\u003c/text>\u003ctext x=\"564.0\" y=\"252.0\" font-size=\"13\" fill=\"#191919\">outer layer\u003c/text>\u003ctext x=\"14.0\" y=\"440.0\" font-size=\"13\" fill=\"#555555\">A little O₂ also dissolves in plasma. The hydrophobic core of membranes is a barrier to the dissolved\u003c/text>\u003ctext x=\"14.0\" y=\"458.0\" font-size=\"13\" fill=\"#555555\">polar substances, so they need transport proteins to enter cells.\u003c/text>\u003c/svg>"],["V-A1.1-17","A1.1","R-A1.1-05","diagram","Water vs air","","","A table comparing four physical properties of water and air with values","Water vs air.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 790 360\" width=\"790\" height=\"360\" role=\"img\" aria-labelledby=\"title-17\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-17\">Comparison card: buoyancy, viscosity, thermal conductivity and specific heat capacity of water and air\u003c/title>\u003crect id=\"bg-17\" x=\"0\" y=\"0\" width=\"790\" height=\"360\" fill=\"#FFFFFF\"/>\u003crect x=\"230\" y=\"20\" width=\"200\" height=\"46\" rx=\"8\" fill=\"#6EC6F0\"/>\u003ctext x=\"330.0\" y=\"50.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#0D3B5C\" font-weight=\"bold\" >Water\u003c/text>\u003crect x=\"440\" y=\"20\" width=\"200\" height=\"46\" rx=\"8\" fill=\"#DDDDDD\"/>\u003ctext x=\"540.0\" y=\"50.0\" font-size=\"20\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >Air\u003c/text>\u003crect x=\"650\" y=\"20\" width=\"120\" height=\"46\" rx=\"8\" fill=\"#FFF4E0\"/>\u003ctext x=\"710.0\" y=\"50.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >Water ÷ air\u003c/text>\u003crect id=\"row0-17\" x=\"20\" y=\"78\" width=\"750\" height=\"54\" rx=\"6\" fill=\"#F4F8FB\" stroke=\"#DDD\"/>\u003ctext x=\"30.0\" y=\"111.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"bold\" >Buoyancy (density)\u003c/text>\u003ctext x=\"330.0\" y=\"111.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >1 000 kg m⁻³\u003c/text>\u003ctext x=\"540.0\" y=\"111.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >1.2 kg m⁻³\u003c/text>\u003ctext x=\"710.0\" y=\"111.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#B23A00\" font-weight=\"bold\" >about 800×\u003c/text>\u003crect id=\"row1-17\" x=\"20\" y=\"140\" width=\"750\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#DDD\"/>\u003ctext x=\"30.0\" y=\"173.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"bold\" >Viscosity\u003c/text>\u003ctext x=\"330.0\" y=\"173.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >1.0 mPa s\u003c/text>\u003ctext x=\"540.0\" y=\"173.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >0.018 mPa s\u003c/text>\u003ctext x=\"710.0\" y=\"173.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#B23A00\" font-weight=\"bold\" >about 50×\u003c/text>\u003crect id=\"row2-17\" x=\"20\" y=\"202\" width=\"750\" height=\"54\" rx=\"6\" fill=\"#F4F8FB\" stroke=\"#DDD\"/>\u003ctext x=\"30.0\" y=\"235.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"bold\" >Thermal conductivity\u003c/text>\u003ctext x=\"330.0\" y=\"235.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >0.60 W m⁻¹ K⁻¹\u003c/text>\u003ctext x=\"540.0\" y=\"235.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >0.026 W m⁻¹ K⁻¹\u003c/text>\u003ctext x=\"710.0\" y=\"235.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#B23A00\" font-weight=\"bold\" >about 23×\u003c/text>\u003crect id=\"row3-17\" x=\"20\" y=\"264\" width=\"750\" height=\"54\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"#DDD\"/>\u003ctext x=\"30.0\" y=\"297.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"bold\" >Specific heat capacity\u003c/text>\u003ctext x=\"330.0\" y=\"297.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >4.18 J g⁻¹ K⁻¹\u003c/text>\u003ctext x=\"540.0\" y=\"297.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >1.0 J g⁻¹ K⁻¹\u003c/text>\u003ctext x=\"710.0\" y=\"297.0\" font-size=\"16\" text-anchor=\"middle\" fill=\"#B23A00\" font-weight=\"bold\" >about 4×\u003c/text>\u003ctext x=\"395.0\" y=\"345.0\" font-size=\"13\" text-anchor=\"middle\" fill=\"#666\" font-weight=\"normal\" >Values at about 20 °C; specific heat compared per gram\u003c/text>\u003c/svg>"],["V-A1.1-18","A1.1","R-A1.1-05","photo","Black-throated loon","","","A black-throated loon swimming on a lake","Black-throated loon.","licensed_photo","","SL","","TRUE","1",""],["V-A1.1-19","A1.1","R-A1.1-05","photo","Ringed seal","","","A ringed seal looking out of a hole in sea ice","Ringed seal.","licensed_photo","","SL","","TRUE","1",""],["V-A1.1-20","A1.1","R-A1.1-05","interactive","Swap habitats","","","Interactive: switch a loon and a seal between water and air to see buoyancy, drag and heat loss change","Swap habitats.","svg_code","","SL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 470\" width=\"640\" height=\"470\" role=\"img\" aria-labelledby=\"t\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t\">Comparison of living in water and in air: buoyancy, drag, heat loss and temperature stability, with a loon and a seal\u003c/title>\u003crect width=\"640\" height=\"470\" fill=\"#ffffff\"/>\u003ctext x=\"14.0\" y=\"24.0\" font-size=\"15\" fill=\"#555555\">Water and air are very different places to live\u003c/text>\u003crect x=\"10\" y=\"40\" width=\"305\" height=\"420\" rx=\"10\" fill=\"#cfe3f7\"/>\u003ctext x=\"162.0\" y=\"70.0\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">In water\u003c/text>\u003crect x=\"325\" y=\"40\" width=\"305\" height=\"420\" rx=\"10\" fill=\"#fbf6e9\"/>\u003ctext x=\"477.0\" y=\"70.0\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\" font-weight=\"bold\">In air\u003c/text>\u003cpath d=\"M60,120 q30,-24 80,-6 q22,-20 36,-4 q-10,6 -20,4 q-8,22 -60,22 q-30,0 -36,-16 Z\" fill=\"#333\"/>\u003cline x1=\"20\" y1=\"126\" x2=\"300\" y2=\"126\" stroke=\"#7aa9c4\" stroke-width=\"2\"/>\u003cpath d=\"M110.0,150.0L110.0,118.0\" stroke=\"#257de0\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>\u003cpath d=\"M116.1,124.6L110.0,112.0L103.9,124.6Z\" fill=\"#257de0\"/>\u003ctext x=\"118.0\" y=\"160.0\" font-size=\"13\" fill=\"#1757ac\">buoyancy\u003c/text>\u003cpath d=\"M200,148 q40,-18 90,-6 l10,-10 l2,14 l-2,14 l-10,-8 q-50,14 -90,-4 Z\" fill=\"#8a8a8a\"/>\u003ctext x=\"240.0\" y=\"180.0\" font-size=\"13\" fill=\"#555555\" text-anchor=\"middle\">seal\u003c/text>\u003ctext x=\"110.0\" y=\"104.0\" font-size=\"13\" fill=\"#555555\" text-anchor=\"middle\">loon\u003c/text>\u003cpath d=\"M380,120 q30,-24 80,-6 q22,-20 36,-4 q-10,6 -20,4 q-8,22 -60,22 q-30,0 -36,-16 Z\" fill=\"#333\"/>\u003cpath d=\"M420,112 l30,-40 l14,36 Z\" fill=\"#555\"/>\u003cpath d=\"M440.0,160.0L440.0,134.0\" stroke=\"#f47230\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\u003cpath d=\"M445.2,138.8L440.0,128.0L434.8,138.8Z\" fill=\"#f47230\"/>\u003ctext x=\"450.0\" y=\"170.0\" font-size=\"13\" fill=\"#555555\">lift from wings\u003c/text>\u003cpath d=\"M520,150 q40,-18 90,-6 l10,-10 l2,14 l-2,14 l-10,-8 q-50,14 -90,-4 Z\" fill=\"#8a8a8a\"/>\u003cline x1=\"510\" y1=\"162\" x2=\"630\" y2=\"162\" stroke=\"#b08a50\" stroke-width=\"3\"/>\u003ctext x=\"570.0\" y=\"182.0\" font-size=\"13\" fill=\"#555555\" text-anchor=\"middle\">seal on land\u003c/text>\u003ctext x=\"20.0\" y=\"210.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Buoyancy\u003c/text>\u003ctext x=\"20.0\" y=\"230.0\" font-size=\"14\" fill=\"#191919\">big: water holds the body up\u003c/text>\u003ctext x=\"335.0\" y=\"210.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Buoyancy\u003c/text>\u003ctext x=\"335.0\" y=\"230.0\" font-size=\"14\" fill=\"#191919\">\u003ctspan x=\"335.0\" dy=\"0\">tiny: legs or wings must support the\u003c/tspan>\u003ctspan x=\"335.0\" dy=\"16.1\">body\u003c/tspan>\u003c/text>\u003ctext x=\"20.0\" y=\"272.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Drag\u003c/text>\u003ctext x=\"20.0\" y=\"292.0\" font-size=\"14\" fill=\"#191919\">high: streamlined shapes matter\u003c/text>\u003ctext x=\"335.0\" y=\"272.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Drag\u003c/text>\u003ctext x=\"335.0\" y=\"292.0\" font-size=\"14\" fill=\"#191919\">low: air is easy to move through\u003c/text>\u003ctext x=\"20.0\" y=\"334.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Heat loss\u003c/text>\u003ctext x=\"20.0\" y=\"354.0\" font-size=\"14\" fill=\"#191919\">\u003ctspan x=\"20.0\" dy=\"0\">fast: water conducts heat ~25× better;\u003c/tspan>\u003ctspan x=\"20.0\" dy=\"16.1\">blubber and feathers insulate\u003c/tspan>\u003c/text>\u003ctext x=\"335.0\" y=\"334.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Heat loss\u003c/text>\u003ctext x=\"335.0\" y=\"354.0\" font-size=\"14\" fill=\"#191919\">slower: air is a poor conductor\u003c/text>\u003ctext x=\"20.0\" y=\"396.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Temperature\u003c/text>\u003ctext x=\"20.0\" y=\"416.0\" font-size=\"14\" fill=\"#191919\">steady: water has a high specific heat\u003c/text>\u003ctext x=\"335.0\" y=\"396.0\" font-size=\"15\" fill=\"#191919\" font-weight=\"bold\">Temperature\u003c/text>\u003ctext x=\"335.0\" y=\"416.0\" font-size=\"14\" fill=\"#191919\">swings more between day and night\u003c/text>\u003c/svg>"],["V-A1.1-21","A1.1","R-A1.1-06","animation","Water from the sky","","","Asteroids hit the hot young Earth and deliver water that later forms oceans","Water from the sky.","svg_code","","AHL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 500\" width=\"800\" height=\"500\" role=\"img\" aria-labelledby=\"t-V-A1.1-21\" font-family=\"Arial, Helvetica, sans-serif\" data-dur=\"11.5\" data-steps=\"[{&quot;t&quot;: 0, &quot;cap&quot;: &quot;About 4.5 billion years ago the young Earth was very hot: any water on it boiled away.&quot;, &quot;still&quot;: 0.8}, {&quot;t&quot;: 1.0, &quot;cap&quot;: &quot;Asteroids and comets crashed into it, bringing water locked in their rock and ice.&quot;, &quot;still&quot;: 3.7}, {&quot;t&quot;: 6.0, &quot;cap&quot;: &quot;Over millions of years the Earth cooled; the steam condensed and fell as rain.&quot;, &quot;still&quot;: 7.4}, {&quot;t&quot;: 8.8, &quot;cap&quot;: &quot;By about 3.8 billion years ago there were oceans.&quot;, &quot;still&quot;: 10.4}]\">\u003ctitle id=\"t-V-A1.1-21\">Water from the sky: asteroids deliver water to the hot young Earth, which later cools and forms oceans\u003c/title>\u003crect x=\"0\" y=\"0\" width=\"800\" height=\"500\" fill=\"#FFFFFF\"/>\u003ccircle cx=\"400\" cy=\"220\" r=\"166\" fill=\"#F39C4A\" opacity=\"0.35\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4783;0.6087;1\" values=\"0.45;0.45;0;0\"/>\u003c/circle>\u003ccircle cx=\"400\" cy=\"220\" r=\"140\" stroke=\"#5A3A2A\" stroke-width=\"2\">\u003canimate attributeName=\"fill\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4783;0.6087;0.7478;1\" values=\"#E8602C;#D2602C;#8C5A44;#3C7FC8;#2F7FD1\"/>\u003c/circle>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5043;0.6087;1\" values=\"1;1;0;0\"/>\u003cpath d=\"M320,160 L350,190 L340,230\" fill=\"none\" stroke=\"#FFD166\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cpath d=\"M430,120 L450,160 L490,170\" fill=\"none\" stroke=\"#FFD166\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cpath d=\"M360,280 L400,300 L420,340\" fill=\"none\" stroke=\"#FFD166\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cpath d=\"M470,230 L500,260\" fill=\"none\" stroke=\"#FFD166\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cpath d=\"M300,250 L330,260\" fill=\"none\" stroke=\"#FFD166\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0565;0.1043;1\" values=\"280,-244;280,-244;0,0;0,0\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0557;0.0609;0.1043;0.1087;1\" values=\"0;0;1;1;0;0\"/>\u003cline x1=\"0\" y1=\"0\" x2=\"50.4\" y2=\"-43.92\" stroke=\"#BBBBBB\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\"0.7\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#6E6E6E\" stroke=\"#3F3F3F\" stroke-width=\"2\"/>\u003c/g>\u003c/g>\u003ccircle cx=\"480.3\" cy=\"105.3\" r=\"22\" fill=\"#FFF3B0\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1113;0.1478;1\" values=\"0;0;1;0;0\"/>\u003c/circle>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;-26.38,-37.68;-26.38,-37.68\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;-9.56,-44.99;-9.56,-44.99\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;8.78,-45.15;8.78,-45.15\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;25.72,-38.14;25.72,-38.14\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;38.58,-25.05;38.58,-25.05\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;45.3,-7.99;45.3,-7.99\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(480.3,105.3)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1826;1\" values=\"0,0;0,0;44.82,10.35;44.82,10.35\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1130;0.2435;0.2957;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003ccircle cx=\"472.3\" cy=\"116.8\" r=\"9\" fill=\"#5A2E1A\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1043;0.1217;0.6435;0.7130;1\" values=\"0;0;0.8;0.8;0;0\"/>\u003c/circle>\u003cg transform=\"translate(526.9,160.8)\">\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1348;0.1826;1\" values=\"314,-244;314,-244;0,0;0,0\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1339;0.1391;0.1826;0.1870;1\" values=\"0;0;1;1;0;0\"/>\u003cline x1=\"0\" y1=\"0\" x2=\"56.52\" y2=\"-43.92\" stroke=\"#BBBBBB\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\"0.7\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#6E6E6E\" stroke=\"#3F3F3F\" stroke-width=\"2\"/>\u003c/g>\u003c/g>\u003ccircle cx=\"526.9\" cy=\"160.8\" r=\"22\" fill=\"#FFF3B0\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1896;0.2261;1\" values=\"0;0;1;0;0\"/>\u003c/circle>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;-4.01,-45.82;-4.01,-45.82\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;14.21,-43.75;14.21,-43.75\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;30.18,-34.72;30.18,-34.72\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;41.34,-20.17;41.34,-20.17\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;45.94,-2.41;45.94,-2.41\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;43.23,15.73;43.23,15.73\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(526.9,160.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2609;1\" values=\"0,0;0,0;33.64,31.37;33.64,31.37\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.1913;0.3217;0.3739;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003ccircle cx=\"514.2\" cy=\"166.8\" r=\"9\" fill=\"#5A2E1A\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1826;0.2000;0.6435;0.7130;1\" values=\"0;0;0.8;0.8;0;0\"/>\u003c/circle>\u003cg transform=\"translate(387.8,80.5)\">\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2130;0.2609;1\" values=\"310,-252;310,-252;0,0;0,0\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2122;0.2174;0.2609;0.2652;1\" values=\"0;0;1;1;0;0\"/>\u003cline x1=\"0\" y1=\"0\" x2=\"55.8\" y2=\"-45.36\" stroke=\"#BBBBBB\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\"0.7\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#6E6E6E\" stroke=\"#3F3F3F\" stroke-width=\"2\"/>\u003c/g>\u003c/g>\u003ccircle cx=\"387.8\" cy=\"80.5\" r=\"22\" fill=\"#FFF3B0\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2678;0.3043;1\" values=\"0;0;1;0;0\"/>\u003c/circle>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;-44.43,-11.91;-44.43,-11.91\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;-36.25,-28.32;-36.25,-28.32\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;-22.3,-40.23;-22.3,-40.23\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;-4.81,-45.75;-4.81,-45.75\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;13.45,-43.99;13.45,-43.99\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;29.57,-35.24;29.57,-35.24\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(387.8,80.5)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.3391;1\" values=\"0,0;0,0;40.99,-20.88;40.99,-20.88\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2696;0.4000;0.4522;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003ccircle cx=\"389.0\" cy=\"94.5\" r=\"9\" fill=\"#5A2E1A\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2783;0.6435;0.7130;1\" values=\"0;0;0.8;0.8;0;0\"/>\u003c/circle>\u003cg transform=\"translate(539.5,232.2)\">\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2913;0.3391;1\" values=\"300,-217;300,-217;0,0;0,0\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2904;0.2957;0.3391;0.3435;1\" values=\"0;0;1;1;0;0\"/>\u003cline x1=\"0\" y1=\"0\" x2=\"54\" y2=\"-39.06\" stroke=\"#BBBBBB\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\"0.7\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#6E6E6E\" stroke=\"#3F3F3F\" stroke-width=\"2\"/>\u003c/g>\u003c/g>\u003ccircle cx=\"539.5\" cy=\"232.2\" r=\"22\" fill=\"#FFF3B0\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3461;0.3826;1\" values=\"0;0;1;0;0\"/>\u003c/circle>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;19.44,-41.69;19.44,-41.69\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;34.18,-30.78;34.18,-30.78\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;43.49,-14.98;43.49,-14.98\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;45.89,3.21;45.89,3.21\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;40.99,20.88;40.99,20.88\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;29.57,35.24;29.57,35.24\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(539.5,232.2)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.4174;1\" values=\"0,0;0,0;13.45,43.99;13.45,43.99\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3478;0.4783;0.5304;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003ccircle cx=\"525.5\" cy=\"231.0\" r=\"9\" fill=\"#5A2E1A\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3391;0.3565;0.6435;0.7130;1\" values=\"0;0;0.8;0.8;0;0\"/>\u003c/circle>\u003cg transform=\"translate(310.0,112.8)\">\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3696;0.4174;1\" values=\"283,-220;283,-220;0,0;0,0\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.3687;0.3739;0.4174;0.4217;1\" values=\"0;0;1;1;0;0\"/>\u003cline x1=\"0\" y1=\"0\" x2=\"50.94\" y2=\"-39.6\" stroke=\"#BBBBBB\" stroke-width=\"5\" stroke-linecap=\"round\" opacity=\"0.7\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#6E6E6E\" stroke=\"#3F3F3F\" stroke-width=\"2\"/>\u003c/g>\u003c/g>\u003ccircle cx=\"310.0\" cy=\"112.8\" r=\"22\" fill=\"#FFF3B0\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4243;0.4609;1\" values=\"0;0;1;0;0\"/>\u003c/circle>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;-43.23,15.73;-43.23,15.73\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;-45.94,-2.41;-45.94,-2.41\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;-41.34,-20.17;-41.34,-20.17\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;-30.18,-34.72;-30.18,-34.72\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;-14.21,-43.75;-14.21,-43.75\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;4.01,-45.82;4.01,-45.82\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003cg transform=\"translate(310.0,112.8)\">\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4957;1\" values=\"0,0;0,0;21.6,-40.62;21.6,-40.62\"/>\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4261;0.5565;0.6087;1\" values=\"0;0;1;0.8;0;0\"/>\u003ccircle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#7EC8F5\" stroke=\"#2C7FB8\" stroke-width=\"1.5\"/>\u003c/g>\u003ccircle cx=\"319.0\" cy=\"123.5\" r=\"9\" fill=\"#5A2E1A\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.4174;0.4348;0.6435;0.7130;1\" values=\"0;0;0.8;0.8;0;0\"/>\u003c/circle>\u003ccircle cx=\"400\" cy=\"220\" r=\"154\" fill=\"none\" stroke=\"#DDEEFF\" stroke-width=\"16\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.1391;0.5217;0.7478;0.8174;1\" values=\"0;0;0.9;0.9;0.25;0.25\"/>\u003c/circle>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.2609;0.2957;0.6783;0.7130;1\" values=\"0;0;1;1;0;0\"/>\u003ctext x=\"576\" y=\"96\" font-size=\"18\" text-anchor=\"start\" fill=\"#2C7FB8\" font-weight=\"bold\" >steam\u003c/text>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.5565;0.5826;0.6087;0.6348;0.6609;0.6870;0.7478;1\" values=\"0;0;1;0.4;1;0.4;1;0;0\"/>\u003cline x1=\"330\" y1=\"110\" x2=\"326\" y2=\"126\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"380\" y1=\"95\" x2=\"376\" y2=\"111\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"440\" y1=\"105\" x2=\"436\" y2=\"121\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"300\" y1=\"180\" x2=\"296\" y2=\"196\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"480\" y1=\"150\" x2=\"476\" y2=\"166\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"350\" y1=\"240\" x2=\"346\" y2=\"256\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"430\" y1=\"220\" x2=\"426\" y2=\"236\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"500\" y1=\"250\" x2=\"496\" y2=\"266\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"320\" y1=\"300\" x2=\"316\" y2=\"316\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003cline x1=\"410\" y1=\"290\" x2=\"406\" y2=\"306\" stroke=\"#BFE3FF\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003ctext x=\"224\" y=\"120\" font-size=\"18\" text-anchor=\"end\" fill=\"#2C7FB8\" font-weight=\"bold\" >rain\u003c/text>\u003c/g>\u003cg >\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.7652;0.8174;1\" values=\"0;0;1;1\"/>\u003cpath d=\"M330,150 C350,120 400,125 410,160 C420,200 370,215 345,200 C320,190 315,170 330,150 Z\" fill=\"#8DB360\" stroke=\"#5E7F3A\" stroke-width=\"2\"/>\u003cpath d=\"M430,240 C455,225 500,235 505,270 C508,300 470,320 450,305 C430,290 415,255 430,240 Z\" fill=\"#8DB360\" stroke=\"#5E7F3A\" stroke-width=\"2\"/>\u003cpath d=\"M300,250 Q340,235 380,250\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\"0.9\"/>\u003cpath d=\"M420,130 Q460,115 500,132\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"6\" stroke-linecap=\"round\" opacity=\"0.9\"/>\u003ctext x=\"224\" y=\"300\" font-size=\"20\" text-anchor=\"end\" fill=\"#1F5FBF\" font-weight=\"bold\" >oceans\u003c/text>\u003c/g>\u003cline x1=\"150\" y1=\"430\" x2=\"650\" y2=\"430\" stroke=\"#555555\" stroke-width=\"4\" stroke-linecap=\"round\"/>\u003ctext x=\"150\" y=\"462\" font-size=\"18\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >4.5\u003c/text>\u003ctext x=\"650\" y=\"462\" font-size=\"18\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"bold\" >3.8\u003c/text>\u003ctext x=\"400\" y=\"462\" font-size=\"18\" text-anchor=\"middle\" fill=\"#555555\" font-weight=\"normal\" >billion years ago\u003c/text>\u003cline x1=\"150\" y1=\"420\" x2=\"150\" y2=\"440\" stroke=\"#555555\" stroke-width=\"3\"/>\u003cline x1=\"650\" y1=\"420\" x2=\"650\" y2=\"440\" stroke=\"#555555\" stroke-width=\"3\"/>\u003cg >\u003canimateTransform attributeName=\"transform\" type=\"translate\" additive=\"sum\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0348;0.8870;1\" values=\"0,0;0,0;500,0;500,0\"/>\u003ccircle cx=\"150\" cy=\"430\" r=\"11\" fill=\"#E8602C\" stroke=\"#222222\" stroke-width=\"2.5\"/>\u003c/g>\u003crect x=\"0\" y=\"0\" width=\"800\" height=\"500\" fill=\"#FFFFFF\" opacity=\"0\">\u003canimate attributeName=\"opacity\" dur=\"11.5s\" repeatCount=\"indefinite\" keyTimes=\"0;0.0304;0.9609;1\" values=\"1;0;0;1\"/>\u003c/rect>\u003c/svg>"],["V-A1.1-22","A1.1","R-A1.1-06","graph","Water fingerprints","","","Chart comparing the deuterium-to-hydrogen ratio of ocean water with asteroids and comets","Water fingerprints.","svg_code","","AHL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 430\" width=\"640\" height=\"430\" role=\"img\" aria-labelledby=\"t\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"t\">Chart comparing the deuterium-to-hydrogen ratio of ocean water with asteroids and comets\u003c/title>\u003crect width=\"640\" height=\"430\" fill=\"#ffffff\"/>\u003ctext x=\"14.0\" y=\"22.0\" font-size=\"15\" fill=\"#555555\">Approximate published values, rounded. Pale bar = range\u003c/text>\u003cline x1=\"61.4\" y1=\"369.0\" x2=\"612.0\" y2=\"369.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"375.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">0\u003c/text>\u003cline x1=\"61.4\" y1=\"315.5\" x2=\"612.0\" y2=\"315.5\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"321.5\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">1\u003c/text>\u003cline x1=\"61.4\" y1=\"262.0\" x2=\"612.0\" y2=\"262.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"268.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">2\u003c/text>\u003cline x1=\"61.4\" y1=\"208.5\" x2=\"612.0\" y2=\"208.5\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"214.5\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">3\u003c/text>\u003cline x1=\"61.4\" y1=\"155.0\" x2=\"612.0\" y2=\"155.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"161.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">4\u003c/text>\u003cline x1=\"61.4\" y1=\"101.5\" x2=\"612.0\" y2=\"101.5\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"107.5\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">5\u003c/text>\u003cline x1=\"61.4\" y1=\"48.0\" x2=\"612.0\" y2=\"48.0\" stroke=\"#e6e6e6\" stroke-width=\"1\"/>\u003ctext x=\"53.4\" y=\"54.0\" font-size=\"17\" fill=\"#555555\" text-anchor=\"end\">6\u003c/text>\u003ctext x=\"18.0\" y=\"208.5\" font-size=\"18\" fill=\"#191919\" text-anchor=\"middle\" transform=\"rotate(-90 18.0 208.5)\">D/H ratio / × 10⁻⁴\u003c/text>\u003crect x=\"61.4\" y=\"282.3\" width=\"550.6\" height=\"6.4\" fill=\"#cce3fd\"/>\u003ctext x=\"116.4\" y=\"393.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">Earth’s\u003c/text>\u003ctext x=\"116.4\" y=\"412.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">oceans\u003c/text>\u003cpath d=\"M83.4,369.0V289.5Q83.4,285.5 87.4,285.5H145.5Q149.5,285.5 149.5,289.5V369.0Z\" fill=\"#257de0\"/>\u003ctext x=\"116.4\" y=\"278.5\" font-size=\"16\" fill=\"#191919\" text-anchor=\"middle\">1.56\u003c/text>\u003ctext x=\"226.5\" y=\"393.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">Carbon-rich\u003c/text>\u003ctext x=\"226.5\" y=\"412.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">asteroids\u003c/text>\u003crect x=\"193.5\" y=\"272.7\" width=\"66.1\" height=\"21.4\" rx=\"4\" fill=\"#257de0\" opacity=\"0.35\"/>\u003ctext x=\"226.5\" y=\"265.7\" font-size=\"16\" fill=\"#191919\" text-anchor=\"middle\">1.4–1.8\u003c/text>\u003ctext x=\"336.7\" y=\"393.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">Halley’s\u003c/text>\u003ctext x=\"336.7\" y=\"412.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">comet\u003c/text>\u003cpath d=\"M303.6,369.0V207.1Q303.6,203.1 307.6,203.1H365.7Q369.7,203.1 369.7,207.1V369.0Z\" fill=\"#257de0\"/>\u003ctext x=\"336.7\" y=\"196.1\" font-size=\"16\" fill=\"#191919\" text-anchor=\"middle\">3.1\u003c/text>\u003ctext x=\"446.8\" y=\"393.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">Comet\u003c/text>\u003ctext x=\"446.8\" y=\"412.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">Hartley 2\u003c/text>\u003cpath d=\"M413.8,369.0V287.4Q413.8,283.4 417.8,283.4H475.8Q479.8,283.4 479.8,287.4V369.0Z\" fill=\"#257de0\"/>\u003ctext x=\"446.8\" y=\"276.4\" font-size=\"16\" fill=\"#191919\" text-anchor=\"middle\">1.6\u003c/text>\u003ctext x=\"556.9\" y=\"393.0\" font-size=\"15\" fill=\"#191919\" text-anchor=\"middle\">Comet 67P\u003c/text>\u003cpath d=\"M523.9,369.0V89.4Q523.9,85.4 527.9,85.4H586.0Q590.0,85.4 590.0,89.4V369.0Z\" fill=\"#257de0\"/>\u003ctext x=\"556.9\" y=\"78.4\" font-size=\"16\" fill=\"#191919\" text-anchor=\"middle\">5.3\u003c/text>\u003cline x1=\"61.4\" y1=\"369.0\" x2=\"612.0\" y2=\"369.0\" stroke=\"#9a9a9a\" stroke-width=\"1.5\"/>\u003cline x1=\"61.4\" y1=\"285.5\" x2=\"612.0\" y2=\"285.5\" stroke=\"#257de0\" stroke-width=\"2\"/>\u003ctext x=\"69.3\" y=\"311.5\" font-size=\"15\" fill=\"#191919\" stroke=\"#ffffff\" stroke-width=\"4\" paint-order=\"stroke\" stroke-linejoin=\"round\">ocean value\u003c/text>\u003c/svg>"],["V-A1.1-23","A1.1","R-A1.1-06","diagram","The Goldilocks zone","","","A star with a too-hot, a just-right and a too-cold zone, Earth in the middle zone","The Goldilocks zone.","svg_code","","AHL","","TRUE","1","\u003csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 700 420\" width=\"700\" height=\"420\" role=\"img\" aria-labelledby=\"title-23\" font-family=\"Arial, Helvetica, sans-serif\">\u003ctitle id=\"title-23\">The Goldilocks zone: too hot near the star, just right in the middle, too cold far away\u003c/title>\u003crect id=\"bg-23\" x=\"0\" y=\"0\" width=\"700\" height=\"420\" fill=\"#FFFFFF\"/>\u003ccircle id=\"star-23\" cx=\"0\" cy=\"210\" r=\"70\" fill=\"#FFC93C\" stroke=\"#F29E1A\" stroke-width=\"4\"/>\u003cpath id=\"cold-23\" d=\"M0,0 h700 v420 h-700 z\" fill=\"#CFE3F7\"/>\u003cpath id=\"zone-23\" d=\"M0,-160 A370,370 0 0,1 0,580 L0,580 A0,0 0 0,0 0,-160 Z\" fill=\"#BFE8C6\"/>\u003ccircle id=\"hz-23\" cx=\"0\" cy=\"210\" r=\"380\" fill=\"#BFE8C6\"/>\u003ccircle id=\"hot-23\" cx=\"0\" cy=\"210\" r=\"250\" fill=\"#F8C9B8\"/>\u003ccircle id=\"star2-23\" cx=\"0\" cy=\"210\" r=\"70\" fill=\"#FFC93C\" stroke=\"#F29E1A\" stroke-width=\"4\"/>\u003ctext x=\"40.0\" y=\"215.0\" font-size=\"16\" text-anchor=\"start\" fill=\"#222222\" font-weight=\"bold\" >star\u003c/text>\u003ccircle cx=\"190\" cy=\"210\" r=\"14\" fill=\"#E2B86B\" stroke=\"#222222\" stroke-width=\"1.5\"/>\u003ctext x=\"190.0\" y=\"245.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >Venus\u003c/text>\u003ccircle cx=\"290\" cy=\"210\" r=\"14\" fill=\"#3A86FF\" stroke=\"#222222\" stroke-width=\"1.5\"/>\u003ctext x=\"290.0\" y=\"245.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >Earth\u003c/text>\u003ccircle cx=\"440\" cy=\"210\" r=\"10\" fill=\"#C1440E\" stroke=\"#222222\" stroke-width=\"1.5\"/>\u003ctext x=\"440.0\" y=\"245.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#222222\" font-weight=\"normal\" >Mars\u003c/text>\u003ctext x=\"150.0\" y=\"120.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9B2C10\" font-weight=\"bold\" >too hot:\u003c/text>\u003ctext x=\"150.0\" y=\"140.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#9B2C10\" font-weight=\"normal\" >water boils\u003c/text>\u003ctext x=\"330.0\" y=\"80.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1E6B33\" font-weight=\"bold\" >habitable (Goldilocks) zone:\u003c/text>\u003ctext x=\"330.0\" y=\"100.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1E6B33\" font-weight=\"normal\" >liquid water possible\u003c/text>\u003ctext x=\"560.0\" y=\"120.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1F5F8A\" font-weight=\"bold\" >too cold:\u003c/text>\u003ctext x=\"560.0\" y=\"140.0\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1F5F8A\" font-weight=\"normal\" >water freezes\u003c/text>\u003ctext x=\"350.0\" y=\"400.0\" font-size=\"14\" text-anchor=\"middle\" fill=\"#444\" font-weight=\"normal\" >Being in the zone means liquid water is possible, not certain\u003c/text>\u003c/svg>"],["V-A1.1-24","A1.1","R-A1.1-06","photo","Jets from Enceladus","","","Jets of water vapour and ice spraying from the moon Enceladus","Jets from Enceladus.","licensed_photo","","AHL","","TRUE","1",""]],"Cards":[["card_id","topic_id","reading_id","term","definition","sl_ahl","active","version"],["K-A1.1-polar-covalent-bond","A1.1","R-A1.1-01","Polar covalent bond","a covalent bond in which electrons are shared unequally, giving partial charges.","SL","TRUE","1"],["K-A1.1-partial-charge","A1.1","R-A1.1-01","Partial charge (δ+ / δ–)","a small charge, less than the charge of one electron, on an atom in a polar molecule.","SL","TRUE","1"],["K-A1.1-hydrogen-bond","A1.1","R-A1.1-01","Hydrogen bond","a weak attraction between a δ+ hydrogen atom of one molecule and a δ– atom (such as oxygen) of another.","SL","TRUE","1"],["K-A1.1-intermolecular-force","A1.1","R-A1.1-01","Intermolecular force","an attraction between separate molecules.","SL","TRUE","1"],["K-A1.1-aqueous-solution","A1.1","R-A1.1-01","Aqueous solution","a solution in which water is the solvent.","SL","TRUE","1"],["K-A1.1-cohesion","A1.1","R-A1.1-02","Cohesion","attraction between molecules of the same substance, in water due to hydrogen bonds.","SL","TRUE","1"],["K-A1.1-surface-tension","A1.1","R-A1.1-02","Surface tension","the tendency of a liquid surface to resist breaking, caused by cohesion pulling surface molecules inwards.","SL","TRUE","1"],["K-A1.1-transpiration","A1.1","R-A1.1-02","Transpiration","the loss of water vapour from the leaves and stems of plants.","SL","TRUE","1"],["K-A1.1-xylem","A1.1","R-A1.1-02","Xylem","plant tissue made of tubes that carry water and mineral ions up from the roots.","SL","TRUE","1"],["K-A1.1-tension","A1.1","R-A1.1-02","Tension","a pulling force; in xylem, a negative pressure that draws water upwards.","SL","TRUE","1"],["K-A1.1-adhesion","A1.1","R-A1.1-03","Adhesion","attraction between water molecules and the molecules of a different substance that is polar or charged.","SL","TRUE","1"],["K-A1.1-capillary-action","A1.1","R-A1.1-03","Capillary action","the movement of water through narrow spaces, including against gravity, caused by adhesion and cohesion.","SL","TRUE","1"],["K-A1.1-meniscus","A1.1","R-A1.1-03","Meniscus","the curved surface of water in a narrow tube.","SL","TRUE","1"],["K-A1.1-cellulose","A1.1","R-A1.1-03","Cellulose","the polar carbohydrate that forms plant cell walls.","SL","TRUE","1"],["K-A1.1-solvent","A1.1","R-A1.1-04","Solvent","a liquid in which other substances (solutes) dissolve.","SL","TRUE","1"],["K-A1.1-solute","A1.1","R-A1.1-04","Solute","a substance dissolved in a solvent.","SL","TRUE","1"],["K-A1.1-hydrophilic","A1.1","R-A1.1-04","Hydrophilic","attracted to water; polar or charged substances that dissolve in water.","SL","TRUE","1"],["K-A1.1-hydrophobic","A1.1","R-A1.1-04","Hydrophobic","not attracted to water; non-polar substances that do not dissolve in water.","SL","TRUE","1"],["K-A1.1-metabolism","A1.1","R-A1.1-04","Metabolism","all the chemical reactions that happen in a living organism.","SL","TRUE","1"],["K-A1.1-buoyancy","A1.1","R-A1.1-05","Buoyancy","the upward force on an object in a fluid, equal to the weight of the fluid displaced.","SL","TRUE","1"],["K-A1.1-viscosity","A1.1","R-A1.1-05","Viscosity","the resistance of a fluid to flow.","SL","TRUE","1"],["K-A1.1-thermal-conductivity","A1.1","R-A1.1-05","Thermal conductivity","the rate at which heat passes through a material.","SL","TRUE","1"],["K-A1.1-specific-heat-capacity","A1.1","R-A1.1-05","Specific heat capacity","the energy needed to raise the temperature of 1 g of a substance by 1 °C (1 K).","SL","TRUE","1"],["K-A1.1-blubber","A1.1","R-A1.1-05","Blubber","a thick layer of fat under the skin of marine mammals.","SL","TRUE","1"],["K-A1.1-extraplanetary","A1.1","R-A1.1-06","Extraplanetary","coming from outside the planet.","AHL","TRUE","1"],["K-A1.1-asteroid","A1.1","R-A1.1-06","Asteroid","a rocky body orbiting the Sun, mostly in the belt between Mars and Jupiter.","AHL","TRUE","1"],["K-A1.1-d-h-ratio","A1.1","R-A1.1-06","D/H ratio","the ratio of deuterium to ordinary hydrogen atoms in water, used to trace its source.","AHL","TRUE","1"],["K-A1.1-habitable-goldilocks-zone","A1.1","R-A1.1-06","Habitable (Goldilocks) zone","the range of distances from a star at which liquid water could exist on a planet's surface.","AHL","TRUE","1"],["K-A1.1-exoplanet","A1.1","R-A1.1-06","Exoplanet","a planet that orbits a star other than the Sun.","AHL","TRUE","1"]],"Feedback":[["feedback_id","q_id","trigger_type","trigger_value","feedback_text","hint_text","review_reading_id","review_visual_id","misconception_no","sl_ahl","active","version"],["F-A1.1-0001","Q-A1.1-001","option","Every living cell is made only of water molecules","Not quite. Cells contain many other molecules, such as proteins and DNA, dissolved or suspended in water.","What happens in the water inside cells?","R-A1.1-01","V-A1.1-01","","SL","TRUE","1"],["F-A1.1-0002","Q-A1.1-001","option","Most of the processes of life happen in aqueous solution","Correct. Life began in water, and most reactions of life still happen dissolved in water.","","R-A1.1-01","V-A1.1-01","","SL","TRUE","1"],["F-A1.1-0003","Q-A1.1-001","option","Water molecules are the main source of chemical energy for cells","Not quite. Cells get energy from food molecules such as glucose, not from water.","Where does respiration get its energy from?","R-A1.1-01","V-A1.1-01","","SL","TRUE","1"],["F-A1.1-0004","Q-A1.1-001","option","Water is the only substance that cells can absorb","Not quite. Cells absorb many substances, such as glucose and ions.","What does water do for those substances?","R-A1.1-01","V-A1.1-01","","SL","TRUE","1"],["F-A1.1-0005","Q-A1.1-003","option","Its high buoyancy","Not quite. Buoyancy acts on objects in the water. The strider stands on top of the surface.","What makes the surface act like a skin?","R-A1.1-02","V-A1.1-05","","SL","TRUE","1"],["F-A1.1-0006","Q-A1.1-003","option","Its high specific heat capacity","Not quite. Specific heat capacity is about temperature change, not support.","Think about the bonds between surface molecules.","R-A1.1-02","V-A1.1-05","","SL","TRUE","1"],["F-A1.1-0007","Q-A1.1-003","option","Its ability to dissolve polar substances","Not quite. Dissolving does not hold anything up.","What attraction holds water molecules together?","R-A1.1-02","V-A1.1-05","","SL","TRUE","1"],["F-A1.1-0008","Q-A1.1-003","option","The cohesion of its surface molecules","Correct. Cohesion gives surface tension, which supports small, light animals.","","R-A1.1-02","V-A1.1-05","","SL","TRUE","1"],["F-A1.1-0009","Q-A1.1-005","option","Water adheres to the glass and cohesion pulls more water up","Correct. Adhesion pulls water up the walls and cohesion pulls the rest behind it.","","R-A1.1-03","V-A1.1-09","","SL","TRUE","1"],["F-A1.1-0010","Q-A1.1-005","option","Water is repelled by glass and squeezed up the narrow tube","Not quite. Glass is polar, so water is attracted to it, not repelled.","Is glass polar or non-polar?","R-A1.1-03","V-A1.1-09","","SL","TRUE","1"],["F-A1.1-0011","Q-A1.1-005","option","The glass warms the water, so the water expands upwards","Not quite. The rise happens at any temperature; it is caused by attraction to the glass.","Which attraction acts between water and glass?","R-A1.1-03","V-A1.1-09","","SL","TRUE","1"],["F-A1.1-0012","Q-A1.1-005","option","Water dissolves the glass, so the tube becomes partly hollow","Not quite. Glass does not dissolve in water.","Water sticks to glass. What is that called?","R-A1.1-03","V-A1.1-09","","SL","TRUE","1"],["F-A1.1-0013","Q-A1.1-007","option","Water molecules are non-polar and fit between the ions","Not quite. Water is polar; that is why it attracts ions.","Which end of a water molecule faces Na⁺?","R-A1.1-04","V-A1.1-13","","SL","TRUE","1"],["F-A1.1-0014","Q-A1.1-007","option","Sodium and chloride ions are both repelled by water","Not quite. Both ions attract the oppositely charged end of water molecules.","Opposite charges attract.","R-A1.1-04","V-A1.1-13","","SL","TRUE","1"],["F-A1.1-0015","Q-A1.1-007","option","The ions attract the oppositely charged ends of water molecules","Correct. Na⁺ attracts δ– oxygen and Cl⁻ attracts δ+ hydrogen, so the ions are surrounded and separated.","","R-A1.1-04","V-A1.1-13","","SL","TRUE","1"],["F-A1.1-0016","Q-A1.1-007","option","Water forms covalent bonds with the sodium and chloride ions","Not quite. The attractions are between charges, not shared electrons.","Does dissolving make new covalent bonds?","R-A1.1-04","V-A1.1-13","","SL","TRUE","1"],["F-A1.1-0017","Q-A1.1-009","option","Its high viscosity compared with air","Not quite. Viscosity is about resistance to flow, not temperature.","Which property is about energy and temperature change?","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0018","Q-A1.1-009","option","Its low density","Not quite. Water is much denser than air, and density is not about temperature.","Think about how much energy is needed to warm water.","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0019","Q-A1.1-009","option","Its high thermal conductivity","Not quite. High conductivity makes heat pass quickly; it does not keep temperature steady.","Which property resists temperature change?","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0020","Q-A1.1-009","option","Its high specific heat capacity","Correct. Water needs a lot of energy to change temperature, so lakes warm and cool slowly.","","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0021","Q-A1.1-011","option","Ocean water has a similar D/H ratio to water in many asteroids","Correct. The D/H ratio is like a fingerprint, and ocean water matches carbon-rich asteroids.","","R-A1.1-06","V-A1.1-21","","AHL","TRUE","1"],["F-A1.1-0022","Q-A1.1-011","option","Asteroids hit the Earth more often today than in the past","Not quite. Impacts were much more common in the early solar system.","When was bombardment heaviest?","R-A1.1-06","V-A1.1-21","","AHL","TRUE","1"],["F-A1.1-0023","Q-A1.1-011","option","Earth was cold enough to keep its water when it first formed as a planet","Not quite. The young Earth was too hot to keep water.","Why do scientists think the water came later?","R-A1.1-06","V-A1.1-21","","AHL","TRUE","1"],["F-A1.1-0024","Q-A1.1-011","option","Most comets have the same D/H ratio as ocean water","Not quite. Most comets measured have a higher D/H ratio.","Compare comets and asteroids on the D/H graph.","R-A1.1-06","V-A1.1-21","","AHL","TRUE","1"],["F-A1.1-0025","Q-A1.1-013","option","On dry land, in hot volcanic rock","Not quite. The first chemistry of life needed liquid water.","In what medium do cell reactions happen?","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0026","Q-A1.1-013","option","In the upper atmosphere, inside water droplets","Not quite. Scientists think life began in bodies of water on Earth.","Think of the largest bodies of water.","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0027","Q-A1.1-013","option","In water, most likely in the oceans","Correct. The first cells are thought to have formed in the early oceans.","","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0028","Q-A1.1-013","option","Inside ice at the poles of the early Earth","Not quite. The young Earth was hot, and reactions need liquid water.","Liquid or solid water?","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0029","Q-A1.1-017","option","The hydrogen atoms give their electrons to the oxygen atom","Not quite. Electrons are shared, not given away. Giving them away would make ions.","Are the electrons shared or transferred?","R-A1.1-01","V-A1.1-02","","SL","TRUE","1"],["F-A1.1-0030","Q-A1.1-017","option","Oxygen attracts the shared electrons more strongly than hydrogen","Correct. Unequal sharing makes oxygen δ– and hydrogen δ+.","","R-A1.1-01","V-A1.1-02","","SL","TRUE","1"],["F-A1.1-0031","Q-A1.1-017","option","The water molecule has gained one extra electron from another","Not quite. Water has no overall charge.","What happens to the shared electrons inside the molecule?","R-A1.1-01","V-A1.1-02","","SL","TRUE","1"],["F-A1.1-0032","Q-A1.1-017","option","Hydrogen atoms are larger than oxygen atoms and hold more charge","Not quite. Oxygen is larger and attracts electrons more strongly.","Which atom pulls the electrons?","R-A1.1-01","V-A1.1-02","","SL","TRUE","1"],["F-A1.1-0033","Q-A1.1-018","option","P: covalent bond. Q: hydrogen bond","Correct. Inside a molecule: covalent; between molecules: hydrogen bond.","","R-A1.1-01","V-A1.1-03","","SL","TRUE","1"],["F-A1.1-0034","Q-A1.1-018","option","P: hydrogen bond. Q: covalent bond","Not quite. You swapped them. The bond inside one molecule is covalent.","Which bond is between different molecules?","R-A1.1-01","V-A1.1-03","","SL","TRUE","1"],["F-A1.1-0035","Q-A1.1-018","option","P: ionic bond. Q: hydrogen bond","Not quite. Atoms inside water share electrons; there are no ions.","Shared electrons make which type of bond?","R-A1.1-01","V-A1.1-03","","SL","TRUE","1"],["F-A1.1-0036","Q-A1.1-018","option","P: covalent bond. Q: ionic bond","Not quite. Water molecules attract each other by hydrogen bonds, not ionic bonds.","What attracts δ+ H to δ– O?","R-A1.1-01","V-A1.1-03","","SL","TRUE","1"],["F-A1.1-0037","Q-A1.1-019","option","Methane molecules are much larger than water molecules","Not quite. Size is not the reason; charges are.","What is needed for a hydrogen bond to form?","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0038","Q-A1.1-019","option","Methane has more hydrogen atoms than a water molecule has","Not quite. The number of hydrogens does not matter if they have no δ+ charge.","Are methane's bonds polar?","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0039","Q-A1.1-019","option","Methane contains covalent bonds, but water has ionic bonds","Not quite. Both methane and water have covalent bonds.","Which bonds are polar?","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0040","Q-A1.1-019","option","Methane has no partial charges to attract other molecules","Correct. Equal sharing gives no δ+ or δ–, so no hydrogen bonds form.","","R-A1.1-01","","","SL","TRUE","1"],["F-A1.1-0041","Q-A1.1-025","option","I only","Partly right. Surface tension is one consequence, but there is another.","How does water stay in one column in xylem?","R-A1.1-02","","","SL","TRUE","1"],["F-A1.1-0042","Q-A1.1-025","option","I and II only","Correct. Cohesion gives surface tension and keeps xylem columns unbroken. Oil separates because it is hydrophobic.","","R-A1.1-02","","","SL","TRUE","1"],["F-A1.1-0043","Q-A1.1-025","option","II and III only","Not quite. Oil separating is about hydrophobic substances, and insects on the surface rely on cohesion.","Which statements depend on water–water attraction?","R-A1.1-02","","","SL","TRUE","1"],["F-A1.1-0044","Q-A1.1-025","option","I, II and III","Not quite. Oil floating is not caused by cohesion between oil and water.","Is oil attracted to water?","R-A1.1-02","","","SL","TRUE","1"],["F-A1.1-0045","Q-A1.1-026","option","The water inside pushes outwards because it is under high pressure","Not quite. Xylem water is under tension (negative pressure), not high pressure.","Is water pushed or pulled up the xylem?","R-A1.1-02","V-A1.1-07","","SL","TRUE","1"],["F-A1.1-0046","Q-A1.1-026","option","Lignin is hydrophobic and stops water from leaving the vessel","Not quite. The main problem is collapse, not leaks.","What does tension do to the walls of a tube?","R-A1.1-02","V-A1.1-07","","SL","TRUE","1"],["F-A1.1-0047","Q-A1.1-026","option","Water under tension pulls the walls inwards, which could collapse them","Correct. Strong walls stop the vessel being sucked shut.","","R-A1.1-02","V-A1.1-07","","SL","TRUE","1"],["F-A1.1-0048","Q-A1.1-026","option","The lignin reacts with water to make the column cohesive","Not quite. Cohesion comes from hydrogen bonds between water molecules.","What makes water cohesive?","R-A1.1-02","V-A1.1-07","","SL","TRUE","1"],["F-A1.1-0049","Q-A1.1-031","option","Attraction between water and a different polar substance","Correct. Adhesion is water sticking to other polar or charged materials.","","R-A1.1-03","V-A1.1-12","","SL","TRUE","1"],["F-A1.1-0050","Q-A1.1-031","option","Attraction between molecules of the same substance","Not quite. That is cohesion.","Co- means the same; ad- means sticking to something else.","R-A1.1-03","V-A1.1-12","","SL","TRUE","1"],["F-A1.1-0051","Q-A1.1-031","option","Repulsion between water and non-polar substances","Not quite. Water is not repelled by non-polar substances; it simply is not attracted.","Adhesion is an attraction.","R-A1.1-03","V-A1.1-12","","SL","TRUE","1"],["F-A1.1-0052","Q-A1.1-031","option","Movement of water from a dilute to a concentrated solution","Not quite. That describes osmosis.","Which word means water sticking to a surface?","R-A1.1-03","V-A1.1-12","","SL","TRUE","1"],["F-A1.1-0053","Q-A1.1-036","option","Glucose","Not quite. Glucose is polar and dissolves easily.","Which substance is non-polar?","R-A1.1-04","V-A1.1-14","","SL","TRUE","1"],["F-A1.1-0054","Q-A1.1-036","option","Sodium chloride","Not quite. Salt is made of ions, which dissolve well in water.","Look for a hydrophobic substance.","R-A1.1-04","V-A1.1-14","","SL","TRUE","1"],["F-A1.1-0055","Q-A1.1-036","option","An amino acid","Not quite. Amino acids are charged and dissolve in water.","Which of these is a lipid?","R-A1.1-04","V-A1.1-14","","SL","TRUE","1"],["F-A1.1-0056","Q-A1.1-036","option","A triglyceride (fat)","Correct. Fats are non-polar, so water is not attracted to them.","","R-A1.1-04","V-A1.1-14","","SL","TRUE","1"],["F-A1.1-0057","Q-A1.1-037","option","I only","Partly right. Wax is useful because it is hydrophobic, but so is another molecule here.","Think about the middle of a membrane.","R-A1.1-04","V-A1.1-16","","SL","TRUE","1"],["F-A1.1-0058","Q-A1.1-037","option","II only","Partly right. The membrane core is useful, but so is another molecule here.","Think about leaves losing water.","R-A1.1-04","V-A1.1-16","","SL","TRUE","1"],["F-A1.1-0059","Q-A1.1-037","option","I and II only","Correct. Wax and membrane tails work because they are hydrophobic. Glucose must dissolve to be carried.","","R-A1.1-04","V-A1.1-16","","SL","TRUE","1"],["F-A1.1-0060","Q-A1.1-037","option","I, II and III","Not quite. Glucose is hydrophilic; it works because it dissolves in plasma.","Is glucose hydrophobic?","R-A1.1-04","V-A1.1-16","","SL","TRUE","1"],["F-A1.1-0061","Q-A1.1-042","option","The resistance of a fluid to the movement of an object through it","Not quite. That describes viscosity (drag).","Which force pushes upwards?","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0062","Q-A1.1-042","option","The upward force of a fluid on an object in it","Correct. Buoyancy equals the weight of fluid pushed aside.","","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0063","Q-A1.1-042","option","The rate at which heat passes from an object to a fluid","Not quite. That describes thermal conductivity.","Which property helps things float?","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0064","Q-A1.1-042","option","The energy needed to raise a fluid's temperature by 1 °C","Not quite. That is specific heat capacity.","Which property helps things float?","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0065","Q-A1.1-043","option","23 times","Correct. 0.60 ÷ 0.026 ≈ 23.","","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0066","Q-A1.1-043","option","3 times","Not quite. 3 compares water with fat, not with air.","Divide the water value by the air value.","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0067","Q-A1.1-043","option","0.04 times","You divided air by water. The question asks how many times faster water is.","Put the bigger value on top.","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0068","Q-A1.1-043","option","230 times","Check the decimal places: 0.60 ÷ 0.026 is about 23.","Use a calculator for 0.60 ÷ 0.026.","R-A1.1-05","V-A1.1-17","","SL","TRUE","1"],["F-A1.1-0069","Q-A1.1-049","option","I only","Partly right. Gravity is one factor, but there is another.","What state must water be in to be kept?","R-A1.1-06","","","AHL","TRUE","1"],["F-A1.1-0070","Q-A1.1-049","option","II only","Partly right. Temperature matters, but so does another factor.","What stops gas escaping into space?","R-A1.1-06","","","AHL","TRUE","1"],["F-A1.1-0071","Q-A1.1-049","option","I and II only","Correct. Gravity holds the atmosphere, and low temperatures let water condense.","","R-A1.1-06","","","AHL","TRUE","1"],["F-A1.1-0072","Q-A1.1-049","option","I, II and III","Not quite. Boiling would make water escape, not keep it.","Would boiling help or harm retention?","R-A1.1-06","","","AHL","TRUE","1"],["F-A1.1-0073","Q-A1.1-053","option","Only planet X could have liquid water, as it receives most heat","Not quite. In the too-hot zone, water boils away.","Which zone is \"just right\"?","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0074","Q-A1.1-053","option","Planet Y could have liquid water on its surface","Correct. In the habitable zone, temperature could allow liquid water.","","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0075","Q-A1.1-053","option","Planet Z must have liquid water, since it is cold","Not quite. Far from the star, surface water would freeze.","What happens to water when it is very cold?","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0076","Q-A1.1-053","option","All three planets will have liquid water on their surfaces","Not quite. Only the habitable zone has the right temperature.","Compare the three zones.","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0077","Q-A1.1-054","option","P, because a thick atmosphere traps water","Not quite. At 460 °C, water would boil.","Check the temperature as well as the atmosphere.","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0078","Q-A1.1-054","option","Q, because it has the most Earth-like temperature","Partly right about temperature, but with no atmosphere its water would escape.","What does an atmosphere do?","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0079","Q-A1.1-054","option","R, because ice can be found in many places","Not quite. Ice is solid; the question asks about liquid water.","Is −120 °C above freezing?","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"],["F-A1.1-0080","Q-A1.1-054","option","S, because it has a suitable temperature and air","Correct. It has a temperature for liquid water and an atmosphere to hold it.","","R-A1.1-06","V-A1.1-23","","AHL","TRUE","1"]],"Markscheme":[["q_id","point_no","point_text","keywords_json","marks","explanation"],["Q-A1.1-001","1","","","1","Life began in water, and nearly all metabolic reactions still happen dissolved in water. Water is not a source of energy, so that option is wrong."],["Q-A1.1-003","1","","","1","Cohesion between surface molecules creates surface tension, which supports small, light animals. Buoyancy acts on objects that sit in the water, not on legs standing on the surface."],["Q-A1.1-005","1","","","1","Water forms hydrogen bonds with polar glass (adhesion), and cohesion drags the water behind it upwards. Glass is polar, so water is attracted to it, not repelled by it."],["Q-A1.1-007","1","","","1","Na⁺ attracts the δ– oxygens and Cl⁻ attracts the δ+ hydrogens, so the ions are surrounded by water and separated. No covalent bonds form with the ions, so that option is wrong."],["Q-A1.1-009","1","","","1","Water needs a lot of energy to change its temperature, so lakes warm and cool slowly. High thermal conductivity makes heat pass quickly through water; it does not keep its temperature steady."],["Q-A1.1-011","1","","","1","The deuterium-to-hydrogen ratio acts as a fingerprint, and it matches carbon-rich asteroids. Most comets measured have a higher D/H ratio than ocean water, so that option is wrong."],["Q-A1.1-013","1","","","1","The chemistry of life evolved in water, and the first cells are thought to have formed in the early oceans. Volcanic rock on dry land lacks the liquid water that the first reactions needed."],["Q-A1.1-017","1","","","1","The electrons are shared unequally, so oxygen becomes slightly negative and hydrogen slightly positive. Electrons are not transferred completely; that would form ions, not a polar covalent bond."],["Q-A1.1-018","1","","","1","Atoms inside one molecule share electrons in covalent bonds; the attraction between different molecules is a hydrogen bond. Swapping the two names is the most common error."],["Q-A1.1-019","1","","","1","Hydrogen bonds need a δ+ hydrogen and a δ– atom such as oxygen; equal sharing in methane gives no partial charges. Both molecules have covalent bonds, so the ionic-bond option is wrong."],["Q-A1.1-025","1","","","1","Cohesion gives surface tension and keeps xylem columns continuous. Oil separates because it is hydrophobic, not because of cohesion between oil and water, so the option that includes all three is wrong."],["Q-A1.1-026","1","","","1","Water in xylem is pulled up under negative pressure, so the walls must resist being sucked inwards. The water is not under high positive pressure, so the idea that it pushes outwards is wrong."],["Q-A1.1-031","1","","","1","Adhesion is water sticking to other polar or charged materials, such as glass or cellulose. Attraction between molecules of the same substance is cohesion."],["Q-A1.1-036","1","","","1","Fats are non-polar (hydrophobic), so water molecules are not attracted to them. Glucose is polar and dissolves easily."],["Q-A1.1-037","1","","","1","Wax keeps water in, and the hydrophobic membrane core is a barrier to ions. Glucose is hydrophilic and works because it dissolves, so the option with all three is wrong."],["Q-A1.1-042","1","","","1","Buoyancy equals the weight of fluid that the object pushes aside. Resistance to movement through a fluid is caused by viscosity."],["Q-A1.1-043","1","","","1","0.60 ÷ 0.026 ≈ 23. The value 3 is the comparison of water with fat, not with air."],["Q-A1.1-049","1","","","1","Gravity stops most water escaping, and condensed water is easier to keep than vapour. Boiling would cause water loss, not retention, so the option with all three is wrong."],["Q-A1.1-053","1","","","1","In the habitable zone, surface temperatures could allow liquid water. Planet X is in the too-hot zone, where surface water would boil away."],["Q-A1.1-054","1","","","1","Liquid water needs a suitable temperature and an atmosphere to stop it evaporating into space. Planet Q has a suitable temperature but no atmosphere, so its water would be lost."]],"AvatarMessages":[["msg_id","category","text","topic_id","active","when","sl_ahl"],["w01","wisdom","Little by little fills the storehouse. A few minutes of study each day really adds up.","","true","",""],["w02","wisdom","Kind, calm words can settle a stormy moment. They are worth the extra breath.","","true","",""],["w03","wisdom","Spend time with wise friends, and some of their wisdom rubs off on you.","","true","",""],["w04","wisdom","Listening before you answer is a quiet kind of strength.","","true","",""],["w05","wisdom","Plans grow stronger when you ask good people for advice.","","true","",""],["w06","wisdom","Being corrected can sting, but it is one of the fastest ways to grow wiser.","","true","",""],["w07","wisdom","Honest, steady work builds something that lasts.","","true","",""],["w08","wisdom","Pride likes to rush ahead. Humility takes the time to learn the way.","","true","",""],["w09","wisdom","A glad heart helps a tired body recover. Find something to smile about today.","","true","",""],["w10","wisdom","People who share freely often find their own cup filled again.","","true","",""],["w11","wisdom","The tiny ant needs no boss to get ready for winter. Prepare early, without being told.","","true","",""],["w12","wisdom","A few thoughtful words beat a flood of hasty ones.","","true","",""],["c01","coach","Real success is the peace of knowing you gave your full effort, whatever the score says.","","true","",""],["c02","coach","Move quickly, but never in a panic. Careful speed wins.","","true","",""],["c03","coach","Put your energy into what you can do today, not into what you cannot.","","true","",""],["c04","coach","Small details, done well every time, grow into big results.","","true","",""],["c05","coach","Try to make today something you would be proud to sign your name on.","","true","",""],["c06","coach","Who you really are matters more than what others think of you.","","true","",""],["c07","coach","Some of the most important learning starts after you think you already know it all.","","true","",""],["c08","coach","Hard work and enthusiasm are the foundation of every great achievement.","","true","",""],["c09","coach","Getting ready is a big part of winning. Prepare well, then trust your work.","","true","",""],["c10","coach","Mistakes are part of learning. Never trying is the real loss.","","true","",""],["b01","biofact","Your bone marrow makes millions of new red blood cells every second.","","true","",""],["b02","biofact","Blue whales are the largest animals known to have ever lived on Earth.","","true","",""],["b03","biofact","Octopuses have three hearts and blue blood that carries oxygen using copper.","","true","",""],["b04","biofact","In ideal conditions some bacteria can divide about every 20 minutes.","","true","",""],["b05","biofact","Tardigrades can survive drying out completely and wake up again when water returns.","","true","",""],["b06","biofact","Water's hydrogen bonds give it a high specific heat capacity, so oceans warm and cool slowly.","A1.1","true","",""],["s01","studytip","Try explaining today's topic out loud as if you were teaching me. Gaps show up fast.","","true","",""],["s02","studytip","Close your notes and write down everything you remember. Then check. That is active recall.","","true","",""],["s03","studytip","Short reviews spread over several days beat one long cram the night before.","","true","",""],["s04","studytip","Turn each heading in your notes into a question, then answer it without looking.","","true","",""],["s05","studytip","Draw it! A quick labelled diagram often sticks better than a paragraph.","","true","",""],["s06","studytip","Start with the hardest task while your mind is fresh.","","true","morning",""],["s07","studytip","Pick one small goal for this study block, like \"learn 5 key terms\". Small goals get finished.","","true","",""],["s08","studytip","Put your phone in another room while you focus. Out of sight really helps.","","true","",""],["s09","studytip","Mix different kinds of questions in one session. Switching makes your brain work harder in a good way.","","true","",""],["s10","studytip","When you get a question wrong, write one line on why. That line is gold before a test.","","true","",""],["s11","studytip","Read the command term first: \"describe\", \"explain\" and \"evaluate\" each want a different answer.","","true","",""],["s12","studytip","Check the marks next to a question. Two marks usually means two clear points.","","true","",""],["s13","studytip","Link new ideas to ones you already know. Connected ideas are easier to find later.","","true","",""],["s14","studytip","A five-minute look over today's notes in the evening helps them stay with you.","","true","evening",""],["s15","studytip","Use the planner to break a big task into steps. The first step should take under ten minutes.","","true","",""],["s16","studytip","Stuck for more than ten minutes? Mark it, move on, and come back with fresh eyes.","","true","",""],["s17","studytip","Make flashcards with a question on one side and your own words on the other.","","true","",""],["s18","studytip","Plan tomorrow's first task tonight, so you can start straight away.","","true","evening",""],["s19","studytip","Afternoon dip? Do a lighter task now, like tidying notes or making flashcards.","","true","afternoon",""],["s20","studytip","Study in focused blocks with short breaks. The Pomodoro timer can keep time for you.","","true","",""],["h01","wellbeing","Water break! Most teens need about 6 to 8 cups of water a day.","","true","",""],["h02","wellbeing","Good morning! A glass of water and some breakfast help your brain wake up.","","true","morning",""],["h03","wellbeing","Every 20 minutes, look at something about 6 metres away for 20 seconds. Your eyes will thank you.","","true","",""],["h04","wellbeing","Roll your shoulders, stretch your arms up high and take a deep breath. Ahh.","","true","",""],["h05","wellbeing","Been sitting a while? Stand up and walk around for a minute or two.","","true","",""],["h06","wellbeing","Try a slow breath: in for 4, hold for 4, out for 6. Do it three times.","","true","",""],["h07","wellbeing","Sleep is when your brain files away what you learned today. Aim for 8 to 10 hours.","","true","",""],["h08","wellbeing","It is getting late. Screens off soon helps you fall asleep faster.","","true","night",""],["h09","wellbeing","Time to wind down. Tomorrow's you will be glad you rested.","","true","night",""],["h10","wellbeing","Lunch and a little fresh air can recharge you for the afternoon.","","true","afternoon",""],["h11","wellbeing","Check your posture: feet flat, back supported, screen at eye level.","","true","",""],["h12","wellbeing","Blink! We blink less when we stare at screens. A few slow blinks refresh your eyes.","","true","",""],["h13","wellbeing","A healthy snack like fruit or nuts can help you keep going.","","true","afternoon",""],["h14","wellbeing","Feeling stressed? Name one thing that went well today, however small.","","true","",""],["h15","wellbeing","Talking helps. A friend, family member or teacher is a good listener.","","true","",""],["h16","wellbeing","Do something you enjoy today, just for fun. Rest is part of doing well.","","true","evening",""],["h17","wellbeing","Moving your body for a while each day lifts your mood and your focus.","","true","",""],["h18","wellbeing","Morning light helps set your body clock. Open the curtains or step outside.","","true","morning",""],["h19","wellbeing","You do not have to be perfect. Steady effort is enough.","","true","",""],["h20","wellbeing","A tidy desk can make starting easier. Clear one small space now.","","true","",""],["M-A1.1-01","biofact","About 60% of your body is water, and the cytoplasm of every one of your cells is a watery solution.","A1.1","TRUE","","SL"],["M-A1.1-02","biofact","A coast redwood over 115 m tall lifts water to its top leaves with no pump: evaporation pulls it up the xylem.","A1.1","TRUE","","SL"],["M-A1.1-03","biofact","Water striders skate across ponds on surface tension, using legs covered in tiny water-repelling hairs.","A1.1","TRUE","","SL"],["M-A1.1-04","biofact","Heat escapes into water about 23 times faster than into air. That is why cold water chills you so quickly.","A1.1","TRUE","","SL"],["M-A1.1-05","biofact","It takes about 3,500 times more energy to warm a litre of water by 1 °C than a litre of air.","A1.1","TRUE","","SL"],["M-A1.1-06","biofact","A ringed seal's blubber can be several centimetres thick: a built-in wetsuit for near-freezing Arctic seas.","A1.1","TRUE","","SL"],["M-A1.1-07","biofact","Loons have fairly solid bones, unlike most birds, which helps them sink and chase fish underwater.","A1.1","TRUE","","SL"],["M-A1.1-08","biofact","Much of the water you drink may have reached Earth on asteroids more than 3.8 billion years ago.","A1.1","TRUE","","AHL"],["M-A1.1-09","biofact","Saturn's moon Enceladus sprays jets of water from an ocean hidden under its icy crust.","A1.1","TRUE","","AHL"],["M-A1.1-10","biofact","Earth sits in the Sun's \"Goldilocks zone\": not too hot, not too cold for liquid water.","A1.1","TRUE","","AHL"]],"ShopItems":[["item_id","name","slot","price","sprite_id","active"],["hat-flower","Flower clip","hat",30,"flower",true],["hat-beanie","Coral beanie","hat",40,"beanie",true],["hat-sailor","Sailor cap","hat",60,"sailor",true],["hat-crown","Little crown","hat",150,"crown",true],["face-round","Round glasses","face",40,"glasses",true],["face-shades","Sunglasses","face",70,"shades",true],["face-star","Star glasses","face",110,"starglasses",true],["neck-bow","Bow tie","neck",35,"bowtie",true],["neck-scarf","Cosy scarf","neck",45,"scarf",true],["neck-pearls","Pearl necklace","neck",120,"pearls",true],["isle-flower","Flower pot","island",30,"flowerpot",true],["isle-castle","Sandcastle","island",80,"sandcastle",true],["isle-umbrella","Beach umbrella","island",100,"umbrella",true],["isle-lighthouse","Tiny lighthouse","island",200,"lighthouse",true]],"Classes":[["class_id","name","year","level","board_id","active"],["guest","Guest","DP1","HL","",true]],"UnitAccess":[["class_id","topic_id","status","open_at","set_by","updated_at"],["guest","A1.1","open","","",""],["guest","A1.2","locked","","",""],["guest","A2.1","locked","","",""],["guest","A2.2","locked","","",""],["guest","A2.3","locked","","",""],["guest","A3.1","locked","","",""],["guest","A3.2","locked","","",""],["guest","A4.1","locked","","",""],["guest","A4.2","locked","","",""],["guest","B1.1","locked","","",""],["guest","B1.2","locked","","",""],["guest","B2.1","locked","","",""],["guest","B2.2","locked","","",""],["guest","B2.3","locked","","",""],["guest","B3.1","locked","","",""],["guest","B3.2","locked","","",""],["guest","B3.3","locked","","",""],["guest","B4.1","locked","","",""],["guest","B4.2","locked","","",""],["guest","C1.1","locked","","",""],["guest","C1.2","locked","","",""],["guest","C1.3","locked","","",""],["guest","C2.1","locked","","",""],["guest","C2.2","locked","","",""],["guest","C3.1","locked","","",""],["guest","C3.2","locked","","",""],["guest","C4.1","locked","","",""],["guest","C4.2","locked","","",""],["guest","D1.1","locked","","",""],["guest","D1.2","locked","","",""],["guest","D1.3","locked","","",""],["guest","D2.1","locked","","",""],["guest","D2.2","locked","","",""],["guest","D2.3","locked","","",""],["guest","D3.1","locked","","",""],["guest","D3.2","locked","","",""],["guest","D3.3","locked","","",""],["guest","D4.1","locked","","",""],["guest","D4.2","locked","","",""],["guest","D4.3","locked","","",""]],"Settings":[["key","value","description"],["xp_daily_dive","20",""],["xp_reading_checkpoint","10",""],["xp_practice_attempt","2",""],["xp_practice_correct","5",""],["xp_flashcard","1",""],["xp_mock_paper","15",""],["xp_homework_submit","20",""],["flashcard_xp_daily_max","20",""],["xp_study_session","15",""],["xp_planner_task","8",""],["xp_weekly_wrap","30",""],["xp_teacher_stamp","25",""],["xp_birthday_bonus","50",""],["xp_unit_complete","50",""],["xp_daily_cap","150",""],["growth_thresholds_json","[0,400,1200,2400]",""],["pearls_per_xp","5",""],["pearls_birthday_bonus","10",""],["pearls_fruit","3",""],["pearls_fruit_golden","6",""],["pearls_streak_milestones_json","{\"7\":5,\"30\":20,\"100\":50}",""],["energy_max","100",""],["energy_nightly_drain","15",""],["energy_vacation_factor","0.5",""],["energy_awake_min","40",""],["hibernate_inactive_days","6",""],["fruit_threshold","0.6",""],["golden_threshold","0.85",""],["daily_dive_count","5",""],["birthday_belated_days","60",""],["christmas_lights_from","12-18",""],["christmas_lights_to","12-26",""],["social_enabled","false",""],["boards_enabled","false",""],["submissions_enabled","false",""],["weather_enabled","false",""],["birthdays_enabled","false",""],["shop_enabled","true",""],["houses_enabled","false",""],["teacher_messages_enabled","false",""],["mood_start","60",""],["mood_feed","20",""],["mood_feeds_per_day","3",""],["mood_pet","3",""],["mood_pet_daily_max","15",""],["mood_nightly_drain","15",""],["study_block_min","25",""],["study_max_session_min","180",""],["pomodoro_focus_default","25",""],["pomodoro_break_default","5",""],["avatar_message_seconds","30",""],["house_balance_margin","1",""],["planner_task_xp_daily_max","3",""],["timetable_photo_daily_max","5",""],["show_hl_only_reef","true",""],["practice_attempt_xp_daily_max","20",""]],"BlockedWords":[["word","language","active"]],"Houses":[["house_id","name","sigil_id","color","motto"]],"HouseQuiz":[["q_id","text","options_json","order","active"]],"Holidays":[["date","name_ko","name_en","type","is_day_off","source","updated_at"]],"UnitAccessOverride":[["user_id","topic_id","status","reason","set_by","updated_at"]],"Users":[["user_id","email","first_name","last_name","display_name","birth_month","birth_day","birthday_visible","last_birthday_celebrated","character_id","avatar_name","class_id","year","level","house_id","status","role","muted","created_at","approved_at","last_active","theme","reduce_motion","spellcheck","message_categories_json","weather_mode","weather_lat","weather_lon","weather_label","location_consent_at","content_view","lang"],["guest","guest@guest.invalid","Guest","","Guest","","",false,"","turtle","","guest","DP1","HL","","active","student","","","","","sky",false,true,"[\"wisdom\",\"coach\",\"biofact\",\"studytip\",\"wellbeing\"]","","","","","","",""]],"CharacterState":[["user_id","species","stage","substage","xp_total","xp_year","xp_today","energy","mood","state","streak_current","streak_best","last_xp_date","mood_date","feeds_today","pets_today","stage_news"],["guest","turtle","juvenile",0,0,0,0,100,60,"awake",0,0,"","",0,0,""]],"Wallet":[["user_id","pearls","pearls_lifetime"],["guest",0,0]],"Inventory":[["user_id","item_id","equipped","bought_at"]],"StudySessions":[["session_id","user_id","start","end","minutes","mode","topic_id","stamp"]],"Tasks":[["task_id","user_id","parent_id","title","due","do_date","status","order","done_at","xp_at"]],"Events":[["event_id","user_id","title","date","time","end_date","reminder","status"]],"Habits":[["habit_id","user_id","title","rule_json","active"]],"HabitLog":[["habit_id","date","done"]],"Timetable":[["user_id","day","period","start","end","subject","room","semester","color"]],"RoadmapSeen":[["user_id","topic_id","revealed_at"]],"Progress":[["user_id","topic_id","cp_json","readings_json","practice_json","fruit_score","updated_at"]],"CardState":[["user_id","card_id","box","next_due","last_result","reviewed_at"]],"Notes":[["note_id","user_id","topic_id","title","body","drawing_json","updated_at"]],"XP_Log":[["log_id","user_id","timestamp","action","xp","pearls","ref_id"]],"Attempts":[["attempt_id","user_id","q_id","topic_id","mode","answer_json","score","max","answered_at"]],"Tree":[["user_id","topic_id","fruit_type","score","earned_at","year"]],"Stamps":[["stamp_id","user_id","type","label","awarded_at","ref_id"]],"Korean":[["ko_id","topic_id","json"],["L-A1.1","A1.1","{\"23sfb79daqz\":\"물: 생명의 매질\",\"y7zswu1y2i\":\"우주에서 본 지구는 파랗다. 지표면의 약 71%가 물로 덮여 있고, 지구의 모든 생물은 그 물에 의존해 살아간다. 우리 몸도 약 60%가 물이다. 이 작은 분자 하나가 왜 이렇게 중요할까?\",\"ergr4ov9gh\":\"생명이 시작된 곳\",\"bmkxud2kha\":\"최초의 세포는 35억 년보다 더 전에 물속, 아마도 바다에서 생겨난 것이 거의 확실하다. 세포를 살아 있게 하는 화학 반응은 물을 **용매**로 하여 물속에서 진화했다. 이는 지금도 마찬가지이다. 호흡에서 DNA 복제에 이르기까지 거의 모든 생명 활동은 **수용액**(물에 녹아 있는 용액)에서 일어난다. 육지에 사는 생물도 세포 안에 물을 지니고 다닌다. 그래서 물을 **생명의 매질**이라고 한다.\",\"1lw1hwvlfxl\":\"극성 분자\",\"1ewwzwk07k1\":\"물 분자(H₂O)는 산소 원자 하나와 수소 원자 두 개가 **공유 결합**으로 연결된 것이다. 공유 결합에서 원자들은 전자쌍을 공유한다. 그러나 물에서는 전자가 똑같이 공유되지 않는다.\",\"1j9fo0tt9jv\":\"산소는 수소보다 공유 전자를 더 강하게 끌어당긴다. (화학에서는 산소의 **전기음성도**가 더 크다고 한다.) 그래서 전자는 산소 가까이에 더 오래 머문다. 그 결과 다음과 같이 된다.\",\"crvrghcse4\":\"산소는 작은 **부분 음전하**를 띠며, **δ–**로 나타낸다(\\\"델타 마이너스\\\"라고 읽는다).\",\"1tgm4qtew77\":\"각 수소는 작은 **부분 양전하**를 띠며, **δ+**로 나타낸다.\",\"24ydqlvvdz0\":\"이처럼 전자를 불균등하게 공유하는 결합을 **극성 공유 결합**이라고 한다. 또한 물 분자는 두 결합 사이의 각도가 약 104.5°인 굽은 모양이어서, 분자의 한쪽 끝은 약한 음전하를, 다른 쪽 끝은 약한 양전하를 띤다. 따라서 물은 **극성 분자**이다.\",\"1nkswsexujt\":\"수소 결합\",\"6t2o760vb7\":\"서로 반대되는 전하는 끌어당긴다. 한 물 분자의 δ+ 수소는 이웃한 물 분자의 δ– 산소에 끌린다. 이 인력이 **수소 결합**이다.\",\"15vbfn2e1lf\":\"수소 결합은 **분자 간** 힘이다. 즉, 분자 안이 아니라 분자 *사이*에 작용한다. 공유 결합보다 훨씬 약하다. 그러나 물 분자는 매우 작아서 물 한 방울에도 헤아릴 수 없이 많은 분자가 들어 있고, 이들은 엄청난 수의 수소 결합으로 연결되어 있다. 약한 결합이지만 모이면 큰 효과를 낸다. 응집력, 부착력, 용매로서의 능력, 높은 비열 등 이 단원에서 배우는 물의 특별한 성질은 거의 모두 수소 결합으로 설명된다.\",\"d4ft4i4kf4\":\"액체 상태의 물에서 수소 결합은 끊임없이 끊어지고 다시 만들어진다. 각각의 결합은 아주 짧은 순간만 유지되지만, 어느 순간에나 대부분의 분자는 여러 이웃 분자와 결합해 있다.\",\"jg4pvq3w5f\":\"만점을 받는 수소 결합 그리기\",\"l2vjpknaj4\":\"각 물 분자는 O 하나에 H 원자 두 개를 실선(공유 결합)으로 연결하여 굽은 \\\"V\\\" 모양으로 그린다.\",\"angkd37uxm\":\"산소에는 δ–, 각 수소에는 δ+를 표시한다.\",\"3umivj7q6i\":\"한 분자의 δ+ 수소에서 *다른* 분자의 δ– 산소까지 **점선**으로 수소 결합을 그린다.\",\"21el44ea7hs\":\"수소 결합을 H와 H 사이, O와 O 사이, 또는 한 분자 안에 그려서는 안 된다.\",\"rv7l5cdt9n\":\"시험에서는 수소 결합을 *설명하라*는 문제가 자주 나온다. 전체 과정을 순서대로 쓰자: 전자의 불균등한 공유 → 극성 공유 결합 → 부분 전하 → 서로 다른 분자의 δ+ H와 δ– O 사이의 인력.\",\"21oj97ypvjk\":\"물 분자 *안*의 결합(O–H)은 공유 결합이다. 수소 결합은 분자 *사이*의 약한 인력이다.\",\"1utla3u2pxc\":\"**극성 공유 결합(polar covalent bond):** 전자가 불균등하게 공유되어 부분 전하가 생기는 공유 결합.\",\"pza051qfm\":\"전자가 불균등하게 공유되어 부분 전하가 생기는 공유 결합.\",\"1035nlz50ad\":\"**부분 전하(partial charge, δ+ / δ–):** 극성 분자의 원자가 띠는, 전자 하나의 전하보다 작은 전하.\",\"1516p7gn7a5\":\"**수소 결합(hydrogen bond):** 한 분자의 δ+ 수소 원자와 다른 분자의 δ– 원자(산소 등) 사이의 약한 인력.\",\"2g63214p8gq\":\"한 분자의 δ+ 수소 원자와 다른 분자의 δ– 원자(산소 등) 사이의 약한 인력.\",\"b6u57ln21h\":\"**분자 간 힘(intermolecular force):** 서로 떨어진 분자들 사이에 작용하는 인력.\",\"1s4d5miexb\":\"서로 떨어진 분자들 사이에 작용하는 인력.\",\"cqox8kbroe\":\"**수용액(aqueous solution):** 물이 용매인 용액.\",\"1431we1t4r6\":\"물이 용매인 용액.\",\"131ztmkfexg\":\"생명은 물에서 시작되었고 지금도 물에 의존한다. 산소가 수소보다 전자를 더 강하게 끌어당기기 때문에 물은 극성을 띠며, 물 분자들은 수많은 약한 수소 결합으로 서로를 끌어당긴다.\",\"1my59phe2vc\":\"응집력: 물끼리 서로 붙잡는 힘\",\"1faly8c4pt4\":\"소금쟁이는 무게가 거의 나가지 않으며, 물이 묻지 않는 긴 다리로 체중을 분산한다. 그래서 연못 표면이 얇은 고무막인 것처럼 그 위에 선다. 표면은 고체가 아닌데, 무엇이 소금쟁이를 떠받치고 있을까?\",\"1i2wq1uocl2\":\"응집력(cohesion)\",\"1a7748s3yxq\":\"**응집력**은 *같은* 종류의 분자 사이에 작용하는 인력이다. 각 물 분자는 이웃 분자와 최대 네 개의 수소 결합을 이룰 수 있어서 물은 응집력이 매우 크다. 이 결합 때문에 물 분자들은 서로 \\\"달라붙고\\\", 액체 상태의 물은 잡아당겨도 쉽게 떨어지지 않는다.\",\"2cuczp6yho1\":\"표면 장력\",\"syq3zck65b\":\"물속에 있는 분자는 이웃 분자들에 의해 모든 방향으로 똑같이 끌린다. 그러나 표면에 있는 분자 위에는 물 분자가 없고 공기만 있다. 그래서 표면의 분자는 응집력에 의해 **옆과 안쪽으로** 끌리고, 표면은 잘 찢어지지 않는 팽팽한 막처럼 행동한다. 이것이 **표면 장력**이다. 물의 표면 장력은 거의 모든 다른 일반적인 액체보다 크다.\",\"6ry9rkku8g\":\"표면 장력 덕분에 물의 표면은 **서식지**가 된다. 소금쟁이, 일부 거미(물결을 감지해 연못에서 사냥하는 닷거미류 등), 일부 곤충의 애벌레는 수면 위에 살거나 수면에 매달려 산다. 이들은 몸집이 작고, 체중을 분산하며, 물에 젖지 않는 털이 있어서 수면을 살짝 누를 뿐 뚫지는 않는다. 큰 동물은 너무 무거워서 이렇게 할 수 없다. 오리나 아비는 표면 장력이 아니라 **부력**(읽기 자료 5)으로 뜬다.\",\"1qydy84hk18\":\"나무 위로 물 끌어 올리기\",\"93auphs9gd\":\"식물은 **증산 작용**으로 잎에서 수증기를 잃는다. 잎의 세포벽에서 물이 증발하면, 가장 가까운 **물관**에서 물이 더 끌려 나온다. 물관은 뿌리에서 위로 물을 운반하는 가느다란 관이다.\",\"wwrl9oe1ys\":\"물은 응집력이 있으므로 물관 속의 물은 끊어지지 않는 물기둥을 이룬다. 위에서 당기면 밧줄을 당기듯 물기둥 전체가 위로 끌려 올라간다. 이때 물은 **장력**(음의 압력)을 받는다. 즉, 밀리는 것이 아니라 당겨져 늘어나는 상태이다. 물기둥이 끊어지려면 엄청난 수의 수소 결합이 한꺼번에 끊어져야 하는데, 이런 일은 드물다.\",\"26vjftioa1y\":\"높이가 115 m가 넘는 미국삼나무(coast redwood) 같은 가장 키 큰 나무들도 이런 방식으로 펌프 없이 꼭대기 잎까지 물을 끌어 올린다. 측정 결과, 물관의 장력은 높이가 높아질수록 커진다. 가장 큰 나무의 꼭대기 근처에서는 물기둥이 끊어지기 시작하는 한계에 가까워진다. 이것이 나무가 이보다 훨씬 더 크게 자라지 못하는 이유 중 하나일 수 있다.\",\"25nqpvxrlfj\":\"물은 뿌리에서 밀려 올라가는 것이 아니라, 증산 작용에 의해 위에서 **끌어당겨져** 물관을 따라 올라간다. 물관 속의 물은 장력을 받고 있으므로, 물관은 안쪽으로 찌그러지지 않도록 튼튼하고 두꺼운 벽을 가진다.\",\"1ur6yb5xm4z\":\"물관을 통한 운반을 설명할 때는 세 가지를 연결하자: 잎에서의 증발 → 장력 → 응집력이 물기둥을 끊어지지 않게 유지.\",\"24mcnvuhakw\":\"**응집력(cohesion):** 같은 물질의 분자 사이에 작용하는 인력. 물에서는 수소 결합 때문에 생긴다.\",\"2e9y8mcw6z\":\"같은 물질의 분자 사이에 작용하는 인력. 물에서는 수소 결합 때문에 생긴다.\",\"1j65vwwsuf4\":\"**표면 장력:** 응집력이 표면의 분자를 안쪽으로 끌어당겨, 액체의 표면이 잘 깨지지 않으려는 성질.\",\"ih21dg75n2\":\"응집력이 표면의 분자를 안쪽으로 끌어당겨, 액체의 표면이 잘 깨지지 않으려는 성질.\",\"2eiz5d1umy9\":\"**증산 작용(transpiration):** 식물의 잎과 줄기에서 수증기가 빠져나가는 현상.\",\"2gburg77ceh\":\"식물의 잎과 줄기에서 수증기가 빠져나가는 현상.\",\"1e3wwlh319m\":\"**물관부(xylem):** 물과 무기 이온을 뿌리에서 위로 운반하는 관으로 이루어진 식물 조직.\",\"r14038vjyl\":\"물과 무기 이온을 뿌리에서 위로 운반하는 관으로 이루어진 식물 조직.\",\"1rwf3hue78x\":\"**장력(tension):** 잡아당기는 힘. 물관에서는 물을 위로 끌어 올리는 음의 압력.\",\"1oeqa55kovu\":\"잡아당기는 힘. 물관에서는 물을 위로 끌어 올리는 음의 압력.\",\"2axku2e37ht\":\"수소 결합 때문에 물은 응집력을 가진다. 응집력은 표면 장력(작은 동물의 서식지)을 만들고, 증산 작용이 장력으로 물관 속의 물기둥을 끊어지지 않게 끌어 올릴 수 있게 한다.\",\"1j006a4p7lk\":\"부착력: 물이 다른 표면에 붙는 힘\",\"2bd0f1xbclx\":\"종이 타월의 한쪽 끝을 물웅덩이에 담그고 지켜보자. 물이 중력을 거슬러 종이를 타고 올라간다. 펌프질하는 것은 아무것도 없다. 물이 종이에 달라붙기 때문에 끌려 올라가는 것이다.\",\"17h1h38ln6k\":\"부착력(adhesion)\",\"2dn75dmdw3s\":\"**부착력**은 *서로 다른* 물질의 분자 사이에 작용하는 인력이다. 물은 유리, 셀룰로스, 토양 속의 여러 광물처럼 **극성**이거나 **전하를 띤** 표면과 수소 결합을 형성한다. 그래서 물은 이런 표면에 달라붙어 퍼진다. 왁스나 기름 같은 비극성 표면에는 달라붙지 않는다. 왁스가 덮인 잎에서는 둥근 물방울이 되어 굴러떨어진다.\",\"1554fgi4gnp\":\"가느다란 유리관에서는 부착력이 물을 벽을 따라 끌어 올리고, 응집력이 나머지 물을 뒤따라 끌어 올린다. 물의 표면은 가장자리가 위로 휘어 **메니스커스**를 이룬다. 관이 가늘수록 벽에 닿는 물의 비율이 커지므로 물이 더 높이 올라간다.\",\"xmy6a80iyf\":\"이렇게 물이 중력을 거슬러서도 좁은 틈을 따라 이동하는 현상을 **모세관 현상**이라고 한다. 이는 부착력(벽과 물 사이)과 응집력(물 분자 사이)에 모두 의존한다.\",\"1wit6xr4qvu\":\"토양에서의 모세관 현상\",\"hma7xx07he\":\"토양의 입자 사이에는 아주 작은 틈이 많다. 점토와 부식질 입자는 전하를 띠므로 물이 얇은 막을 이루며 달라붙는다. 그래서 물이 중력에 의해 모두 빠져나가지 않고 토양에 남으며, 모세관 현상으로 젖은 곳에서 마른 곳으로, 그리고 식물의 뿌리털 쪽으로도 이동한다.\",\"1jjl87rhw8\":\"식물 세포벽에서의 모세관 현상\",\"2d2la8kzbih\":\"식물의 세포벽은 극성 물질인 **셀룰로스**로 이루어져 있다. 물은 셀룰로스 섬유에 달라붙어 섬유 사이의 작은 틈으로 끌려 들어간다. 그래서 가까이에 물이 있는 한, 마르기 시작한 세포벽은 저절로 다시 젖는다.\",\"11cwmyi37o1\":\"이는 잎에서 가장 중요하다. 잎 안쪽 세포의 젖은 벽에서 물이 증발하면, 모세관 현상으로 가장 가까운 물관에서 물이 다시 세포벽으로 끌려온다. 세포벽이 젖어 있어야 이산화 탄소가 녹아 세포로 들어가 광합성에 쓰일 수 있다. 바로 이 물의 손실이 읽기 자료 2에서 배운 증산에 의한 끌어당김을 일으킨다.\",\"1j0e6diizh9\":\"부착력은 물관 안에서도 도움이 된다. 물이 좁은 물관 벽에 달라붙어 있어서 물기둥이 벽에서 떨어지거나 아래로 미끄러지는 것을 막아 준다. 일부 나무에서는 겨울에 공기로 찬 물관이 봄에 다시 물로 채워지는 데에도 부착력이 도움을 준다.\",\"g0wqxgnwze\":\"**응집력**은 **같은** 분자 사이(물–물)에, **부착력**은 **서로 다른** 분자 사이(물–유리, 물–셀룰로스, 물–토양)에 작용한다. 모세관 현상에는 둘 다 필요하다.\",\"1vcydms6tk3\":\"부착력이 생물에게 미치는 결과를 묻는 문제에서는 구체적인 장소를 쓰자: 뿌리 근처에 붙잡혀 있는 토양의 물, 또는 젖은 상태로 유지되는 잎의 세포벽.\",\"turmdpa65q\":\"**부착력(adhesion):** 물 분자와, 극성이거나 전하를 띤 다른 물질의 분자 사이에 작용하는 인력.\",\"18jjkadw1k\":\"물 분자와, 극성이거나 전하를 띤 다른 물질의 분자 사이에 작용하는 인력.\",\"u3vk3f0urm\":\"**모세관 현상(capillary action):** 부착력과 응집력에 의해 물이 중력을 거슬러서도 좁은 틈을 따라 이동하는 현상.\",\"21gwnge98b8\":\"부착력과 응집력에 의해 물이 중력을 거슬러서도 좁은 틈을 따라 이동하는 현상.\",\"1btp9i1j1yn\":\"**메니스커스(meniscus):** 좁은 관 속 물의 휘어진 표면.\",\"pcc1uqsda4\":\"좁은 관 속 물의 휘어진 표면.\",\"2a2dkcuxzsw\":\"**셀룰로스(cellulose):** 식물의 세포벽을 이루는 극성 탄수화물.\",\"j43sjr3y5t\":\"식물의 세포벽을 이루는 극성 탄수화물.\",\"11z4uqvq6ie\":\"물은 극성이거나 전하를 띤 표면에 부착한다. 이것이 응집력과 함께 모세관 현상을 일으켜, 토양에 물을 붙잡아 두고 식물의 세포벽을 젖은 상태로 유지한다.\",\"17nr3l57mat\":\"용매로서의 물\",\"4znuelrvjg\":\"소금 한 숟가락을 물에 넣고 저으면 사라진다. 식용유 한 숟가락을 넣으면 아무리 세게 저어도 따로 층을 이루어 위에 뜬다. 물은 왜 두 물질을 이렇게 다르게 대할까?\",\"2e2dk4g4ktq\":\"친수성 물질은 녹는다\",\"25lafv9uam5\":\"물은 극성이므로 전하를 띠거나 극성인 것에 끌린다. 소금(염화 나트륨)을 물에 넣으면 다음과 같은 일이 일어난다.\",\"2erbd29h0jb\":\"물 분자의 δ– 산소는 양전하를 띤 소듐 이온(Na⁺)에 끌린다.\",\"1qjzizbxhag\":\"δ+ 수소는 음전하를 띤 염화 이온(Cl⁻)에 끌린다.\",\"14mt7olw7g7\":\"물 분자들이 각 이온을 둘러싸고 결정에서 떼어 낸다. 결국 각 이온은 물 분자 껍질에 둘러싸이고, 소금은 **녹는다**. 포도당이나 아미노산 같은 극성 분자도 물과 수소 결합을 형성하여 비슷한 방식으로 녹는다.\",\"1ot5o0avfgt\":\"물에 끌리고 물에 녹는 물질은 **친수성**(\\\"물을 좋아하는\\\")이라고 한다. 물은 거의 모든 다른 액체보다 더 많은 종류의 물질을 녹이므로 매우 좋은 **용매**라고 불린다.\",\"23wzjp735ob\":\"소수성 물질은 녹지 않는다\",\"1rbozb0xosx\":\"지방, 기름, 왁스는 대부분 탄소와 수소로 이루어져 있으며, 이 둘은 전자를 거의 똑같이 공유한다. 이런 분자는 **비극성**이다. 물 분자는 이들에 끌리지 않고 서로에게 더 강하게 끌린다. 그래서 기름은 한데 밀려 방울이나 층을 이룬다. 이런 물질을 **소수성**(\\\"물을 싫어하는\\\")이라고 한다. 물이 이들을 밀어내는 것은 아니다. 물이 이들 대신 물끼리 결합할 뿐이다.\",\"kh5cex3s0f\":\"물질대사의 매질\",\"29t6z1xkcku\":\"매우 많은 물질이 물에 녹으므로 세포의 세포질은 여러 물질이 빽빽하게 들어 있는 수용액이다. 그 안에서 반응물은 움직이며 충돌할 수 있고, **대부분의 효소는 수용액에서 반응을 촉매한다**. 물 자체가 반응에 참여하는 경우도 많다. 가수 분해에서는 물이 쓰이고, 축합 반응에서는 물이 생성된다.\",\"1u9iqdpj2mj\":\"운반의 매질\",\"1u6xax6t46g\":\"동물에서는 **혈장**이 포도당, 아미노산, 무기 이온, 요소, 일부 호르몬 등 여러 물질을 녹여 운반한다. 식물에서는 **물관액**이 무기 이온을, **체관액**이 설탕을 녹여 운반한다.\",\"1n0dg70fwhk\":\"잘 녹지 않는 물질은 도움이 필요하다.\",\"j8tyuq5yyx\":\"**산소**는 비극성이며 물에 조금만 녹는다. 온도가 높아지면 더 적게 녹는다. 체온에서 혈장에 녹을 수 있는 산소는 적은 양뿐이므로, 대부분의 산소는 적혈구 속의 헤모글로빈에 결합하여 운반된다.\",\"1izu8fd7m51\":\"**지방과 콜레스테롤**은 소수성이다. 이들은 지질단백질 안에 담겨 혈액을 따라 이동한다. 지질단백질은 인지질 한 층과 단백질로 둘러싸인 작은 방울로, 친수성 부분이 물 쪽을 향한다.\",\"1tvv5p1aed0\":\"소수성이 쓸모 있는 까닭\",\"ilfznfmnc0\":\"어떤 분자는 물에 녹지 않기 *때문에* 제 역할을 한다.\",\"1l8z3e56dtl\":\"**세포막**의 중심부는 소수성인 인지질 꼬리로 이루어져 이온과 극성 분자를 막는 장벽이 된다.\",\"1hfwalgqq4d\":\"잎의 **왁스 큐티클**은 물이 빠져나가지 않게 한다.\",\"186eubfdlj9\":\"동물의 **저장 지방**은 체액에 녹지 않으므로 저장된 곳에 그대로 머문다.\",\"1qsag8fncl8\":\"소수성은 \\\"물이 밀어낸다\\\"는 뜻이 아니라 \\\"물에 끌리지 않는다\\\"는 뜻이다.\",\"11qwtw9nbai\":\"어떤 물질이 녹는 까닭을 설명할 때는 그 물질의 전하나 극성, **그리고** 물 분자와 이루는 인력이나 수소 결합을 함께 쓰자.\",\"1kehzr86yg\":\"**용매(solvent):** 다른 물질(용질)을 녹이는 액체.\",\"oucefpql4n\":\"다른 물질(용질)을 녹이는 액체.\",\"1o764moccux\":\"**용질(solute):** 용매에 녹아 있는 물질.\",\"woe47b6zts\":\"용매에 녹아 있는 물질.\",\"15cuz1h099t\":\"**친수성(hydrophilic):** 물에 끌리는 성질. 극성이거나 전하를 띠어 물에 녹는 물질의 성질.\",\"27wvad0f38j\":\"물에 끌리는 성질. 극성이거나 전하를 띠어 물에 녹는 물질의 성질.\",\"1fdjt4hf9mo\":\"**소수성(hydrophobic):** 물에 끌리지 않는 성질. 물에 녹지 않는 비극성 물질의 성질.\",\"1bkmd958dxw\":\"물에 끌리지 않는 성질. 물에 녹지 않는 비극성 물질의 성질.\",\"ow7732q57r\":\"**물질대사(metabolism):** 생물체 안에서 일어나는 모든 화학 반응.\",\"158oqrpiop8\":\"생물체 안에서 일어나는 모든 화학 반응.\",\"wg8x9sg6zh\":\"극성이거나 전하를 띤(친수성) 물질은 물에 녹으므로 물은 물질대사와 운반의 매질이 된다. 반면 막의 지질이나 큐티클의 왁스 같은 소수성 물질은 녹지 않고 남아 있기 때문에 쓸모가 있다.\",\"1b7hnjdc31g\":\"물속의 삶과 공기 중의 삶\",\"1p63wtlil2m\":\"큰회색머리아비와 고리무늬물범은 같은 차가운 북쪽 바다에서 산다. 둘 다 공기로 숨 쉬고 물속에서 물고기를 사냥한다. 그러나 아비는 날기도 하고, 물범은 바다나 얼음 위에서 지낸다. 물과 공기는 물리적 성질이 매우 다르므로, 물속에서 사는 것과 공기 중에서 사는 것은 전혀 다른 도전이다.\",\"34c8frqdl9\":\"네 가지 성질 비교\",\"16wdp99an7o\":\"성질\",\"xzao96ckq3\":\"의미\",\"10uto4xrror\":\"공기와 비교한 물\",\"1n7309g4tdv\":\"**부력(buoyancy)**\",\"2f957djtoaz\":\"유체가 그 안의 물체를 위로 떠받치는 힘으로, 밀어낸 유체의 무게와 같다\",\"j4gfn95iaa\":\"물은 밀도가 약 800배 커서 훨씬 큰 부력을 준다\",\"1qkgb3hartt\":\"**점성(viscosity)**\",\"2bs03iemgdz\":\"유체가 흐름에 저항하는 정도, 즉 얼마나 \\\"걸쭉한지\\\"\",\"1ntjxryzmbs\":\"물은 점성이 약 50배 커서 물속을 움직이는 데 힘이 더 든다\",\"zxu3n11cjc\":\"**열전도율(thermal conductivity)**\",\"1ugv3cyd6hx\":\"열이 물질을 통해 전달되는 빠르기\",\"26mdzitlazc\":\"물은 열을 약 23배 빨리 전달하므로 따뜻한 몸은 물속에서 열을 빨리 잃는다\",\"16tmjttr539\":\"**비열(specific heat capacity)**\",\"25a0k31gsmy\":\"물질 1 g의 온도를 1 °C 높이는 데 필요한 에너지\",\"134kjoc9j24\":\"물: 4.18 J g⁻¹ °C⁻¹. 공기의 약 4배여서 물의 온도는 천천히 변한다\",\"1ffcwztv582\":\"이러한 차이는 물의 수소 결합, 그리고 물 분자가 공기 중의 기체 분자보다 훨씬 촘촘히 모여 있다는 점에서 비롯된다.\",\"j7idj6r72a\":\"큰회색머리아비\",\"284rhs4gjqj\":\"**부력(buoyancy):** 깃털과 폐에 공기가 들어 있는 아비의 몸은 물보다 밀도가 작아 수면에 쉽게 뜬다. 잠수할 때는 깃털 사이의 공기를 눌러 빼낸다. 또 대부분의 새와 달리 뼈 속이 꽤 차 있어서 물속으로 가라앉아 물고기를 쫓을 수 있다.\",\"1laqv7ecrby\":\"깃털과 폐에 공기가 들어 있는 아비의 몸은 물보다 밀도가 작아 수면에 쉽게 뜬다. 잠수할 때는 깃털 사이의 공기를 눌러 빼낸다. 또 대부분의 새와 달리 뼈 속이 꽤 차 있어서 물속으로 가라앉아 물고기를 쫓을 수 있다.\",\"b0uroelsge\":\"**점성(viscosity):** 몸이 유선형이고, 몸 뒤쪽에 달린 힘센 물갈퀴 발로 저항이 큰 물속을 헤치고 나아간다. 육지에서는 바로 이 다리 때문에 움직임이 서툴다.\",\"vevrvudjtj\":\"몸이 유선형이고, 몸 뒤쪽에 달린 힘센 물갈퀴 발로 저항이 큰 물속을 헤치고 나아간다. 육지에서는 바로 이 다리 때문에 움직임이 서툴다.\",\"9tkl1pkui5\":\"**공기 중에서:** 공기는 부력을 거의 주지 않으므로 아비는 세게 날갯짓하여 **양력**을 만들어야 하며, 날아오르려면 물 위에 긴 \\\"활주로\\\"가 필요하다.\",\"1fpjfqxlwo9\":\"공기는 부력을 거의 주지 않으므로 아비는 세게 날갯짓하여 **양력**을 만들어야 하며, 날아오르려면 물 위에 긴 \\\"활주로\\\"가 필요하다.\",\"fhishu7ui3\":\"**열전도율(thermal conductivity):** 빽빽한 방수 깃털이 열을 잘 전달하지 않는 공기층을 가둔다. 깃털에 바르는 기름이 방수 상태를 유지해 공기층이 사라지지 않는다.\",\"6uyd0sdw89\":\"빽빽한 방수 깃털이 열을 잘 전달하지 않는 공기층을 가둔다. 깃털에 바르는 기름이 방수 상태를 유지해 공기층이 사라지지 않는다.\",\"1f9nv3agtye\":\"고리무늬물범\",\"e4wrtpvavs\":\"**부력(buoyancy):** 물이 물범의 무게를 떠받쳐 주므로, 몸집이 커도 콧구멍을 물 밖에 내놓고 숨 쉬며 수면에서 쉴 수 있다.\",\"29125excpeg\":\"물이 물범의 무게를 떠받쳐 주므로, 몸집이 커도 콧구멍을 물 밖에 내놓고 숨 쉬며 수면에서 쉴 수 있다.\",\"2bthl692ft2\":\"**점성(viscosity):** 어뢰 모양의 몸과 지느러미발이 저항을 줄인다.\",\"1lqy4ix9859\":\"어뢰 모양의 몸과 지느러미발이 저항을 줄인다.\",\"1ltokz87h1b\":\"**열전도율(thermal conductivity):** 피부 아래의 두꺼운 **지방층(blubber)**은 열을 천천히 전달하여 어는점에 가까운 물에서 몸을 단열한다. 지방층은 물보다 밀도가 작아 부력도 더해 준다.\",\"uz6hhmnz2z\":\"피부 아래의 두꺼운 **지방층(blubber)**은 열을 천천히 전달하여 어는점에 가까운 물에서 몸을 단열한다. 지방층은 물보다 밀도가 작아 부력도 더해 준다.\",\"6eu027d4rg\":\"**비열(specific heat capacity):** 얼음 위 공기가 −30 °C까지 변해도 얼음 아래 바닷물은 −1.8 °C에서 0 °C 사이의 거의 일정한 온도를 유지한다. 물범은 차갑지만 안정된 서식지에 살며, 얼음에 숨구멍을 계속 열어 둔다.\",\"l9wtzmdqb3\":\"높은 비열은 모든 수생 생물에게 중요하다. 호수와 바다는 천천히 데워지고 천천히 식으므로 공기보다 온도가 훨씬 안정적이다. 땀이 몸을 식히는 것을 설명하는 성질은 이와 *다른* 성질, 즉 물을 증발시키는 데 필요한 에너지라는 점에 주의하자.\",\"aa6uoa29cv\":\"각 성질마다 *구체적인 동물에게 나타나는 결과*를 쓰자: \\\"물은 열전도율이 높으므로 고리무늬물범은 열을 빨리 잃는다. 지방층이 몸을 단열해 준다.\\\"\",\"1l66v3150aj\":\"아비는 표면 장력이 아니라 부력으로 뜬다. 표면 장력은 아주 작고 가벼운 동물만 떠받칠 수 있다.\",\"2d1yr9gx1qq\":\"**부력(buoyancy):** 유체 속의 물체를 위로 떠받치는 힘. 물체가 밀어낸 유체의 무게와 같다.\",\"1xm1qi81ml7\":\"유체 속의 물체를 위로 떠받치는 힘. 물체가 밀어낸 유체의 무게와 같다.\",\"2xk1iq9z7s\":\"**점성(viscosity):** 유체가 흐름에 저항하는 성질.\",\"1xq24eckbmb\":\"유체가 흐름에 저항하는 성질.\",\"bu8qt2pab\":\"**열전도율(thermal conductivity):** 열이 물질을 통해 전달되는 빠르기.\",\"1wahsu0b0yf\":\"열이 물질을 통해 전달되는 빠르기.\",\"ezao2j2e9s\":\"**비열(specific heat capacity):** 물질 1 g의 온도를 1 °C(1 K) 높이는 데 필요한 에너지.\",\"265emkd7p8q\":\"**지방층(blubber):** 해양 포유류의 피부 아래에 있는 두꺼운 지방층.\",\"1jg9y6grw0o\":\"해양 포유류의 피부 아래에 있는 두꺼운 지방층.\",\"11lcv9bn3fe\":\"공기와 비교하면 물은 부력과 저항이 더 크고, 열을 더 빨리 빼앗으며, 온도가 더 안정적이다. 큰회색머리아비와 고리무늬물범은 이 각각에 적응해 있다.\",\"1q7pkm1keno\":\"지구의 물은 어디에서 왔을까?\",\"29ch9ibhxea\":\"지구에는 약 14억 km³의 물이 있다. 수십억 년 동안 이 물 덕분에 생명이 생겨나고 진화할 수 있었다. 그런데 대부분의 과학자는 어린 지구가 너무 뜨거워 물을 전혀 간직할 수 없었을 것이라고 생각한다. 그렇다면 물은 어디에서 왔고, 왜 지금까지 남아 있을까?\",\"hhaxsivdse\":\"뜨거운 시작\",\"nm1a5p067l\":\"지구는 약 45억 년 전 암석과 먼지가 충돌하며 만들어졌다. 어린 지구는 표면 온도가 100 °C를 훨씬 넘을 만큼 뜨거워서 물이 있었다면 수증기 상태였을 것이고, 그 대부분은 우주로 빠져나갔을 것이다. 이는 지구의 물 대부분이 나중에 지구 밖에서 왔다는 것, 즉 **지구 밖 기원**을 시사한다.\",\"8evascwytz\":\"소행성이 가져온 물\",\"1qwgngh9a0c\":\"가장 유력한 가설은 물이 **소행성**에 실려 왔다는 것이다. 소행성은 소행성대에서 온 암석 천체로, 일부는 광물 속에 물을 품고 있다. 초기 태양계에서는 충돌이 지금보다 훨씬 잦았다. 약 45억~38억 년 전에 물이 풍부한 많은 소행성이 어린 지구에 충돌했다.\",\"lktmdgsolo\":\"과학자들은 이것을 어떻게 검증할까? 물에는 수소의 무거운 형태인 **중수소**가 조금 들어 있다. 보통 수소에 대한 중수소의 비율(**D/H 비**)은 지문과 같은 역할을 한다. 바닷물의 D/H 비는 탄소가 풍부한 소행성에 들어 있는 물과 매우 비슷하지만, 지금까지 측정된 대부분의 혜성은 이 비율이 더 높다.\",\"1d1k5b55yh3\":\"**현재 진행 중인 연구:** 지구 물의 기원은 아직 논쟁 중이다. 혜성이 일부를 보탰을 수도 있고, 행성들이 만들어진 가스 구름 속의 수소에서 온 물도 있을 수 있다. 2023년에 소행성 베누(Bennu)에서 가져온 시료와 같은 새로운 시료가 이런 생각들을 검증하는 데 도움을 주고 있다.\",\"29xkq9back5\":\"지구 물의 기원은 아직 논쟁 중이다. 혜성이 일부를 보탰을 수도 있고, 행성들이 만들어진 가스 구름 속의 수소에서 온 물도 있을 수 있다. 2023년에 소행성 베누(Bennu)에서 가져온 시료와 같은 새로운 시료가 이런 생각들을 검증하는 데 도움을 주고 있다.\",\"151sa6oo0u5\":\"지구가 물을 간직한 까닭\",\"14pbys50k6l\":\"지구가 물을 계속 간직할 수 있는 데에는 두 가지 요인이 있다.\",\"1c5oxj9amhr\":\"**중력.** 지구는 질량이 충분히 커서 중력으로 수증기를 포함한 대기를 붙잡아 둔다. 그래서 대부분의 물은 우주로 빠져나가지 못한다.\",\"7lxjnrqeot\":\"**온도.** 지구 표면은 수증기가 액체로 **응결**하고 얼음으로 얼 수 있을 만큼 온도가 낮다. 액체 상태의 물 분자는 수소 결합으로 묶여 있어서, 대기 높은 곳에서 빠르게 움직이는 수증기 분자보다 훨씬 잃기 어렵다.\",\"caxxu937x5\":\"더 작거나 더 뜨거운 행성은 물을 간직하기 어렵다. 화성은 중력이 약해 초기에 있던 물의 대부분을 잃었다.\",\"12qg93idebm\":\"다른 곳에서 생명 찾기\",\"1e8ouh4dqff\":\"알려진 모든 생명에는 액체 상태의 물이 필요하다. 그래서 천문학자들은 지구 밖의 생명을 찾을 때 \\\"물을 따라간다\\\". 별 주위에서 행성 표면의 온도가 액체 상태의 물이 있기에 알맞을 수 있는 영역을 **생명 가능 지대** 또는 **골디락스 존**이라고 한다. 너무 뜨겁지도, 너무 차갑지도 않고 딱 알맞은 곳이다.\",\"1dmd3s7hdeg\":\"생명 가능 지대의 위치는 별이 내는 에너지의 양에 따라 달라진다. 행성은 대기를 붙잡아 둘 만큼 커야 하기도 하다. 지금까지 다른 별 주위를 도는 행성(외계 행성)이 수천 개 발견되었고, 그중 일부는 별의 생명 가능 지대에 있다. 이들의 대기에서 수증기를 찾는 것은 JWST 같은 망원경의 주요 목표이다.\",\"1vw9lzryglo\":\"물은 생명 가능 지대 밖에도 있을 수 있다. 토성의 위성 **엔셀라두스**와 목성의 위성 **유로파**는 태양에서 멀리 떨어져 있지만, 조석 가열 덕분에 얼음 껍질 아래에 액체 상태의 바다가 유지된다. 엔셀라두스에서는 물줄기가 우주로 뿜어져 나온다. 그래서 이 위성들은 생명을 찾기에 매우 좋은 장소이다.\",\"1bts86578i2\":\"골디락스 존에 있다고 해서 그 행성에 물이나 생명이 있다는 증거는 아니다. 온도가 액체 상태의 물이 존재*할 수 있는* 범위라는 뜻일 뿐이다.\",\"6i75cwkqam\":\"**지구 밖의(extraplanetary):** 행성 바깥에서 온.\",\"1lcuwyieabx\":\"행성 바깥에서 온.\",\"aaqbnmblqp\":\"**소행성(asteroid):** 태양 주위를 도는 암석 천체. 대부분 화성과 목성 사이의 소행성대에 있다.\",\"wmx59fykeb\":\"태양 주위를 도는 암석 천체. 대부분 화성과 목성 사이의 소행성대에 있다.\",\"1a0jfb2bwso\":\"**D/H 비(D/H ratio):** 물에 들어 있는 보통 수소 원자에 대한 중수소 원자의 비율. 물의 기원을 추적하는 데 쓰인다.\",\"1qaln6gpmta\":\"**생명 가능 지대(habitable zone, 골디락스 존):** 행성 표면에 액체 상태의 물이 존재할 수 있는, 별로부터의 거리 범위.\",\"yd1hj0eqjb\":\"**외계 행성(exoplanet):** 태양이 아닌 다른 별 주위를 도는 행성.\",\"1ct53ucjkdr\":\"태양이 아닌 다른 별 주위를 도는 행성.\",\"21g8ojamwa9\":\"지구의 물은 아마도 지구가 식은 뒤 소행성에 실려 왔고, 지구의 중력과 물을 응결시킬 만큼 낮은 온도 덕분에 보존되었다. 그래서 다른 곳에서 생명을 찾는 연구는 액체 상태의 물이 존재할 수 있는 곳에 집중한다.\",\"29bcwixx801\":\"극성 공유 결합(polar covalent bond)\",\"tu6i489s68\":\"부분 전하(partial charge, δ+ / δ–)\",\"1dycpxnnlct\":\"극성 분자의 원자가 띠는, 전자 하나의 전하보다 작은 전하.\",\"24npx0y8pw\":\"수소 결합(hydrogen bond)\",\"n0wt953u7m\":\"분자 간 힘(intermolecular force)\",\"29hmcw72yue\":\"수용액(aqueous solution)\",\"1l4ap4ywvgp\":\"증산 작용(transpiration)\",\"140ebnzv15i\":\"물관부(xylem)\",\"x1r00m7t8v\":\"장력(tension)\",\"cduvzz8rde\":\"모세관 현상(capillary action)\",\"12yb2hj5gh5\":\"메니스커스(meniscus)\",\"1ishqq8zokq\":\"셀룰로스(cellulose)\",\"kcu5wom8hl\":\"용매(solvent)\",\"1mb3vkag2n9\":\"용질(solute)\",\"1d96neu4ux0\":\"친수성(hydrophilic)\",\"2ad7gabj9s6\":\"소수성(hydrophobic)\",\"e0h4404aw7\":\"물질대사(metabolism)\",\"eoz93g4qyb\":\"부력(buoyancy)\",\"zn0di3re6j\":\"점성(viscosity)\",\"1unvxoi080z\":\"열전도율(thermal conductivity)\",\"loqx6cvmg8\":\"비열(specific heat capacity)\",\"c42woq3es5\":\"물질 1 g의 온도를 1 °C(1 K) 높이는 데 필요한 에너지.\",\"1kazc9dalgt\":\"지방층(blubber)\",\"vfk24iekkm\":\"지구 밖의(extraplanetary)\",\"x3xp6k8dy6\":\"소행성(asteroid)\",\"25gq3oagcj6\":\"D/H 비(D/H ratio)\",\"si01xnmdqt\":\"물에 들어 있는 보통 수소 원자에 대한 중수소 원자의 비율. 물의 기원을 추적하는 데 쓰인다.\",\"snomlikdm7\":\"생명 가능 지대(habitable zone, 골디락스 존)\",\"bdwj42cqi6\":\"행성 표면에 액체 상태의 물이 존재할 수 있는, 별로부터의 거리 범위.\",\"1cqtloslwve\":\"외계 행성(exoplanet)\",\"1jrvfiu12zv\":\"푸른 행성\",\"216l6uwq3t3\":\"푸른 행성.\",\"q30bx6rfqx\":\"극성을 띠는 물 분자\",\"wgqdytxmjn\":\"극성을 띠는 물 분자.\",\"6oz0ylmbqa\":\"수소 결합 그리기\",\"84l16t3q5s\":\"수소 결합 그리기.\",\"12fe6cho8s6\":\"약하지만 수많은 연결\",\"1gegkc7gbjn\":\"약하지만 수많은 연결.\",\"akgo6v1hll\":\"물 위에 서기\",\"elvyo92oh8\":\"물 위에 서기.\",\"1n1zca6slrc\":\"표면 장력이 생기는 까닭\",\"28cvyhpeqef\":\"표면 장력이 생기는 까닭.\",\"2gmafonoef\":\"증산에 의한 끌어당김\",\"1flhhpoovlr\":\"증산에 의한 끌어당김.\",\"1kogpq3k94o\":\"높이에 따라 커지는 장력\",\"1tfs3xsfwds\":\"높이에 따라 커지는 장력.\",\"1mxvj1nd9yu\":\"모세관에서 올라가는 물\",\"1rd7tu7djrs\":\"모세관에서 올라가는 물.\",\"1pmvs1tvq7e\":\"토양 속의 물\",\"1vmzbaatt70\":\"토양 속의 물.\",\"26n1mx0iaux\":\"색이 올라가는 꽃\",\"1r0gakn902w\":\"색이 올라가는 꽃.\",\"1diamx44isi\":\"응집력과 부착력 비교\",\"29516szyoki\":\"응집력과 부착력 비교.\",\"vy50ymo33w\":\"소금의 용해\",\"pmq9rxq1wk\":\"소금의 용해.\",\"ky5imdruns\":\"기름과 물\",\"1xbbqufnqky\":\"기름과 물.\",\"13qioiy4tab\":\"따뜻한 물에는 산소가 적게 녹는다\",\"1uqvmmkxwhq\":\"따뜻한 물에는 산소가 적게 녹는다.\",\"qzlgmqxj12\":\"혈액이 운반하는 것\",\"1w713sqtnqs\":\"혈액이 운반하는 것.\",\"1u8ydhkpex\":\"물과 공기 비교\",\"16hh7haajcb\":\"물과 공기 비교.\",\"wnxumjeaqr\":\"큰회색머리아비\",\"16yvzapc2m7\":\"큰회색머리아비.\",\"b03pbpvkzo\":\"고리무늬물범\",\"286aexhm5ip\":\"고리무늬물범.\",\"t78kdi01ey\":\"서식지 바꾸기\",\"1don3crl57r\":\"서식지 바꾸기.\",\"q0ukomldpo\":\"하늘에서 온 물\",\"1uf43xaqjs1\":\"하늘에서 온 물.\",\"1udt8g04989\":\"물의 지문\",\"24ihb9vr833\":\"물의 지문.\",\"1g3bl6e35ps\":\"골디락스 존\",\"kpm6k290k1\":\"골디락스 존.\",\"9inxfdtzt2\":\"엔셀라두스의 물줄기\",\"2axzjfug7bq\":\"엔셀라두스의 물줄기.\",\"a04e15t015\":\"우주에서 본 지구. 대부분 푸른 바다이고 흰 구름이 있음\",\"1sl4o0f19xu\":\"굽은 물 분자. 산소는 부분 음전하, 수소는 부분 양전하를 띰\",\"1n8mfk6kjqa\":\"네 개의 물 분자가 수소에서 산소로 그은 점선인 수소 결합으로 이어져 있음\",\"185d1o9foyp\":\"두 칸 그림: 한쪽은 실 한 가닥이 끊어져 10 kg 추가 바닥에 있고 '수소 결합 하나'라고 쓰여 있음. 다른 쪽은 굵은 밧줄이 1000 kg 추를 매달고 있고 '수십억 개의 수소 결합'이라고 쓰여 있음\",\"zsdzacbuqn\":\"연못의 수면에 서 있는 소금쟁이. 발이 수면을 살짝 누름\",\"1kayt6gyovc\":\"물속의 분자는 모든 방향으로 똑같이 당겨지고, 표면의 분자는 옆과 아래로만 당겨짐\",\"g362blpo7g\":\"잎에서 물이 증발하면서 물 분자의 사슬이 물관을 따라 끌려 올라감\",\"2l40gnj4gy\":\"꺾은선 그래프: 키 큰 나무에서 높이 올라갈수록 물관부의 압력이 절댓값이 더 큰 음수가 됨\",\"1kolu1wehkl\":\"물에 꽂은 유리관 세 개. 가장 가는 관에서 물이 가장 높이 올라감\",\"1xb4giv39j7\":\"뿌리털 가까이에 있는, 얇은 물의 막으로 덮인 토양 입자\",\"173hx5nuwsp\":\"파란 물감을 탄 물에 꽂아 두어 파랗게 변해 가는 흰 꽃\",\"ee50zz62zo\":\"물 분자 사이의 응집력과, 물과 표면 사이의 부착력을 비교한 카드\",\"27qj73i08nl\":\"소듐 이온과 염화 이온. 저마다 반대 부분 전하를 띤 쪽을 이온으로 향한 물 분자에 둘러싸여 있음\",\"2dpk4j97y1p\":\"물 위에 기름이 뜬 유리잔과 확대한 원: 위에는 지그재그 모양의 기름 분자, 아래에는 점선인 수소 결합으로 이어진 물 분자. '소수성인 기름', '친수성인 물', '끌어당기지 않음'이라고 쓰여 있음\",\"1sw3w73bj9b\":\"꺾은선 그래프: 온도가 올라가면 물에 녹는 산소의 양이 줄어듦\",\"11acd013v4y\":\"혈장에 녹은 물질, 적혈구의 산소, 지질단백질에 실린 지방을 나타낸 혈관\",\"2df64ip3qs2\":\"물과 공기의 물리적 성질 네 가지를 값으로 비교한 표\",\"1f166kdmrw7\":\"호수에서 헤엄치는 큰회색머리아비\",\"ilduj2gtkx\":\"해빙의 구멍에서 내다보는 고리무늬물범\",\"2fhd2cytjri\":\"움직여 보는 그림: 아비와 물범을 물과 공기로 옮겨 가며 부력, 저항, 열 손실이 바뀌는 것을 봄\",\"x183jviatn\":\"소행성이 뜨거운 젊은 지구에 부딪혀, 나중에 바다가 될 물을 가져옴\",\"2ct4va8urcp\":\"바닷물의 중수소와 수소의 비를 소행성, 혜성과 비교한 그래프\",\"ykjkztrokg\":\"별 둘레의 너무 뜨거운 곳, 알맞은 곳, 너무 차가운 곳. 지구는 가운데에 있음\",\"8pcvnho5l6\":\"위성 엔셀라두스에서 뿜어 나오는 수증기와 얼음 줄기\",\"1mxylhu10hv\":\"물을 생명의 매질이라고 하는 까닭은 무엇인가?\",\"18ni5xy4mb6\":\"모든 살아 있는 세포는 물 분자로만 이루어져 있다\",\"1arp4wirkyc\":\"생명 활동은 대부분 수용액에서 일어난다\",\"1tytll2vapo\":\"물 분자는 세포의 주된 화학 에너지원이다\",\"2aed3ggbzer\":\"물은 세포가 흡수할 수 있는 유일한 물질이다\",\"wqse6vuj78\":\"소금쟁이는 연못의 수면에 설 수 있다. 물의 어떤 성질 때문에 가능한가?\",\"3xx0te5s0i\":\"큰 부력\",\"iaf8i9h31k\":\"높은 비열\",\"23l172gyxy6\":\"극성 물질을 녹이는 능력\",\"1hl43wjfrf2\":\"표면 분자들의 응집력\",\"25sa6nf6uui\":\"물은 넓은 유리관보다 좁은 유리관에서 더 높이 올라간다. 이를 설명하는 것은 무엇인가?\",\"20m2vymkro8\":\"물이 유리에 부착하고 응집력이 물을 더 끌어 올린다\",\"at2v2mw22i\":\"물이 유리에 밀려나 좁은 관 위쪽으로 짜여 올라간다\",\"9ali4gpzee\":\"유리가 물을 데워 물이 위로 팽창한다\",\"12fr7b0b38b\":\"물이 유리를 녹여 관의 속이 일부 비게 된다\",\"uh47aqc2m\":\"염화 나트륨이 물에 녹는 까닭을 설명하는 특징은 무엇인가?\",\"25lpxtfp2cb\":\"물 분자는 비극성이어서 이온 사이에 끼어든다\",\"9xyypqmitq\":\"소듐 이온과 염화 이온은 모두 물에 밀려난다\",\"1492303xzhx\":\"이온은 물 분자에서 반대 전하를 띤 쪽을 끌어당긴다\",\"r0lrc8cw0e\":\"물은 소듐 이온, 염화 이온과 공유 결합을 형성한다\",\"tufk6wdh2j\":\"호수의 온도가 그 위 공기의 온도보다 훨씬 천천히 변하는 까닭을 설명하는 물의 성질은 무엇인가?\",\"14rl4ygin2h\":\"공기보다 높은 점성\",\"13f8c3fohh8\":\"낮은 밀도\",\"rulke0ej8f\":\"높은 열전도율\",\"218wpehozsw\":\"지구의 물이 소행성에서 왔다는 가설을 뒷받침하는 관찰은 무엇인가?\",\"r0sciylil5\":\"바닷물의 D/H 비는 많은 소행성에 있는 물의 비와 비슷하다\",\"1uk01mqtxr0\":\"오늘날 소행성은 과거보다 더 자주 지구에 충돌한다\",\"ug5ypmqth6\":\"지구는 행성으로 처음 만들어졌을 때 물을 간직할 만큼 차가웠다\",\"pn5etdgrk0\":\"대부분의 혜성은 바닷물과 D/H 비가 같다\",\"60h5py6ri7\":\"대부분의 과학자는 최초의 세포가 어디에서 생겼다고 생각하는가?\",\"46xdmkj66b\":\"마른 육지의 뜨거운 화산암 속\",\"lj5843dm5x\":\"대기 상층의 물방울 속\",\"1mw7pojjfo9\":\"물속, 아마도 바다\",\"4razq08p4v\":\"초기 지구의 극지방 얼음 속\",\"26xawrpmo8x\":\"물 분자에 부분 전하가 생기는 원인은 무엇인가?\",\"algrqvhun3\":\"수소 원자가 전자를 산소 원자에 준다\",\"ikbddz99pp\":\"산소가 수소보다 공유 전자를 더 강하게 끌어당긴다\",\"wirxnb4n71\":\"물 분자가 다른 분자에서 전자 하나를 더 얻었다\",\"1vfv6fma0u6\":\"수소 원자는 산소 원자보다 크고 전하를 더 많이 지닌다\",\"247c4xg5wpj\":\"그림은 물 분자 네 개를 나타낸다. 결합 P는 한 분자 안의 산소와 수소 사이의 실선이다. 결합 Q는 한 분자의 수소와 다른 분자의 산소 사이의 점선이다. P와 Q를 바르게 나타낸 것은 무엇인가?\",\"1m4xgb2dxwk\":\"P: 공유 결합. Q: 수소 결합\",\"1dyves8mydl\":\"P: 수소 결합. Q: 공유 결합\",\"1847gw74gwe\":\"P: 이온 결합. Q: 수소 결합\",\"1v3q6xvglz0\":\"P: 공유 결합. Q: 이온 결합\",\"238cw3zyv1e\":\"메테인(CH₄)에서 탄소와 수소는 전자를 거의 똑같이 공유한다. 물 분자끼리는 수소 결합을 할 수 있는데 메테인 분자끼리는 할 수 **없는** 까닭은 무엇인가?\",\"1yd4kkaiig4\":\"메테인 분자는 물 분자보다 훨씬 크다\",\"2et6nj535ew\":\"메테인은 물 분자보다 수소 원자가 많다\",\"tahpm64b0i\":\"메테인에는 공유 결합이 있지만 물에는 이온 결합이 있다\",\"18m0gr9vg83\":\"메테인에는 다른 분자를 끌어당길 부분 전하가 없다\",\"aul2h2rsu5\":\"물 분자의 응집력 때문에 나타나는 결과를 모두 고른 것은 무엇인가?\",\"234b2050wm2\":\"I. 곤충이 연못의 수면에 설 수 있다\",\"1z3wdip42uv\":\"II. 물관의 물기둥이 장력을 받아도 끊어지지 않는다\",\"23g5qi4clio\":\"III. 기름이 물 위에 따로 층을 이루어 뜬다\",\"1qqql34f3g8\":\"I만\",\"qxmpmz3ibd\":\"I과 II만\",\"207ktk1ewyc\":\"II와 III만\",\"27ljv9uw7hg\":\"I, II, III\",\"2fla640efi5\":\"물관의 벽은 리그닌으로 두꺼워져 있다. 이렇게 두꺼워야 하는 까닭을 가장 잘 설명한 것은 무엇인가?\",\"rcjv4tle07\":\"안의 물이 높은 압력을 받아 바깥으로 민다\",\"slqq5anpv4\":\"리그닌은 소수성이어서 물이 물관에서 나가지 못하게 한다\",\"1699snsv8op\":\"장력을 받는 물이 벽을 안쪽으로 당겨 벽이 찌그러질 수 있다\",\"ngstqq016h\":\"리그닌이 물과 반응해 물기둥에 응집력이 생기게 한다\",\"24uhc1w9ess\":\"물\",\"h7cegvop91\":\"부착력이란 무엇인가?\",\"bd7pm8fa9i\":\"물과 다른 극성 물질 사이의 인력\",\"ud830sqtzg\":\"같은 물질의 분자 사이의 인력\",\"rzbqj2u37\":\"물과 비극성 물질 사이의 반발력\",\"bvs89fjejk\":\"묽은 용액에서 진한 용액으로 물이 이동하는 것\",\"1y0x8h1u2h8\":\"물에 **가장 덜** 녹는 물질은 무엇인가?\",\"1tkmiguh0nb\":\"포도당\",\"9cg53jrl70\":\"염화 나트륨\",\"htzos6eocb\":\"아미노산\",\"18gt33wzrgs\":\"중성지방\",\"7eumr31rc5\":\"소수성이기 **때문에** 기능을 할 수 있는 분자를 모두 고른 것은 무엇인가?\",\"2gb1gwi8qh4\":\"I. 잎 큐티클의 왁스\",\"1bif07v7473\":\"II. 세포막 인지질의 꼬리\",\"wa36c6o2zc\":\"III. 혈장의 포도당\",\"5s1vrw5fd4\":\"II만\",\"1r5r7ehmbgi\":\"온도 / °C\",\"28zu5fc7nf3\":\"부력이란 무엇인가?\",\"1cd0k6zeqn4\":\"유체 속을 지나는 물체의 움직임에 대한 유체의 저항\",\"ci5d9scf33\":\"유체가 그 속의 물체를 위로 미는 힘\",\"1etjrissk9i\":\"열이 물체에서 유체로 전해지는 속도\",\"1m7ipbyvhwx\":\"유체의 온도를 1 °C 높이는 데 필요한 에너지\",\"1y1frrlp2xn\":\"표는 세 물질의 열전도율을 나타낸다.\",\"1x4da3z2hq7\":\"물질\",\"fwji799hh3\":\"열전도율 / W m⁻¹ K⁻¹\",\"10a4spww3v5\":\"체지방(지방층)\",\"1j3ybzcjg06\":\"공기\",\"1o57kqm6910\":\"열은 공기보다 물에서 대략 몇 배 빨리 전해지는가?\",\"1i8qrrmrquo\":\"23배\",\"1gpaybq0z4e\":\"3배\",\"16xl52h8msk\":\"0.04배\",\"m8ijoahvm2\":\"230배\",\"1eijlw5cv59\":\"지구가 물을 간직하는 데 도움이 되는 요인을 모두 고른 것은 무엇인가?\",\"1l6uopx3wa8\":\"I. 지구의 중력이 대기를 붙잡아 둔다\",\"1672axpg1id\":\"II. 표면 온도가 수증기가 응결할 만큼 낮다\",\"ceq6sokx9x\":\"III. 지구가 물이 끓어 없어질 만큼 태양에 가깝다\",\"1csa5ccj5qo\":\"D/H 비 / × 10⁻⁴\",\"t80o7vluqq\":\"혜성 67P\",\"ih2h5vpgbu\":\"그림은 별 하나와 행성 세 개를 나타낸다. 행성 X는 \\\"너무 뜨거운\\\" 구역 안에서, 행성 Y는 생명 가능 지대 안에서, 행성 Z는 생명 가능 지대 밖의 별에서 먼 곳에서 돈다. 옳은 것은 무엇인가?\",\"1xuioq6nyvb\":\"열을 가장 많이 받는 행성 X에만 액체 물이 있을 수 있다\",\"17mzga3ijes\":\"행성 Y의 표면에 액체 물이 있을 수 있다\",\"mars63ag5m\":\"행성 Z는 차가우므로 반드시 액체 물이 있다\",\"zaz22waw8d\":\"세 행성 모두 표면에 액체 물이 있을 것이다\",\"gsvgmdrxf4\":\"**가상 자료.** 아래에 암석으로 된 외계 행성 네 개를 나타냈다.\",\"1rvebdsblwe\":\"행성\",\"19juadr3g6p\":\"평균 표면 온도 / °C\",\"25bq1e3c0q2\":\"대기\",\"9e60svyyir\":\"두꺼움\",\"2gbggujxcvs\":\"없음\",\"1ux178c1gxi\":\"얇음\",\"1gbu3e3w6w\":\"표면에 액체 물이 있을 가능성이 가장 높은 행성은 무엇인가?\",\"19mf2xwrqbh\":\"P. 두꺼운 대기가 물을 가두기 때문이다\",\"1pyitlw8qek\":\"Q. 온도가 지구와 가장 비슷하기 때문이다\",\"23hkzve0ycs\":\"R. 얼음을 여러 곳에서 볼 수 있기 때문이다\",\"u682t8dt4s\":\"S. 온도가 알맞고 대기가 있기 때문이다\",\"21rnvpxlljl\":\"생명은 물에서 시작되었고, 거의 모든 물질대사 반응은 지금도 물에 녹은 상태에서 일어난다. 물은 에너지원이 아니므로 그 보기는 틀렸다.\",\"1z83ceg5ti9\":\"표면 분자 사이의 응집력이 표면 장력을 만들어 작고 가벼운 동물을 떠받친다. 부력은 표면에 선 다리가 아니라 물에 잠긴 물체에 작용한다.\",\"p0j3lgy6v0\":\"물은 극성인 유리와 수소 결합을 하고(부착력), 응집력이 뒤따르는 물을 위로 끌어 올린다. 유리는 극성이므로 물은 유리에 밀려나지 않고 끌린다.\",\"t3u948grz2\":\"Na⁺은 δ– 산소를, Cl⁻은 δ+ 수소를 끌어당기므로 이온이 물에 둘러싸여 떨어진다. 이온과는 공유 결합이 형성되지 않으므로 그 보기는 틀렸다.\",\"58kxe5li6s\":\"물은 온도를 바꾸는 데 에너지가 많이 필요하므로 호수는 천천히 데워지고 식는다. 높은 열전도율은 열이 물을 빨리 지나가게 할 뿐, 물의 온도를 일정하게 유지하지 않는다.\",\"2kuuso47es\":\"중수소와 수소의 비는 지문 같은 역할을 하며, 탄소가 풍부한 소행성과 일치한다. 측정한 혜성은 대부분 바닷물보다 D/H 비가 높으므로 그 보기는 틀렸다.\",\"cvcsdlhu\":\"생명의 화학은 물에서 진화했으며, 최초의 세포는 초기 바다에서 생긴 것으로 여겨진다. 마른 육지의 화산암에는 최초의 반응에 필요한 액체 물이 없다.\",\"15xsbu2p1w8\":\"전자가 똑같이 공유되지 않아 산소는 약한 음전하를, 수소는 약한 양전하를 띤다. 전자가 완전히 옮겨 가는 것은 아니다. 그러면 극성 공유 결합이 아니라 이온이 생긴다.\",\"ahlsigvo7c\":\"한 분자 안의 원자는 공유 결합으로 전자를 공유하고, 서로 다른 분자 사이의 인력은 수소 결합이다. 두 이름을 바꾸어 쓰는 것이 가장 흔한 실수이다.\",\"1iz8hj0kqd9\":\"수소 결합에는 δ+ 수소와 산소 같은 δ– 원자가 필요하다. 메테인은 전자를 똑같이 공유하므로 부분 전하가 없다. 두 분자 모두 공유 결합을 하므로 이온 결합이라고 한 보기는 틀렸다.\",\"diml3wc1yv\":\"응집력은 표면 장력을 만들고 물관의 물기둥이 이어지게 한다. 기름이 분리되는 것은 기름과 물 사이의 응집력이 아니라 기름이 소수성이기 때문이므로, 세 가지가 모두 든 보기는 틀렸다.\",\"63rynsy7d5\":\"물관의 물은 음압을 받아 위로 끌려 올라가므로, 벽은 안쪽으로 빨려 들지 않게 버텨야 한다. 물이 높은 양압을 받는 것이 아니므로 바깥으로 민다는 생각은 틀렸다.\",\"1b3spdx22nn\":\"부착력은 물이 유리나 셀룰로스처럼 극성이거나 전하를 띤 다른 물질에 달라붙는 것이다. 같은 물질의 분자 사이의 인력은 응집력이다.\",\"1bgzywb6qm6\":\"지방은 비극성(소수성)이므로 물 분자가 끌리지 않는다. 포도당은 극성이고 쉽게 녹는다.\",\"f4q769zoyb\":\"왁스는 물이 나가지 못하게 하고, 막의 소수성 중심부는 이온을 막는 장벽이다. 포도당은 친수성이며 물에 녹기 때문에 기능을 하므로, 세 가지가 모두 든 보기는 틀렸다.\",\"ja98hjiq7i\":\"부력은 물체가 밀어낸 유체의 무게와 같다. 유체 속을 지나는 움직임에 대한 저항은 점성 때문에 생긴다.\",\"ntqf33dgyw\":\"0.60 ÷ 0.026 ≈ 23. 3이라는 값은 물을 공기가 아니라 지방과 비교한 것이다.\",\"tnj8q6wuga\":\"중력은 대부분의 물이 빠져나가지 못하게 하고, 응결한 물은 수증기보다 간직하기 쉽다. 끓으면 물이 유지되지 않고 없어지므로, 세 가지가 모두 든 보기는 틀렸다.\",\"2ej54yy0uk8\":\"생명 가능 지대에서는 표면 온도가 액체 물이 있을 수 있는 범위일 수 있다. 행성 X는 너무 뜨거운 구역에 있어 표면의 물이 끓어 없어진다.\",\"2dtnez2bwng\":\"액체 물이 있으려면 알맞은 온도와, 물이 우주로 증발하지 않게 하는 대기가 필요하다. 행성 Q는 온도는 알맞지만 대기가 없으므로 물을 잃는다.\",\"ahr8e0m038\":\"조금 아쉬워요. 세포에는 단백질과 DNA처럼 물에 녹거나 떠 있는 다른 분자도 많이 있어요.\",\"zrariywpzy\":\"세포 안의 물에서는 어떤 일이 일어날까요?\",\"119kektg8v0\":\"정답이에요. 생명은 물에서 시작되었고, 생명의 반응은 지금도 대부분 물에 녹은 상태로 일어나요.\",\"1sa6biwdniv\":\"조금 아쉬워요. 세포는 물이 아니라 포도당 같은 양분 분자에서 에너지를 얻어요.\",\"hxzszgylhx\":\"호흡은 어디에서 에너지를 얻을까요?\",\"2gl5na0j8ds\":\"조금 아쉬워요. 세포는 포도당과 이온 같은 여러 물질을 흡수해요.\",\"1whfnywbiog\":\"물은 그 물질들에 어떤 일을 할까요?\",\"1z6zsn3pkzw\":\"조금 아쉬워요. 부력은 물속에 있는 물체에 작용해요. 소금쟁이는 수면 위에 서 있어요.\",\"o274z4dhud\":\"무엇이 수면을 막처럼 작용하게 할까요?\",\"1j7n4yex1uw\":\"조금 아쉬워요. 비열은 떠받치는 것이 아니라 온도 변화와 관계있어요.\",\"2fuutcj1xj4\":\"표면에 있는 분자 사이의 결합을 생각해 보세요.\",\"gw23xvmaf3\":\"조금 아쉬워요. 녹는 것은 아무것도 떠받치지 못해요.\",\"1xgpcrrh43x\":\"어떤 인력이 물 분자들을 서로 붙들고 있을까요?\",\"1n4m2e3dkvw\":\"정답이에요. 응집력은 표면 장력을 만들고, 표면 장력은 작고 가벼운 동물을 떠받쳐요.\",\"15o8h647bl9\":\"정답이에요. 부착력이 물을 벽을 따라 끌어 올리고, 응집력이 나머지 물을 뒤따라 끌어 올려요.\",\"dqi9vhfvpc\":\"조금 아쉬워요. 유리는 극성이므로 물을 밀어내지 않고 끌어당겨요.\",\"7vdp5533u6\":\"유리는 극성일까요, 비극성일까요?\",\"euwr89fce8\":\"조금 아쉬워요. 물은 어떤 온도에서도 올라가요. 유리에 끌리는 인력 때문이에요.\",\"26szntjfh4o\":\"물과 유리 사이에는 어떤 인력이 작용할까요?\",\"105af0j3urp\":\"조금 아쉬워요. 유리는 물에 녹지 않아요.\",\"j0ee9joely\":\"물은 유리에 달라붙어요. 이것을 무엇이라고 할까요?\",\"nhxg0cyc4\":\"조금 아쉬워요. 물은 극성이에요. 그래서 이온을 끌어당겨요.\",\"53qqcv35rl\":\"물 분자의 어느 쪽이 Na⁺을 향할까요?\",\"1iv20rdy9dd\":\"조금 아쉬워요. 두 이온은 모두 물 분자에서 반대 전하를 띤 쪽을 끌어당겨요.\",\"15nosylc77y\":\"반대 전하는 서로 끌어당겨요.\",\"1j6vpvauakj\":\"정답이에요. Na⁺은 δ– 산소를, Cl⁻은 δ+ 수소를 끌어당기므로, 이온들이 물에 둘러싸여 떨어져 나와요.\",\"fftuaa8vyt\":\"조금 아쉬워요. 이 인력은 전자를 공유하는 것이 아니라 전하 사이에 작용해요.\",\"a41fiiarki\":\"녹을 때 새로운 공유 결합이 생길까요?\",\"3jp4s7ypya\":\"조금 아쉬워요. 점성은 온도가 아니라 흐름에 대한 저항과 관계있어요.\",\"2gdp18gd7ar\":\"에너지와 온도 변화에 대한 성질은 무엇일까요?\",\"1q0xo9m1mev\":\"조금 아쉬워요. 물은 공기보다 밀도가 훨씬 크지만, 밀도는 온도에 대한 성질이 아니에요.\",\"46ddlulpov\":\"물을 데우는 데 에너지가 얼마나 필요한지 생각해 보세요.\",\"1079spfw1sa\":\"조금 아쉬워요. 열전도율이 높으면 열이 빨리 전달돼요. 온도를 일정하게 유지해 주지는 않아요.\",\"179jnbymw18\":\"온도 변화를 막아 주는 성질은 무엇일까요?\",\"evnm7z8j35\":\"정답이에요. 물은 온도가 변하려면 에너지가 많이 필요하므로, 호수는 천천히 데워지고 천천히 식어요.\",\"2f1fcjhglmv\":\"정답이에요. D/H 비는 지문과 같아요. 바닷물의 비는 탄소가 풍부한 소행성과 일치해요.\",\"1lh7a6jxniu\":\"조금 아쉬워요. 충돌은 초기 태양계에서 훨씬 자주 일어났어요.\",\"gsgn048zsz\":\"충돌이 가장 심했던 때는 언제일까요?\",\"1jjjkv2095z\":\"조금 아쉬워요. 갓 생긴 지구는 너무 뜨거워서 물을 유지할 수 없었어요.\",\"uice4l1jnk\":\"과학자들은 왜 물이 나중에 왔다고 생각할까요?\",\"1n6ff4pfooh\":\"조금 아쉬워요. 측정한 혜성은 대부분 D/H 비가 더 높아요.\",\"18w6n98wnhq\":\"D/H 그래프에서 혜성과 소행성을 비교해 보세요.\",\"bb3jg7425n\":\"조금 아쉬워요. 생명의 첫 화학 반응에는 액체 상태의 물이 필요했어요.\",\"1zeqbe1t8v6\":\"세포의 반응은 어떤 매질에서 일어날까요?\",\"11shl5sn1n6\":\"조금 아쉬워요. 과학자들은 생명이 지구의 물속에서 시작되었다고 생각해요.\",\"13uxqmee5tl\":\"가장 물이 많이 모인 곳을 생각해 보세요.\",\"25bscmt341i\":\"정답이에요. 최초의 세포는 초기의 바다에서 생겼다고 여겨져요.\",\"p4r1j1qgc\":\"조금 아쉬워요. 갓 생긴 지구는 뜨거웠고, 반응에는 액체 상태의 물이 필요해요.\",\"2dykemhkzcu\":\"액체 상태의 물일까요, 고체 상태의 물일까요?\",\"2ed7drhpveg\":\"조금 아쉬워요. 전자는 내주는 것이 아니라 공유하는 거예요. 전자를 내주면 이온이 돼요.\",\"1lhpav3a8c6\":\"전자를 공유할까요, 옮겨 줄까요?\",\"123n9a1f8w2\":\"정답이에요. 전자를 고르지 않게 공유하므로 산소는 δ–, 수소는 δ+가 돼요.\",\"245td6a591l\":\"조금 아쉬워요. 물 분자는 전체적으로 전하를 띠지 않아요.\",\"26byisry7qg\":\"분자 안에서 공유 전자는 어떻게 될까요?\",\"g4j13aifyf\":\"조금 아쉬워요. 산소가 더 크고 전자를 더 세게 끌어당겨요.\",\"28fowtceqva\":\"어느 원자가 전자를 끌어당길까요?\",\"1rba5048qiu\":\"정답이에요. 분자 안에는 공유 결합, 분자 사이에는 수소 결합이 있어요.\",\"en6s0m5721\":\"조금 아쉬워요. 둘을 바꾸어 썼어요. 한 분자 안의 결합은 공유 결합이에요.\",\"1qatve0v6h1\":\"서로 다른 분자 사이의 결합은 무엇일까요?\",\"1ced0a0qhhh\":\"조금 아쉬워요. 물 분자 안의 원자들은 전자를 공유하고, 이온은 없어요.\",\"kekrihp24c\":\"전자를 공유하면 어떤 결합이 될까요?\",\"aze03w8pa3\":\"조금 아쉬워요. 물 분자는 이온 결합이 아니라 수소 결합으로 서로 끌어당겨요.\",\"16zy6l4zrhl\":\"δ+ H와 δ– O 사이에는 어떤 인력이 작용할까요?\",\"24e7ymi4i9a\":\"조금 아쉬워요. 크기 때문이 아니라 전하 때문이에요.\",\"cqn59soxuh\":\"수소 결합이 생기려면 무엇이 필요할까요?\",\"1wp7g3nt28k\":\"조금 아쉬워요. 수소에 δ+ 전하가 없으면 수소의 수는 중요하지 않아요.\",\"1130jyyyrr6\":\"메테인의 결합은 극성일까요?\",\"2rj9cta74h\":\"조금 아쉬워요. 메테인과 물에는 모두 공유 결합이 있어요.\",\"6oyjz1yfnk\":\"어느 결합이 극성일까요?\",\"zok7j60fo7\":\"정답이에요. 전자를 고르게 공유하면 δ+나 δ–가 생기지 않으므로 수소 결합도 생기지 않아요.\",\"2haq47vilq\":\"일부만 맞았어요. 표면 장력도 한 가지 결과이지만 하나가 더 있어요.\",\"1rmkxtgauv1\":\"물은 물관에서 어떻게 끊어지지 않고 한 기둥으로 있을까요?\",\"23cm3x9a9hw\":\"정답이에요. 응집력은 표면 장력을 만들고 물관의 물기둥이 끊어지지 않게 해요. 기름이 분리되는 것은 소수성이기 때문이에요.\",\"129njzxnn1x\":\"조금 아쉬워요. 기름이 분리되는 것은 소수성 물질의 성질이고, 수면 위의 곤충은 응집력에 의지해요.\",\"1x5etpdei5v\":\"물과 물 사이의 인력과 관계있는 설명은 무엇일까요?\",\"1e7ok8t5vzf\":\"조금 아쉬워요. 기름이 뜨는 것은 기름과 물 사이의 응집력 때문이 아니에요.\",\"21kkp6mbt88\":\"기름은 물에 끌릴까요?\",\"1gexiy56v9n\":\"조금 아쉬워요. 물관의 물은 압력이 높은 것이 아니라 장력(음압)을 받고 있어요.\",\"1ptq067lqdh\":\"물은 물관에서 밀려 올라갈까요, 끌려 올라갈까요?\",\"1kig3k0vmbg\":\"조금 아쉬워요. 가장 큰 문제는 새는 것이 아니라 찌그러지는 거예요.\",\"15jr90yllwu\":\"장력은 관의 벽에 어떤 영향을 줄까요?\",\"1snwgstnkh5\":\"정답이에요. 벽이 튼튼해서 물관이 안쪽으로 찌그러져 막히지 않아요.\",\"15vxe52atxe\":\"조금 아쉬워요. 응집력은 물 분자 사이의 수소 결합에서 나와요.\",\"kiq0ktkwuc\":\"물에 응집력이 있는 까닭은 무엇일까요?\",\"6y4uy920y7\":\"정답이에요. 부착력은 물이 극성이거나 전하를 띤 다른 물질에 달라붙는 거예요.\",\"2a97sz85oil\":\"조금 아쉬워요. 그것은 응집력이에요.\",\"84wh9pjcbo\":\"응집력은 같은 분자끼리, 부착력은 다른 물질에 달라붙는 힘이에요.\",\"4uwmmqpz6h\":\"조금 아쉬워요. 비극성 물질은 물을 밀어내지 않아요. 그저 끌어당기지 않을 뿐이에요.\",\"22j30p0pi9b\":\"부착력은 끌어당기는 힘이에요.\",\"cpo0nct7fv\":\"조금 아쉬워요. 그것은 삼투에 대한 설명이에요.\",\"x33sozsanq\":\"물이 표면에 달라붙는 것을 무엇이라고 할까요?\",\"1n5fg1r90wl\":\"조금 아쉬워요. 포도당은 극성이어서 잘 녹아요.\",\"15rp0sheo3t\":\"비극성 물질은 무엇일까요?\",\"239lx2eevvg\":\"조금 아쉬워요. 소금은 물에 잘 녹는 이온으로 이루어져 있어요.\",\"ik5rbp5k5x\":\"소수성 물질을 찾아보세요.\",\"1rsywa39lj2\":\"조금 아쉬워요. 아미노산은 전하를 띠고 물에 녹아요.\",\"ap78iqxnh2\":\"이 가운데 지질은 무엇일까요?\",\"1196qrqgatl\":\"정답이에요. 지방은 비극성이므로 물이 끌리지 않아요.\",\"1wy50pxk1lf\":\"일부만 맞았어요. 왁스는 소수성이어서 쓸모 있지만, 여기에는 그런 분자가 하나 더 있어요.\",\"tqtx1hg1st\":\"막의 가운데를 생각해 보세요.\",\"qdqnkv6dyj\":\"일부만 맞았어요. 막의 안쪽도 쓸모 있지만, 여기에는 그런 분자가 하나 더 있어요.\",\"1v860gwb2jb\":\"잎이 물을 잃는 것을 생각해 보세요.\",\"2g3l0p4pk40\":\"정답이에요. 왁스와 막의 꼬리는 소수성이어서 제 기능을 해요. 포도당은 녹아야 운반될 수 있어요.\",\"s8nz3uzfok\":\"조금 아쉬워요. 포도당은 친수성이에요. 혈장에 녹기 때문에 제 기능을 해요.\",\"1pyw7xnf5sq\":\"포도당은 소수성일까요?\",\"224vckg42q0\":\"조금 아쉬워요. 그것은 점성(저항)에 대한 설명이에요.\",\"1pz04a4azvj\":\"위로 밀어 올리는 힘은 무엇일까요?\",\"1tgshi3fi1i\":\"정답이에요. 부력은 밀려난 유체의 무게와 같아요.\",\"2ccscm3sy9c\":\"조금 아쉬워요. 그것은 열전도율에 대한 설명이에요.\",\"awkuxgo7ao\":\"물체가 뜨는 데 도움이 되는 성질은 무엇일까요?\",\"v5jt3iav3v\":\"조금 아쉬워요. 그것은 비열이에요.\",\"k0ffkde6yi\":\"정답이에요. 0.60 ÷ 0.026 ≈ 23.\",\"29znyzk76ks\":\"조금 아쉬워요. 3은 물을 공기가 아니라 지방과 비교한 값이에요.\",\"1sdqapgx6ot\":\"물의 값을 공기의 값으로 나누세요.\",\"yhx3w1bhnk\":\"공기를 물로 나누었어요. 문제는 물이 몇 배 빠른지 묻고 있어요.\",\"1rawgz62tsa\":\"더 큰 값을 위에 놓으세요.\",\"2929nneluba\":\"소수점 자리를 확인하세요. 0.60 ÷ 0.026은 약 23이에요.\",\"2dxmypivy76\":\"계산기로 0.60 ÷ 0.026을 계산해 보세요.\",\"1cf1jpkjut2\":\"일부만 맞았어요. 중력도 한 가지 요인이지만 하나가 더 있어요.\",\"26abqox8678\":\"물이 유지되려면 어떤 상태여야 할까요?\",\"374bs2f5e9\":\"일부만 맞았어요. 온도도 중요하지만 다른 요인도 중요해요.\",\"hvl1lr42k5\":\"무엇이 기체가 우주로 빠져나가지 못하게 할까요?\",\"23lf1xrquol\":\"정답이에요. 중력은 대기를 붙잡고, 온도가 낮으면 물이 응결할 수 있어요.\",\"3qehoocafz\":\"조금 아쉬워요. 물이 끓으면 유지되지 않고 빠져나가요.\",\"1i7c3nfpox9\":\"물이 끓으면 물을 유지하는 데 도움이 될까요, 방해가 될까요?\",\"42wfaprf68\":\"조금 아쉬워요. 너무 뜨거운 구역에서는 물이 끓어 없어져요.\",\"kttdvnz18q\":\"\\\"딱 알맞은\\\" 구역은 어디일까요?\",\"716b8dga03\":\"정답이에요. 생명 가능 지대에서는 온도가 액체 상태의 물이 있기에 알맞을 수 있어요.\",\"11fk8yh19ug\":\"조금 아쉬워요. 별에서 멀면 표면의 물이 얼어요.\",\"ubcoe12m7n\":\"물이 매우 차가우면 어떻게 될까요?\",\"skrxaa2r2u\":\"조금 아쉬워요. 생명 가능 지대만 온도가 알맞아요.\",\"1z7rs4vr6sq\":\"세 구역을 비교해 보세요.\",\"19vseucnspv\":\"조금 아쉬워요. 460 °C에서는 물이 끓어요.\",\"2evs0axylfa\":\"대기뿐 아니라 온도도 확인하세요.\",\"1a67lswvhef\":\"온도는 맞았어요. 하지만 대기가 없으면 물이 빠져나가요.\",\"88u1hrsm67\":\"대기는 어떤 일을 할까요?\",\"2bessrgvb8n\":\"조금 아쉬워요. 얼음은 고체예요. 문제는 액체 상태의 물을 묻고 있어요.\",\"lsiqt2aloq\":\"−120 °C는 어는점보다 높을까요?\",\"23ooukwm9m5\":\"정답이에요. 액체 상태의 물이 있을 수 있는 온도이고, 물을 붙잡아 둘 대기도 있어요.\",\"4fvuf6smw6\":\"극성인 물 분자: 산소는 부분 음전하, 수소는 부분 양전하를 띠며, 결합각은 104.5°\",\"cfjxyls3fe\":\"산소(oxygen)\",\"12yy0cxsfrt\":\"수소\",\"1q6jxf839nc\":\"극성 공유 결합\",\"1txmzfw9vrl\":\"공유한 전자는 산소 가까이에 더 오래 머문다\",\"1ksm72fl2zr\":\"네 개의 물 분자가 수소에서 산소로 그은 점선으로 나타낸 수소 결합으로 이어져 있음\",\"1ti41p9jscl\":\"수소 결합(hydrogen bond)\",\"uhjsdzlns9\":\"공유 결합(covalent bond)\",\"1qgx02b5vcx\":\"점선: 수소 결합(분자 사이). 실선: 공유 결합(분자 안)\",\"1mr11gghjxq\":\"약한 연결이 많으면: 실 한 가닥과 밧줄\",\"1kibdan8t16\":\"10 kg\",\"g65lo40ijv\":\"뚝!\",\"1j45jkr3mhf\":\"수소 결합 하나\",\"d3bmggixxo\":\"1000 kg\",\"snr87vyvk8\":\"수십억 개의 수소 결합\",\"1zamue2sfle\":\"버틴다!\",\"1eii0q1055x\":\"하나하나는 약하지만 함께하면 강하다.\",\"2o7pkpv4s5\":\"표면 장력: 표면의 분자는 옆과 안쪽으로 당겨지고, 안쪽의 분자는 모든 방향으로 똑같이 당겨짐\",\"242gqtld3d4\":\"공기\",\"fvac4t57w5\":\"물\",\"1jxfcdw57v1\":\"표면의 분자:\",\"243zf0ckiml\":\"옆과 안쪽으로 당겨짐\",\"24t97b1156y\":\"안쪽의 분자: 모든 방향으로 똑같이 당겨짐\",\"23u6vpuxx1k\":\"위쪽에는 끌어당길 물 분자가 없음\",\"2e9hf3fz9bf\":\"증산이 당기는 힘: 물 분자의 사슬이 물관을 따라 위로 끌려 올라감\",\"1vbhnly960r\":\"토양\",\"1r5vm1r5rjr\":\"잎\",\"2g4sxj85sa0\":\"공기 틈(air space)\",\"w4pjmj6l71\":\"기공(stoma)\",\"27c67ssan4i\":\"물관부(xylem)\",\"7bc5bdw4dt\":\"물관\",\"2f1m5u1n7zq\":\"토양 속의 뿌리\",\"xzl4xqb871\":\"증발(evaporation)\",\"j827gap8r0\":\"물이 들어옴\",\"287x7ftahsi\":\"장력(tension)\",\"127bqw9dwqp\":\"(끌려 올라감)\",\"2312vsq7lie\":\"응집력:\",\"7eba9xdwt3\":\"수소 결합\",\"ts0tgz72gk\":\"키 큰 미국삼나무에 대한 연구를 본뜬 가상 자료\",\"osb2num9wg\":\"동트기 전 물관부의 압력 / MPa\",\"22y7q1x381q\":\"지면에서의 높이 / m\",\"1z7qqofas0o\":\"물기둥이 끊어지기 시작함\",\"1b7ypntxr8b\":\"모세관 현상: 부착력과 응집력으로 가장 가는 유리관에서 물이 가장 높이 올라감\",\"15l1zopqcwd\":\"물이 담긴 접시\",\"1h11ibeb0r8\":\"굵음\",\"1nayubou11x\":\"보통\",\"v4vh8e1fhp\":\"가늚\",\"rdv6wxi4mp\":\"가장 높이 올라감\",\"581ytxwss4\":\"메니스커스\",\"17prgm68wyw\":\"유리에 대한 부착력\",\"7j4mu6rsoe\":\"응집력(cohesion)\",\"1h3tusk2asq\":\"토양의 단면: 음전하를 띤 토양 입자가 얇은 물의 막을 붙들고, 그 사이에 공기가 든 틈이 있으며, 뿌리털이 뻗어 들어와 있고, 물이 모세관 현상으로 젖은 토양에서 마른 토양으로 이동함\",\"1gbm04gijaq\":\"물은 토양 입자에 달라붙고, 젖은 토양에서 마른 토양으로 이동한다\",\"5u49ssz2xz\":\"모세관 현상: 젖은 곳 → 마른 곳\",\"10nli87h1jl\":\"젖음\",\"62n62yollf\":\"마름\",\"1f1sep1j3c0\":\"토양 입자(– 전하)\",\"67pwqlscac\":\"물의 막\",\"24iqvtegith\":\"뿌리털\",\"28vgwj6isrn\":\"응집력은 물 분자끼리 끌어당기는 힘이고, 부착력은 물과 극성 표면이 끌어당기는 힘이다\",\"1o8v4xzm03m\":\"물 – 물\",\"9i7jguyusi\":\"셀룰로스 / 유리\",\"1hwtr5ie5r5\":\"물 – 극성이거나 전하를 띤 표면\",\"25k60ja7soo\":\"모세관 현상에는 둘 다 필요하다: 부착력이 끌어 올리고 응집력이 뒤따른다\",\"1kk22iqi6dp\":\"소금의 용해: 물 분자가 소듐 이온은 산소를 안쪽으로, 염화 이온은 수소를 안쪽으로 향해 둘러쌈\",\"3qr7gpmb2f\":\"Na⁺\",\"12wng4dbai1\":\"소듐 이온: 산소 쪽이 이온을 향함\",\"5fyb52rkoo\":\"Cl⁻\",\"1j9ogt3yr5j\":\"염화 이온: 수소 쪽이 이온을 향함\",\"1h0bpmeijwo\":\"이온마다 물 분자의 껍질(수화 껍질)에 둘러싸여 있다\",\"18jc6dmwg2x\":\"기름\",\"1fxd91psh7p\":\"소수성인 기름\",\"13y49qt5rpl\":\"친수성인 물\",\"1leci3c4afi\":\"끌어당기지 않음\",\"1vb7qt1ri78\":\"수소 결합 - - -\",\"21em7o5hsms\":\"물 분자는 서로 결합하고 기름은 끼워 주지 않는다.\",\"crtinjmg3g\":\"실제 값의 근삿값: 해수면 기압에서의 민물\",\"1xkp8375g0g\":\"포화 상태의 용존 O₂ / mg dm⁻³\",\"1kpm04i6mmb\":\"체온 37 °C\",\"1rublv5p0d1\":\"혈관의 안쪽: 혈장은 녹아 있는 포도당, 아미노산, 소듐 이온, 염화 이온, 요소를 운반하고, 적혈구는 대부분의 산소를 헤모글로빈에 결합해 운반하며, 지질단백질은 지방과 콜레스테롤을 운반함\",\"1rcrgeg313v\":\"혈장(대부분 물)은 두 가지 방법으로 물질을 운반한다\",\"202vd2z2l0g\":\"혈관 벽\",\"10qgxe9ntvd\":\"포도당\",\"1lvcl4jftqj\":\"아미노산\",\"25o1w23wb9f\":\"요소(urea)\",\"1mhivgfuns1\":\"혈장에 녹음(극성이거나 전하를 띰)\",\"1p4yuqg1m0n\":\"적혈구: 대부분의 산소가\",\"29ahsz7vy3v\":\"헤모글로빈에 결합함\",\"2cguuxr08i1\":\"지방\",\"1me01v8yuic\":\"지질단백질: 지방과\",\"20rswdam024\":\"콜레스테롤을 담음\",\"26lpkedhoav\":\"인지질(phospholipid)\",\"cjq975cz3c\":\"바깥층\",\"qtt5gksjq1\":\"산소의 일부는 혈장에도 녹는다. 막의 소수성 중심부는 녹아 있는\",\"3k0wansrzw\":\"극성 물질을 막으므로, 이들이 세포에 들어가려면 수송 단백질이 필요하다.\",\"27b6phmpj09\":\"비교 카드: 물과 공기의 부력, 점성, 열전도율, 비열\",\"12pxm3v1va2\":\"물 ÷ 공기\",\"29sga8mzyk1\":\"부력(밀도)\",\"2avip94x7l6\":\"1 000 kg m⁻³\",\"1947ov55712\":\"1.2 kg m⁻³\",\"osga9zlmse\":\"약 800배\",\"14z21ohpfx1\":\"1.0 mPa s\",\"1zg8kcvt5a9\":\"0.018 mPa s\",\"lc1wwkagx7\":\"약 50배\",\"elsayg0nnr\":\"0.60 W m⁻¹ K⁻¹\",\"7qe01hvyul\":\"0.026 W m⁻¹ K⁻¹\",\"1m2fjfdtl6e\":\"약 23배\",\"1u6www4gawl\":\"4.18 J g⁻¹ K⁻¹\",\"1d3tf9l7s43\":\"1.0 J g⁻¹ K⁻¹\",\"swdwgmtcnb\":\"약 4배\",\"1kgy34jn53o\":\"약 20 °C에서의 값. 비열은 1 g당 비교함\",\"kp3s9a537t\":\"물속 생활과 공기 중 생활의 비교: 아비와 물범으로 본 부력, 저항, 열 손실, 온도의 안정성\",\"1dmk1ycaw41\":\"물과 공기는 살아가기에 매우 다른 곳이다\",\"5c6zvg2kz4\":\"물속에서\",\"22epei8o4i0\":\"공기 중에서\",\"17opx6jsa1q\":\"부력\",\"233egt65cdt\":\"물범\",\"dp1x64wz19\":\"아비\",\"1yhxymofxdz\":\"날개가 내는 양력\",\"2eywa7yphc6\":\"땅 위의 물범\",\"2ezo8bv3s2m\":\"큼: 물이 몸을 떠받친다\",\"1rhtnvu6nky\":\"아주 작음: 다리나 날개로\",\"y7cmidfc3k\":\"몸을 지탱해야 한다\",\"16rf559paul\":\"저항\",\"1iyvxg1cbr\":\"큼: 유선형의 몸이 중요하다\",\"1bbr7vgnnil\":\"작음: 공기 속에서는 움직이기 쉽다\",\"17y844nxwd0\":\"열 손실\",\"btf4gv39kb\":\"빠름: 물은 열을 약 25배 잘 전도한다.\",\"1ekhx7ava11\":\"지방층과 깃털이 단열한다\",\"u4saegxgq8\":\"더 느림: 공기는 열을 잘 전도하지 않는다\",\"54nifvgzcz\":\"온도\",\"1uoiufunyf9\":\"일정함: 물은 비열이 크다\",\"qaesv1omp4\":\"낮과 밤의 차이가 더 크다\",\"qx5g6zimba\":\"하늘에서 온 물: 소행성이 뜨거운 젊은 지구에 물을 가져오고, 나중에 지구가 식어 바다가 생김\",\"268vrxnc179\":\"수증기\",\"2ccboqwfkv8\":\"비\",\"24mjnyek44n\":\"바다\",\"19j40sc9z46\":\"십억 년 전\",\"5ids11itmq\":\"발표된 값을 반올림한 근삿값. 옅은 막대 = 범위\",\"unapskamdk\":\"지구의\",\"2645u613aka\":\"탄소가 풍부한\",\"1xg02y1tlgl\":\"소행성\",\"twj4gyunjs\":\"핼리\",\"psqr1oqlts\":\"혜성\",\"1xiatptx275\":\"혜성\",\"ozhzlnx1mw\":\"하틀리 2\",\"1d6rl2qc4p6\":\"바닷물 값\",\"22ecsugujgf\":\"골디락스 존: 별 가까이는 너무 뜨겁고, 가운데는 알맞고, 멀리는 너무 차가움\",\"kzq2eenxj4\":\"별\",\"1cmkxhdnzgx\":\"금성\",\"2aa9xzmbdll\":\"지구\",\"75p7fgtqjv\":\"화성\",\"7653un0xea\":\"너무 뜨거움:\",\"1lj9b26v2ob\":\"물이 끓는다\",\"2abdtvbqwql\":\"생명 가능 지대(골디락스 존):\",\"1vjxd3vdhts\":\"액체인 물이 있을 수 있다\",\"1cqmhpt2a2s\":\"너무 차가움:\",\"1xd57rhx2n5\":\"물이 언다\",\"13p5q0lnepn\":\"이 지대에 있다는 것은 액체인 물이 있을 수 있다는 뜻이지, 확실히 있다는 뜻은 아니다\"}"],["L-ALL","ALL","{\"1k6u9jl553\":\"우리 몸의 약 60%는 물이고, 모든 세포의 세포질은 물에 여러 물질이 녹아 있는 용액이에요.\",\"grhws6h396\":\"키가 115 m가 넘는 미국삼나무는 펌프 없이도 꼭대기 잎까지 물을 올려요. 증발이 물관부를 따라 물을 끌어 올리는 거예요.\",\"27rp8gwzqys\":\"소금쟁이는 물을 밀어내는 아주 작은 털로 덮인 다리로 표면 장력을 이용해 연못 위를 미끄러지듯 다녀요.\",\"zf5mcijiwu\":\"열은 공기보다 물로 약 23배 빨리 빠져나가요. 그래서 찬물에 들어가면 몸이 아주 빨리 식어요.\",\"24gw7krq923\":\"물 1리터를 1 °C 데우려면 공기 1리터를 데울 때보다 약 3,500배 많은 에너지가 필요해요.\",\"19qw1ubdtc2\":\"고리무늬물범의 지방층은 두께가 몇 센티미터나 돼요. 얼기 직전의 북극 바다에 맞는 타고난 잠수복이죠.\",\"h2ik6ye13x\":\"아비는 대부분의 새와 달리 뼈가 꽤 꽉 차 있어서, 물속으로 가라앉아 물고기를 쫓기 좋아요.\",\"21e2kynpj1l\":\"여러분이 마시는 물의 상당 부분은 38억 년보다 더 전에 소행성을 타고 지구에 왔을지도 몰라요.\",\"ze3oq2vqng\":\"토성의 위성 엔셀라두스는 얼음 껍질 아래에 숨은 바다에서 물줄기를 뿜어내요.\",\"2a3locn9it7\":\"지구는 태양의 \\\"골디락스 영역\\\"에 있어요. 액체 상태의 물이 있기에 너무 뜨겁지도, 너무 차갑지도 않은 곳이죠.\"}"]]},"own":["Users","CharacterState","Wallet","Inventory","StudySessions","Tasks","Events","Habits","HabitLog","Timetable","RoadmapSeen","Progress","CardState","Notes","XP_Log","Attempts","Tree","Stamps"],"photos":{"V-A1.1-01":{"file":"photos/V-A1.1-01.jpg","w":1280,"h":1280,"credit":"Image: Harrison Schmitt / Apollo 17. Public domain. Resized. Source: https://commons.wikimedia.org/wiki/File:The_Blue_Marble,_AS17-148-22727.jpg."},"V-A1.1-05":{"file":"photos/V-A1.1-05.jpg","w":1227,"h":1023,"credit":"Image: Markus Gayda. CC BY-SA 3.0 (http://creativecommons.org/licenses/by-sa/3.0/). Resized. Source: https://commons.wikimedia.org/wiki/File:Wasserl%C3%A4ufer_bei_der_Paarung_crop.jpg."},"V-A1.1-11":{"file":"photos/V-A1.1-11.jpg","w":1280,"h":714,"credit":"Image: Genspark AI (Nano Banana 2.1). AI-generated picture, not a real photograph. Resized."},"V-A1.1-18":{"file":"photos/V-A1.1-18.jpg","w":1280,"h":853,"credit":"Image: B6la3r. CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0). Resized. Source: https://commons.wikimedia.org/wiki/File:Black-throated_Diver,_wing_spread,_Estonia.jpg."},"V-A1.1-19":{"file":"photos/V-A1.1-19.jpg","w":1280,"h":960,"credit":"Image: Salwa Farwaneh Dameh. CC0 (http://creativecommons.org/publicdomain/zero/1.0/deed.en). Resized. Source: https://commons.wikimedia.org/wiki/File:Ringed_Seal_surfacing_through_ice_breathing_hole,_aglu,_Canadian_Museum_of_Nature,_2010.jpg."},"V-A1.1-24":{"file":"photos/V-A1.1-24.jpg","w":1280,"h":791,"credit":"Image: NASA/JPL/SSI. Public domain. Resized. Source: https://commons.wikimedia.org/wiki/File:Enceladus_geysers_June_2009.jpg."}},"props":{"APP_MODE":"live","CONTENT_VERSION":"guest","KOREAN_VERSION":"guest","CONTENT_INDEX":"{\"stats\":{\"A1.1\":{\"cp_sl\":5,\"cp_ahl\":1}}}","PHOTO_LIST":"V-A1.1-01,V-A1.1-05,V-A1.1-11,V-A1.1-18,V-A1.1-19,V-A1.1-24","MODEL_LIST":""}};

var KEY = 'wd-guest-1', OWN = DATA.own, PROPS = DATA.props, CACHE = {}, sheets = {}, last = null, canStore = true;
function Range(t, r, c, nr, nc) { this.t = t; this.r = r; this.c = c; this.nr = nr; this.nc = nc; }
Range.prototype.getValues = function () {
  var out = [], i, j, row;
  for (i = 0; i < this.nr; i++) {
    row = this.t.rows[this.r - 1 + i] || []; out.push([]);
    for (j = 0; j < this.nc; j++) out[i].push(row[this.c - 1 + j] === undefined || row[this.c - 1 + j] === null ? '' : row[this.c - 1 + j]);
  }
  return out;
};
Range.prototype.getValue = function () { return this.getValues()[0][0]; };
Range.prototype.setValues = function (v) {
  for (var i = 0; i < this.nr; i++) {
    var at = this.r - 1 + i;
    while (this.t.rows.length <= at) this.t.rows.push([]);
    for (var j = 0; j < this.nc; j++) { var x = v[i][j]; this.t.rows[at][this.c - 1 + j] = typeof x === 'string' && x.charAt(0) === "'" ? x.slice(1) : x; }
  }
  return this;
};
Range.prototype.setValue = function (v) { return this.setValues([[v]]); };
Range.prototype.clearContent = function () { var e = [], i, j; for (i = 0; i < this.nr; i++) { e.push([]); for (j = 0; j < this.nc; j++) e[i].push(''); } return this.setValues(e); };
Range.prototype.setNumberFormat = function () { return this; };
Range.prototype.getRow = function () { return this.r; };
Range.prototype.createTextFinder = function (text) {
  var me = this;
  return { matchEntireCell: function () { return this; }, findNext: function () {
    var v = me.getValues();
    for (var i = 0; i < v.length; i++) for (var j = 0; j < v[i].length; j++) if (String(v[i][j]) === String(text)) return new Range(me.t, me.r + i, me.c + j, 1, 1);
    return null;
  } };
};
function Sheet(name, rows) { this.name = name; this.rows = rows; }
Sheet.prototype = {
  getName: function () { return this.name; },
  getLastRow: function () { for (var i = this.rows.length - 1; i >= 0; i--) if (this.rows[i].some(function (v) { return v !== '' && v !== undefined && v !== null; })) return i + 1; return 0; },
  getLastColumn: function () { return this.rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0); },
  getRange: function (r, c, nr, nc) { return new Range(this, r, c, nr || 1, nc || 1); },
  getDataRange: function () { return new Range(this, 1, 1, Math.max(1, this.getLastRow()), Math.max(1, this.getLastColumn())); },
  getMaxRows: function () { return 1e6; }, insertRowsAfter: function () {}, deleteRow: function (r) { this.rows.splice(r - 1, 1); }
};
function load() {
  var raw = null;
  if (canStore) { try { raw = localStorage.getItem(KEY); } catch (e) { canStore = false; } }
  if (sheets.Users && (!canStore || raw === last)) return;
  var saved = null;
  try { saved = raw ? JSON.parse(raw) : null; } catch (e) { saved = null; }
  Object.keys(DATA.tables).forEach(function (n) {
    var base = DATA.tables[n];
    if (OWN.indexOf(n) < 0) { if (!sheets[n]) sheets[n] = new Sheet(n, base); return; }
    var mine = saved && saved[n];
    sheets[n] = new Sheet(n, mine ? [base[0].slice()].concat(mine.slice(1).map(function (r) {
      return base[0].map(function (h) { var i = mine[0].indexOf(h); return i < 0 || r[i] === undefined || r[i] === null ? '' : r[i]; });
    })) : JSON.parse(JSON.stringify(base)));
  });
  last = raw;
}
function save() {
  if (!canStore) return;
  var o = {};
  OWN.forEach(function (n) { o[n] = sheets[n].rows; });
  var s = JSON.stringify(o);
  if (s === last) return;
  localStorage.setItem(KEY, s); last = s;
}
function p2(n) { return ('0' + n).slice(-2); }
function b64(bytes) { var s = ''; bytes.forEach(function (b) { s += String.fromCharCode(b & 255); }); return btoa(s); }
var SpreadsheetApp = { flush: function () {}, getActive: function () { return { getSheetByName: function (n) { return sheets[n] || null; } }; } };
var PropertiesService = { getScriptProperties: function () { return { getProperty: function (k) { return PROPS[k] === undefined ? null : PROPS[k]; } }; } };
var cache = {
  get: function (k) { return CACHE[k] === undefined ? null : CACHE[k]; }, put: function (k, v) { CACHE[k] = String(v); },
  getAll: function (ks) { var o = {}; ks.forEach(function (k) { if (CACHE[k] !== undefined) o[k] = CACHE[k]; }); return o; },
  putAll: function (o) { Object.assign(CACHE, o); }, remove: function (k) { delete CACHE[k]; }, removeAll: function (ks) { ks.forEach(function (k) { delete CACHE[k]; }); }
};
var CacheService = { getScriptCache: function () { return cache; } };
var LockService = { getScriptLock: function () { return { tryLock: function () { return true; }, releaseLock: function () {} }; } };
var Utilities = {
  DigestAlgorithm: { SHA_256: 'x' }, Charset: { UTF_8: 'x' },
  getUuid: function () { return 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'.replace(/x/g, function () { return Math.floor(Math.random() * 16).toString(16); }); },
  computeDigest: function (a, s) { var out = []; for (var i = 0; i < 4; i++) { var h = 2166136261 + i; for (var j = 0; j < s.length; j++) h = Math.imul(h ^ s.charCodeAt(j), 16777619); out.push(h & 255, h >> 8 & 255, h >> 16 & 255, h >>> 24); } return out; },
  base64EncodeWebSafe: function (b) { return b64(b).replace(/\+/g, '-').replace(/\//g, '_'); },
  formatDate: function (d, tz, f) {
    var s = new Date(d.getTime() + 9 * 3600000), day = s.getUTCFullYear() + '-' + p2(s.getUTCMonth() + 1) + '-' + p2(s.getUTCDate()), hm = p2(s.getUTCHours()) + ':' + p2(s.getUTCMinutes());
    if (f === 'H') return String(s.getUTCHours());
    if (f === 'yyyy-MM-dd') return day;
    if (f === "yyyy-MM-dd'T'HH:mm") return day + 'T' + hm;
    if (f === "yyyy-MM-dd'T'HH:mm:ssXXX") return day + 'T' + hm + ':' + p2(s.getUTCSeconds()) + '+09:00';
    throw new Error('date format ' + f);
  }
};
function fail(code, message) { return { ok: false, error: { code: code, message: message } }; }
function photo(p) {
  var m = DATA.photos[String(p.visual_id || '')];
  if (!m) return Promise.resolve(fail('NOT_FOUND', 'That photo is not available.'));
  return fetch(m.file).then(function (r) { if (!r.ok) throw new Error('photo ' + r.status); return r.blob(); }).then(function (b) {
    return new Promise(function (ok, no) {
      var fr = new FileReader();
      fr.onload = function () { ok({ ok: true, data: { visual_id: p.visual_id, b64: String(fr.result).split(',')[1], type: 'image/jpeg', w: m.w, h: m.h, credit: m.credit } }); };
      fr.onerror = no; fr.readAsDataURL(b);
    });
  });
}
function call(action, p, lang) {
  var fn = Object.prototype.hasOwnProperty.call(ACTIONS, action) ? ACTIONS[action] : null;
  if (!fn && action !== 'getPhoto') return Promise.resolve(fail('GUEST', 'This part needs a school account.'));
  p = JSON.parse(JSON.stringify(p || {}));
  if (!fn) return photo(p);
  try {
    load();
    var user = readTable_('Users').rows[0];
    var data = fn({ email: String(user.email), isAdmin: false, domainOk: true, mode: 'live', user: user, preview: null, action: action, def: {} }, p);
    var out = { ok: true, data: data === undefined ? null : data };
    if (lang === 'ko') { var ko = koForData_(action, p, out.data); if (ko) out.ko = ko; }
    try { save(); } catch (e) { last = '-'; load(); return Promise.resolve(fail('FULL', 'This browser has no room left to save that.')); }
    return Promise.resolve(JSON.parse(JSON.stringify(out)));
  } catch (e) {
    if (e && e.appCode) { last = '-'; return Promise.resolve(fail(e.appCode, e.message)); }
    console.error('guest ' + action, e); last = '-';
    return Promise.resolve(fail('SERVER', 'Something went wrong. Please try again.'));
  }
}
function runner(ok, no) {
  return {
    withSuccessHandler: function (f) { return runner(f, no); }, withFailureHandler: function (f) { return runner(ok, f); },
    api: function (action, p, token, lang) { setTimeout(function () { call(action, p, lang).then(function (r) { if (ok) ok(r); }, function (e) { if (no) no(e); }); }, 0); }
  };
}
window.google = { script: { run: runner(null, null) } };

const OPEN_STATUSES = ['open', 'review'];
function getAccessibleTopics_(user) {
  if (!user || !user.user_id) return [];
  const status = topicStatuses_(user);
  const hl = String(user.level) === 'HL';
  const known = {};
  getTopics_().forEach(function (t) { known[t.topic_id] = t; });
  return Object.keys(status).filter(function (tid) {
    if (OPEN_STATUSES.indexOf(status[tid]) < 0) return false;
    const t = known[tid];
    if (t && isHlOnlyTopic_(t) && !hl) return false;
    return true;
  });
}
function isHlOnlyTopic_(t) {
  const v = String((t && t.sl_ahl) || '').toUpperCase();
  return v === 'HL' || v === 'AHL';
}
function topicStatuses_(user) {
  if (!user || !user.user_id) return {};
  const classId = String(user.class_id || '');
  const uid = String(user.user_id);
  const now = nowIso_();
  const status = {};
  readTable_('UnitAccess').rows.forEach(function (r) {
    if (String(r.class_id) !== classId || !r.topic_id) return;
    status[String(r.topic_id).trim()] = effectiveStatus_(r, now);
  });
  readTable_('UnitAccessOverride').rows.forEach(function (r) {
    if (String(r.user_id) !== uid || !r.topic_id) return;
    status[String(r.topic_id).trim()] = effectiveStatus_(r, now);
  });
  return status;
}
function effectiveStatus_(row, nowIsoStr) {
  const st = String(row.status || '').trim().toLowerCase();
  const openAt = String(row.open_at || '').trim();
  if ((st === 'hidden' || st === 'locked') && openAt && openAt <= nowIsoStr) return 'open';
  return st;
}
function workSummary_() { return null; }
function findUserById_(table, userId) {
  for (let i = 0; i < table.rows.length; i++) {
    if (String(table.rows[i].user_id) === String(userId)) return table.rows[i];
  }
  return null;
}
function publicUser_(u) {
  if (!u) return null;
  const cls = classById_(String(u.class_id));
  return {
    first_name: String(u.first_name),
    display_name: String(u.display_name),
    status: String(u.status),
    role: String(u.role || 'student'),
    class_id: String(u.class_id),
    class_name: cls ? cls.name : String(u.class_id),
    year: String(u.year),
    level: String(u.level),
    character_id: String(u.character_id),
    theme: String(u.theme || 'sky'),
    reduce_motion: toBool_(u.reduce_motion),
    spellcheck: spellcheckOf_(u),
    lang: langOf_(u)
  };
}
function spellcheckOf_(u) {
  return !u || u.spellcheck === '' || u.spellcheck === undefined || u.spellcheck === null ? true : toBool_(u.spellcheck);
}
function bootstrap_(ctx) {
  const mode = ctx.mode;
  if (!ctx.email) return { mode: mode, screen: 'no_email' };
  if (!ctx.isAdmin) {
    if (mode === 'locked') return { mode: mode, screen: 'locked' };
    if (mode === 'maintenance') return { mode: mode, screen: 'maintenance' };
    if (!ctx.domainOk) return { mode: mode, screen: 'domain' };
  }
  const base = { mode: mode, isAdmin: ctx.isAdmin, email: ctx.email };
  const u = ctx.user;
  if (ctx.isAdmin) {
    base.screen = 'home';
    base.user = (u && (u.status === 'active' || u.status === 'alumni')) ? publicUser_(u) : null;
    base.preview = ctx.preview ? { name: ctx.preview.name, read_only: ctx.preview.readOnly, demo: ctx.preview.demo } : null;
    return base;
  }
  if (!u) {
    base.screen = 'onboarding';
    base.classes = getClasses_().filter(function (c) { return c.active; })
      .map(function (c) { return { class_id: c.class_id, name: c.name, year: c.year, level: c.level }; });
    base.characters = CHARACTER_IDS.slice();
    return base;
  }
  const st = String(u.status);
  if (st === 'pending') { base.screen = 'waiting'; base.user = { first_name: String(u.first_name) }; return base; }
  if (st === 'suspended') { base.screen = 'suspended'; return base; }
  base.screen = 'home';
  base.user = publicUser_(u);
  return base;
}
function boardHomeSummary_() { return null; }
const HOLIDAY_NAMES = [
  [/\uc2e0\uc815|1\uc6d4\s*1\uc77c|New Year'?s Day/i, "New Year's Day", null],
  [/\uc124\ub0a0|Seollal|Lunar New Year|Korean New Year/i, 'Seollal (Lunar New Year)', 'seollal'],
  [/\uc0bc\uc77c\uc808|3\.1\uc808|Independence Movement/i, 'Independence Movement Day', null],
  [/\uc5b4\ub9b0\uc774\ub0a0|Children'?s Day/i, "Children's Day", 'children'],
  [/\ubd80\ucc98\ub2d8|\uc11d\uac00|Buddha/i, "Buddha's Birthday", null],
  [/\ud604\ucda9\uc77c|Memorial Day/i, 'Memorial Day', null],
  [/\uad11\ubcf5\uc808|Liberation Day/i, 'Liberation Day', null],
  [/\ucd94\uc11d|Chuseok/i, 'Chuseok', 'chuseok'],
  [/\uac1c\ucc9c\uc808|National Foundation/i, 'National Foundation Day', null],
  [/\ud55c\uae00\ub0a0|Hang[eu]+l Day/i, 'Hangeul Day', null],
  [/\uae30\ub3c5\ud0c4\uc2e0\uc77c|\uc131\ud0c4\uc808|\ud06c\ub9ac\uc2a4\ub9c8\uc2a4|Christmas/i, 'Christmas Day', 'christmas'],
  [/\uc120\uac70|Election/i, 'Election Day', null]
];
const SUBSTITUTE_RE = /\ub300\uccb4|Substitute|Alternative/i;
const TEMPORARY_RE = /\uc784\uc2dc|Temporary/i;
function mapHolidayName_(name) {
  name = String(name || '').trim();
  if (SUBSTITUTE_RE.test(name)) {
    const inner = name.replace(/\ub300\uccb4\s*\uacf5\ud734\uc77c|\ub300\uccb4\ud734\uc77c|Substitute Holiday|Alternative Holiday|[()]/gi, '').trim();
    const m = inner ? mapHolidayName_(inner) : null;
    return { en: 'Substitute Holiday' + (m && m.en !== 'Public Holiday' ? ' (' + m.en.replace(/\s*\(.*\)$/, '') + ')' : ''), deco: null, type: 'substitute' };
  }
  if (TEMPORARY_RE.test(name)) return { en: 'Temporary Holiday', deco: null, type: 'temporary' };
  for (let i = 0; i < HOLIDAY_NAMES.length; i++) {
    if (HOLIDAY_NAMES[i][0].test(name)) return { en: HOLIDAY_NAMES[i][1], deco: HOLIDAY_NAMES[i][2], type: 'public' };
  }
  const ascii = /^[\x20-\x7E]+$/.test(name);
  return { en: ascii && name ? name : 'Public Holiday', deco: null, type: 'public' };
}
function getHolidayMap_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:holidays');
  if (hit) return JSON.parse(hit);
  const map = {};
  readTable_('Holidays').rows.forEach(function (r) {
    const d = dateOnly_(r.date);
    if (!isDateStr_(d)) return;
    const manual = String(r.source) === 'manual';
    if (map[d] && map[d].manual && !manual) return;
    const m = mapHolidayName_(r.name_en || r.name_ko);
    const name = String(r.name_en || m.en);
    if (map[d] && map[d].manual === manual) {
      map[d].name += ' / ' + name;
      map[d].day_off = map[d].day_off || toBool_(r.is_day_off);
      map[d].deco = map[d].deco || m.deco;
      return;
    }
    map[d] = { name: name, day_off: toBool_(r.is_day_off), deco: m.deco, manual: manual };
  });
  cache.put('wd:holidays', JSON.stringify(map), 21600);
  return map;
}
function isDayOff_(dateStr) {
  const h = getHolidayMap_()[dateStr];
  return !!(h && h.day_off);
}
function getVacations_(s) {
  const v = jsonSetting_(s || getSettings_(), 'vacations_json', []);
  return Array.isArray(v) ? v.filter(function (x) { return x && isDateStr_(x.start) && isDateStr_(x.end); }) : [];
}
function inVacation_(dateStr, s) {
  const v = getVacations_(s);
  for (let i = 0; i < v.length; i++) if (dateStr >= v[i].start && dateStr <= v[i].end) return v[i];
  return null;
}
function holidayInfo_(dateStr, s) {
  const h = getHolidayMap_()[dateStr];
  let deco = h ? h.deco : null;
  const md = dateStr.slice(5);
  const from = String(s.christmas_lights_from || '12-18'), to = String(s.christmas_lights_to || '12-26');
  if (!deco && md >= from && md <= to) deco = 'christmas';
  const vac = inVacation_(dateStr, s);
  return { name: h ? h.name : '', day_off: !!(h && h.day_off), deco: deco, vacation: vac ? String(vac.name || 'Vacation') : '' };
}
const BOX_DAYS = [0, 1, 3, 7, 14, 30];
const MASTERED_BOX = 5;
const SESSION_MAX = 40;
const REVIEW_BATCH_MAX = 60;
function unitCards_(tid) {
  const hit = cacheGetJson_('K:' + tid);
  if (hit) return hit;
  const out = topicRows_('Cards', tid).map(function (r) {
    return { card_id: String(r.card_id), reading_id: String(r.reading_id || ''), term: String(r.term || ''),
      definition: String(r.definition || ''), sl_ahl: String(r.sl_ahl || 'SL').toUpperCase() };
  }).filter(function (c) { return c.term && c.definition; });
  cachePutJson_('K:' + tid, out);
  return out;
}
function cardStates_(uid) {
  const out = {};
  if (!uid) return out;
  readTable_('CardState').rows.forEach(function (r) { if (String(r.user_id) === uid) out[String(r.card_id)] = r; });
  return out;
}
function cardView_(c, st, today) {
  const box = st ? Math.max(0, Math.min(MASTERED_BOX, num_(st.box))) : 0;
  const due = st ? dateOnly_(st.next_due) : '';
  return { card_id: c.card_id, reading_id: c.reading_id, term: c.term, definition: c.definition, sl_ahl: c.sl_ahl,
    box: box, is_new: !st, is_due: !!st && (!due || due <= today) };
}
function cardCounts_(list) {
  const n = { total: list.length, fresh: 0, due: 0, learning: 0, mastered: 0 };
  list.forEach(function (c) {
    if (c.is_new) n.fresh++;
    else if (c.is_due) n.due++;
    if (!c.is_new && c.box >= MASTERED_BOX) n.mastered++;
    else if (!c.is_new) n.learning++;
  });
  return n;
}
function getCards_(ctx, p) {
  const v = learnViewer_(ctx);
  const t = requireOpenTopic_(v, p.topic_id);
  const today = todayStr_();
  const states = cardStates_(v.uid);
  const cards = unitCards_(t.topic_id).filter(function (c) { return rowVisible_(v, c.sl_ahl); })
    .map(function (c) { return cardView_(c, states[c.card_id], today); });
  return { topic: { topic_id: t.topic_id, title: t.title, theme: t.theme }, cards: cards, counts: cardCounts_(cards),
    can_save: v.canSave, teacher: v.teacher, box_days: BOX_DAYS };
}
function getDueCards_(ctx) {
  const v = learnViewer_(ctx);
  const today = todayStr_();
  const states = cardStates_(v.uid);
  const byTopic = {};
  Object.keys(states).forEach(function (id) {
    const tid = topicOfId_(id);
    if (tid) (byTopic[tid] = byTopic[tid] || []).push(id);
  });
  const cards = [];
  const units = [];
  getTopicList_().forEach(function (t) {
    if (!byTopic[t.topic_id]) return;
    try { requireOpenTopic_(v, t.topic_id); } catch (e) { return; }
    let n = 0;
    unitCards_(t.topic_id).forEach(function (c) {
      if (!rowVisible_(v, c.sl_ahl) || !states[c.card_id]) return;
      const cv = cardView_(c, states[c.card_id], today);
      if (!cv.is_due) return;
      cv.topic_id = t.topic_id;
      cards.push(cv);
      n++;
    });
    if (n) units.push({ topic_id: t.topic_id, title: t.title, due: n });
  });
  return { cards: cards.slice(0, SESSION_MAX), due_total: cards.length, units: units, can_save: v.canSave, teacher: v.teacher };
}
function reviewCards_(ctx, p) {
  const v = learnViewer_(ctx);
  const list = (Array.isArray(p.results) ? p.results : []).slice(0, REVIEW_BATCH_MAX);
  if (!list.length) throw appErr_('INVALID', 'No answers to save.');
  const want = {};
  list.forEach(function (x) {
    const id = String(x && x.card_id || '');
    const r = String(x && x.r || '');
    if (!/^K-[A-D]\d+\.\d+-[a-z0-9-]{1,80}$/.test(id) || (r !== 'got' && r !== 'again')) throw appErr_('INVALID', 'That answer could not be read.');
    want[id] = r;
  });
  const ids = Object.keys(want);
  const okTopic = {};
  ids.forEach(function (id) {
    const tid = topicOfId_(id);
    if (!okTopic.hasOwnProperty(tid)) {
      requireOpenTopic_(v, tid);
      okTopic[tid] = {};
      unitCards_(tid).forEach(function (c) { if (rowVisible_(v, c.sl_ahl)) okTopic[tid][c.card_id] = true; });
    }
    if (!okTopic[tid][id]) throw appErr_('NOT_FOUND', 'Card not found.');
  });
  if (!v.canSave) return { saved: false, boxes: {} };
  const today = todayStr_();
  const s = getSettings_();
  let fresh = 0, reviewedToday = 0;
  const boxes = {};
  withWriteLock_(ctx, function () {
    const t = readTable_('CardState');
    requireColumns_(t, ['reviewed_at']);
    const mine = {};
    t.rows.forEach(function (r) {
      if (String(r.user_id) !== v.uid) return;
      mine[String(r.card_id)] = r;
      if (dateOnly_(r.reviewed_at) === today) reviewedToday++;
    });
    const add = [];
    ids.forEach(function (id) {
      const row = mine[id];
      const got = want[id] === 'got';
      const oldBox = row ? Math.max(0, Math.min(MASTERED_BOX, num_(row.box))) : 0;
      const box = got ? Math.min(MASTERED_BOX, oldBox + 1) : 1;
      const vals = { box: box, next_due: addDays_(today, BOX_DAYS[box]), last_result: want[id], reviewed_at: nowIso_() };
      if (!row || dateOnly_(row.reviewed_at) !== today) fresh++;
      if (row) updateRow_(t, row, vals);
      else add.push(Object.assign({ user_id: v.uid, card_id: id }, vals));
      boxes[id] = box;
    });
    if (add.length) appendRows_('CardState', add);
  });
  let award = null;
  const per = num_(s.xp_flashcard) || 1;
  const max = s.flashcard_xp_daily_max === undefined || s.flashcard_xp_daily_max === '' ? 20 : num_(s.flashcard_xp_daily_max);
  const already = Math.min(max, (reviewedToday) * per);
  const amount = Math.max(0, Math.min(fresh * per, max - already));
  if (amount > 0) {
    const ref = 'fc:' + today + ':' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, ids.sort().join(','))).slice(0, 16);
    award = awardXP_(v.uid, 'flashcard', ref, { amount: amount });
  }
  return { saved: true, boxes: boxes, award: award };
}
function termOfTheDay_(v) {
  const open = getTopicList_().filter(function (t) {
    try { requireOpenTopic_(v, t.topic_id); return true; } catch (e) { return false; }
  });
  if (!open.length) return null;
  const today = todayStr_();
  const seed = seededOrder_('term:' + today, open.length);
  for (let i = 0; i < Math.min(open.length, 6); i++) {
    const t = open[seed[i]];
    const cards = unitCards_(t.topic_id).filter(function (c) { return rowVisible_(v, c.sl_ahl); });
    if (!cards.length) continue;
    const c = cards[seededOrder_('term:' + today + t.topic_id, cards.length)[0]];
    return { card_id: c.card_id, term: c.term, definition: c.definition, topic_id: t.topic_id, topic_title: t.title };
  }
  return null;
}
const TZ = 'Asia/Seoul';
const APP_MODES = ['live', 'maintenance', 'readonly', 'locked'];
const CHARACTER_IDS = ['boy', 'girl', 'mermaid', 'merman', 'fish', 'clownfish', 'shark', 'dolphin', 'narwhal', 'manta_ray',
  'pufferfish', 'anglerfish', 'seahorse', 'shrimp', 'crab', 'hermit_crab', 'sea_snail', 'nautilus', 'turtle', 'octopus',
  'jellyfish', 'starfish', 'axolotl', 'seal', 'sea_otter', 'penguin', 'polar_bear', 'sea_dragon'];
const THEMES_AVAILABLE = ['sky', 'deep', 'notebook', 'chalk'];
const TEXT_COL_RE = /(_at$|^timestamp$|^date$|_date$|^due$|^start$|^end$|^time$|^week$|^next_due$|^last_birthday_celebrated$|^semester$)/;
function getMode_() {
  const m = String(PropertiesService.getScriptProperties().getProperty('APP_MODE') || 'live').toLowerCase();
  return APP_MODES.indexOf(m) >= 0 ? m : 'live';
}
function assertModeAllowsWrite_() {}
let LOCK_DEPTH_ = 0;
function withLock_(fn) {
  if (LOCK_DEPTH_ > 0) return fn();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) throw appErr_('BUSY', 'The whale is busy. Please try again in a moment.');
  LOCK_DEPTH_++;
  try {
    const r = fn();
    SpreadsheetApp.flush();
    return r;
  } finally {
    LOCK_DEPTH_--;
    lock.releaseLock();
  }
}
function withWriteLock_(ctx, fn) {
  return withLock_(function () {
    assertModeAllowsWrite_(ctx);
    assertPreviewAllowsWrite_(ctx);
    return fn();
  });
}
function appErr_(code, message) {
  const e = new Error(message);
  e.appCode = code;
  return e;
}
function sheet_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh) throw appErr_('SETUP', 'Missing tab "' + name + '". Run setupApp() from the editor.');
  return sh;
}
function readTable_(name) {
  const sh = sheet_(name);
  const lastRow = sh.getLastRow();
  const lastCol = sh.getLastColumn();
  if (lastCol === 0 || lastRow === 0) return { sheet: sh, headers: [], rows: [] };
  const values = sh.getRange(1, 1, lastRow, lastCol).getValues();
  const headers = values[0].map(String);
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const r = values[i];
    let empty = true;
    for (let j = 0; j < r.length; j++) { if (r[j] !== '' && r[j] !== null) { empty = false; break; } }
    if (empty) continue;
    const o = { __row: i + 1 };
    for (let j = 0; j < headers.length; j++) o[headers[j]] = normCell_(r[j]);
    rows.push(o);
  }
  return { sheet: sh, headers: headers, rows: rows };
}
function normCell_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, "yyyy-MM-dd'T'HH:mm:ssXXX");
  return v;
}
function toCell_(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}
function headersOf_(sh) {
  const lastCol = sh.getLastColumn();
  return lastCol ? sh.getRange(1, 1, 1, lastCol).getValues()[0].map(String) : [];
}
function appendObj_(name, obj) { appendRows_(name, [obj]); }
function appendRows_(name, objs) {
  if (!objs.length) return;
  const sh = sheet_(name);
  const headers = headersOf_(sh);
  const rows = objs.map(function (o) { return headers.map(function (h) { return toCell_(o[h]); }); });
  const start = sh.getLastRow() + 1;
  ensureCapacity_(sh, start + rows.length - 1, headers);
  sh.getRange(start, 1, rows.length, headers.length).setValues(rows);
}
function requireColumns_(table, cols) {
  const missing = cols.filter(function (c) { return table.headers.indexOf(c) < 0; });
  if (missing.length) throw appErr_('SETUP', 'The teacher needs to run setupApp() once to finish the update (missing: ' + missing.join(', ') + ').');
}
function updateRow_(table, rowObj, changes) {
  const merged = Object.assign({}, rowObj, changes);
  const row = table.headers.map(function (h) { return toCell_(merged[h]); });
  table.sheet.getRange(rowObj.__row, 1, 1, row.length).setValues([row]);
  Object.assign(rowObj, changes);
}
function writeAllRows_(table) {
  if (!table.rows.length) return;
  const first = table.rows[0].__row;
  const last = table.rows[table.rows.length - 1].__row;
  if (last - first + 1 !== table.rows.length) {
    table.rows.forEach(function (r) { updateRow_(table, r, {}); });
    return;
  }
  const values = table.rows.map(function (r) { return table.headers.map(function (h) { return toCell_(r[h]); }); });
  table.sheet.getRange(first, 1, values.length, table.headers.length).setValues(values);
}
function deleteRowsWhere_(name, pred) {
  const t = readTable_(name);
  const hits = t.rows.filter(pred).sort(function (a, b) { return b.__row - a.__row; });
  hits.forEach(function (r) { t.sheet.deleteRow(r.__row); });
  return hits.length;
}
function findInColumn_(name, header, value) {
  const sh = sheet_(name);
  const headers = headersOf_(sh);
  const col = headers.indexOf(header) + 1;
  const last = sh.getLastRow();
  if (!col || last < 2) return 0;
  const hit = sh.getRange(2, col, last - 1, 1).createTextFinder(String(value)).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : 0;
}
function ensureCapacity_(sh, rowNeeded, headers) {
  const max = sh.getMaxRows();
  if (rowNeeded <= max) return;
  sh.insertRowsAfter(max, Math.max(500, rowNeeded - max));
  applyTextFormats_(sh, headers || headersOf_(sh), max + 1);
}
function applyTextFormats_(sh, headers, fromRow) {
  const rows = sh.getMaxRows() - fromRow + 1;
  if (rows <= 0) return;
  headers.forEach(function (h, i) {
    if (TEXT_COL_RE.test(h) || (sh.getName() === 'Settings' && h === 'value')) {
      sh.getRange(fromRow, i + 1, rows, 1).setNumberFormat('@');
    }
  });
}
function getSettings_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:settings');
  if (hit) return JSON.parse(hit);
  const o = {};
  readTable_('Settings').rows.forEach(function (r) {
    if (r.key !== '' && r.key !== null) o[String(r.key).trim()] = parseSetting_(r.value);
  });
  cache.put('wd:settings', JSON.stringify(o), 600);
  return o;
}
function parseSetting_(v) {
  if (typeof v === 'boolean' || typeof v === 'number') return v;
  const s = String(v === null || v === undefined ? '' : v).trim();
  if (/^(true|false)$/i.test(s)) return s.toLowerCase() === 'true';
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}
function jsonSetting_(s, key, fallback) {
  const v = s[key];
  if (v === undefined || v === '' || v === null) return fallback;
  if (typeof v !== 'string') return v;
  try { return JSON.parse(v); } catch (e) { console.warn('Bad JSON in Settings.' + key); return fallback; }
}
function getClasses_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:classes');
  if (hit) return JSON.parse(hit);
  const list = readTable_('Classes').rows.map(function (r) {
    return {
      class_id: String(r.class_id), name: String(r.name), year: String(r.year),
      level: String(r.level), board_id: String(r.board_id || ''), active: toBool_(r.active)
    };
  }).filter(function (c) { return c.class_id; });
  cache.put('wd:classes', JSON.stringify(list), 600);
  return list;
}
function classById_(id) {
  const list = getClasses_();
  for (let i = 0; i < list.length; i++) if (list[i].class_id === id) return list[i];
  return null;
}
function nowIso_() { return Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm:ssXXX"); }
function todayStr_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'); }
function seoulToday_() {
  const p = todayStr_().split('-').map(Number);
  return { y: p[0], m: p[1], d: p[2] };
}
function dateOnly_(v) { return String(v || '').slice(0, 10); }
function isDateStr_(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s)); }
function utcOf_(s) { const p = String(s).split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]); }
function strOfUtc_(ms) { const d = new Date(ms); return d.getUTCFullYear() + '-' + pad2_(d.getUTCMonth() + 1) + '-' + pad2_(d.getUTCDate()); }
function addDays_(s, n) { return strOfUtc_(utcOf_(s) + n * 86400000); }
function daysBetween_(a, b) { return Math.round((utcOf_(b) - utcOf_(a)) / 86400000); }
function dow_(s) { return new Date(utcOf_(s)).getUTCDay(); }
function pad2_(n) { return ('0' + n).slice(-2); }
function isLeap_(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
function newId_(prefix) { return prefix + Utilities.getUuid().replace(/-/g, '').slice(0, 12); }
function toBool_(v) { return v === true || String(v).toLowerCase() === 'true'; }
function num_(v) { const n = Number(v); return isFinite(n) ? n : 0; }
function cleanText_(v, min, max, label) {
  const s = String(v === undefined || v === null ? '' : v)
    .replace(/[\u0000-\u001F\u007F]/g, '').replace(/\s+/g, ' ').trim();
  if (s.length < min) throw appErr_('INVALID', label + (min > 1 ? ' needs at least ' + min + ' characters.' : ' is required.'));
  if (s.length > max) throw appErr_('INVALID', label + ' can be at most ' + max + ' characters.');
  return s;
}
function hasTag_(row, tag) {
  return String(row.tags || '').toLowerCase().split(/[,\s]+/).indexOf(tag) >= 0;
}
function sampleDiveRows_() {
  return readTable_('Questions').rows
    .filter(function (r) { return toBool_(r.active) && String(r.type) === 'mcq' && hasTag_(r, 'sample'); })
    .sort(function (a, b) { return String(a.q_id).localeCompare(String(b.q_id)); });
}
function diveRef_() { return 'dive:' + todayStr_(); }
function diveDoneToday_(user) {
  return !!(user && findInColumn_('XP_Log', 'ref_id', String(user.user_id) + ':' + diveRef_()));
}
function diveQuestions_(ctx) {
  const s = getSettings_();
  const n = num_(s.daily_dive_count) || 5;
  const v = learnViewer_(ctx);
  const stats = contentIndex_().stats || {};
  const open = Object.keys(v.statuses).filter(function (tid) {
    if (OPEN_STATUSES.indexOf(v.statuses[tid]) < 0 || !stats[tid]) return false;
    const t = topicById_(tid);
    return t && (v.hl || !isHlOnlyTopic_(t));
  }).sort();
  const seed = (v.uid || 'teacher') + ':' + todayStr_();
  if (open.length) {
    const units = seededOrder_(seed + ':units', open.length).map(function (i) { return open[i]; });
    const pools = units.map(function (tid) {
      const rows = topicRows_('Questions', tid).filter(function (q) { return String(q.type) === 'mcq' && rowVisible_(v, q.sl_ahl); });
      return seededOrder_(seed + ':' + tid, rows.length).map(function (i) { return rows[i]; });
    });
    const picked = [];
    for (let round = 0; picked.length < n && round < 50; round++) {
      let any = false;
      for (let u = 0; u < pools.length && picked.length < n; u++) {
        if (pools[u][round]) { picked.push(pools[u][round]); any = true; }
      }
      if (!any) break;
    }
    if (picked.length) return picked;
  }
  return sampleDiveRows_().slice(0, n).map(function (r) {
    const opts = parseJson_(r.options_json, []);
    const o = {};
    opts.forEach(function (t, i) { o['ABCD'.charAt(i)] = t; });
    const c = num_(parseJson_(r.answer_json, {}).correct);
    return Object.assign({}, r, { options_json: JSON.stringify(o), answer_json: JSON.stringify({ correct: 'ABCD'.charAt(c) }), _sample: true });
  });
}
function getDailyDive_(ctx) {
  const s = getSettings_();
  const seed = ctx.user ? String(ctx.user.user_id) : 'teacher';
  const rows = diveQuestions_(ctx);
  const qs = rows.map(function (r) {
    const pq = publicQuestion_(r, seed);
    return { q_id: pq.q_id, topic_id: pq.topic_id, stem: pq.stem, options: pq.options, sample: !!r._sample };
  });
  const isStudent = ctx.user && (ctx.user.status === 'active' || ctx.user.status === 'alumni');
  return {
    questions: qs, xp: num_(s.xp_daily_dive) || 20, term: diveTerm_(ctx),
    done_today: isStudent ? diveDoneToday_(ctx.user) : false,
    can_earn: !!(isStudent && ctx.user.status === 'active' && !(ctx.preview && ctx.preview.readOnly))
  };
}
function submitDailyDive_(ctx, p) {
  const answers = (p.answers && typeof p.answers === 'object') ? p.answers : {};
  const rows = diveQuestions_(ctx);
  if (!rows.length) throw appErr_('EMPTY', 'There are no Daily Dive questions yet.');
  const sampleMs = {};
  if (rows.some(function (r) { return r._sample; })) {
    readTable_('Markscheme').rows.forEach(function (r) { if (num_(r.point_no) === 1) sampleMs[String(r.q_id)] = String(r.explanation || ''); });
  }
  let correctCount = 0;
  const results = rows.map(function (r) {
    const qid = String(r.q_id);
    const opts = parseJson_(r.options_json, {});
    const correct = String(parseJson_(r.answer_json, {}).correct || '');
    const raw = answers[qid];
    const chosen = raw === undefined || raw === null ? '' : String(raw).toUpperCase();
    const ok = chosen === correct;
    if (ok) correctCount++;
    let explanation = '', fb = null;
    if (r._sample) explanation = sampleMs[qid] || '';
    else {
      const g = gradingRows_(qid);
      explanation = g.ms.length ? String(g.ms[0].explanation || '') : '';
      const f = g.fb.filter(function (x) { return x.trigger_type === 'option' && String(x.trigger_value) === String(opts[chosen]); })[0];
      fb = feedbackOut_(f);
    }
    return { q_id: qid, chosen_key: chosen, correct_key: correct, correct: ok,
      correct_text: String(opts[correct] || ''), explanation: explanation, feedback: fb };
  });
  const answered = results.filter(function (x) { return x.chosen_key; }).length;
  if (answered < results.length) throw appErr_('INVALID', 'Answer every question before you surface.');
  let award = null;
  const u = ctx.user;
  if (u && u.status === 'active') {
    award = withWriteLock_(ctx, function () { return awardXP_(String(u.user_id), 'daily_dive', diveRef_()); });
  }
  return { results: results, score: correctCount, total: results.length, award: award };
}
function diveTerm_(ctx) {
  try { return termOfTheDay_(learnViewer_(ctx)); } catch (e) { return null; }
}
const FILTER_SAFE_WORDS = [
  'class', 'classes', 'classic', 'glass', 'grass', 'pass', 'passion', 'mass', 'bass', 'brass', 'assist', 'assess',
  'assessment', 'assume', 'assignment', 'associate', 'embassy', 'compass', 'massive', 'passage', 'sassy',
  'grape', 'grapes', 'drape', 'drapes', 'drapery', 'scrape', 'scraped', 'scraper', 'skyscraper', 'rapeseed',
  'trapeze', 'therapist', 'therapeutic', 'parapet', 'parapets',
  'peacock', 'cockatoo', 'cockle', 'cockles', 'cocktail', 'cockroach', 'cockpit', 'hancock', 'shuttlecock',
  'dickens', 'dickinson', 'dickson',
  'scunthorpe', 'shitake', 'shiitake', 'cocoa', 'essex', 'sussex', 'middlesex', 'sextant', 'sextet',
  'pissarro', 'hitherto', 'title', 'titles', 'titanic', 'titan', 'titanium', 'constitution', 'petition',
  'competition', 'appetite', 'altitude', 'attitude', 'latitude', 'gratitude', 'arsenal', 'analysis', 'kyst'
];
const LEET_MAP = { '0': 'o', '1': 'i', '2': 'z', '3': 'e', '4': 'a', '5': 's', '6': 'g', '7': 't', '8': 'b', '9': 'g',
  '@': 'a', '$': 's', '!': 'i', '|': 'l', '+': 't', '€': 'e', '£': 'l', '¥': 'y' };
const LOOKALIKE_MAP = {
  'а': 'a', 'в': 'b', 'е': 'e', 'ё': 'e', 'к': 'k', 'м': 'm', 'н': 'h', 'о': 'o', 'р': 'p', 'с': 'c', 'т': 't',
  'у': 'y', 'х': 'x', 'і': 'i', 'ї': 'i', 'ј': 'j', 'ѕ': 's', 'ԁ': 'd', 'ɡ': 'g', 'ı': 'i',
  'α': 'a', 'β': 'b', 'ε': 'e', 'η': 'n', 'ι': 'i', 'κ': 'k', 'ν': 'v', 'ο': 'o', 'ρ': 'p', 'τ': 't', 'υ': 'u', 'χ': 'x', 'ω': 'w'
};
const HANGUL_RE = /[ᄀ-ᇿ㄰-㆏가-힯]/;
function blockedWords_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:blocked');
  if (hit) return JSON.parse(hit);
  const out = { en: [], ko: [] };
  readTable_('BlockedWords').rows.forEach(function (r) {
    if (!toBool_(r.active)) return;
    const w = String(r.word || '').trim();
    if (!w) return;
    const ko = String(r.language).toLowerCase() === 'ko' || HANGUL_RE.test(w);
    if (ko) { const k = hangulOnly_(w.normalize('NFC')); if (k) out.ko.push(k); }
    else {
      const n = lettersOnly_(normalizeForFilter_(w));
      if (n) out.en.push({ w: n, s: squeeze_(n) });
    }
  });
  cache.put('wd:blocked', JSON.stringify(out), 600);
  return out;
}
function normalizeForFilter_(text) {
  const s = String(text === undefined || text === null ? '' : text).normalize('NFKC').toLowerCase();
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s.charAt(i);
    out += LEET_MAP[ch] || LOOKALIKE_MAP[ch] || ch;
  }
  return out.normalize('NFKD').replace(/[̀-ͯ]/g, '');
}
function lettersOnly_(s) { return String(s).replace(/[^a-z]/g, ''); }
function hangulOnly_(s) { return String(s).replace(/[^ᄀ-ᇿ㄰-㆏가-힯]/g, ''); }
function squeeze_(s) { return String(s).replace(/(.)\1+/g, '$1'); }
function filterText_(text) {
  const raw = String(text === undefined || text === null ? '' : text);
  if (!raw.trim()) return { ok: true };
  const words = blockedWords_();
  if (words.ko.length) {
    const ko = hangulOnly_(raw.normalize('NFC'));
    if (ko) for (let i = 0; i < words.ko.length; i++) if (words.ko[i] && ko.indexOf(words.ko[i]) >= 0) return { ok: false };
  }
  if (!words.en.length) return { ok: true };
  const tokens = normalizeForFilter_(raw).split(/\s+/).map(lettersOnly_).filter(String);
  let run = '';
  const candidates = tokens.slice();
  tokens.forEach(function (tk) {
    if (tk.length === 1) run += tk;
    else { if (run.length > 1) candidates.push(run); run = ''; }
  });
  if (run.length > 1) candidates.push(run);
  const safe = {};
  FILTER_SAFE_WORDS.forEach(function (w) { safe[w] = true; });
  for (let i = 0; i < candidates.length; i++) {
    const tk = candidates[i], sq = squeeze_(tk);
    for (let j = 0; j < words.en.length; j++) {
      const b = words.en[j];
      if (tk === b.w || (sq === b.s && tk.length >= b.w.length)) return { ok: false };
      if (b.w.length >= 4 && !safe[tk] && (tk.indexOf(b.w) >= 0 || sq.indexOf(b.s) >= 0)) return { ok: false };
    }
  }
  return { ok: true };
}
function assertClean_(text, label) {
  if (!filterText_(text).ok) {
    throw appErr_('BLOCKED', label + " has a word Whale's Dream can't use. Please try something else.");
  }
  return text;
}
const XP_ACTIONS = {
  daily_dive: 'xp_daily_dive',
  reading_checkpoint: 'xp_reading_checkpoint',
  practice_attempt: 'xp_practice_attempt',
  practice_correct: 'xp_practice_correct',
  flashcard: 'xp_flashcard',
  homework_submit: 'xp_homework_submit',
  mock_paper: 'xp_mock_paper',
  study_session: 'xp_study_session',
  planner_task: 'xp_planner_task',
  weekly_wrap: 'xp_weekly_wrap',
  teacher_stamp: 'xp_teacher_stamp',
  birthday_bonus: 'xp_birthday_bonus',
  unit_complete: 'xp_unit_complete'
};
const CAP_EXEMPT_ACTIONS = ['birthday_bonus', 'unit_complete'];
const STAGE_ORDER = ['egg', 'hatchling', 'juvenile', 'adult'];
const LIFE_STAGE_BY_YEAR = { PreDP: 'egg', DP1: 'juvenile', DP2: 'adult' };
const THEME_OF = function (topicId) { const t = String(topicId || '').charAt(0).toUpperCase(); return 'ABCD'.indexOf(t) >= 0 ? t : ''; };
function newCharacterState_(userId, species, year) {
  return {
    user_id: userId, species: species, stage: LIFE_STAGE_BY_YEAR[year] || 'egg', substage: 0,
    xp_total: 0, xp_year: 0, xp_today: 0, energy: 100, mood: num_(getSettings_().mood_start) || 60, state: 'awake',
    streak_current: 0, streak_best: 0, last_xp_date: '', mood_date: '', feeds_today: 0, pets_today: 0
  };
}
function getCharacterState_(userId) {
  const rows = readTable_('CharacterState').rows;
  for (let i = 0; i < rows.length; i++) if (String(rows[i].user_id) === String(userId)) return rows[i];
  return null;
}
function stateForEnergy_(energy, s) {
  const awakeMin = num_(s.energy_awake_min) || 40;
  if (energy >= awakeMin) return 'awake';
  if (energy > 0) return 'sleepy';
  return 'hibernating';
}
function substageFor_(xpYear, s) {
  const t = jsonSetting_(s, 'growth_thresholds_json', [0, 400, 1200, 2400]);
  let sub = 0;
  for (let i = 0; i < t.length && i < 4; i++) if (xpYear >= num_(t[i])) sub = i;
  return sub;
}
function stageForYear_(year, substage) {
  if (year === 'PreDP') return substage >= 1 ? 'hatchling' : 'egg';
  return LIFE_STAGE_BY_YEAR[year] || 'egg';
}
function laterStage_(a, b) {
  return STAGE_ORDER.indexOf(b) > STAGE_ORDER.indexOf(a) ? b : a;
}
function nextThreshold_(xpYear, s) {
  const t = jsonSetting_(s, 'growth_thresholds_json', [0, 400, 1200, 2400]);
  for (let i = 0; i < t.length && i < 4; i++) if (num_(t[i]) > xpYear) return { at: num_(t[i]), from: i > 0 ? num_(t[i - 1]) : 0 };
  return null;
}
function isSchoolDay_(dateStr, s) {
  const d = dow_(dateStr);
  if (d === 0 || d === 6) return false;
  if (isDayOff_(dateStr)) return false;
  if (inVacation_(dateStr, s)) return false;
  return true;
}
function schoolDaysBetween_(fromExclusive, toExclusive, s, limit) {
  let n = 0;
  const span = daysBetween_(fromExclusive, toExclusive);
  for (let i = 1; i < span; i++) {
    if (isSchoolDay_(addDays_(fromExclusive, i), s)) { n++; if (limit && n >= limit) break; }
  }
  return n;
}
function streakContinues_(lastXpDate, today, s) {
  if (!isDateStr_(lastXpDate)) return false;
  if (daysBetween_(lastXpDate, today) <= 0) return true;
  return schoolDaysBetween_(lastXpDate, today, s, 1) === 0;
}
function getWallet_(userId) {
  const rows = readTable_('Wallet').rows;
  for (let i = 0; i < rows.length; i++) if (String(rows[i].user_id) === String(userId)) {
    return { pearls: num_(rows[i].pearls), pearls_lifetime: num_(rows[i].pearls_lifetime) };
  }
  return { pearls: 0, pearls_lifetime: 0 };
}
function creditPearls_(userId, n) {
  n = Math.floor(num_(n));
  if (n <= 0) return getWallet_(userId);
  return withLock_(function () {
    const t = readTable_('Wallet');
    const row = findUserById_(t, userId);
    if (!row) {
      appendObj_('Wallet', { user_id: userId, pearls: n, pearls_lifetime: n });
      return { pearls: n, pearls_lifetime: n };
    }
    const next = { pearls: num_(row.pearls) + n, pearls_lifetime: num_(row.pearls_lifetime) + n };
    updateRow_(t, row, next);
    return next;
  });
}
function awardXP_(userId, action, refId, opts) {
  opts = opts || {};
  if (!XP_ACTIONS.hasOwnProperty(action)) throw appErr_('INVALID', 'Unknown XP action.');
  if (!refId) throw appErr_('INVALID', 'Missing refId.');
  const s = getSettings_();
  const key = String(userId) + ':' + String(refId);
  return withLock_(function () {
    if (findInColumn_('XP_Log', 'ref_id', key)) {
      const snap = characterSnapshot_(userId, s);
      snap.duplicate = true; snap.granted = 0;
      return snap;
    }
    const users = readTable_('Users');
    const u = findUserById_(users, userId);
    if (!u) throw appErr_('NOT_FOUND', 'Student not found.');
    const cs = readTable_('CharacterState');
    let row = findUserById_(cs, userId);
    if (!row) {
      appendObj_('CharacterState', newCharacterState_(userId, String(u.character_id), String(u.year)));
      return awardXP_(userId, action, refId, opts);
    }
    const today = todayStr_();
    const requested = Math.max(0, Math.round(opts.amount !== undefined ? num_(opts.amount) : num_(s[XP_ACTIONS[action]])));
    const exempt = CAP_EXEMPT_ACTIONS.indexOf(action) >= 0 || opts.ignoreCap === true;
    const cap = num_(s.xp_daily_cap) || 150;
    const sameDay = dateOnly_(row.last_xp_date) === today;
    const todaySoFar = sameDay ? num_(row.xp_today) : 0;
    const granted = exempt ? requested : Math.max(0, Math.min(requested, cap - todaySoFar));
    const oldTotal = num_(row.xp_total), oldYear = num_(row.xp_year);
    const newTotal = oldTotal + granted, newYear = oldYear + granted;
    let streak = num_(row.streak_current), best = num_(row.streak_best), milestone = 0, milestonePearls = 0;
    const firstOfDay = !sameDay && granted > 0;
    if (firstOfDay) {
      streak = streakContinues_(dateOnly_(row.last_xp_date), today, s) ? streak + 1 : 1;
      best = Math.max(best, streak);
      const ms = jsonSetting_(s, 'pearls_streak_milestones_json', {});
      if (ms[String(streak)]) { milestone = streak; milestonePearls = num_(ms[String(streak)]); }
    }
    const maxE = num_(s.energy_max) || 100;
    const energy = Math.min(maxE, num_(row.energy) + granted);
    const oldState = String(row.state || 'awake');
    let state, woke = false;
    if (oldState === 'hibernating') {
      if (action === 'daily_dive') { state = stateForEnergy_(Math.max(energy, 1), s); woke = true; }
      else state = 'hibernating';
    } else {
      state = stateForEnergy_(energy, s);
      if (state === 'hibernating') state = 'sleepy';
    }
    const oldSub = num_(row.substage), oldStage = String(row.stage || 'egg');
    const sub = Math.max(oldSub, substageFor_(newYear, s));
    const stage = laterStage_(oldStage, stageForYear_(String(u.year), sub));
    const ppx = num_(s.pearls_per_xp) || 5;
    const pearlsFromXp = Math.floor(newTotal / ppx) - Math.floor(oldTotal / ppx);
    const pearlsGained = pearlsFromXp + milestonePearls + Math.max(0, Math.floor(num_(opts.bonusPearls)));
    updateRow_(cs, row, {
      xp_total: newTotal, xp_year: newYear,
      xp_today: (sameDay ? todaySoFar : 0) + (exempt && CAP_EXEMPT_ACTIONS.indexOf(action) >= 0 ? 0 : granted),
      energy: energy, state: state, streak_current: streak, streak_best: best,
      substage: sub, stage: stage,
      last_xp_date: granted > 0 ? today : (row.last_xp_date || '')
    });
    if (granted > 0) updateRow_(users, u, { last_active: nowIso_() });
    const wallet = pearlsGained > 0 ? creditPearls_(userId, pearlsGained) : getWallet_(userId);
    appendObj_('XP_Log', {
      log_id: newId_('x'), user_id: userId, timestamp: nowIso_(), action: action,
      xp: granted, pearls: pearlsGained, ref_id: key
    });
    return {
      duplicate: false, action: action, requested: requested, granted: granted,
      capped: granted < requested, cap: cap, xp_today: num_(row.xp_today), xp_total: newTotal, xp_year: newYear,
      energy: energy, state: state, woke: woke,
      streak_current: streak, streak_best: best, streak_milestone: milestone,
      substage: sub, stage: stage, grew: sub > oldSub, stage_changed: stage !== oldStage,
      pearls_gained: pearlsGained, pearls: wallet.pearls
    };
  });
}
function characterSnapshot_(userId, s) {
  const row = getCharacterState_(userId) || {};
  const today = todayStr_();
  return {
    xp_total: num_(row.xp_total), xp_year: num_(row.xp_year),
    xp_today: dateOnly_(row.last_xp_date) === today ? num_(row.xp_today) : 0,
    cap: num_(s.xp_daily_cap) || 150, energy: num_(row.energy), state: String(row.state || 'awake'),
    streak_current: num_(row.streak_current), streak_best: num_(row.streak_best),
    substage: num_(row.substage), stage: String(row.stage || 'egg'), pearls: getWallet_(userId).pearls,
    woke: false, grew: false, stage_changed: false, pearls_gained: 0, streak_milestone: 0
  };
}
function awardFruit_(userId, topicId, score) {
  topicId = String(topicId || '').trim();
  if (!/^[A-D]\d+\.\d+$/.test(topicId)) throw appErr_('INVALID', 'Topic ids look like A1.1.');
  let sc = num_(score);
  if (sc > 1) sc = sc / 100;
  sc = Math.max(0, Math.min(1, sc));
  const s = getSettings_();
  const thr = num_(s.fruit_threshold) || 0.6;
  const gold = num_(s.golden_threshold) || 0.85;
  if (sc < thr) return { awarded: false, reason: 'below_threshold', score: sc };
  const type = sc >= gold ? 'golden' : 'normal';
  return withLock_(function () {
    const users = readTable_('Users');
    const u = findUserById_(users, userId);
    if (!u) throw appErr_('NOT_FOUND', 'Student not found.');
    const t = readTable_('Tree');
    let existing = null;
    t.rows.forEach(function (r) { if (String(r.user_id) === String(userId) && String(r.topic_id) === topicId) existing = r; });
    let pearls = 0, upgraded = false;
    if (existing) {
      if (String(existing.fruit_type) === 'golden' || type === 'normal') {
        if (sc > num_(existing.score)) updateRow_(t, existing, { score: sc });
        return { awarded: false, reason: 'already_has_fruit', fruit_type: String(existing.fruit_type), topic_id: topicId };
      }
      updateRow_(t, existing, { fruit_type: 'golden', score: Math.max(sc, num_(existing.score)) });
      upgraded = true;
      pearls = Math.max(0, num_(s.pearls_fruit_golden) - num_(s.pearls_fruit));
    } else {
      appendObj_('Tree', { user_id: userId, topic_id: topicId, fruit_type: type, score: sc, earned_at: nowIso_(), year: String(u.year) });
      pearls = type === 'golden' ? num_(s.pearls_fruit_golden) : num_(s.pearls_fruit);
    }
    const wallet = creditPearls_(userId, pearls);
    return { awarded: true, upgraded: upgraded, fruit_type: type, topic_id: topicId, theme: THEME_OF(topicId), pearls_gained: pearls, pearls: wallet.pearls };
  });
}
function getTopics_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:topics');
  if (hit) return JSON.parse(hit);
  const list = readTable_('Topics').rows.filter(function (r) { return toBool_(r.active) && r.topic_id; })
    .map(function (r) {
      return { topic_id: String(r.topic_id).trim(), theme: String(r.theme || THEME_OF(r.topic_id)), sl_ahl: String(r.sl_ahl || 'SL').trim().toUpperCase(),
        title: String(r.title || ''), level_of_org: num_(r.level_of_org) || num_(String(r.topic_id).charAt(1)), order: num_(r.order) };
    })
    .sort(function (a, b) { return (a.order - b.order) || a.topic_id.localeCompare(b.topic_id); });
  cache.put('wd:topics', JSON.stringify(list), 600);
  return list;
}
function getTree_(user, character) {
  const fruits = readTable_('Tree').rows
    .filter(function (r) { return String(r.user_id) === String(user.user_id); })
    .sort(function (a, b) { return String(a.earned_at).localeCompare(String(b.earned_at)); })
    .map(function (r) { return { topic_id: String(r.topic_id), theme: THEME_OF(r.topic_id), golden: String(r.fruit_type) === 'golden' }; });
  const have = {};
  fruits.forEach(function (f) { have[f.topic_id] = true; });
  const hl = String(user.level) === 'HL';
  const byTheme = {};
  getTopics_().forEach(function (t) {
    if (isHlOnlyTopic_(t) && !hl) return;
    const th = t.theme || THEME_OF(t.topic_id);
    if (!th) return;
    byTheme[th] = byTheme[th] || { total: 0, done: 0 };
    byTheme[th].total++;
    if (have[t.topic_id]) byTheme[th].done++;
  });
  const crowns = Object.keys(byTheme).filter(function (th) { return byTheme[th].total > 0 && byTheme[th].done === byTheme[th].total; }).sort();
  const year = String(user.year);
  return {
    form: year === 'DP2' || year === 'Alumni' ? 'canopy' : (year === 'DP1' ? 'young' : 'sapling'),
    substage: character ? num_(character.substage) : 0,
    fruits: fruits, fruit_count: fruits.length, crowns: crowns
  };
}
function stampCount_(userId) {
  return readTable_('Stamps').rows.filter(function (r) { return String(r.user_id) === String(userId); }).length;
}
function getHouses_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:houses');
  if (hit) return JSON.parse(hit);
  const list = readTable_('Houses').rows.filter(function (r) { return r.house_id; }).map(function (r) {
    return { house_id: String(r.house_id), name: String(r.name || r.house_id), sigil_id: String(r.sigil_id || ''),
      color: String(r.color || '#5E93C2'), motto: String(r.motto || '') };
  });
  cache.put('wd:houses', JSON.stringify(list), 600);
  return list;
}
function houseById_(id) {
  const list = getHouses_();
  for (let i = 0; i < list.length; i++) if (list[i].house_id === String(id)) return list[i];
  return null;
}
function housesEnabled_(s) { return s.houses_enabled === true; }
function seededOrder_(seedText, n) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) { h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  let a = h || 1;
  const rnd = function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const order = [];
  for (let i = 0; i < n; i++) order.push(i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
  return order;
}
function houseQuizDue_(u, s) {
  return !!(u && u.status === 'active' && housesEnabled_(s) && !String(u.house_id || '') && getHouses_().length);
}
function topicOfId_(id) {
  const m = /^[RVQTFMK]-([A-D]\d+\.\d+)-/.exec(String(id || ''));
  return m ? m[1] : '';
}
const KO_ALL = 'ALL';
const KO_MAX_UNITS = 12;
const KO_SEG_MAX = 6000;
function koHash_(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
function koNorm_(s) { return String(s).replace(/\s+/g, ' ').trim(); }
function koSegments_(value) {
  const s = String(value);
  const out = [];
  const add = function (x) { x = koNorm_(x); if (x && x.length <= KO_SEG_MAX && /[A-Za-z]/.test(x)) out.push(x); };
  if (/^\s*<svg/i.test(s)) {
    const re = /<(?:"[^"]*"|'[^']*'|[^>"'])*>([^<]+)/g;
    let m;
    while ((m = re.exec(s))) add(koEntities_(m[1]));
    return out;
  }
  add(s);
  const lines = s.replace(/\\n/g, '\n').split('\n');
  lines.forEach(function (raw) {
    let t = raw.trim();
    if (!t || /^\{\{V-/.test(t)) return;
    if (t.charAt(0) === '|') {
      if (/^\|?\s*:?-{2,}/.test(t)) return;
      t.replace(/^\|/, '').replace(/\|$/, '').split('|').forEach(add);
      return;
    }
    t = t.replace(/^#{1,4}\s+/, '').replace(/^>\s?/, '').replace(/^([-*+]|\d+\.)\s+/, '');
    add(t);
    const lab = /^\*\*([A-Z][A-Za-z ]{1,20}):\*\*\s*(.*)$/.exec(t);
    if (lab) {
      add(lab[2]);
      if (/^Key terms$/.test(lab[1])) lab[2].split(/\s*[,;]\s*/).forEach(function (k) { add(k.replace(/\.$/, '')); });
    }
  });
  return out;
}
function koEntities_(s) {
  return s.replace(/&#x([0-9a-f]+);/gi, function (m, h) { return String.fromCodePoint(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (m, d) { return String.fromCodePoint(+d); })
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');
}
const KO_PACK_MEMO_ = {};
function koPack_(tid) {
  if (KO_PACK_MEMO_[tid]) return KO_PACK_MEMO_[tid];
  const ver = String(PropertiesService.getScriptProperties().getProperty('KOREAN_VERSION') || '');
  if (!ver) return KO_PACK_MEMO_[tid] = {};
  const key = 'wd:ko:' + ver.slice(0, 24) + ':' + tid;
  const hit = koCacheGet_(key);
  if (hit) return KO_PACK_MEMO_[tid] = parseJson_(hit, {});
  const pack = {};
  const sh = SpreadsheetApp.getActive().getSheetByName('Korean');
  if (sh && sh.getLastRow() >= 2) {
    const headers = headersOf_(sh);
    const cT = headers.indexOf('topic_id') + 1, cJ = headers.indexOf('json') + 1;
    if (cT && cJ) {
      sh.getRange(2, cT, sh.getLastRow() - 1, 1).getValues().forEach(function (r, i) {
        if (String(r[0]) === tid) Object.assign(pack, parseJson_(sh.getRange(i + 2, cJ, 1, 1).getValues()[0][0], {}));
      });
    }
  }
  koCachePut_(key, JSON.stringify(pack));
  return KO_PACK_MEMO_[tid] = pack;
}
function koCachePut_(key, s) {
  try {
    const size = 30000, n = Math.ceil(s.length / size), all = {};
    if (n > 30) return;
    for (let i = 0; i < n; i++) all[key + ':' + i] = s.slice(i * size, (i + 1) * size);
    all[key] = String(n);
    CacheService.getScriptCache().putAll(all, 21600);
  } catch (e) {  }
}
function koCacheGet_(key) { return cacheGetChunks_(key); }
const KO_ACTIONS = ['getHome', 'getDailyDive', 'submitDailyDive', 'getUnit', 'getReading', 'getPractice', 'submitAnswer', 'selfMark',
  'getModel', 'getPhoto', 'getCards', 'getDueCards', 'openWork', 'saveWork', 'selfMarkWork', 'startMock', 'finishMock', 'selfMarkMock'];
function koForData_(action, payload, data) {
  try {
    if (KO_ACTIONS.indexOf(action) < 0 || !data) return null;
    const units = {}, codes = {};
    const see = function (s) { const re = /[RVQTFMK]-([A-D]\d+\.\d+)-/g; let m; while ((m = re.exec(s))) units[m[1]] = true; };
    const walk = function (v, k, depth) {
      if (depth > 12) return;
      if (typeof v === 'string') {
        if (k === 'glb_b64' || k === 'b64') return;
        if (/^[A-D]\d+\.\d+$/.test(v)) { units[v] = true; return; }
        if (v.length < 200) see(v);
        koSegments_(v).forEach(function (x) { codes[koHash_(x)] = true; });
      } else if (Array.isArray(v)) v.forEach(function (x) { walk(x, k, depth + 1); });
      else if (v && typeof v === 'object') Object.keys(v).forEach(function (q) { see(q); walk(v[q], q, depth + 1); });
    };
    const asked = JSON.stringify(payload || {});
    see(asked);
    (asked.match(/"[A-D]\d+\.\d+"/g) || []).forEach(function (t) { units[t.slice(1, -1)] = true; });
    walk(data, '', 0);
    return koLookup_(Object.keys(units), Object.keys(codes));
  } catch (e) {
    console.warn('koForData_: ' + e);
    return null;
  }
}
function koLookup_(units, codes) {
  const out = {};
  const packs = units.slice(0, KO_MAX_UNITS).concat([KO_ALL]).map(koPack_);
  codes.forEach(function (c) {
    for (let i = 0; i < packs.length; i++) {
      if (Object.prototype.hasOwnProperty.call(packs[i], c)) { out[c] = packs[i][c]; return; }
    }
  });
  return out;
}
function getKorean_(ctx, p) {
  const units = (Array.isArray(p.units) ? p.units : []).map(String).filter(function (t) { return /^[A-D]\d+\.\d+$/.test(t); });
  const codes = (Array.isArray(p.codes) ? p.codes : []).slice(0, 4000).map(String).filter(function (c) { return /^[a-z0-9]{1,12}$/.test(c); });
  return { ko: koLookup_(units, codes) };
}
function langOf_(u) { return u && String(u.lang) === 'ko' ? 'ko' : 'en'; }
function saveLang_(ctx, p) {
  const lang = p.lang === 'ko' ? 'ko' : 'en';
  const u = ctx.user;
  if (!u || u.status !== 'active') return { lang: lang, saved: false };
  return withWriteLock_(ctx, function () {
    const t = readTable_('Users');
    if (t.headers.indexOf('lang') < 0) return { lang: lang, saved: false };
    const row = findUserById_(t, u.user_id);
    if (!row) throw appErr_('NOT_FOUND', 'Account not found.');
    updateRow_(t, row, { lang: lang });
    return { lang: lang, saved: true };
  });
}
const THEME_SEED = [
  ['A', 'Unity and diversity', '#6BBF8A', 'Shared ancestry, endless variety'],
  ['B', 'Form and function', '#F2B84B', 'Every shape has a purpose'],
  ['C', 'Interaction and interdependence', '#5FA8D3', 'Living systems working together'],
  ['D', 'Continuity and change', '#C98BD9', 'Life keeps balance and keeps changing']
];
const PAPER_STYLES = ['P1A', 'P1B', 'P2S', 'P2D', 'P2E'];
const PAPER_STYLE_LABELS = { P1A: 'Paper 1A (multiple choice)', P1B: 'Paper 1B (data-based)', P2S: 'Paper 2 short answer',
  P2D: 'Paper 2 data analysis', P2E: 'Paper 2 extended response' };
const LEARN_CACHE_SEC = 6 * 60 * 60;
const CACHE_PIECE_MAX = 95000;
const ANSWER_TEXT_MAX = 4000;
function getTopicList_() { return getTopics_(); }
function getThemes_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:themes');
  if (hit) return JSON.parse(hit);
  const rows = readTable_('Themes').rows.filter(function (r) { return r.theme_id; });
  const list = (rows.length ? rows.map(function (r) {
    return { theme_id: String(r.theme_id), name: String(r.name), color: /^#[0-9A-Fa-f]{6}$/.test(String(r.color)) ? String(r.color) : '#BFDDEA', tagline: String(r.tagline || '') };
  }) : THEME_SEED.map(function (t) { return { theme_id: t[0], name: t[1], color: t[2], tagline: t[3] }; }));
  cache.put('wd:themes', JSON.stringify(list), 600);
  return list;
}
function learnViewer_(ctx) {
  const u = ctx.user;
  if (!u) {
    const open = {};
    getTopicList_().forEach(function (t) { open[t.topic_id] = 'open'; });
    return { teacher: true, uid: '', user: null, hl: true, hlFull: true, statuses: open, canSave: false };
  }
  const hl = String(u.level) === 'HL';
  return {
    teacher: false, uid: String(u.user_id), user: u, hl: hl,
    hlFull: hl && String(u.content_view || 'hl') !== 'sl',
    statuses: topicStatuses_(u),
    canSave: u.status === 'active' && !(ctx.preview && ctx.preview.readOnly)
  };
}
function requireOpenTopic_(v, topicId) {
  const tid = String(topicId || '').trim();
  const t = topicById_(tid);
  if (!t) throw appErr_('NOT_FOUND', 'That island does not exist.');
  if (v.teacher) return t;
  if (isHlOnlyTopic_(t) && !v.hl) throw appErr_('LOCKED', 'This island is for HL students.');
  if (OPEN_STATUSES.indexOf(v.statuses[tid]) < 0) throw appErr_('LOCKED', 'This island is still in the fog. Your teacher will open it soon.');
  return t;
}
function topicById_(tid) {
  const list = getTopicList_();
  for (let i = 0; i < list.length; i++) if (list[i].topic_id === tid) return list[i];
  return null;
}
function rowVisible_(v, slAhl) { return String(slAhl || 'SL').toUpperCase() !== 'AHL' || v.hlFull; }
function rowCountsForFruit_(v, slAhl) { return String(slAhl || 'SL').toUpperCase() !== 'AHL' || v.hl; }
function contentVersion_() { return String(PropertiesService.getScriptProperties().getProperty('CONTENT_VERSION') || '0'); }
function ckey_(k) { return 'wd:c2' + contentVersion_().slice(0, 24) + ':' + k; }
let CONTENT_INDEX_MEMO_ = null;
function contentIndex_() {
  if (CONTENT_INDEX_MEMO_) return CONTENT_INDEX_MEMO_;
  try { CONTENT_INDEX_MEMO_ = JSON.parse(PropertiesService.getScriptProperties().getProperty('CONTENT_INDEX') || '{}'); }
  catch (e) { CONTENT_INDEX_MEMO_ = {}; }
  const props = PropertiesService.getScriptProperties();
  const version = String(props.getProperty('CONTENT_VERSION') || '');
  for (let i = 1; i <= 9; i++) {
    const raw = props.getProperty('CONTENT_INDEX_MORE_' + i);
    if (raw === null) break;
    const part = parseJson_(raw, null);
    if (part && part.v === version) CONTENT_INDEX_MEMO_ = Object.assign({}, part, CONTENT_INDEX_MEMO_);
  }
  return CONTENT_INDEX_MEMO_;
}
const TOPIC_ROWS_MEMO_ = {};
function topicRows_(name, tid) {
  const memoKey = name + '|' + tid;
  if (TOPIC_ROWS_MEMO_[memoKey]) return TOPIC_ROWS_MEMO_[memoKey];
  const keyCol = name === 'Readings' ? 'reading_id' : name === 'Visuals' ? 'visual_id' : name === 'Cards' ? 'card_id' : 'q_id';
  const belongs = function (r) {
    if (name === 'Readings' || name === 'Visuals' || name === 'Questions' || name === 'Cards') return String(r.topic_id).trim() === tid;
    return topicOfId_(r.q_id) === tid;
  };
  let rows = null;
  const range = (contentIndex_()[name] || {})[tid];
  if (range) {
    const sh = sheet_(name);
    const headers = headersOf_(sh);
    if (range[0] + range[1] - 1 <= sh.getLastRow()) {
      const values = sh.getRange(range[0], 1, range[1], headers.length).getValues();
      rows = values.map(function (r) { const o = {}; headers.forEach(function (h, j) { o[h] = normCell_(r[j]); }); return o; });
      if (!rows.every(function (r) { return topicOfId_(r[keyCol]) === tid; })) rows = null;
    }
  }
  if (!rows) rows = readTable_(name).rows.filter(belongs);
  rows = rows.filter(function (r) { return r.active === undefined || r.active === '' || toBool_(r.active); });
  TOPIC_ROWS_MEMO_[memoKey] = rows;
  return rows;
}
function parseJson_(s, fallback) {
  if (s === '' || s === null || s === undefined) return fallback;
  try { return JSON.parse(String(s)); } catch (e) { return fallback; }
}
function cacheGetJson_(k) {
  const hit = CacheService.getScriptCache().get(ckey_(k));
  return hit ? JSON.parse(hit) : null;
}
function cachePutJson_(k, obj) {
  const s = JSON.stringify(obj);
  if (s.length < CACHE_PIECE_MAX) CacheService.getScriptCache().put(ckey_(k), s, LEARN_CACHE_SEC);
}
function unitOutline_(tid) {
  const hit = cacheGetJson_('O:' + tid);
  if (hit) return hit;
  const readings = topicRows_('Readings', tid)
    .map(function (r) {
      return { reading_id: String(r.reading_id), order: num_(r.section_order), title: String(r.title), sl_ahl: String(r.sl_ahl || 'SL').toUpperCase(),
        cp_ids: parseJson_(r.checkpoint_q_ids, []).map(String) };
    })
    .sort(function (a, b) { return a.order - b.order; });
  const questions = topicRows_('Questions', tid).map(function (q) {
    return { q_id: String(q.q_id), type: String(q.type), sl_ahl: String(q.sl_ahl || 'SL').toUpperCase(), paper_style: String(q.paper_style),
      reading_id: String(q.reading_id || ''), is_cp: toBool_(q.is_checkpoint), marks: num_(q.marks) || 1, difficulty: num_(q.difficulty) };
  });
  const out = { topic_id: tid, readings: readings, questions: questions };
  cachePutJson_('O:' + tid, out);
  return out;
}
function publicVisual_(r) {
  const svg = String(r.svg_code || '');
  return {
    visual_id: String(r.visual_id), kind: String(r.visual_type), source: String(r.source_type), title: String(r.title || ''),
    caption: String(r.caption || ''), alt: String(r.alt_text || ''), sl_ahl: String(r.sl_ahl || 'SL').toUpperCase(),
    ready: !!svg && isSafeSvg_(svg), svg: svg && isSafeSvg_(svg) ? svg : '',
    widget: String(r.source_type) === 'app_widget' ? widgetData_(svg) : null,
    model: hasModel_(String(r.visual_id)), photo: hasPhoto_(String(r.visual_id))
  };
}
const WIDGET_TYPES = ['key', 'tree', 'sort', 'simpson', 'calc', 'label', 'choose', 'order', 'align'];
function widgetData_(s) {
  if (!s || s.charAt(0) !== '{' || s.length > 40000) return null;
  try {
    const w = JSON.parse(s);
    return w && typeof w === 'object' && WIDGET_TYPES.indexOf(String(w.type)) >= 0 ? w : null;
  } catch (e) { return null; }
}
function hasPhoto_(vid) {
  return (',' + String(PropertiesService.getScriptProperties().getProperty('PHOTO_LIST') || '') + ',').indexOf(',' + vid + ',') >= 0;
}
function hasModel_(vid) {
  return (',' + String(PropertiesService.getScriptProperties().getProperty('MODEL_LIST') || '') + ',').indexOf(',' + vid + ',') >= 0;
}
function cacheGetChunks_(key) {
  try {
    const c = CacheService.getScriptCache(), n = Number(c.get(key) || 0);
    if (!n) return null;
    const keys = []; for (let i = 0; i < n; i++) keys.push(key + ':' + i);
    const got = c.getAll(keys);
    if (keys.some(function (k) { return !got[k]; })) return null;
    return keys.map(function (k) { return got[k]; }).join('');
  } catch (e) { return null; }
}
function isSafeSvg_(s) {
  const low = String(s).toLowerCase();
  if (low.indexOf('<svg') !== 0) return false;
  if (/<script|javascript:|<foreignobject|<iframe|<image|@import|url\(\s*['"]?(https?:|\/\/)/.test(low)) return false;
  if (/\son[a-z]+\s*=/.test(low)) return false;
  if (/(?:xlink:)?href\s*=\s*["'](?!#)/.test(low)) return false;
  if (/attributename\s*=\s*["'](?:xlink:)?href|attributename\s*=\s*["']on/.test(low)) return false;
  return true;
}
function publicQuestion_(q, seed) {
  const type = String(q.type);
  const out = {
    q_id: String(q.q_id), topic_id: String(q.topic_id), type: type, stem: String(q.stem_md || ''), marks: num_(q.marks) || 1,
    paper_style: String(q.paper_style || ''), command_term: String(q.command_term || ''), sl_ahl: String(q.sl_ahl || 'SL').toUpperCase(),
    difficulty: num_(q.difficulty), visual_id: String(q.visual_id || ''), reading_id: String(q.reading_id || ''), is_cp: toBool_(q.is_checkpoint)
  };
  if (type === 'mcq') {
    const opts = parseJson_(q.options_json, {});
    const keys = Array.isArray(opts) ? opts.map(function (_, i) { return 'ABCD'.charAt(i); }) : Object.keys(opts).sort();
    const order = seededOrder_(String(seed) + ':' + out.q_id, keys.length);
    out.options = order.map(function (i) { const k = keys[i]; return { key: k, text: String(Array.isArray(opts) ? opts[i] : opts[k]) }; });
  }
  if (type === 'numeric') {
    const a = parseJson_(q.answer_json, {});
    out.units = String(a.units || q.units || '');
  }
  return out;
}
function readProgressRow_(t, uid, tid) {
  for (let i = 0; i < t.rows.length; i++) {
    if (String(t.rows[i].user_id) === uid && String(t.rows[i].topic_id) === tid) return t.rows[i];
  }
  return null;
}
function progressOf_(row) {
  return {
    cp: parseJson_(row && row.cp_json, {}),
    readings: parseJson_(row && row.readings_json, []),
    practice: parseJson_(row && row.practice_json, {}),
    fruit_score: row && row.fruit_score !== '' && row.fruit_score !== undefined ? num_(row.fruit_score) : null
  };
}
function userProgress_(uid) {
  const out = {};
  if (!uid) return out;
  readTable_('Progress').rows.forEach(function (r) { if (String(r.user_id) === uid) out[String(r.topic_id)] = progressOf_(r); });
  return out;
}
function saveProgress_(uid, tid, pr) {
  const t = readTable_('Progress');
  const row = readProgressRow_(t, uid, tid);
  const vals = { cp_json: JSON.stringify(pr.cp), readings_json: JSON.stringify(pr.readings), practice_json: JSON.stringify(pr.practice),
    fruit_score: pr.fruit_score === null ? '' : pr.fruit_score, updated_at: nowIso_() };
  if (row) updateRow_(t, row, vals);
  else appendObj_('Progress', Object.assign({ user_id: uid, topic_id: tid }, vals));
}
function unitCounts_(v, outline, pr) {
  const cps = outline.questions.filter(function (q) { return q.is_cp && rowCountsForFruit_(v, q.sl_ahl); });
  const done = cps.filter(function (q) { return pr && pr.cp[q.q_id]; });
  return { cp_total: cps.length, cp_done: done.length, cps: cps };
}
function unitPercent_(st, hl, pr) {
  const total = st ? st.cp_sl + (hl ? st.cp_ahl : 0) : 0;
  if (!total || !pr) return 0;
  const done = Math.min(total, Object.keys(pr.cp).length);
  return done === total ? (pr.fruit_score === null ? 99 : 100) : Math.floor(100 * done / total);
}
function unitAverages_() { return {}; }
function unitBonusXp_(s) {
  return s.xp_unit_complete === undefined || s.xp_unit_complete === '' ? 50 : Math.max(0, num_(s.xp_unit_complete));
}
function getRoadmap_(ctx) {
  const v = learnViewer_(ctx);
  const s = getSettings_();
  const idx = contentIndex_();
  const stats = idx.stats || {};
  const prog = userProgress_(v.uid);
  const fruit = {};
  if (v.user) getTree_(v.user, null).fruits.forEach(function (f) { fruit[f.topic_id] = f.golden ? 'golden' : 'normal'; });
  const seen = {};
  if (v.uid) readTable_('RoadmapSeen').rows.forEach(function (r) { if (String(r.user_id) === v.uid) seen[String(r.topic_id)] = true; });
  const showReef = s.show_hl_only_reef !== false;
  const averages = v.teacher ? unitAverages_() : {};
  const islands = [];
  getTopicList_().forEach(function (t) {
    const hlOnly = isHlOnlyTopic_(t);
    let status = v.statuses[t.topic_id] || 'hidden';
    if (status !== 'open' && status !== 'review' && status !== 'locked') status = 'hidden';
    if (hlOnly && !v.hl) {
      if (!showReef) return;
      status = 'reef';
    }
    const st = stats[t.topic_id] || null;
    const open = status === 'open' || status === 'review';
    const pr = prog[t.topic_id];
    let cpTotal = 0;
    if (st) cpTotal = st.cp_sl + (v.hl ? st.cp_ahl : 0);
    let cpDone = 0;
    if (open && pr) cpDone = Object.keys(pr.cp).length;
    islands.push({
      topic_id: t.topic_id, title: t.title, theme: t.theme, level_of_org: t.level_of_org, hl_only: hlOnly,
      status: status, has_content: !!st, fruit: fruit[t.topic_id] || null,
      progress: open ? { done: Math.min(cpDone, cpTotal), total: cpTotal } : null,
      percent: !open || !cpTotal ? null : (v.teacher ? (averages[t.topic_id] === undefined ? null : averages[t.topic_id]) : unitPercent_(st, v.hl, pr)),
      is_new: !v.teacher && open && !seen[t.topic_id]
    });
  });
  let cardsDue = 0;
  if (v.uid) {
    const today = todayStr_();
    const st = cardStates_(v.uid);
    Object.keys(st).forEach(function (id) {
      const tid = topicOfId_(id), d = dateOnly_(st[id].next_due);
      if (tid && OPEN_STATUSES.indexOf(v.statuses[tid]) >= 0 && (!d || d <= today)) cardsDue++;
    });
  }
  return { themes: getThemes_(), islands: islands, teacher: v.teacher, hl: v.hl, hl_full: v.hlFull, can_save: v.canSave, cards_due: cardsDue };
}
function markIslandSeen_(ctx, p) {
  const v = learnViewer_(ctx);
  if (!v.canSave) return { saved: false };
  const ids = (Array.isArray(p.topic_ids) ? p.topic_ids : []).map(String).filter(function (x) { return /^[A-D]\d+\.\d+$/.test(x); }).slice(0, 60);
  if (!ids.length) return { saved: false };
  return withWriteLock_(ctx, function () {
    const have = {};
    readTable_('RoadmapSeen').rows.forEach(function (r) { if (String(r.user_id) === v.uid) have[String(r.topic_id)] = true; });
    const add = ids.filter(function (x) { return !have[x]; }).map(function (x) { return { user_id: v.uid, topic_id: x, revealed_at: nowIso_() }; });
    if (add.length) appendRows_('RoadmapSeen', add);
    return { saved: true, added: add.length };
  });
}
function getUnit_(ctx, p) {
  const v = learnViewer_(ctx);
  const t = requireOpenTopic_(v, p.topic_id);
  const outline = unitOutline_(t.topic_id);
  const pr = v.uid ? (userProgress_(v.uid)[t.topic_id] || progressOf_(null)) : progressOf_(null);
  const readings = outline.readings.filter(function (r) { return rowVisible_(v, r.sl_ahl); }).map(function (r) {
    const cps = r.cp_ids.filter(function (id) {
      const q = outline.questions.filter(function (x) { return x.q_id === id; })[0];
      return q && rowVisible_(v, q.sl_ahl);
    });
    const answered = cps.filter(function (id) { return pr.cp[id]; }).length;
    return { reading_id: r.reading_id, title: r.title, sl_ahl: r.sl_ahl, cp_total: cps.length, cp_done: answered,
      done: pr.readings.indexOf(r.reading_id) >= 0 || (cps.length > 0 && answered === cps.length) };
  });
  const styles = {};
  outline.questions.forEach(function (q) {
    if (!rowVisible_(v, q.sl_ahl)) return;
    styles[q.paper_style] = styles[q.paper_style] || { style: q.paper_style, label: PAPER_STYLE_LABELS[q.paper_style] || q.paper_style, total: 0, done: 0 };
    styles[q.paper_style].total++;
    if (pr.practice[q.q_id] || pr.cp[q.q_id]) styles[q.paper_style].done++;
  });
  const counts = unitCounts_(v, outline, pr);
  let fruit = null;
  if (v.user) getTree_(v.user, null).fruits.forEach(function (f) { if (f.topic_id === t.topic_id) fruit = f.golden ? 'golden' : 'normal'; });
  const s = getSettings_();
  return {
    topic: { topic_id: t.topic_id, title: t.title, theme: t.theme, hl_only: isHlOnlyTopic_(t), status: v.statuses[t.topic_id] || 'open' },
    readings: readings, practice: PAPER_STYLES.filter(function (k) { return styles[k]; }).map(function (k) { return styles[k]; }),
    checkpoints: { done: counts.cp_done, total: counts.cp_total }, fruit: fruit, fruit_score: pr.fruit_score,
    thresholds: { fruit: num_(s.fruit_threshold) || 0.6, golden: num_(s.golden_threshold) || 0.85 },
    finish_sample: v.teacher ? { xp: unitBonusXp_(s), pearls: Math.floor(unitBonusXp_(s) / (num_(s.pearls_per_xp) || 5)) + num_(s.pearls_fruit_golden) } : null,
    hl: v.hl, hl_full: v.hlFull, teacher: v.teacher, can_save: v.canSave, has_content: outline.readings.length > 0
  };
}
function setContentView_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  if (String(u.level) !== 'HL') throw appErr_('INVALID', 'Only HL students can switch between SL core and HL full.');
  const view = String(p.view) === 'sl' ? 'sl' : 'hl';
  return withWriteLock_(ctx, function () {
    const t = readTable_('Users');
    requireColumns_(t, ['content_view']);
    const row = findUserById_(t, u.user_id);
    if (!row) throw appErr_('NOT_FOUND', 'Account not found.');
    updateRow_(t, row, { content_view: view });
    return { view: view };
  });
}
function readingContent_(tid, rid) {
  const hit = cacheGetJson_('R:' + rid);
  if (hit) return hit;
  const r = topicRows_('Readings', tid).filter(function (x) { return String(x.reading_id) === rid; })[0];
  if (!r) return null;
  const body = String(r.body_md || '').replace(/\\n/g, '\n');
  const ids = {};
  (body.match(/\{\{V-[^}]+\}\}/g) || []).forEach(function (m) { ids[m.slice(2, -2)] = true; });
  parseJson_(r.diagram_id, []).forEach(function (id) { ids[String(id)] = true; });
  const cpIds = parseJson_(r.checkpoint_q_ids, []).map(String);
  const qs = topicRows_('Questions', tid).filter(function (q) { return cpIds.indexOf(String(q.q_id)) >= 0; });
  qs.forEach(function (q) { if (q.visual_id) ids[String(q.visual_id)] = true; });
  const visuals = topicRows_('Visuals', tid).filter(function (x) { return ids[String(x.visual_id)]; }).map(publicVisual_);
  const out = {
    reading_id: rid, topic_id: tid, title: String(r.title), sl_ahl: String(r.sl_ahl || 'SL').toUpperCase(), body_md: body,
    visual_ids: visuals.map(function (x) { return x.visual_id; }),
    cp_rows: qs
  };
  const piece = Object.assign({}, out, { visuals_meta: visuals.map(function (x) { return Object.assign({}, x, { svg: '' }); }) });
  cachePutJson_('R:' + rid, piece);
  visuals.forEach(function (x) { if (x.svg) cachePutJson_('S:' + x.visual_id, x.svg); });
  out.visuals_meta = visuals;
  return out;
}
function readingVisuals_(tid, content) {
  const metas = (content.visuals_meta || []).map(function (m) { return Object.assign({}, m, { model: hasModel_(String(m.visual_id)), photo: hasPhoto_(String(m.visual_id)) }); });
  const need = metas.filter(function (m) { return m.ready && !m.svg; }).map(function (m) { return m.visual_id; });
  if (!need.length) return metas;
  const cache = CacheService.getScriptCache();
  const got = cache.getAll(need.map(function (id) { return ckey_('S:' + id); }));
  let rows = null;
  return metas.map(function (m) {
    if (!m.ready || m.svg) return m;
    const hit = got[ckey_('S:' + m.visual_id)];
    if (hit) return Object.assign({}, m, { svg: JSON.parse(hit) });
    rows = rows || topicRows_('Visuals', tid);
    const r = rows.filter(function (x) { return String(x.visual_id) === m.visual_id; })[0];
    const pv = r ? publicVisual_(r) : m;
    if (pv.svg) cachePutJson_('S:' + m.visual_id, pv.svg);
    return pv;
  });
}
function getReading_(ctx, p) {
  const v = learnViewer_(ctx);
  const rid = String(p.reading_id || '');
  const tid = topicOfId_(rid);
  if (!tid || rid.charAt(0) !== 'R') throw appErr_('NOT_FOUND', 'Reading not found.');
  requireOpenTopic_(v, tid);
  const c = readingContent_(tid, rid);
  if (!c || !rowVisible_(v, c.sl_ahl)) throw appErr_('NOT_FOUND', 'Reading not found.');
  const outline = unitOutline_(tid);
  const list = outline.readings.filter(function (r) { return rowVisible_(v, r.sl_ahl); });
  const i = list.map(function (r) { return r.reading_id; }).indexOf(rid);
  const pr = v.uid ? (userProgress_(v.uid)[tid] || progressOf_(null)) : progressOf_(null);
  const seed = v.uid || 'teacher';
  const cps = c.cp_rows.filter(function (q) { return rowVisible_(v, q.sl_ahl); }).map(function (q) {
    const pq = publicQuestion_(q, seed);
    const res = pr.cp[pq.q_id];
    pq.result = res ? { first: res.f, best: res.b } : null;
    return pq;
  });
  const visuals = readingVisuals_(tid, c);
  return {
    reading_id: rid, topic_id: tid, title: c.title, sl_ahl: c.sl_ahl, body_md: c.body_md, visuals: visuals, checkpoints: cps,
    index: i + 1, count: list.length, prev_id: i > 0 ? list[i - 1].reading_id : '', next_id: i >= 0 && i < list.length - 1 ? list[i + 1].reading_id : '',
    done: pr.readings.indexOf(rid) >= 0, can_save: v.canSave, teacher: v.teacher,
    reading_titles: list.reduce(function (o, r) { o[r.reading_id] = r.title; return o; }, {})
  };
}
function markReadingDone_(ctx, p) {
  const v = learnViewer_(ctx);
  const rid = String(p.reading_id || '');
  const tid = topicOfId_(rid);
  if (!tid) throw appErr_('NOT_FOUND', 'Reading not found.');
  requireOpenTopic_(v, tid);
  if (!v.canSave) return { saved: false };
  return withWriteLock_(ctx, function () {
    const pr = progressOf_(readProgressRow_(readTable_('Progress'), v.uid, tid));
    if (pr.readings.indexOf(rid) < 0) pr.readings.push(rid);
    saveProgress_(v.uid, tid, pr);
    return { saved: true };
  });
}
function getPractice_(ctx, p) {
  const v = learnViewer_(ctx);
  const t = requireOpenTopic_(v, p.topic_id);
  const style = PAPER_STYLES.indexOf(String(p.style)) >= 0 ? String(p.style) : '';
  const pr = v.uid ? (userProgress_(v.uid)[t.topic_id] || progressOf_(null)) : progressOf_(null);
  const seed = v.uid || 'teacher';
  const rows = topicRows_('Questions', t.topic_id).filter(function (q) {
    return rowVisible_(v, q.sl_ahl) && (!style || String(q.paper_style) === style);
  }).sort(function (a, b) { return (num_(a.difficulty) - num_(b.difficulty)) || String(a.q_id).localeCompare(String(b.q_id)); });
  const vids = {};
  const questions = rows.map(function (q) {
    const pq = publicQuestion_(q, seed);
    const res = pr.practice[pq.q_id] || pr.cp[pq.q_id];
    pq.result = res ? { first: res.f, best: res.b } : null;
    if (pq.visual_id) vids[pq.visual_id] = true;
    return pq;
  });
  const visuals = topicRows_('Visuals', t.topic_id).filter(function (x) { return vids[String(x.visual_id)]; }).map(publicVisual_);
  return { topic: { topic_id: t.topic_id, title: t.title }, style: style, label: PAPER_STYLE_LABELS[style] || 'All questions',
    questions: questions, visuals: visuals, can_save: v.canSave, teacher: v.teacher };
}
function gradingRows_(qid) {
  const tid = topicOfId_(qid);
  if (!tid || qid.charAt(0) !== 'Q') throw appErr_('NOT_FOUND', 'Question not found.');
  const q = topicRows_('Questions', tid).filter(function (x) { return String(x.q_id) === qid; })[0];
  if (!q) throw appErr_('NOT_FOUND', 'Question not found.');
  const ms = topicRows_('Markscheme', tid).filter(function (x) { return String(x.q_id) === qid; })
    .sort(function (a, b) { return num_(a.point_no) - num_(b.point_no); });
  const fb = topicRows_('Feedback', tid).filter(function (x) { return String(x.q_id) === qid; });
  return { tid: tid, q: q, ms: ms, fb: fb };
}
function feedbackOut_(f) {
  if (!f) return null;
  return { text: String(f.feedback_text || ''), hint: String(f.hint_text || ''), review_reading_id: String(f.review_reading_id || ''),
    review_visual_id: String(f.review_visual_id || '') };
}
function parseNumberAnswer_(raw) {
  const s = String(raw === undefined || raw === null ? '' : raw).trim()
    .replace(/[\u2212\u2013]/g, '-').replace(/(\d)[,\s](?=\d{3}\b)/g, '$1').replace(/,/g, '.');
  const m = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s);
  return m ? Number(m[0]) : NaN;
}
function suggestPoints_() { return []; }
function submitAnswer_(ctx, p) {
  const v = learnViewer_(ctx);
  const qid = String(p.q_id || '');
  const g = gradingRows_(qid);
  requireOpenTopic_(v, g.tid);
  if (!rowVisible_(v, g.q.sl_ahl) && !rowCountsForFruit_(v, g.q.sl_ahl)) throw appErr_('NOT_FOUND', 'Question not found.');
  const mode = String(p.mode) === 'checkpoint' ? 'checkpoint' : 'practice';
  if (mode === 'checkpoint' && !toBool_(g.q.is_checkpoint)) throw appErr_('INVALID', 'That question is not a checkpoint.');
  const type = String(g.q.type);
  const marks = num_(g.q.marks) || 1;
  const ans = parseJson_(g.q.answer_json, {});
  const a = (p.answer && typeof p.answer === 'object') ? p.answer : {};
  if (type === 'mcq') {
    const opts = parseJson_(g.q.options_json, {});
    const key = String(a.key || '').toUpperCase();
    if (!Object.prototype.hasOwnProperty.call(opts, key)) throw appErr_('INVALID', 'Pick one of the options.');
    const correctKey = String(ans.correct || '').toUpperCase();
    const ok = key === correctKey;
    const chosenText = String(opts[key]);
    const fb = g.fb.filter(function (f) { return f.trigger_type === 'option' && String(f.trigger_value) === chosenText; })[0];
    const expl = g.ms.length ? String(g.ms[0].explanation || '') : '';
    const result = { q_id: qid, type: type, correct: ok, score: ok ? marks : 0, max: marks, chosen_key: key,
      correct_key: correctKey, correct_text: String(opts[correctKey] || ''), feedback: feedbackOut_(fb), explanation: expl };
    return finishAttempt_(ctx, v, g, mode, { key: key }, result);
  }
  if (type === 'numeric') {
    const val = parseNumberAnswer_(a.value);
    if (!isFinite(val)) throw appErr_('INVALID', 'Type a number.');
    const target = num_(ans.value);
    const tol = Math.max(num_(ans.tolerance), Math.abs(target) * 1e-9);
    const ok = Math.abs(val - target) <= tol + 1e-12;
    let fb = null;
    g.fb.filter(function (f) { return f.trigger_type === 'numeric_value'; }).forEach(function (f) {
      if (fb) return;
      const tv = String(f.trigger_value);
      if (tv === 'other') return;
      const n = Number(tv);
      if (!isFinite(n)) return;
      const t = n === target ? tol : Math.max(Math.abs(n) * 0.005, tol);
      if (Math.abs(val - n) <= t + 1e-12) fb = f;
    });
    if (!fb && !ok) fb = g.fb.filter(function (f) { return f.trigger_type === 'numeric_value' && String(f.trigger_value) === 'other'; })[0];
    if (!fb && ok) fb = g.fb.filter(function (f) { return f.trigger_type === 'numeric_value' && Number(f.trigger_value) === target; })[0];
    const result = { q_id: qid, type: type, correct: ok, score: ok ? marks : 0, max: marks, value: val,
      answer: target, units: String(ans.units || ''), feedback: feedbackOut_(fb),
      working: g.ms.map(function (m) { return String(m.point_text); }) };
    return finishAttempt_(ctx, v, g, mode, { value: val }, result);
  }
  const text = String(a.text || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  if (text.length < 2) throw appErr_('INVALID', 'Write your answer first.');
  if (text.length > ANSWER_TEXT_MAX) throw appErr_('INVALID', 'Answers can be at most ' + ANSWER_TEXT_MAX + ' characters.');
  const sug = suggestPoints_(text, g.ms);
  if (v.uid) CacheService.getScriptCache().put('wd:pend:' + v.uid + ':' + qid, JSON.stringify({ text: text, mode: mode, at: Date.now() }), 3600);
  const selfCheck = g.fb.filter(function (f) { return f.trigger_type === 'self_check'; })[0];
  return {
    q_id: qid, type: type, needs_self_mark: true, max: marks, model: String(ans.model || ''),
    points: g.ms.map(function (m, i) { return { point_no: num_(m.point_no), text: String(m.point_text), marks: num_(m.marks) || 1, suggested: sug[i] }; }),
    self_check: feedbackOut_(selfCheck)
  };
}
function finishAttempt_(ctx, v, g, mode, answer, result) {
  if (!v.canSave) { result.saved = false; return result; }
  const uid = v.uid;
  const tid = g.tid;
  const qid = String(g.q.q_id);
  const frac = result.max ? result.score / result.max : 0;
  const awards = [];
  let fruit = null, unitFinished = false;
  withWriteLock_(ctx, function () {
    appendObj_('Attempts', { attempt_id: newId_('at'), user_id: uid, q_id: qid, topic_id: tid, mode: mode,
      answer_json: JSON.stringify(answer).slice(0, 5000), score: result.score, max: result.max, answered_at: nowIso_() });
    const pr = progressOf_(readProgressRow_(readTable_('Progress'), uid, tid));
    const bucket = mode === 'checkpoint' ? pr.cp : pr.practice;
    const prev = bucket[qid];
    result.first_try = !prev;
    bucket[qid] = prev ? { f: prev.f, b: Math.max(prev.b, frac), n: (prev.n || 1) + 1 } : { f: frac, b: frac, n: 1 };
    if (mode === 'checkpoint') {
      const outline = unitOutline_(tid);
      const rd = outline.readings.filter(function (r) { return r.cp_ids.indexOf(qid) >= 0; })[0];
      if (rd && rd.cp_ids.every(function (id) { return pr.cp[id] || !outline.questions.some(function (q) { return q.q_id === id && rowVisible_(v, q.sl_ahl); }); })
          && pr.readings.indexOf(rd.reading_id) < 0) pr.readings.push(rd.reading_id);
      const counts = unitCounts_(v, outline, pr);
      if (counts.cp_total > 0 && counts.cp_done === counts.cp_total) {
        let sum = 0;
        counts.cps.forEach(function (q) { sum += num_(pr.cp[q.q_id].f); });
        pr.fruit_score = Math.round((sum / counts.cp_total) * 1000) / 1000;
        unitFinished = true;
      }
    }
    saveProgress_(uid, tid, pr);
  });
  if (mode === 'checkpoint') {
    awards.push(awardXP_(uid, 'reading_checkpoint', 'cp:' + qid));
  } else {
    awards.push(awardXP_(uid, 'practice_attempt', 'pa:' + qid + ':' + todayStr_()));
    if (result.correct) awards.push(awardXP_(uid, 'practice_correct', 'pc:' + qid));
  }
  const pr2 = userProgress_(uid)[tid];
  if (mode === 'checkpoint' && pr2 && pr2.fruit_score !== null) {
    fruit = awardFruit_(uid, tid, pr2.fruit_score);
    fruit.score = pr2.fruit_score;
  }
  const granted = awards.reduce(function (n, a) { return n + (a && a.granted ? a.granted : 0); }, 0);
  result.saved = true;
  result.award = awards.length ? Object.assign({}, awards[awards.length - 1], { granted: granted }) : null;
  result.fruit = fruit;
  if (unitFinished) {
    const bonus = awardXP_(uid, 'unit_complete', 'unit:' + tid, { amount: unitBonusXp_(getSettings_()) });
    if (!bonus.duplicate) {
      const t = topicById_(tid);
      result.unit_done = { topic_id: tid, title: t ? t.title : '', xp: bonus.granted,
        pearls: num_(bonus.pearls_gained) + num_(fruit && fruit.pearls_gained), award: bonus };
    }
  }
  return result;
}
const SHOP_SLOTS = ['hat', 'face', 'neck', 'island'];
const LIFE_COLUMNS = ['mood', 'mood_date', 'feeds_today', 'pets_today'];
const MESSAGE_CATEGORIES = ['wisdom', 'coach', 'biofact', 'studytip', 'wellbeing'];
const MESSAGE_LABELS = { wisdom: 'Wisdom', coach: 'Inspired by Coach John Wooden', biofact: 'Bio fact', studytip: 'Study tip', wellbeing: 'Wellbeing' };
const MESSAGE_CATEGORIES_LEGACY = ['wisdom', 'coach', 'biofact'];
const MESSAGE_TIMES = ['', 'morning', 'afternoon', 'evening', 'night'];
function requireActiveStudent_(ctx) {
  const u = ctx.user;
  if (!u) throw appErr_('TEACHER_VIEW', 'Teacher view: open your demo student (Teacher Console > Preview) to try this.');
  if (u.status !== 'active') throw appErr_('READONLY_ACCOUNT', 'Your account is read-only.');
  return u;
}
function moodOf_(row, s) {
  const v = row ? row.mood : '';
  if (v === '' || v === null || v === undefined) return Math.max(0, Math.min(100, num_(s.mood_start) || 60));
  return Math.max(0, Math.min(100, num_(v)));
}
function heartsOf_(mood) { return Math.max(0, Math.min(5, Math.ceil(num_(mood) / 20))); }
function lifeCounters_(row, today) {
  const same = row && dateOnly_(row.mood_date) === today;
  return { feeds: same ? num_(row.feeds_today) : 0, pets: same ? num_(row.pets_today) : 0 };
}
function lifeSnapshot_(row, s) {
  const today = todayStr_();
  const mood = moodOf_(row, s);
  const c = lifeCounters_(row, today);
  const feedsMax = num_(s.mood_feeds_per_day) || 3;
  return { mood: mood, hearts: heartsOf_(mood), feeds_left: Math.max(0, feedsMax - c.feeds), feeds_max: feedsMax };
}
function petAvatar_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const s = getSettings_();
  const count = Math.max(1, Math.min(20, Math.floor(num_(p.count) || 1)));
  return withWriteLock_(ctx, function () {
    const cs = readTable_('CharacterState');
    requireColumns_(cs, LIFE_COLUMNS);
    const row = findUserById_(cs, u.user_id);
    if (!row) throw appErr_('NOT_FOUND', 'Character not found.');
    const today = todayStr_();
    const c = lifeCounters_(row, today);
    const maxPets = num_(s.mood_pet_daily_max) || 15;
    const gain = Math.max(0, Math.min(count * (num_(s.mood_pet) || 3), maxPets - c.pets));
    const mood = Math.min(100, moodOf_(row, s) + gain);
    updateRow_(cs, row, { mood: mood, mood_date: today, feeds_today: c.feeds, pets_today: c.pets + gain });
    const snap = lifeSnapshot_(row, s);
    snap.gained = gain;
    return snap;
  });
}
function feedAvatar_(ctx) {
  const u = requireActiveStudent_(ctx);
  const s = getSettings_();
  return withWriteLock_(ctx, function () {
    const cs = readTable_('CharacterState');
    requireColumns_(cs, LIFE_COLUMNS);
    const row = findUserById_(cs, u.user_id);
    if (!row) throw appErr_('NOT_FOUND', 'Character not found.');
    const today = todayStr_();
    const c = lifeCounters_(row, today);
    const feedsMax = num_(s.mood_feeds_per_day) || 3;
    if (c.feeds >= feedsMax) throw appErr_('FULL', 'Your friend is full! Come back tomorrow for more snacks.');
    const mood = Math.min(100, moodOf_(row, s) + (num_(s.mood_feed) || 20));
    updateRow_(cs, row, { mood: mood, mood_date: today, feeds_today: c.feeds + 1, pets_today: c.pets });
    return lifeSnapshot_(row, s);
  });
}
function renameAvatar_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const raw = String(p.name === undefined || p.name === null ? '' : p.name);
  const name = raw.trim() === '' ? '' : cleanText_(raw, 1, 16, 'Avatar name');
  if (name) assertClean_(name, 'That name');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Users');
    const row = findUserById_(t, u.user_id);
    if (!row) throw appErr_('NOT_FOUND', 'Account not found.');
    updateRow_(t, row, { avatar_name: name });
    return { avatar_name: name };
  });
}
function getShopItems_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:shop');
  if (hit) return JSON.parse(hit);
  const list = readTable_('ShopItems').rows
    .filter(function (r) { return r.item_id && toBool_(r.active) && SHOP_SLOTS.indexOf(String(r.slot)) >= 0; })
    .map(function (r) {
      return { item_id: String(r.item_id), name: String(r.name || r.item_id), slot: String(r.slot),
        price: Math.max(0, Math.floor(num_(r.price))), sprite_id: String(r.sprite_id || '') };
    })
    .sort(function (a, b) { return SHOP_SLOTS.indexOf(a.slot) - SHOP_SLOTS.indexOf(b.slot) || a.price - b.price; });
  cache.put('wd:shop', JSON.stringify(list), 600);
  return list;
}
function inventoryRows_(table, userId) {
  return table.rows.filter(function (r) { return String(r.user_id) === String(userId); });
}
function equippedFor_(userId) {
  const items = {};
  getShopItems_().forEach(function (it) { items[it.item_id] = it; });
  const out = {};
  readTable_('Inventory').rows.forEach(function (r) {
    if (String(r.user_id) !== String(userId) || !toBool_(r.equipped)) return;
    const it = items[String(r.item_id)];
    if (it) out[it.slot] = it.sprite_id;
  });
  return out;
}
function equippedIds_(userId) {
  return readTable_('Inventory').rows
    .filter(function (r) { return String(r.user_id) === String(userId) && toBool_(r.equipped); })
    .map(function (r) { return String(r.item_id); });
}
function shopEnabled_(s) { return s.shop_enabled === true; }
function getShop_(ctx) {
  const s = getSettings_();
  const u = ctx.user;
  const isStudent = !!u && (u.status === 'active' || u.status === 'alumni');
  if (!shopEnabled_(s) && !ctx.isAdmin) throw appErr_('SHOP_CLOSED', 'The Pearl shop is closed right now.');
  const owned = {};
  if (isStudent) inventoryRows_(readTable_('Inventory'), u.user_id).forEach(function (r) { owned[String(r.item_id)] = toBool_(r.equipped); });
  return {
    enabled: shopEnabled_(s),
    pearls: isStudent ? getWallet_(String(u.user_id)).pearls : 0,
    can_buy: !!(isStudent && u.status === 'active' && shopEnabled_(s) && !(ctx.preview && ctx.preview.readOnly)),
    items: getShopItems_().map(function (it) {
      return { item_id: it.item_id, name: it.name, slot: it.slot, price: it.price, sprite_id: it.sprite_id,
        owned: owned.hasOwnProperty(it.item_id), equipped: owned[it.item_id] === true };
    })
  };
}
function findShopItem_(itemId) {
  const list = getShopItems_();
  for (let i = 0; i < list.length; i++) if (list[i].item_id === itemId) return list[i];
  return null;
}
function equipInSlot_(inv, userId, item, on) {
  const items = {};
  getShopItems_().forEach(function (it) { items[it.item_id] = it; });
  inventoryRows_(inv, userId).forEach(function (r) {
    const it = items[String(r.item_id)];
    const sameSlot = it && it.slot === item.slot;
    const want = String(r.item_id) === item.item_id ? on : (sameSlot ? false : toBool_(r.equipped));
    if (toBool_(r.equipped) !== want) updateRow_(inv, r, { equipped: want });
  });
}
function buyItem_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const s = getSettings_();
  if (!shopEnabled_(s)) throw appErr_('SHOP_CLOSED', 'The Pearl shop is closed right now.');
  const item = findShopItem_(String(p.item_id || ''));
  if (!item) throw appErr_('NOT_FOUND', 'That item is not in the shop any more.');
  const uid = String(u.user_id);
  return withWriteLock_(ctx, function () {
    const inv = readTable_('Inventory');
    if (inventoryRows_(inv, uid).some(function (r) { return String(r.item_id) === item.item_id; })) {
      throw appErr_('ALREADY', 'You already have this item.');
    }
    const w = readTable_('Wallet');
    const wr = findUserById_(w, uid);
    const pearls = wr ? num_(wr.pearls) : 0;
    if (pearls < item.price) throw appErr_('NOT_ENOUGH', 'You need ' + (item.price - pearls) + ' more Pearl' + (item.price - pearls === 1 ? '' : 's') + ' for this.');
    if (wr) updateRow_(w, wr, { pearls: pearls - item.price });
    appendObj_('Inventory', { user_id: uid, item_id: item.item_id, equipped: false, bought_at: nowIso_() });
    equipInSlot_(readTable_('Inventory'), uid, item, true);
    return { pearls: pearls - item.price, item_id: item.item_id, equipped: equippedFor_(uid), equipped_ids: equippedIds_(uid) };
  });
}
function equipItem_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const item = findShopItem_(String(p.item_id || ''));
  if (!item) throw appErr_('NOT_FOUND', 'That item is not in the shop any more.');
  const uid = String(u.user_id);
  const on = p.equip !== false;
  return withWriteLock_(ctx, function () {
    const inv = readTable_('Inventory');
    if (!inventoryRows_(inv, uid).some(function (r) { return String(r.item_id) === item.item_id; })) {
      throw appErr_('NOT_OWNED', 'Buy this item first.');
    }
    equipInSlot_(inv, uid, item, on);
    return { item_id: item.item_id, equipped_now: on, equipped: equippedFor_(uid), equipped_ids: equippedIds_(uid) };
  });
}
function getAvatarMessages_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('wd:msgs');
  if (hit) return JSON.parse(hit);
  const list = readTable_('AvatarMessages').rows
    .filter(function (r) { return toBool_(r.active) && String(r.text || '').trim() && MESSAGE_CATEGORIES.indexOf(String(r.category)) >= 0; })
    .map(function (r) {
      const when = String(r.when || '').trim().toLowerCase();
      return { category: String(r.category), text: String(r.text).trim(), topic_id: String(r.topic_id || '').trim(),
        when: MESSAGE_TIMES.indexOf(when) >= 0 ? when : '', ahl: String(r.sl_ahl || '').trim().toUpperCase() === 'AHL' };
    });
  cache.put('wd:msgs', JSON.stringify(list), 600);
  return list;
}
function dayPartOf_(hour) {
  if (hour >= 5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 22) return 'evening';
  return 'night';
}
function messageCategoriesOf_(u) {
  if (!u) return MESSAGE_CATEGORIES.slice();
  let v;
  try { v = JSON.parse(String(u.message_categories_json || '')); } catch (e) { v = null; }
  let on, seen;
  if (Array.isArray(v)) { on = v.map(String); seen = MESSAGE_CATEGORIES_LEGACY; }
  else if (v && Array.isArray(v.on)) { on = v.on.map(String); seen = Array.isArray(v.seen) ? v.seen.map(String) : MESSAGE_CATEGORIES_LEGACY; }
  else return MESSAGE_CATEGORIES.slice();
  return MESSAGE_CATEGORIES.filter(function (c) { return on.indexOf(c) >= 0 || seen.indexOf(c) < 0; });
}
function messageCategoriesJson_(cats) {
  return JSON.stringify({ on: cats, seen: MESSAGE_CATEGORIES.slice() });
}
function pickAvatarMessages_(u, n) {
  const cats = messageCategoriesOf_(u);
  if (!cats.length) return [];
  const open = {};
  if (u && u.user_id && cats.indexOf('biofact') >= 0) getAccessibleTopics_(u).forEach(function (t) { open[t] = true; });
  const part = dayPartOf_(Number(Utilities.formatDate(new Date(), 'Asia/Seoul', 'H')));
  const hl = !u || String(u.level) === 'HL';
  const pool = getAvatarMessages_().filter(function (m) {
    if (cats.indexOf(m.category) < 0) return false;
    if (m.ahl && !hl) return false;
    if (m.category === 'biofact' && m.topic_id && !open[m.topic_id]) return false;
    if (m.when && m.when !== part) return false;
    return true;
  });
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp; }
  return pool.slice(0, n || 12).map(function (m) {
    return { category: m.category, text: m.text, when: m.when || '',
      label: MESSAGE_LABELS[m.category] + (m.category === 'biofact' && m.topic_id ? ' · ' + m.topic_id : '') };
  });
}
const NOTE_LIMITS = { notes: 200, title: 80, body: 20000, drawing: 45000, strokes: 600 };
const NOTE_BOARD = { w: 1000, h: 700 };
const NOTE_COLOURS = 6;
const NOTE_SIZES = 3;
function noteUid_(ctx) { return String(requireActiveStudent_(ctx).user_id); }
function notesMasked_(ctx) { return !!(ctx.preview && ctx.preview.readOnly); }
function cleanNoteBody_(v) {
  const s = String(v === undefined || v === null ? '' : v).replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').replace(/\s+$/, '');
  if (s.length > NOTE_LIMITS.body) throw appErr_('INVALID', 'A note can be at most ' + NOTE_LIMITS.body.toLocaleString('en-US') + ' characters. Split it into two notes.');
  return s;
}
function cleanDrawing_(v) {
  if (v === undefined || v === null || v === '') return '';
  let d = v;
  if (typeof v === 'string') { try { d = JSON.parse(v); } catch (e) { throw appErr_('INVALID', 'The drawing could not be read.'); } }
  if (!d || d.v !== 1 || !Array.isArray(d.s)) throw appErr_('INVALID', 'The drawing could not be read.');
  if (d.s.length > NOTE_LIMITS.strokes) throw appErr_('INVALID', 'The drawing has too many lines. Start a second note for more.');
  const strokes = d.s.map(function (st) {
    if (!Array.isArray(st) || st.length < 4 || st.length % 2) throw appErr_('INVALID', 'The drawing could not be read.');
    const out = st.map(function (n) {
      if (typeof n !== 'number' || !isFinite(n) || Math.round(n) !== n || Math.abs(n) > 5000) throw appErr_('INVALID', 'The drawing could not be read.');
      return n;
    });
    if (out[0] < -1 || out[0] >= NOTE_COLOURS || out[1] < 0 || out[1] >= NOTE_SIZES) throw appErr_('INVALID', 'The drawing could not be read.');
    return out;
  });
  if (!strokes.length) return '';
  const json = JSON.stringify({ v: 1, s: strokes });
  if (json.length > NOTE_LIMITS.drawing) throw appErr_('INVALID', 'The drawing is too detailed to save. Clear part of it, or start a second note.');
  return json;
}
function noteTopic_(ctx, tid) {
  tid = String(tid || '').trim();
  if (!tid) return '';
  const t = topicById_(tid);
  if (!t) throw appErr_('NOT_FOUND', 'That island does not exist.');
  return t.topic_id;
}
function noteSummary_(r, masked) {
  const body = String(r.body || '');
  return {
    note_id: String(r.note_id), topic_id: String(r.topic_id || ''),
    title: masked ? 'Private' : String(r.title || ''),
    preview: masked ? '' : body.replace(/\s+/g, ' ').slice(0, 140),
    has_drawing: !masked && !!String(r.drawing_json || ''),
    updated_at: String(r.updated_at || '')
  };
}
function getNotes_(ctx, p) {
  const u = ctx.user;
  const base = { limits: NOTE_LIMITS, board: NOTE_BOARD, private: notesMasked_(ctx) };
  if (!u) { base.teacher = true; base.notes = []; return base; }
  const uid = String(u.user_id), tid = String((p && p.topic_id) || '');
  base.can_save = u.status === 'active' && !notesMasked_(ctx);
  base.notes = readTable_('Notes').rows.filter(function (r) {
    return String(r.user_id) === uid && (!tid || String(r.topic_id) === tid);
  }).map(function (r) { return noteSummary_(r, base.private); })
    .sort(function (a, b) { return a.updated_at < b.updated_at ? 1 : a.updated_at > b.updated_at ? -1 : 0; });
  return base;
}
function ownNote_(t, uid, id) {
  const row = t.rows.filter(function (r) { return String(r.note_id) === String(id) && String(r.user_id) === uid; })[0];
  if (!row) throw appErr_('NOT_FOUND', 'That note was not found.');
  return row;
}
function getNote_(ctx, p) {
  const u = ctx.user;
  if (!u) throw appErr_('TEACHER_VIEW', 'Notes belong to students. Open your demo student to try them.');
  const r = ownNote_(readTable_('Notes'), String(u.user_id), p.note_id);
  if (notesMasked_(ctx)) return Object.assign(noteSummary_(r, true), { body: '', drawing_json: '', private: true });
  return Object.assign(noteSummary_(r, false), { body: String(r.body || ''), drawing_json: String(r.drawing_json || '') });
}
function saveNote_(ctx, p) {
  const uid = noteUid_(ctx);
  const body = cleanNoteBody_(p.body);
  const drawing = cleanDrawing_(p.drawing_json);
  let title = String(p.title === undefined || p.title === null ? '' : p.title).replace(/[\u0000-\u001F\u007F]/g, '').replace(/\s+/g, ' ').trim();
  if (title.length > NOTE_LIMITS.title) throw appErr_('INVALID', 'A title can be at most ' + NOTE_LIMITS.title + ' characters.');
  if (!title) title = (body.split('\n')[0] || '').trim().slice(0, 60) || (drawing ? 'Drawing' : '');
  if (!title && !body && !drawing) throw appErr_('INVALID', 'The note is empty.');
  const tid = noteTopic_(ctx, p.topic_id);
  const id = String(p.note_id || '');
  const now = nowIso_();
  return withWriteLock_(ctx, function () {
    const t = readTable_('Notes');
    if (id) {
      const row = ownNote_(t, uid, id);
      updateRow_(t, row, { title: title, body: body, drawing_json: drawing, topic_id: tid, updated_at: now });
      return { note_id: id, title: title, updated_at: now };
    }
    const mine = t.rows.filter(function (r) { return String(r.user_id) === uid; }).length;
    if (mine >= NOTE_LIMITS.notes) throw appErr_('LIMIT', 'You have ' + NOTE_LIMITS.notes + ' notes. Delete some old ones first.');
    const nid = newId_('n');
    appendObj_('Notes', { note_id: nid, user_id: uid, topic_id: tid, title: title, body: body, drawing_json: drawing, updated_at: now });
    return { note_id: nid, title: title, updated_at: now };
  });
}
function deleteNote_(ctx, p) {
  const uid = noteUid_(ctx);
  return withWriteLock_(ctx, function () {
    ownNote_(readTable_('Notes'), uid, p.note_id);
    deleteRowsWhere_('Notes', function (r) { return String(r.note_id) === String(p.note_id) && String(r.user_id) === uid; });
    return { deleted: true };
  });
}
const TASK_TITLE_MAX = 120;
const EVENT_REMINDERS = ['', 'day', '1d', '1w'];
const PLANNER_LIMITS = { tasks: 300, subtasks: 20, events: 400, habits: 12, periods: 12, days: 6 };
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const TT_PALETTE = ['#6BBF8A', '#F2B84B', '#C98BD9', '#F08A5D', '#5FA8D3', '#F9C9A8', '#7D9BD6', '#8FBFD9'];
function ttColor_(v) { const c = String(v || '').toUpperCase(); return TT_PALETTE.indexOf(c) >= 0 ? c : ''; }
function plannerUid_(ctx) { return String(requireActiveStudent_(ctx).user_id); }
function optDate_(v, label) {
  const s = String(v === undefined || v === null ? '' : v).trim();
  if (!s) return '';
  if (!isDateStr_(s)) throw appErr_('INVALID', label + ' must be a date (YYYY-MM-DD).');
  return s;
}
function optTime_(v, label) {
  const s = String(v === undefined || v === null ? '' : v).trim();
  if (!s) return '';
  if (!TIME_RE.test(s)) throw appErr_('INVALID', label + ' must be a time like 09:30.');
  return s;
}
function mondayOf_(dateStr) { return addDays_(dateStr, -((dow_(dateStr) + 6) % 7)); }
function ttDay_(dateStr) { const d = dow_(dateStr); return d === 0 ? 7 : d; }
function semesterKey_(s) {
  const start = String(s.semester_start || '');
  if (isDateStr_(start)) return start;
  const t = seoulToday_();
  return t.y + (t.m < 8 ? '-S1' : '-S2');
}
function plannerDayInfo_(dateStr, s) {
  const h = getHolidayMap_()[dateStr];
  const vac = inVacation_(dateStr, s);
  const ss = String(s.semester_start || ''), se = String(s.semester_end || '');
  const inSem = (!isDateStr_(ss) || dateStr >= ss) && (!isDateStr_(se) || dateStr <= se);
  const dayOff = !!(h && h.day_off);
  return {
    date: dateStr, dow: dow_(dateStr), tt_day: ttDay_(dateStr),
    holiday: h ? h.name : '', day_off: dayOff, vacation: vac ? String(vac.name || 'Vacation') : '',
    in_semester: inSem, classes: inSem && !dayOff && !vac
  };
}
function habitDays_(row) {
  try {
    const r = JSON.parse(String(row.rule_json || '{}'));
    const d = Array.isArray(r.days) ? r.days.map(Number).filter(function (x) { return x >= 0 && x <= 6; }) : [];
    return d.length ? d : [0, 1, 2, 3, 4, 5, 6];
  } catch (e) { return [0, 1, 2, 3, 4, 5, 6]; }
}
function habitStreak_(days, doneMap, today) {
  let streak = 0;
  for (let i = 0; i < 120; i++) {
    const d = addDays_(today, -i);
    if (days.indexOf(dow_(d)) < 0) continue;
    if (doneMap[d]) { streak++; continue; }
    if (i === 0) continue;
    break;
  }
  return streak;
}
function getPlanner_(ctx, p) {
  const s = getSettings_();
  const today = todayStr_();
  const off = Math.max(-8, Math.min(26, Math.round(num_(p.week))));
  const monday = addDays_(mondayOf_(today), off * 7);
  const days = [];
  for (let i = 0; i < 7; i++) days.push(plannerDayInfo_(addDays_(monday, i), s));
  const base = {
    today: today, today_info: plannerDayInfo_(today, s), week: off, monday: monday, days: days,
    semester: { key: semesterKey_(s), start: String(s.semester_start || ''), end: String(s.semester_end || '') },
    limits: { task_xp_per_day: num_(s.planner_task_xp_daily_max) || 3, task_xp: num_(s.xp_planner_task) || 8, habits: PLANNER_LIMITS.habits },
    reminders: EVENT_REMINDERS
  };
  const u = ctx.user;
  if (!u) {
    base.teacher = true;
    base.tasks = []; base.events = []; base.habits = []; base.timetable = { periods: [], cells: [] };
    return base;
  }
  const uid = String(u.user_id);
  const masked = !!(ctx.preview && ctx.preview.readOnly);
  const hide = function (t) { return masked ? 'Private' : String(t); };
  const recent = addDays_(today, -30);
  base.tasks = readTable_('Tasks').rows.filter(function (r) {
    if (String(r.user_id) !== uid) return false;
    const st = String(r.status || 'open');
    if (st === 'deleted') return false;
    return st !== 'done' || dateOnly_(r.done_at) >= recent;
  }).map(function (r) {
    return { task_id: String(r.task_id), parent_id: String(r.parent_id || ''), title: hide(r.title),
      due: dateOnly_(r.due), do_date: dateOnly_(r.do_date), status: String(r.status || 'open'),
      order: num_(r.order), done_at: String(r.done_at || ''), xp_today: dateOnly_(r.xp_at) === today };
  }).sort(function (a, b) { return a.order - b.order; });
  const from = today < monday ? today : monday;
  base.events = readTable_('Events').rows.filter(function (r) {
    if (String(r.user_id) !== uid || String(r.status || '') === 'deleted') return false;
    const last = dateOnly_(r.end_date) || dateOnly_(r.date);
    return last >= from;
  }).map(function (r) {
    return { event_id: String(r.event_id), title: hide(r.title), date: dateOnly_(r.date),
      time: String(r.time || ''), end_date: dateOnly_(r.end_date), reminder: String(r.reminder || '') };
  }).sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); }).slice(0, 200);
  const habits = readTable_('Habits').rows.filter(function (r) { return String(r.user_id) === uid && toBool_(r.active); });
  const ids = {};
  habits.forEach(function (h) { ids[String(h.habit_id)] = {}; });
  const logFrom = addDays_(today, -120);
  if (habits.length) {
    readTable_('HabitLog').rows.forEach(function (r) {
      const m = ids[String(r.habit_id)];
      const d = dateOnly_(r.date);
      if (m && d >= logFrom && toBool_(r.done)) m[d] = true;
    });
  }
  base.habits = habits.map(function (h) {
    const id = String(h.habit_id);
    const dset = habitDays_(h);
    const done = [];
    for (let i = 13; i >= 0; i--) { const d = addDays_(today, -i); if (ids[id][d]) done.push(d); }
    return { habit_id: id, title: hide(h.title), days: dset, done: done, streak: habitStreak_(dset, ids[id], today) };
  });
  base.timetable = timetableFor_(uid, base.semester.key);
  return base;
}
function timetableFor_(uid, key) {
  const rows = readTable_('Timetable').rows.filter(function (r) { return String(r.user_id) === uid && String(r.semester) === key; });
  const per = {};
  const cells = [];
  rows.forEach(function (r) {
    const pn = num_(r.period), day = num_(r.day);
    if (!pn || !day) return;
    if (!per[pn] || (!per[pn].start && r.start)) per[pn] = { period: pn, start: String(r.start || ''), end: String(r.end || '') };
    if (String(r.subject || '')) cells.push({ day: day, period: pn, subject: String(r.subject), room: String(r.room || ''), color: ttColor_(r.color) });
  });
  const periods = Object.keys(per).map(function (k) { return per[k]; }).sort(function (a, b) { return a.period - b.period; });
  return { periods: periods, cells: cells };
}
function ownTask_(t, uid, id) {
  for (let i = 0; i < t.rows.length; i++) {
    const r = t.rows[i];
    if (String(r.task_id) === id && String(r.user_id) === uid && String(r.status) !== 'deleted') return r;
  }
  throw appErr_('NOT_FOUND', 'That task was not found.');
}
function saveTask_(ctx, p) {
  const uid = plannerUid_(ctx);
  const title = cleanText_(p.title, 1, TASK_TITLE_MAX, 'Task');
  const due = optDate_(p.due, 'Due date');
  const doDate = optDate_(p.do_date, 'Do date');
  const id = String(p.task_id || '');
  const parent = String(p.parent_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Tasks');
    requireColumns_(t, ['done_at', 'xp_at']);
    if (id) {
      const row = ownTask_(t, uid, id);
      updateRow_(t, row, { title: title, due: due, do_date: doDate });
      return { task_id: id };
    }
    const mine = t.rows.filter(function (r) { return String(r.user_id) === uid && String(r.status) !== 'deleted'; });
    if (parent) {
      const pr = ownTask_(t, uid, parent);
      if (String(pr.parent_id || '')) throw appErr_('INVALID', 'Steps can only be added to a main task.');
      const kids = mine.filter(function (r) { return String(r.parent_id) === parent; });
      if (kids.length >= PLANNER_LIMITS.subtasks) throw appErr_('LIMIT', 'A task can have at most ' + PLANNER_LIMITS.subtasks + ' steps.');
    } else if (mine.filter(function (r) { return String(r.status) === 'open'; }).length >= PLANNER_LIMITS.tasks) {
      throw appErr_('LIMIT', 'You have ' + PLANNER_LIMITS.tasks + ' open tasks. Finish or delete some first.');
    }
    const order = mine.reduce(function (m, r) { return Math.max(m, num_(r.order)); }, 0) + 1;
    const nid = newId_('t');
    appendObj_('Tasks', { task_id: nid, user_id: uid, parent_id: parent, title: title, due: due, do_date: doDate,
      status: 'open', order: order, done_at: '', xp_at: '' });
    return { task_id: nid };
  });
}
function completeTask_(ctx, p) {
  const uid = plannerUid_(ctx);
  const id = String(p.task_id || '');
  const done = p.done !== false;
  const s = getSettings_();
  const today = todayStr_();
  return withWriteLock_(ctx, function () {
    const t = readTable_('Tasks');
    requireColumns_(t, ['done_at', 'xp_at']);
    const row = ownTask_(t, uid, id);
    if (!done) { updateRow_(t, row, { status: 'open', done_at: '' }); return { task_id: id, done: false }; }
    if (String(row.status) === 'done') return { task_id: id, done: true };
    const changes = { status: 'done', done_at: nowIso_() };
    let award = null, note = '';
    const isMain = !String(row.parent_id || '');
    if (isMain) {
      t.rows.forEach(function (r) {
        if (String(r.user_id) === uid && String(r.parent_id) === id && String(r.status) === 'open') updateRow_(t, r, { status: 'done', done_at: nowIso_() });
      });
      if (!String(row.xp_at || '')) {
        const max = s.planner_task_xp_daily_max === '' || s.planner_task_xp_daily_max === undefined ? 3 : num_(s.planner_task_xp_daily_max);
        const used = t.rows.filter(function (r) { return String(r.user_id) === uid && dateOnly_(r.xp_at) === today; }).length;
        if (used < max) {
          award = awardXP_(uid, 'planner_task', 'task:' + id);
          if (!award.duplicate) changes.xp_at = today;
        } else {
          note = 'Task done! You have already earned task XP ' + max + ' times today.';
        }
      }
    }
    updateRow_(t, row, changes);
    return { task_id: id, done: true, award: award, note: note };
  });
}
function deleteTask_(ctx, p) {
  const uid = plannerUid_(ctx);
  const id = String(p.task_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Tasks');
    const row = ownTask_(t, uid, id);
    updateRow_(t, row, { status: 'deleted' });
    t.rows.forEach(function (r) {
      if (String(r.user_id) === uid && String(r.parent_id) === id && String(r.status) !== 'deleted') updateRow_(t, r, { status: 'deleted' });
    });
    return { deleted: true };
  });
}
function reorderTasks_(ctx, p) {
  const uid = plannerUid_(ctx);
  const ids = Array.isArray(p.ids) ? p.ids.slice(0, 400).map(String) : [];
  if (!ids.length) return { ok: true };
  return withWriteLock_(ctx, function () {
    const t = readTable_('Tasks');
    const pos = {};
    ids.forEach(function (id, i) { pos[id] = i + 1; });
    let changed = false;
    t.rows.forEach(function (r) {
      if (String(r.user_id) !== uid) return;
      const n = pos[String(r.task_id)];
      if (n !== undefined && num_(r.order) !== n) { r.order = n; changed = true; }
      else if (n === undefined && String(r.status) !== 'deleted') { r.order = ids.length + num_(r.order); changed = true; }
    });
    if (changed) writeAllRows_(t);
    return { ok: true };
  });
}
function saveEvent_(ctx, p) {
  const uid = plannerUid_(ctx);
  const title = cleanText_(p.title, 1, TASK_TITLE_MAX, 'Event');
  const date = optDate_(p.date, 'Date');
  if (!date) throw appErr_('INVALID', 'Pick a date for the event.');
  const time = optTime_(p.time, 'Time');
  let end = optDate_(p.end_date, 'End date');
  if (end && end < date) throw appErr_('INVALID', 'The end date is before the start date.');
  if (end && daysBetween_(date, end) > 60) throw appErr_('INVALID', 'An event can last at most 60 days.');
  if (end === date) end = '';
  const reminder = EVENT_REMINDERS.indexOf(String(p.reminder || '')) >= 0 ? String(p.reminder || '') : '';
  const id = String(p.event_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Events');
    requireColumns_(t, ['status']);
    const vals = { title: title, date: date, time: time, end_date: end, reminder: reminder };
    if (id) {
      const row = t.rows.filter(function (r) { return String(r.event_id) === id && String(r.user_id) === uid && String(r.status) !== 'deleted'; })[0];
      if (!row) throw appErr_('NOT_FOUND', 'That event was not found.');
      updateRow_(t, row, vals);
      return { event_id: id };
    }
    const today = todayStr_();
    const live = t.rows.filter(function (r) { return String(r.user_id) === uid && String(r.status) !== 'deleted' && (dateOnly_(r.end_date) || dateOnly_(r.date)) >= today; });
    if (live.length >= PLANNER_LIMITS.events) throw appErr_('LIMIT', 'You have too many upcoming events.');
    const nid = newId_('e');
    appendObj_('Events', Object.assign({ event_id: nid, user_id: uid, status: 'active' }, vals));
    return { event_id: nid };
  });
}
function deleteEvent_(ctx, p) {
  const uid = plannerUid_(ctx);
  const id = String(p.event_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Events');
    requireColumns_(t, ['status']);
    const row = t.rows.filter(function (r) { return String(r.event_id) === id && String(r.user_id) === uid && String(r.status) !== 'deleted'; })[0];
    if (!row) throw appErr_('NOT_FOUND', 'That event was not found.');
    updateRow_(t, row, { status: 'deleted' });
    return { deleted: true };
  });
}
function saveHabit_(ctx, p) {
  const uid = plannerUid_(ctx);
  const title = cleanText_(p.title, 1, 60, 'Habit');
  let days = Array.isArray(p.days) ? p.days.map(Number).filter(function (d) { return d >= 0 && d <= 6 && Math.floor(d) === d; }) : [];
  days = days.filter(function (d, i) { return days.indexOf(d) === i; }).sort();
  if (!days.length) throw appErr_('INVALID', 'Pick at least one day for the habit.');
  const rule = JSON.stringify({ days: days });
  const id = String(p.habit_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Habits');
    if (id) {
      const row = t.rows.filter(function (r) { return String(r.habit_id) === id && String(r.user_id) === uid && toBool_(r.active); })[0];
      if (!row) throw appErr_('NOT_FOUND', 'That habit was not found.');
      updateRow_(t, row, { title: title, rule_json: rule });
      return { habit_id: id };
    }
    const active = t.rows.filter(function (r) { return String(r.user_id) === uid && toBool_(r.active); }).length;
    if (active >= PLANNER_LIMITS.habits) throw appErr_('LIMIT', 'You can track up to ' + PLANNER_LIMITS.habits + ' habits.');
    const nid = newId_('h');
    appendObj_('Habits', { habit_id: nid, user_id: uid, title: title, rule_json: rule, active: true });
    return { habit_id: nid };
  });
}
function archiveHabit_(ctx, p) {
  const uid = plannerUid_(ctx);
  const id = String(p.habit_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('Habits');
    const row = t.rows.filter(function (r) { return String(r.habit_id) === id && String(r.user_id) === uid && toBool_(r.active); })[0];
    if (!row) throw appErr_('NOT_FOUND', 'That habit was not found.');
    updateRow_(t, row, { active: false });
    return { archived: true };
  });
}
function toggleHabit_(ctx, p) {
  const uid = plannerUid_(ctx);
  const id = String(p.habit_id || '');
  const today = todayStr_();
  const date = optDate_(p.date, 'Date') || today;
  if (date > today || daysBetween_(date, today) > 6) throw appErr_('INVALID', 'You can tick habits for the last 7 days only.');
  const done = p.done !== false;
  return withWriteLock_(ctx, function () {
    const h = readTable_('Habits').rows.filter(function (r) { return String(r.habit_id) === id && String(r.user_id) === uid && toBool_(r.active); })[0];
    if (!h) throw appErr_('NOT_FOUND', 'That habit was not found.');
    const log = readTable_('HabitLog');
    const row = log.rows.filter(function (r) { return String(r.habit_id) === id && dateOnly_(r.date) === date; })[0];
    if (row) updateRow_(log, row, { done: done });
    else if (done) appendObj_('HabitLog', { habit_id: id, date: date, done: true });
    const map = {};
    log.rows.forEach(function (r) { if (String(r.habit_id) === id && toBool_(r.done)) map[dateOnly_(r.date)] = true; });
    if (done) map[date] = true; else delete map[date];
    return { habit_id: id, date: date, done: done, streak: habitStreak_(habitDays_(h), map, today) };
  });
}
function saveTimetable_(ctx, p) {
  const uid = plannerUid_(ctx);
  const s = getSettings_();
  const key = semesterKey_(s);
  const nDays = num_(p.days) === 6 ? 6 : 5;
  const periods = (Array.isArray(p.periods) ? p.periods : []).slice(0, PLANNER_LIMITS.periods).map(function (x, i) {
    const start = optTime_(x && x.start, 'Period ' + (i + 1) + ' start');
    const end = optTime_(x && x.end, 'Period ' + (i + 1) + ' end');
    if (start && end && end <= start) throw appErr_('INVALID', 'Period ' + (i + 1) + ' ends before it starts.');
    return { period: i + 1, start: start, end: end };
  });
  if (!periods.length) throw appErr_('INVALID', 'Add at least one period.');
  const cellMap = {};
  (Array.isArray(p.cells) ? p.cells : []).slice(0, 200).forEach(function (c) {
    const day = Math.floor(num_(c && c.day)), pn = Math.floor(num_(c && c.period));
    if (day < 1 || day > nDays || pn < 1 || pn > periods.length) return;
    const subject = cleanText_(c.subject || '', 0, 40, 'Subject');
    const room = cleanText_(c.room || '', 0, 20, 'Room');
    if (subject) cellMap[day + '|' + pn] = { subject: subject, room: room, color: ttColor_(c.color) };
  });
  return withWriteLock_(ctx, function () {
    const t = readTable_('Timetable');
    requireColumns_(t, ['color']);
    const have = {};
    t.rows.forEach(function (r) {
      if (String(r.user_id) === uid && String(r.semester) === key) have[num_(r.day) + '|' + num_(r.period)] = r;
    });
    const add = [];
    for (let d = 1; d <= nDays; d++) {
      periods.forEach(function (pr) {
        const k = d + '|' + pr.period;
        const c = cellMap[k] || { subject: '', room: '', color: '' };
        const vals = { start: pr.start, end: pr.end, subject: c.subject, room: c.room, color: c.color };
        if (have[k]) { updateRow_(t, have[k], vals); delete have[k]; }
        else add.push(Object.assign({ user_id: uid, day: d, period: pr.period, semester: key }, vals));
      });
    }
    Object.keys(have).forEach(function (k) {
      const r = have[k];
      if (String(r.subject || '') || String(r.room || '') || String(r.start || '')) updateRow_(t, r, { subject: '', room: '', start: '', end: '', color: '' });
    });
    if (add.length) appendRows_('Timetable', add);
    return { saved: true, timetable: timetableFor_(uid, key), semester: key };
  });
}
function assertPreviewAllowsWrite_() {}
function homeFlags_(s) {
  return {
    weather_enabled: s.weather_enabled !== false,
    shop_enabled: s.shop_enabled === true,
    houses_enabled: s.houses_enabled === true,
    teacher_messages_enabled: s.teacher_messages_enabled === true,
    submissions_enabled: s.submissions_enabled === true,
    boards_enabled: s.boards_enabled === true
  };
}
function homeStudy_(s) {
  const r = studyRules_(s);
  return { block_min: r.block, xp: r.xp, focus_min: r.focus, break_min: r.rest, max_min: r.max };
}
function getHome_(ctx) {
  const s = getSettings_();
  const u = ctx.user;
  const today = todayStr_();
  const isStudent = !!u && (u.status === 'active' || u.status === 'alumni');
  const holiday = holidayInfo_(today, s);
  const msgSeconds = num_(s.avatar_message_seconds) || 30;
  if (!isStudent) {
    return {
      teacher: true, display_name: 'Teacher', character: null, tree: { form: 'sapling', substage: 0, fruits: [], fruit_count: 0, crowns: [] },
      prefs: { theme: 'sky', reduce_motion: false, spellcheck: true, message_categories: MESSAGE_CATEGORIES.slice() }, holiday: holiday, birthday: { due: false, hat: false },
      flags: homeFlags_(s), study: homeStudy_(s), messages: pickAvatarMessages_(null, 12), message_seconds: msgSeconds,
      equipped: {}, house: null, house_quiz_due: false
    };
  }
  touchLastActive_(ctx, u, today);
  const uid = String(u.user_id);
  const cs = getCharacterState_(uid) || newCharacterState_(uid, String(u.character_id), String(u.year));
  const pu = publicUser_(u);
  const xpToday = dateOnly_(cs.last_xp_date) === today ? num_(cs.xp_today) : 0;
  const next = nextThreshold_(num_(cs.xp_year), s);
  const bday = birthdayStatus_(u, s, today);
  if (ctx.preview && ctx.preview.readOnly) bday.due = false;
  return {
    teacher: false,
    display_name: pu.display_name,
    avatar_name: String(u.avatar_name || ''),
    class_name: pu.class_name, year: pu.year, level: pu.level,
    alumni: u.status === 'alumni', demo: String(u.role) === 'demo',
    character: {
      species: String(cs.species || pu.character_id), stage: String(cs.stage || 'egg'), substage: num_(cs.substage),
      energy: num_(cs.energy), state: String(cs.state || 'awake'),
      xp_total: num_(cs.xp_total), xp_year: num_(cs.xp_year), xp_today: xpToday, cap: num_(s.xp_daily_cap) || 150,
      streak_current: num_(cs.streak_current), streak_best: num_(cs.streak_best),
      next_at: next ? next.at : null, next_from: next ? next.from : null
    },
    tree: getTree_(u, cs),
    work: workSummary_(u), boards: boardHomeSummary_(ctx),
    grew_up: String(cs.stage_news || ''),
    wallet: { pearls: getWallet_(uid).pearls },
    stamps: stampCount_(uid),
    dive: { done_today: diveDoneToday_(u), xp: num_(s.xp_daily_dive) || 20 },
    birthday: bday,
    holiday: holiday,
    prefs: { theme: pu.theme, reduce_motion: pu.reduce_motion, spellcheck: pu.spellcheck, message_categories: messageCategoriesOf_(u) },
    flags: homeFlags_(s),
    life: lifeSnapshot_(cs, s),
    equipped: equippedFor_(uid),
    messages: pickAvatarMessages_(u, 12),
    message_seconds: msgSeconds,
    study: homeStudy_(s),
    house: housesEnabled_(s) && String(u.house_id || '') ? houseById_(String(u.house_id)) : null,
    house_quiz_due: houseQuizDue_(u, s) && !(ctx.preview && ctx.preview.readOnly)
  };
}
function touchLastActive_(ctx, u, today) {
  try {
    if (ctx.preview || u.status !== 'active' || getMode_() !== 'live') return;
    if (dateOnly_(u.last_active) === today) return;
    withLock_(function () {
      const t = readTable_('Users');
      const row = findUserById_(t, u.user_id);
      if (row && dateOnly_(row.last_active) !== today) updateRow_(t, row, { last_active: nowIso_() });
    });
  } catch (e) { console.warn('touchLastActive_: ' + e); }
}
function birthdayStatus_(u, s, today) {
  const none = { due: false, belated: false, hat: false };
  if (s.birthdays_enabled === false || u.status !== 'active') return none;
  const m = num_(u.birth_month), d = num_(u.birth_day);
  if (!m || !d) return none;
  const y = Number(today.slice(0, 4));
  const dd = (m === 2 && d === 29 && !isLeap_(y)) ? 28 : d;
  const bd = y + '-' + pad2_(m) + '-' + pad2_(dd);
  const diff = daysBetween_(bd, today);
  const hat = diff === 0;
  if (String(u.last_birthday_celebrated) === String(y)) return { due: false, belated: false, hat: hat };
  const window = s.birthday_belated_days === '' || s.birthday_belated_days === undefined ? 60 : num_(s.birthday_belated_days);
  if (diff >= 0 && diff <= window) return { due: true, belated: diff > 0, hat: true };
  return { due: false, belated: false, hat: hat };
}
function savePrefs_(ctx, p) {
  const reduce = p.reduce_motion === true;
  const spell = p.spellcheck !== false;
  const theme = THEMES_AVAILABLE.indexOf(String(p.theme)) >= 0 ? String(p.theme) : 'sky';
  const u = ctx.user;
  let cats = Array.isArray(p.message_categories) ? p.message_categories.map(String) : null;
  if (cats) cats = MESSAGE_CATEGORIES.filter(function (c) { return cats.indexOf(c) >= 0; });
  const result = { theme: theme, reduce_motion: reduce, spellcheck: spell, message_categories: cats || messageCategoriesOf_(u) };
  if (!u || u.status !== 'active') { result.saved = false; return result; }
  return withWriteLock_(ctx, function () {
    const t = readTable_('Users');
    const row = findUserById_(t, u.user_id);
    if (!row) throw appErr_('NOT_FOUND', 'Account not found.');
    const changes = { theme: theme, reduce_motion: reduce, spellcheck: spell };
    if (cats) changes.message_categories_json = messageCategoriesJson_(cats);
    updateRow_(t, row, changes);
    result.saved = true;
    return result;
  });
}
const STUDY_MODES = ['pomodoro', 'stopwatch', 'countdown'];
function studyRules_(s) {
  return {
    block: num_(s.study_block_min) || 25,
    xp: num_(s.xp_study_session) || 15,
    max: num_(s.study_max_session_min) || 180,
    focus: num_(s.pomodoro_focus_default) || 25,
    rest: num_(s.pomodoro_break_default) || 5
  };
}
function startStudy_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const mode = STUDY_MODES.indexOf(String(p.mode)) >= 0 ? String(p.mode) : 'stopwatch';
  const topic = /^[A-D]\d+\.\d+$/.test(String(p.topic_id || '')) ? String(p.topic_id) : '';
  const uid = String(u.user_id);
  return withWriteLock_(ctx, function () {
    const t = readTable_('StudySessions');
    const now = nowIso_();
    t.rows.forEach(function (r) {
      if (String(r.user_id) === uid && !String(r.end || '')) updateRow_(t, r, { end: now, minutes: 0, stamp: 'abandoned' });
    });
    const id = newId_('ss');
    appendObj_('StudySessions', { session_id: id, user_id: uid, start: now, end: '', minutes: '', mode: mode, topic_id: topic, stamp: '' });
    return { session_id: id, started_at: now };
  });
}
function finishStudy_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const s = getSettings_();
  const rules = studyRules_(s);
  const uid = String(u.user_id);
  const sid = String(p.session_id || '');
  const claimed = Math.max(0, num_(p.focused_min));
  return withWriteLock_(ctx, function () {
    const t = readTable_('StudySessions');
    let row = null;
    t.rows.forEach(function (r) { if (String(r.session_id) === sid && String(r.user_id) === uid) row = r; });
    if (!row) throw appErr_('NOT_FOUND', 'That study session was not found.');
    if (String(row.end || '')) throw appErr_('ALREADY', 'This study session is already finished.');
    const started = Date.parse(String(row.start));
    const elapsed = isFinite(started) ? Math.max(0, (Date.now() - started) / 60000) : 0;
    const minutes = Math.floor(Math.min(claimed, elapsed + 0.5, rules.max));
    const blocks = Math.floor(minutes / rules.block);
    updateRow_(t, row, { end: nowIso_(), minutes: minutes, stamp: blocks > 0 ? 'focus' : '' });
    let award = null;
    if (blocks > 0) award = awardXP_(uid, 'study_session', 'study:' + sid, { amount: blocks * rules.xp });
    return { minutes: minutes, blocks: blocks, block_min: rules.block, award: award };
  });
}
function cancelStudy_(ctx, p) {
  const u = requireActiveStudent_(ctx);
  const uid = String(u.user_id);
  const sid = String(p.session_id || '');
  return withWriteLock_(ctx, function () {
    const t = readTable_('StudySessions');
    t.rows.forEach(function (r) {
      if (String(r.session_id) === sid && String(r.user_id) === uid && !String(r.end || '')) updateRow_(t, r, { end: nowIso_(), minutes: 0, stamp: 'cancelled' });
    });
    return { cancelled: true };
  });
}
function ackGrowUp_(ctx) {
  const u = ctx.user;
  if (!u || u.status !== 'active' || (ctx.preview && ctx.preview.readOnly)) return { ok: true };
  return withWriteLock_(ctx, function () {
    const ct = readTable_('CharacterState');
    if (ct.headers.indexOf('stage_news') < 0) return { ok: true };
    const c = ct.rows.filter(function (r) { return String(r.user_id) === String(u.user_id); })[0];
    if (c && c.stage_news) updateRow_(ct, c, { stage_news: '' });
    return { ok: true };
  });
}
var ACTIONS = { bootstrap: bootstrap_, getHome: getHome_, getKorean: getKorean_, saveLang: saveLang_, savePrefs: savePrefs_, getDailyDive: getDailyDive_, submitDailyDive: submitDailyDive_, petAvatar: petAvatar_, feedAvatar: feedAvatar_, renameAvatar: renameAvatar_, getShop: getShop_, buyItem: buyItem_, equipItem: equipItem_, startStudy: startStudy_, finishStudy: finishStudy_, cancelStudy: cancelStudy_, getPlanner: getPlanner_, saveTask: saveTask_, completeTask: completeTask_, deleteTask: deleteTask_, reorderTasks: reorderTasks_, saveEvent: saveEvent_, deleteEvent: deleteEvent_, saveHabit: saveHabit_, archiveHabit: archiveHabit_, toggleHabit: toggleHabit_, saveTimetable: saveTimetable_, getRoadmap: getRoadmap_, markIslandSeen: markIslandSeen_, getUnit: getUnit_, getReading: getReading_, markReadingDone: markReadingDone_, getPractice: getPractice_, submitAnswer: submitAnswer_, setContentView: setContentView_, getCards: getCards_, getDueCards: getDueCards_, reviewCards: reviewCards_, getNotes: getNotes_, getNote: getNote_, saveNote: saveNote_, deleteNote: deleteNote_, ackGrowUp: ackGrowUp_ };
})();
