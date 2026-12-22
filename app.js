'use strict';
/* Cusan Theology: twenty geometrical meditations, not interchangeable effects.
   No external dependencies. The equations and artistic departures are documented in README.md. */
const $=id=>document.getElementById(id), TAU=Math.PI*2, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
const param=(name,label,min,max,step,value,format)=>({name,label,min,max,step,value,format});
const witnessPairs=[
 {name:'Circle / Triangle',a:'CIRCLE',b:'TRIANGLE',x:y=>Math.sqrt(Math.max(0,1-y*y)),z:y=>(1-y)/2},
 {name:'Diamond / Hourglass',a:'DIAMOND',b:'HOURGLASS',x:y=>1-Math.abs(y),z:y=>.16+.84*Math.pow(Math.abs(y),1.65)},
 {name:'Lens / Crown',a:'LENS',b:'CROWN',x:y=>Math.pow(Math.max(0,1-y*y),.88),z:y=>.15+.7*Math.pow(Math.max(0,1-y*y),.4)+.11*Math.cos(y*Math.PI*3)},
 {name:'Bell / Spindle',a:'BELL',b:'SPINDLE',x:y=>Math.pow((1-y)/2,.65)*(.65+.35*Math.cos((y+1)*Math.PI/2)),z:y=>Math.pow(Math.max(0,1-y*y),.28)}
];
const modes=[
 {id:'docta',name:'Docta Ignorantia',short:'Learned ignorance',ref:'De docta ignorantia · I.3',title:'The Unreachable Circle',subtitle:'The more precise the approximation, the less visible its imperfection.',
  history:'Cusa compares finite human knowledge to a polygon inscribed in a circle: adding vertices makes it more like the circle without ever making a finite polygon identical to it.',
  art:'Nested polygonal skins resolve into an apparently perfect circular form. Their spectral interference makes the remaining difference visible.',
  icon:'<circle cx="20" cy="20" r="16"/><path d="M20 4 34 12 34 28 20 36 6 28 6 12Z"/>',
  params:[param('sides','Polygon sides',3,128,1,12),param('layers','Nested skins',1,48,1,28),param('twist','Layer rotation',0,100,1,41),param('refine','Refinement gradient',0,100,1,70)]},
 {id:'coinc',name:'Coincidentia',short:'Curved / straight',ref:'De docta ignorantia · I.13',title:'The Infinite Tangent',subtitle:'Curvature vanishes as radius grows without bound.',
  history:'An increasingly large circle becomes locally flatter. Cusa uses this limit as an analogy for the coincidence of apparently opposed qualities at infinity.',
  art:'A family of tangent arcs shares a single contact point. Curved and straight contours merge into a fan of spectral light, without pretending a finite circle is a line.',
  icon:'<path d="M4 11H36M20 11C-8 11 3 36 20 36S48 11 20 11M20 11C7 11 7 27 20 27S33 11 20 11"/>',
  params:[param('radius','Radius (log scale)',0,100,1,42),param('layers','Tangent arcs',2,64,1,38),param('fan','Axial spread',0,100,1,36),param('mirror','Opposing arcs',0,100,1,82)]},
 {id:'trinitas',name:'Trinitas Geometrica',short:'Line / surface / sphere',ref:'De docta ignorantia · I.13–15',title:'One Form, Many Faces',subtitle:'A line unfolds into a triangle, a circle and a sphere.',
  history:'Cusa used a line, triangle, circle and sphere to contemplate unity and multiplicity. His infinite identities are metaphysical analogies, not equalities of ordinary finite shapes.',
  art:'A single contour changes its apparent dimension. The model moves through a flattened triangle, a rounded triangle, then an expanding family of meridians.',
  icon:'<circle cx="20" cy="20" r="16"/><path d="M20 4 34 28H6ZM4 20H36"/><ellipse cx="20" cy="20" rx="7" ry="16"/>',
  params:[param('unfold','Unfolding',0,100,1,78),param('layers','Meridian skins',1,80,1,46),param('orbit','Meridian rotation',0,100,1,60),param('ripple','Artistic deformation',0,100,1,11)]},
 {id:'complicatio',name:'Complicatio',short:'Enfold / unfold',ref:'De docta ignorantia · II.3',title:'All Things in One',subtitle:'One rule becomes a plurality of forms and returns to itself.',
  history:'Cusa describes unity as enfolding multiplicity, as the point enfolds the line and oneness enfolds numbers. Creation unfolds what is enfolded in the divine.',
  art:'A hierarchical constellation grows from one seed. Recursive offspring inherit the same law, scaled and rotated into increasingly dense nested forms.',
  icon:'<circle cx="20" cy="20" r="4"/><circle cx="20" cy="20" r="16"/><path d="M20 16V4M20 24V36M16 20H4M24 20H36"/><circle cx="20" cy="8" r="4"/><circle cx="32" cy="20" r="4"/><circle cx="20" cy="32" r="4"/><circle cx="8" cy="20" r="4"/>',
  params:[param('depth','Recursion depth',1,5,1,4),param('branches','Offspring per node',2,6,1,4),param('unfold','Enfolding / unfolding',0,100,1,77),param('ratio','Child scale',20,64,1,46)]},
 {id:'circum',name:'Circumferentia',short:'Centerless cosmos',ref:'De docta ignorantia · II.11–12',title:'The Center Is Everywhere',subtitle:'An observer moves through a repeating field without a privileged origin.',
  history:'Cusa rejected an exact, immobile physical center and a fixed outer boundary for the cosmos. The absolute center and circumference belong to God.',
  art:'A procedural lattice of equally valid local centers streams past the observer. Moving changes the viewpoint; no single lattice cell becomes the cosmic center.',
  icon:'<circle cx="13" cy="13" r="10"/><circle cx="27" cy="13" r="10"/><circle cx="13" cy="27" r="10"/><circle cx="27" cy="27" r="10"/>',
  params:[param('density','Lattice density',2,8,1,5),param('depth','Visible depth',2,10,1,6),param('ring','Ring radius',10,100,1,62),param('weave','Interlocking rings',0,100,1,80)]},
 {id:'figp',name:'Figura P',short:'Unity / otherness',ref:'De coniecturis · I.9–10',title:'The Pyramids of Light',subtitle:'Two opposed gradients interpenetrate and create multiplicity.',
  history:'Cusa’s paradigmatic figure P depicts two interpenetrating pyramids, symbolizing degrees of unity and otherness through opposed light and darkness.',
  art:'Opposing pyramidal fields become a three-dimensional spectral sculpture. Nested cross-sections and their intersections reveal a zone of shared complexity.',
  icon:'<path d="M3 4H37L20 36ZM20 4 3 36H37ZM12 20H28"/>',
  params:[param('layers','Cross-sections',3,60,1,32),param('spread','Pyramid width',25,100,1,83),param('overlap','Interpenetration',0,100,1,85),param('twist','Counter-rotation',0,100,1,25)]},
 {id:'murus',name:'Murus Paradisi',short:'Beyond representation',ref:'De visione Dei · 9–11',title:'The Wall of Paradise',subtitle:'The boundary is a threshold rather than an endpoint.',
  history:'In The Vision of God, Cusa describes a wall of the coincidence of opposites that marks the limit of discursive reason.',
  art:'A rotating four-dimensional hypercube projects into three dimensions and then onto this screen. Apparent inner and outer cubes exchange scale and identity. The hypercube is our modern artistic interpretation, not Cusa’s own diagram.',
  icon:'<path d="M4 4H36V36H4ZM12 12H28V28H12ZM4 4 12 12M36 4 28 12M4 36 12 28M36 36 28 28"/>',
  params:[param('fold','Fourth-dimensional angle',0,360,1,27,v=>v+'°'),param('layers','Projected echoes',1,30,1,13),param('perspective','Projection strength',15,95,1,66),param('spin','Second rotation',0,100,1,53)]},
 {id:'nexus',name:'Nexus Infinitus',short:'The interlocking lattice',ref:'Speculative extension · Circumferentia / Murus Paradisi',title:'The Everywhere Machine',subtitle:'One higher-dimensional figure, repeated without a privileged center.',
  history:'This is a contemporary artwork inspired by Cusa’s decentered cosmos and the limits of finite representation. Cusa did not propose a four-dimensional lattice or this geometry.',
  art:'A projected hypercube occupies every site of a repeating three-dimensional lattice. The cells turn through fourth-dimensional rotations, either in unison or as a repeating phase pattern. Fly through them, change your viewpoint, and let their silhouettes overlap. Only a finite neighborhood is rendered.',
  icon:'<path d="M3 8 16 3 29 8 16 13ZM3 8V23L16 29V13M16 29 29 23V8M14 19 27 14 37 19 27 24ZM14 19V32L27 37V24M27 37 37 32V19"/>',
  params:[param('reach','Lattice depth',2,5,1,4),param('interlock','Cell overlap',25,100,1,73),param('fold','Fourth-dimensional angle',0,360,1,34,v=>v+'°'),param('sync','Phase staggering',0,100,1,0),param('flight','Through the lattice',0,100,1,35),param('bridge','Spatial connections',0,100,1,28)]},
 {id:'visio',name:'Visio Dei',short:'The impossible witness',ref:'De visione Dei · Preface / ch. 1',title:'The Impossible Witness',subtitle:'Two incompatible silhouettes. One unchanging object.',
  history:'In The Vision of God, Cusa asks monks to move around an icon whose gaze appears directed toward each observer. The exercise uses different viewpoints to contemplate a vision beyond any single human standpoint.',
  art:'An elliptic cross-section sculpture has two independently prescribed orthographic silhouettes. Witness A and Witness B look at the very same solid from perpendicular angles. Rotate between them to discover the connecting geometry. This is our modern optical experiment, not Cusa’s original icon.',
  icon:'<path d="M2 20Q20 1 38 20Q20 39 2 20Z"/><circle cx="20" cy="20" r="8"/><path d="M20 12 26.9 24H13.1Z"/>',
  params:[param('pair','Silhouette pairing',0,3,1,0,v=>witnessPairs[v].name),param('view','Witness angle',0,360,1,0,v=>v+'°'),param('orbit','Automatic orbit',0,100,1,38),param('rings','Cross-section rings',4,64,1,32),param('ribs','Longitudinal ribs',4,48,1,28),param('torsion','Twisting filaments',0,100,1,32),param('outline','Silhouette luminosity',0,100,1,65)]},
 {id:'quod',name:'Quodlibet in Quolibet',short:'All in all',ref:'De docta ignorantia · II.5',title:'The Universe Inside the Universe',subtitle:'Descend through the same structure at every scale.',
  history:'Cusa argues that the universe is present in each created thing according to its own finite way of being. His “each thing in each thing” is a metaphysical account of contraction, not a theory of fractals.',
  art:'Every cell contains a rotated, scaled copy of the same family of cells. The observer descends along the fixed point of one similarity transformation. At each scale crossing the ancestor and descendant hierarchy reindexes, so there is no jump back to a separate image. The browser draws only a finite visible neighborhood.',
  icon:'<circle cx="20" cy="20" r="18"/><circle cx="20" cy="10" r="7"/><circle cx="29" cy="23" r="7"/><circle cx="11" cy="23" r="7"/><circle cx="20" cy="7" r="2.5"/><circle cx="27" cy="22" r="2.5"/><circle cx="10" cy="24" r="2.5"/>',
  params:[param('branches','Copies per cell',3,7,1,5),param('ratio','Contraction ratio',20,44,1,36),param('spacing','Orbital separation',40,98,1,86),param('twist','Inherited rotation',0,180,1,42,v=>v+'°'),param('descent','Scale phase',0,100,1,28,v=>v+'%'),param('flow','Continuous descent',0,100,1,47),param('form','Cell contour',0,3,1,0,v=>['Circles','Hexagons','Star shells','Rosettes'][v]),param('veins','Connection filaments',0,100,1,38)]},
 {id:'hopf',name:'Catena Hopfiana',short:'Hopf chain',ref:'Modern topology · inspired by De docta ignorantia II.5',title:'The Chain of Every Everywhere',subtitle:'Every distinct fiber links every other fiber once.',
  history:'Cusa’s account of each thing in each thing motivates this modern analogy. The Hopf fibration, discovered centuries later, partitions the unit three-sphere into circle fibers; distinct fibers are linked. It was not part of Cusa’s mathematics.',
  art:'Complex phase circles in the unit three-sphere are rotated in four dimensions and stereographically projected into ordinary space. Each fiber becomes a true Euclidean circle except the fiber through the projection pole, which becomes a straight line. Curvature determines the color; camera depth determines the intensity. A finite clipping ball bounds what you see.',
  icon:'<ellipse cx="15" cy="19" rx="10" ry="15" transform="rotate(-32 15 19)"/><ellipse cx="25" cy="21" rx="10" ry="15" transform="rotate(32 25 21)"/><path d="M20 3V37"/>',
  params:[param('bands','Base-sphere latitude bands',2,10,1,5),param('fibers','Fibers per band',4,22,1,13),param('tilt','4D pole displacement',0,180,1,24,v=>v+'°'),param('rotation','4D rotation speed',0,100,1,38),param('reach','Projection clipping radius',2,12,1,5),param('poleline','Straight infinity fiber',0,100,1,70),param('sheen','Optical halo',0,100,1,60)]},
 {id:'nonaliud',name:'Non Aliud',short:'The Not-Other',ref:'De li non aliud · 1462',title:'The Same Thing Beneath Difference',subtitle:'Every local difference has an equal and opposite contribution somewhere else.',
  history:'Cusa uses the Not-Other as a name for the divine, exploring identity and the way finite things are distinguished. This network is a modern analogue of an invariant underlying differentiation, not a numerical definition of God.',
  art:'Each edge exchanges a signed phase contribution between its two neighboring cells. One receives exactly what the other loses, so the sum of their phase offsets stays zero. Although individual forms, colors and motion differ, their unwrapped mean phase follows one common reference. The reconciliation pulse reveals shared alignment without making the cells identical.',
  icon:'<circle cx="20" cy="20" r="3"/><circle cx="8" cy="8" r="4"/><circle cx="32" cy="8" r="4"/><circle cx="8" cy="32" r="4"/><circle cx="32" cy="32" r="4"/><path d="M11 11 17 17M29 11 23 17M11 29 17 23M29 29 23 23M8 8H32M8 32H32M8 8V32M32 8V32"/>',
  params:[param('cells','Distinct cells',18,220,1,105),param('layout','Field arrangement',0,2,1,0,v=>['Phyllotaxis','Twin spirals','Hexagonal field'][v]),param('neighbors','Neighbor relations',2,6,1,4),param('discord','Phase difference',0,100,1,82),param('pulse','Reconciliation pulse',0,100,1,100),param('size','Cell scale',25,100,1,88),param('shells','Nested cell shells',1,5,1,3),param('web','Visible exchanges',0,100,1,85),param('reference','Reveal shared phase',0,100,1,22)]},
 {id:'posse',name:'Posse Ipsum',short:'Possibility itself',ref:'De apice theoriae · 1464',title:'The Atlas of What Could Be',subtitle:'One generator. A continuous space of possible forms.',
  history:'In his late work On the Summit of Contemplation, Cusa uses possibility or power itself as a name for the divine. Every particular capacity presupposes possibility itself. Our parameter atlas is a modern artistic analogue of this distinction.',
  art:'Every glyph belongs to the same mathematical family. The two latent coordinates control continuous geometric coefficients, not an AI model. Each small shape is one sampled possibility. Drag across the atlas to choose an exact coordinate, then crystallize that form or show its surrounding neighborhood as luminous echoes.',
  icon:'<path d="M5 5H35V35H5ZM15 5V35M25 5V35M5 15H35M5 25H35"/><circle cx="25" cy="15" r="8"/>',
  params:[param('family','Generator family',0,2,1,0,v=>['Harmonic interference','Radial rosettes','Toroidal orbits'][v]),param('latentU','Latent U',0,100,1,54,v=>v+'%'),param('latentV','Latent V',0,100,1,66,v=>v+'%'),param('grid','Atlas resolution',3,11,1,7,v=>v+' × '+v),param('order','First harmonic',2,12,1,4),param('counter','Second harmonic',2,13,1,7),param('display','View',0,2,1,0,v=>['Atlas','Crystal','Overlay'][v]),param('shells','Neighboring possibilities',1,16,1,9),param('spread','Latent neighborhood radius',0,100,1,38),param('motion','Generator evolution',0,100,1,32)]},
 {id:'possest',name:'Possest',short:'Motion as rest',ref:'Trialogus de possest · 1460, §18–19',title:'The Stillness of Motion',subtitle:'A rotating form can appear motionless without stopping.',
  history:'Cusa uses the example of a rapidly spinning top to contemplate how maximal motion and rest might coincide. Infinite speed is a metaphysical analogy; the finite optical mechanisms in this instrument are a modern interpretation.',
  art:'A rotationally symmetric three-dimensional rotor is drawn at its true phase, averaged over an exposure interval, or reconstructed at the apparent speed of a sampled observation. At an alias resonance, the sampled orientation is identical at every sample even though the rotor rotates. No flashing light or physical strobe is used.',
  icon:'<ellipse cx="20" cy="18" rx="16" ry="7"/><path d="M4 18 20 36 36 18M20 2V36M8 9Q20 2 32 9M11 26H29"/>',
  params:[param('rpm','True rotation speed',0,1200,1,120,v=>v+' rpm'),param('sampleRate','Observation samples / sec',1,30,1,12,v=>v+' Hz'),param('symmetry','Rotational symmetry',2,12,1,6,v=>v+'-fold'),param('lock','Resonance lock',0,1,1,0,v=>v?'Locked to rest':'Free rotation'),param('display','Observation',0,3,1,3,v=>['True motion','Exposure','Apparent motion','Compare'][v]),param('exposure','Exposure interval',0,500,5,250,v=>v+' ms'),param('samples','Exposure samples',4,28,1,16),param('rings','Rotor cross-sections',4,18,1,10),param('fluting','Contour fluting',0,100,1,72),param('twist','Height-dependent twist',0,100,1,48),param('tilt','Axial viewing angle',0,90,1,44,v=>v+'°'),param('guide','Stationary reference',0,100,1,36)]},
 {id:'globi',name:'Ludus Globi',short:'The game of spheres',ref:'De ludo globi · 1463',title:'The Curving Path to the Center',subtitle:'Every throw is a different approach.',
  history:'Cusa invented a game in which an irregular, concave ball rolls along a curved path toward a target of ten concentric circles. He used the game as a philosophical analogy for the course of a life and its orientation toward the center.',
  art:'A modern top-down rolling sketch uses a decelerating velocity and signed, oscillating turn curvature to stylize the bias of an imperfect ball. Aim and roll toward the center or let a sequence of divergent throws accumulate into luminous trajectory art. This is not a physically exact rigid-body simulation.',
  icon:'<circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="5"/><path d="M20 36Q2 21 20 20"/><circle cx="20" cy="36" r="2.5"/>',
  params:[param('driver','Rolling mode',0,1,1,1,v=>v?'Automatic trajectory art':'Manual throws'),param('power','Throw power',0,100,1,58,v=>v+'%'),param('aim','Aim angle',-90,90,1,0,v=>v+'°'),param('eccentricity','Ball eccentricity',0,100,1,56),param('spin','Spin bias',-100,100,1,26),param('friction','Surface resistance',10,100,1,41),param('wobble','Rolling irregularity',0,100,1,58),param('count','Visible throws',1,24,1,15),param('variation','Automatic variation',0,100,1,75),param('cadence','Automatic cadence',15,100,1,65),param('board','Target visibility',0,100,1,48),param('preview','Predicted trajectory',0,100,1,45)]},
 {id:'figu',name:'Figura U',short:'The three worlds',ref:'De coniecturis · I.12–13',title:'The Choirs Within the Worlds',subtitle:'One universe, three worlds, nine orders, twenty-seven subdivisions.',
  history:'In his diagram U, Cusa represents the intellectual, rational and perceptible worlds as three major circles subdivided into nine and then twenty-seven smaller circles. He reuses this triadic diagram for different kinds of unity and differentiation.',
  art:'A spatial interpretation of Diagram U packs three contained spheres into each parent. Morph between the aligned diagram and radial packing; rotate the nested planes and reveal matching triadic addresses across the three worlds. The three-dimensional geometry and deeper levels are modern artistic extensions.',
  icon:'<circle cx="20" cy="20" r="17"/><circle cx="20" cy="8.67" r="5.67"/><circle cx="20" cy="20" r="5.67"/><circle cx="20" cy="31.33" r="5.67"/><circle cx="20" cy="20" r="1.9"/>',
  params:[param('layout','Aligned → radial',0,100,1,82),param('dimension','Spatial unfolding',0,100,1,78),param('depth','Subdivision levels',1,5,1,4),param('gap','Sphere spacing',0,100,1,8),param('twist','Nested plane rotation',0,100,1,64),param('breathe','Packing oscillation',0,100,1,20),param('shells','Meridians per sphere',0,6,1,4),param('skin','Luminous sphere skins',0,100,1,72),param('veins','Hierarchy filaments',0,100,1,36),param('choir','Corresponding choir',1,9,1,5),param('correspondence','Cross-world resonance',0,100,1,52)]},
 {id:'mensura',name:'Mensura',short:'The limits of measurement',ref:'Idiota de staticis experimentis · 1450',title:'The Unknowable Shape',subtitle:'Two partial measurements. One underlying object.',
  history:'Cusa proposed comparing measurements made with balances and water clocks to improve finite judgments, while denying that absolute precision is attainable in the material world. His layman values experimental comparison rather than perfect knowledge.',
  art:'Two sets of angular observations measure line integrals of the same hidden density field. Filtered backprojection forms separate images from the finite observations, and their differences become the artwork. Modern tomography is our extension, not Cusa’s technique.',
  icon:'<circle cx="20" cy="20" r="15"/><path d="M4 12 36 28M5 29 35 11M11 4 29 36M28 4 12 36"/><circle cx="20" cy="20" r="5"/>',
  params:[param('sources','Hidden structures',2,7,1,5),param('seed','Object seed',0,99,1,37),param('views','Measurements per observer',4,48,1,24),param('detectors','Detector resolution',20,80,4,64),param('angleSpan','Angular coverage',15,180,1,68,v=>v+'°'),param('angle','Observation direction',-90,90,1,18,v=>v+'°'),param('noise','Measurement noise',0,100,1,5),param('smoothing','Filter smoothing',0,100,1,24),param('display','Observation',0,4,1,0,v=>['Superposition','Observer A','Observer B','Disagreement','Hidden reference'][v]),param('beams','Scanning beams',0,100,1,56),param('contours','Measured contours',0,100,1,68),param('reference','Reference contours',0,100,1,15)]},
 {id:'amoeba',name:'Amoebae',short:'The algebraic bodies',ref:'Quodlibet · contemporary algebraic geometry',title:'The Amoebae of All in All',subtitle:'One equation unfolds into radically different images.',
  history:'Cusa’s account of each thing containing the whole in a contracted way inspires this experiment in mathematical representation. Polynomial amoebas, coamoebas and tropical geometry were developed long after Cusa; these are modern analogies.',
  art:'Sample actual complex roots of a quadratic or linear Laurent polynomial in w, across logarithmic radii and phases of z. Display the resulting log-magnitude or argument images, compare the max-plus tropical curve, or lift the phases into spatial ribbons. Monomial amplitudes equal to zero remove their terms.',
  icon:'<path d="M4 34C10 30 8 24 16 21S25 8 33 5M4 8C12 12 9 21 18 21S26 25 36 34M20 20 20 36"/><circle cx="20" cy="20" r="5"/>',
  params:[param('display','Representation',0,4,1,1,v=>['Amoeba','Amoeba + tropical','Tropical','Coamoeba','Spatial phase lift'][v]),param('quadratic','w² amplitude',0,200,1,100),param('bZero','w amplitude',5,400,1,195),param('bMinus','z⁻¹w amplitude',0,200,1,150),param('bPlus','zw amplitude',0,200,1,130),param('cZero','Constant amplitude',5,300,1,160),param('cMinus','z⁻¹ amplitude',0,200,1,30),param('cPlus','z amplitude',0,200,1,40),param('cFarMinus','z⁻² amplitude',0,200,1,26),param('cFarPlus','z² amplitude',0,200,1,27),param('phaseB','Mixed terms phase',0,360,1,36,v=>v+'°'),param('phaseC','Other terms phase',0,360,1,113,v=>v+'°'),param('drift','Coefficient phase motion',0,100,1,0),param('range','Logarithmic window',2,6,.1,3.6,v=>v.toFixed(1)),param('samples','Zero sample density',0,100,1,51),param('density','Density exposure',0,100,1,65),param('colorBy','Color encodes',0,3,1,1,v=>['arg z','arg w','Magnitude-ranked root','Log radius'][v]),param('orbit','Palette motion',0,100,1,40),param('threads','Phase trace count',0,32,1,18),param('skeleton','Tropical curve visibility',0,100,1,68),param('lift','Spatial phase height',0,100,1,75),param('guides','Coordinate guides',0,100,1,12)]},
 {id:'spectral',name:'Maxima / Minima',short:'Spectral landscapes',ref:'De docta ignorantia · I.4 / contemporary spectral geometry',title:'The Landscape of Coinciding Extremes',subtitle:'Extrema exchange identities as a periodic world unfolds into new harmonics.',
  history:'Cusa treats the coincidence of absolute maximum and minimum as a philosophical analogy beyond ordinary finite magnitudes. The Fourier field here is a modern, finite mathematical experiment, not a proof of that claim.',
  art:'Build a real periodic scalar field from integer Fourier eigenmodes of a flat torus. Analytic derivatives give curvature signatures and candidate critical points; a whole-field sign reversal exchanges maxima and minima. A separate, adjustable near-flatness envelope introduces higher harmonics for artistic proliferation.',
  icon:'<path d="M2 28 10 16 17 27 25 8 38 28M2 34H38M2 20Q12 3 20 20T38 20"/>',
  params:[param('display','Representation',0,4,1,1,v=>['Contour field','Spatial terrain','Hessian signature','Gradient direction','Opposite pair'][v]),param('seed','Base spectral seed',0,99,1,19),param('modes','Base eigenmodes',2,26,1,15),param('frequency','Frequency ceiling',2,11,1,6),param('decay','High-mode damping',0,100,1,46),param('bias','Directional weighting',0,100,1,24),param('polarity','Base polarity',-100,100,1,100),param('cycle','Polarity oscillation',0,100,1,65),param('inverse','Whole-field inversion',0,1,1,0,v=>v?'Inverted':'Original'),param('flow','Mode phase motion',0,100,1,58),param('extraModes','Injected harmonics',0,14,1,6),param('injectSeed','Injection seed',0,99,1,42),param('injection','Injection strength',0,100,1,58),param('pressure','Near-zero bloom',0,100,1,75),param('resolution','Sampling resolution',0,100,1,60),param('contours','Contour brightness',0,100,1,62),param('bands','Contour frequency',2,24,1,14),param('height','Terrain elevation',0,100,1,65),param('surface','Terrain luminous skin',0,100,1,63),param('mesh','Terrain grid',0,100,1,55),param('meshColor','Terrain color encodes',0,2,1,1,v=>['Height','Hessian','Gradient'][v]),param('shade','Directional shading',0,100,1,75),param('markers','Critical-point markers',0,100,1,48),param('paletteOrbit','Palette motion',0,100,1,38)]},
 {id:'inversa',name:'Sphaera Inversa',short:'Spherical inversion',ref:'De docta ignorantia · II.11 / contemporary inversive geometry',title:'The Center That Becomes the Circumference',subtitle:'A chosen sphere can become the enclosure; a surface through the pole becomes a plane.',
  history:'Cusa’s center-everywhere image inspires an experiment in changing geometrical centers. Spherical inversion is a modern mathematical analogue here, not a reconstruction of Cusa’s cosmology.',
  art:'An exact tangent packing is transformed by inversion in a sphere. The generalized sphere equation retains negative orientation and the plane at infinity. Choose a source center, move the pole, or put it exactly on the selected surface. View true planar slices or a spatial orthographic projection.',
  icon:'<circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="10"/><circle cx="29" cy="20" r="3"/><path d="M20 3V37M3 20H37"/>',
  params:[param('display','Representation',0,3,1,2,v=>['Source section','Inverted section','Split comparison','Spatial inversion'][v]),param('family','Source packing',0,1,1,0,v=>v?'FCC spheres':'Apollonian packing'),param('depth','Packing depth / extent',1,5,1,4),param('poleMode','Inversion pole',0,3,1,1,v=>['Free coordinates','Selected center','On selected surface','Orbit selected sphere'][v]),param('focus','Selected sphere',0,507,1,5,v=>String(v+1)),param('poleX','Free pole X',-150,150,1,0),param('poleY','Free pole Y',-150,150,1,0),param('poleZ','Free pole Z',-150,150,1,0),param('angle','Pole angle',0,360,1,36,v=>v+'°'),param('tilt','Pole inclination (FCC)',-90,90,1,13,v=>v+'°'),param('distance','Orbit distance',30,170,1,76,v=>v+'% of radius'),param('orbit','Pole orbit speed',0,100,1,45),param('radius','Inversion radius',10,180,1,72,v=>(v/100).toFixed(2)),param('fit','Fit selected radius',0,1,1,1,v=>v?'Local scale':'Fixed scale'),param('span','Inverted chart window',0,100,1,50,v=>Math.pow(2,(v-50)/12).toFixed(2)+'×'),param('snap','Tap source',0,1,1,1,v=>v?'Choose center':'Move free pole'),param('colorBy','Color encodes',0,3,1,0,v=>['Orientation','Packing generation','Curvature','Sphere identity'][v]),param('skin','Luminous sphere skins',0,100,1,65),param('rings','Decorative concentric skins',0,4,1,1),param('meridians','Spatial meridians',0,8,1,4),param('guides','Inversion sphere guide',0,100,1,60),param('paletteOrbit','Palette motion',0,100,1,32)]}
];
const palettes=[
 {name:'Spectral relic',colors:['#ff4ca3','#ffb552','#f6ea8e','#6bfad5','#45b8ff','#b491ff']},
 {name:'Verdigris',colors:['#022c54','#00a4af','#1de4c9','#a6fbce','#fff1a6']},
 {name:'Violet gold',colors:['#8048fb','#e092ff','#fc67b8','#ffd876','#fff1ce']},
 {name:'Prism ice',colors:['#4b64ff','#9dfaff','#e8ffff','#87baff','#b5a5ff']},
 {name:'Monochrome',colors:['#727285','#b0acbc','#f6f4ef','#d8d7da','#9999a2']}
];
const appearance=[param('speed','Motion speed',0,150,1,45),param('zoom','Magnification',50,175,1,95),param('stroke','Stroke weight',25,250,1,105),param('glow','Luminosity',0,100,1,70),param('trails','Temporal echoes',0,95,1,6),param('phase','Phase offset',0,360,1,0,v=>v+'°')];
const defaults=m=>({palette:0,...Object.fromEntries([...m.params,...appearance].map(p=>[p.name,p.value])),yaw:0,pitch:0});
const stateByMode=Object.fromEntries(modes.map(m=>[m.id,defaults(m)]));
const berylDefaults=m=>({enabled:false,param:m.params[0].name,radius:48,x:50,y:50,bias:50,layers:2,move:true});
const berylByMode=Object.fromEntries(modes.map(m=>[m.id,berylDefaults(m)]));
let berylLayer=null,berylContext=null;
function validatedBeryl(m,obj){
 const p=berylDefaults(m);if(!obj||typeof obj!=='object')return p;
 if(typeof obj.enabled==='boolean')p.enabled=obj.enabled;
 if(m.params.some(d=>d.name===obj.param))p.param=obj.param;
 for(const [key,lo,hi] of [['radius',12,94],['x',0,100],['y',0,100],['bias',0,100]])if(Number.isFinite(obj[key]))p[key]=clamp(Math.round(obj[key]),lo,hi);
 if(obj.layers===2||obj.layers===3)p.layers=obj.layers;if(typeof obj.move==='boolean')p.move=obj.move;return p;
}
let active=modes[0],s=stateByMode[active.id],playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,dirty=true,raf=0,last=0,visible=true,recorder=null,recordChunks=[];
const canvas=$('art');let ctx=canvas.getContext('2d',{alpha:false});
let w=0,h=0,unit=1,scale=1,centerX=0,centerY=0,dpr=1;
const invalidate=()=>{dirty=true;startLoop()};
const status=msg=>{$('status').textContent=msg};
function resize(){if(!ctx)return;const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2.4e6/Math.max(1,r.width*r.height)));w=Math.max(1,Math.round(r.width*dpr));h=Math.max(1,Math.round(r.height*dpr));canvas.width=w;canvas.height=h;centerX=w/2;centerY=h/2;unit=Math.min(w,h)*.4;dirty=true;startLoop()}
function choose(mode){if(active.id==='globi')globiFinish();active=mode;s=stateByMode[mode.id];time=0;renderUI();invalidate()}
function renderUI(){
 const modeScroll=$('modes').scrollLeft;
 $('modes').replaceChildren(...modes.map(m=>{const b=document.createElement('button');b.className='mode';b.setAttribute('aria-pressed',String(m===active));b.innerHTML='<svg class="mode-icon" viewBox="0 0 40 40" aria-hidden="true">'+m.icon+'</svg><span class="mode-text"><strong>'+m.name+'</strong><small>'+m.short+'</small></span>';b.onclick=()=>choose(m);return b}));
 $('modes').scrollLeft=modeScroll;
 $('latin-ref').textContent=active.ref;$('mode-title').textContent=active.title;$('mode-subtitle').textContent=active.subtitle;$('history').textContent=active.history;$('interpretive').textContent=active.art;
 const build=(id,params)=>{$(id).replaceChildren(...params.map(p=>{const wrap=document.createElement('div');wrap.className='control';const label=document.createElement('label');label.className='control-label';label.htmlFor='control-'+p.name;label.append(p.label);const out=document.createElement('output');out.htmlFor=label.htmlFor;out.id='value-'+p.name;out.textContent=p.format?p.format(s[p.name]):s[p.name];label.append(out);const input=document.createElement('input');input.id=label.htmlFor;input.type='range';input.min=p.min;input.max=p.max;input.step=p.step;input.value=s[p.name];input.oninput=()=>{s[p.name]=Number(input.value);out.textContent=p.format?p.format(s[p.name]):s[p.name];if(active.id==='posse'&&p.name==='display')updatePosseUI();if(active.id==='globi'&&p.name==='driver')updateGlobiUI();if(active.id==='mensura'&&p.name==='display')updateMensuraUI();if(active.id==='amoeba'&&p.name==='display')updateAmoebaUI();if(active.id==='spectral'&&(p.name==='display'||p.name==='inverse'))updateSpectralUI();if(active.id==='inversa'&&['display','family','depth','focus'].includes(p.name))updateInverseUI();invalidate()};wrap.append(label,input);return wrap}))};
 build('geometry-controls',active.params);build('appearance-controls',appearance);
 $('witness-actions').style.display=active.id==='visio'?'':'none';
 updateBerylUI();updatePosseUI();updateGlobiUI();$('figu-actions').style.display=active.id==='figu'?'':'none';updateMensuraUI();updateAmoebaUI();updateSpectralUI();updateInverseUI();
 $('palette').replaceChildren(...palettes.map((p,i)=>{const b=document.createElement('button');b.className='swatch';b.style.background='linear-gradient(135deg,'+p.colors.join(',')+')';b.setAttribute('aria-label',p.name);b.title=p.name;b.setAttribute('aria-pressed',String(i===s.palette));b.onclick=()=>{s.palette=i;for(const [j,swatch] of Array.from($('palette').children).entries())swatch.setAttribute('aria-pressed',String(i===j));invalidate()};return b}));updatePlay();
}
function updatePlay(){$('play').textContent=playing?'❚❚ Pause':'▶ Play';$('live-state').textContent=playing?'● LIVE':'Ⅱ PAUSED';$('live-state').style.color=playing?'var(--cyan)':'var(--gold)'}
const rand=(a,b)=>a+Math.random()*(b-a);
function variation(mutating){for(const p of [...active.params,...appearance]){if(p.name==='trails' || p.name==='speed' || p.name==='zoom')continue;let v=mutating?s[p.name]+rand(-.14,.14)*(p.max-p.min):rand(p.min,p.max);s[p.name]=clamp(Math.round(v/p.step)*p.step,p.min,p.max)}if(!mutating||Math.random()<.25)s.palette=Math.floor(Math.random()*palettes.length);renderUI();invalidate();status(mutating?'Related variation created.':'New geometry randomized.')}
function color(a){let c=palettes[s.palette].colors;let x=((a%1+1)%1)*(c.length-1),i=Math.floor(x),f=x-i;let rgb=hex=>[1,3,5].map(j=>parseInt(hex.slice(j,j+2),16));const p=rgb(c[i]),q=rgb(c[Math.min(i+1,c.length-1)]);return 'rgb('+p.map((v,j)=>Math.round(mix(v,q[j],f))).join(',')+')'}
function project(p,ry=0,rx=0,depthA=3.7){let [x,y,z]=p;ry+=s.yaw;rx+=s.pitch;let c=Math.cos(ry),d=Math.sin(ry);[x,z]=[x*c+z*d,-x*d+z*c];c=Math.cos(rx);d=Math.sin(rx);[y,z]=[y*c-z*d,y*d+z*c];const perspective=depthA/Math.max(.7,depthA-z);return [centerX+x*scale*perspective,centerY-y*scale*perspective,z]}
function path(points,c,opacity=1,width=1,closed=false){if(points.length<2)return;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);if(closed)ctx.closePath();ctx.globalAlpha=clamp(opacity*(.35+s.glow*.65/100),0,1);ctx.strokeStyle=c;ctx.lineWidth=Math.max(.4,dpr*width*s.stroke/100);ctx.stroke();ctx.globalAlpha=1}
function dot(x,y,r,c,a){ctx.globalAlpha=a;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.globalAlpha=1}
function ring3(cx,cy,cz,r,axis,ry,rx,segments=45){return Array.from({length:segments+1},(_,i)=>{let a=i/segments*TAU,x=r*Math.cos(a),y=r*Math.sin(a);let p=axis===0?[cx+x,cy+y,cz]:axis===1?[cx+x,cy,cz+y]:[cx,cy+x,cz+y];return project(p,ry,rx)})}
function polygon(n,r,rot,ry=0,rx=0){return Array.from({length:n},(_,i)=>project([r*Math.cos(i/n*TAU+rot),r*Math.sin(i/n*TAU+rot),0],ry,rx))}
function docta(t){
 const n=s.sides,l=s.layers,tw=s.twist/100,refine=s.refine/100;
 for(let j=l-1;j>=0;j--){let u=l===1?1:j/(l-1),sides=Math.min(256,Math.max(3,Math.round(mix(n,n*5,refine*u))));let r=mix(.13,1.05,u);let ang=tw*u*TAU+t*.21*(.6+u);path(polygon(sides,r,ang,0,0),color(u+.08*Math.sin(t*.3)),.46+.4*u,.8+u*.5,true)}
 // The reference circle remains true and stationary, separate from the visual approximation.
 path(ring3(0,0,0,1.06,0,0,0,180),'#ffffff',.68,1);
 path(polygon(n,1.06,t*.10,0,0),color(.37),.93,1.5,true);
 let area=n*Math.sin(TAU/n)/TAU;return n+' SIDES · '+(100*area).toFixed(3)+'% AREA';
}
function coinc(t){
 let R=.22*Math.exp(s.radius/100*6.25),n=s.layers,angle=s.fan/100*Math.PI;
 for(let i=0;i<n;i++){let u=i/(n-1),r=R*Math.exp((u-.5)*4),a=(u-.5)*angle+t*.08,extent=Math.min(r*.998,1.28),points=[];
 for(let k=0;k<=92;k++){let x=(k/92*2-1)*extent,y=r-Math.sqrt(Math.max(0,r*r-x*x));points.push(project([x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),0],0,0))}
 path(points,color(u),.8,1.1);if(s.mirror){const p2=points.map(p=>[2*centerX-p[0],2*centerY-p[1]]);path(p2,color(1-u),s.mirror/100*.72,.9)}}
 path([project([-1.28,0,0],0,0),project([1.28,0,0],0,0)],'#ffffff',.75,.9);dot(centerX,centerY,2.8*dpr,'#fff4cd',.95);
 return 'RADIUS '+R.toFixed(2)+' · CURVATURE '+(1/R).toFixed(4);
}
function triRadius(a){let sector=TAU/3;return .5/Math.cos(((a-Math.PI/3)%sector+sector)%sector-Math.PI/3)}
function trinitas(t){let stage=s.unfold/100*3,N=s.layers,angle=t*.17+s.orbit/100*.5,ripple=s.ripple/100;
 for(let j=0;j<N;j++){let u=N===1?.5:j/(N-1),roll=(stage>2?(stage-2):0)*u*Math.PI,points=[];
 for(let i=0;i<=100;i++){let a=i/100*TAU,tri=triRadius(a),r=stage<1?tri:mix(tri,1,clamp(stage-1,0,1));let y=r*Math.sin(a)*Math.min(stage,1),x=r*Math.cos(a),z=0;let bloom=1+ripple*.12*Math.cos(a*5+u*TAU+t*.8);x*=bloom;y*=bloom;
 // Sweep the meridian gradually around the vertical axis: circle to spherical surface.
 z=x*Math.sin(roll);x=x*Math.cos(roll);let layer=0.86+u*.14;points.push(project([x*layer,y*layer,z*layer],angle,.12+t*.035))}
 path(points,color(u),.67+.17*u,1.1,true)}
 return stage<1?'LINE → TRIANGLE':stage<2?'TRIANGLE → CIRCLE':'CIRCLE → SPHERE';
}
function complicatio(t){let dep=s.depth,b=s.branches,un=s.unfold/100,ratio=s.ratio/100,count=0,limit=1100,ry=t*.12,rx=.25;
 const walk=(x,y,z,r,level,ang)=>{if(count>=limit||r*scale<1.1)return;count++;let u=level/dep;let p=project([x,y,z],ry,rx),rad=r*scale*(3.7/Math.max(.7,3.7-p[2]));dot(p[0],p[1],Math.max(.8*dpr,rad*.055),color(u),.7);
 path(ring3(x,y,z,r,0,ry,rx,level<2?64:26),color(u+.14*Math.sin(ang)),.72-u*.17,level===0?1.5:.85);if(level<2)path(ring3(x,y,z,r,1,ry,rx,48),color(1-u),.38,.7);
 if(level>=dep)return;for(let i=0;i<b;i++){let a=ang+i/b*TAU+t*.3/(level+1),rr=r*ratio;let dist=(r-rr)*un;let nx=x+dist*Math.cos(a),ny=y+dist*Math.sin(a),nz=z+dist*.65*Math.sin(a*2+level);let q=project([nx,ny,nz],ry,rx);path([p,q],color(u),.19,.6);walk(nx,ny,nz,rr,level+1,a+.5)}};
 walk(0,0,0,1.05,0,0);return count+' FORMS · DEPTH '+dep;
}
function circum(t){
 // Periodic coordinates are regenerated from a camera cell; there is no privileged origin.
 const n=s.density,depth=s.depth,spacing=1.9/n;let travel=t*.28,off=((travel%spacing)+spacing)%spacing,rx=.15+s.pitch*.15,ry=.15+s.yaw*.15;const nodes=[];
 let max= Math.min(5,Math.ceil(n*.65));for(let k=depth-1;k>=0;k--)for(let i=-max;i<=max;i++)for(let j=-max;j<=max;j++){
 let z=k*spacing*1.55-off-2.4,zz=z+2.65;if(zz<.15)continue;let factor=1/(.95+zz*.65),x=(i*spacing+Math.sin(t*.12)*.3)*factor*2.3,y=(j*spacing+Math.cos(t*.16)*.22+rx)*factor*2.3;let xx=x*Math.cos(ry)-y*Math.sin(ry),yy=x*Math.sin(ry)+y*Math.cos(ry);let r=spacing*factor*(.24+s.ring/100*.65);if(Math.abs(xx)>1.9||Math.abs(yy)>1.9)continue;
 nodes.push({x:xx,y:yy,r,u:(k/(depth-1||1)+.15*Math.sin(i+j)),factor})}
 for(const p of nodes){let x=centerX+p.x*scale,y=centerY+p.y*scale,r=p.r*scale,a=clamp(p.factor*.55,.12,.8)*(.35+s.glow*.65/100);ctx.beginPath();ctx.ellipse(x,y,r,r,0,0,TAU);ctx.strokeStyle=color(p.u);ctx.globalAlpha=a;ctx.lineWidth=Math.max(.45,dpr*s.stroke/100*.75);ctx.stroke();if(s.weave>0){ctx.beginPath();ctx.ellipse(x,y,r,r*(.18+s.weave/100*.30),t*.18+r*.003,0,TAU);ctx.ellipse(x,y,r,r*(.18+s.weave/100*.30),-t*.18+r*.003+Math.PI/2,0,TAU);ctx.globalAlpha=a*s.weave/100;ctx.stroke()}ctx.globalAlpha=1}
 return 'PERIODIC FIELD · '+nodes.length+' VISIBLE CELLS';
}
function figp(t){let L=s.layers,width=s.spread/100*1.1,over=s.overlap/100,tw=s.twist/100,ry=t*.14+.46,rx=.34;
 for(let polarity of [1,-1]){
 let prev=null;for(let j=0;j<L;j++){let u=j/(L-1),y=polarity*(1-u*2*over),r=width*(1-u),a=polarity*(u*tw*TAU+t*.10),points=Array.from({length:4},(_,i)=>{let q=a+Math.PI/4+i*Math.PI/2;return project([Math.cos(q)*r,y,Math.sin(q)*r],ry,rx)});let c=polarity===1?color(u*.46):color(.54+u*.46);path(points,c,.65,1,true);if(prev&&j%Math.max(1,Math.round(L/12))===0)for(let i=0;i<4;i++)path([prev[i],points[i]],c,.6,.8);if(j===0||j%Math.max(1,Math.round(L/12))===0)prev=points}
 }
 return 'UNITY ↔ OTHERNESS · '+L+' SECTIONS EACH';
}
const verts4=Array.from({length:16},(_,i)=>[0,1,2,3].map(j=>i&(1<<j)?1:-1)),edges4=[];for(let i=0;i<16;i++)for(let j=0;j<4;j++){let k=i^(1<<j);if(k>i)edges4.push([i,k])}
function murus(t){let n=s.layers,angle=s.fold*Math.PI/180+t*.22,second=s.spin/100,pers=2.25+(1-s.perspective/100)*3.5;
 for(let j=n-1;j>=0;j--){let u=n===1?0:j/(n-1),a=angle-u*.7,b=angle*second*.7-u*.42,points=verts4.map(v=>{let [x,y,z,q]=v;[x,q]=[x*Math.cos(a)-q*Math.sin(a),x*Math.sin(a)+q*Math.cos(a)];[y,z]=[y*Math.cos(b)-z*Math.sin(b),y*Math.sin(b)+z*Math.cos(b)];[y,q]=[y*Math.cos(b*.61)-q*Math.sin(b*.61),y*Math.sin(b*.61)+q*Math.cos(b*.61)];let f=pers/Math.max(.45,pers-q)*(.54+u*.12);return project([x*f,y*f,z*f],t*.1+.22,.25)});
 for(const [a,b] of edges4)path([points[a],points[b]],color(u*.7+a/16*.3),j===0?.97:.22,j===0?1.5:.7);
 if(j===0)for(const p of points)dot(p[0],p[1],2.0*dpr,color(.8),.85)}
 return '4D → 3D → 2D · 32 EDGES PER PROJECTION';
}

// A translated neighborhood of Z^3: no world-space cell is chosen as an origin.
// Each site carries a projected 4-cube. Overlap is visual, not a claim of knot linkage.
function nexus(t){
 const reach=s.reach,cell=1.10,near=.23,far=(reach+.75)*cell,turn=s.fold*Math.PI/180+t*.18;
 const motifSize=cell*mix(.23,.68,s.interlock/100),travel=t*s.flight/100*.85;
 const shift=((travel%cell)+cell)%cell,worldZ=Math.floor(travel/cell);
 const yaw=s.yaw+.19,pitch=clamp(s.pitch+.10,-1.52,1.52),cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const focal=scale*.92,halfX=w/2/focal,halfY=h/2/focal;
 const camera=([x,y,z])=>{const xx=x*cy-z*sy,zz=x*sy+z*cy;return [xx,y*cp-zz*sp,y*sp+zz*cp]};
 const screen=p=>[centerX+focal*p[0]/p[2],centerY-focal*p[1]/p[2]];
 const buckets=Array.from({length:6},()=>Array.from({length:5},()=>[]));
 function segment(a,b,axis,band){
   if(a[2]<near&&b[2]<near||a[2]>far&&b[2]>far)return;
   // Clip each edge against both camera-space depth planes before projection.
   for(const [plane,below] of [[near,true],[far,false]]){
     const outside=p=>below?p[2]<plane:p[2]>plane;
     if(outside(a)){const k=(plane-a[2])/(b[2]-a[2]);a=a.map((v,i)=>mix(v,b[i],k))}
     if(outside(b)){const k=(plane-b[2])/(a[2]-b[2]);b=b.map((v,i)=>mix(v,a[i],k))}
   }
   const p=screen(a),q=screen(b);
   if(!p.every(Number.isFinite)||!q.every(Number.isFinite))return;
   if((p[0]<0&&q[0]<0)||(p[0]>w&&q[0]>w)||(p[1]<0&&q[1]<0)||(p[1]>h&&q[1]>h))return;
   buckets[band][axis].push(p[0],p[1],q[0],q[1]);
 }
 // Four periodic phase families avoid per-cell trigonometry and remain stable as cells wrap.
 const motifs=Array.from({length:4},(_,g)=>{
   const a=turn+g*TAU/4*s.sync/100,b=turn*.731+g*TAU/4*s.sync/100;
   const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
   return verts4.map(([x,y,z,q])=>{
     [x,q]=[x*ca-q*sa,x*sa+q*ca];
     [y,z]=[y*cb-z*sb,y*sb+z*cb];
     const cc=Math.cos(a*.43),sc=Math.sin(a*.43);
     [z,q]=[z*cc-q*sc,z*sc+q*cc];
     const f=3.8/(3.8-q)*motifSize;
     return camera([x*f,y*f,z*f]);
   });
 });
 const margin=motifSize*3.7,dirs=[[cell,0,0],[0,cell,0],[0,0,cell]].map(camera);
 let count=0;
 for(let k=-reach-1;k<=reach+1;k++)for(let j=-reach-1;j<=reach+1;j++)for(let i=-reach-1;i<=reach+1;i++){
   const c=camera([i*cell,j*cell,k*cell-shift]),z=c[2];
   if(z+margin<near||z-margin>far||Math.abs(c[0])>(Math.max(near,z)+margin)*halfX+margin||Math.abs(c[1])>(Math.max(near,z)+margin)*halfY+margin)continue;
   const band=clamp(Math.floor((z-near)/(far-near)*6),0,5),g=((i+j+worldZ+k)%4+4)%4;
   const points=motifs[g].map(p=>[p[0]+c[0],p[1]+c[1],p[2]+c[2]]);
   for(const [a,b] of edges4)segment(points[a],points[b],Math.log2(a^b),band);
   if(s.bridge>0)for(const d of dirs)segment(c,c.map((v,i)=>v+d[i]),4,band);
   count++;
 }
 // Batched additive strokes: 30 buckets maximum regardless of cell count.
 for(let band=5;band>=0;band--)for(let axis=0;axis<5;axis++){
   const lines=buckets[band][axis];if(!lines.length)continue;
   const depth=1-band/6,bridge=axis===4;
   ctx.beginPath();for(let i=0;i<lines.length;i+=4){ctx.moveTo(lines[i],lines[i+1]);ctx.lineTo(lines[i+2],lines[i+3])}
   ctx.strokeStyle=color(bridge?.82:axis*.235+band*.045+.05*Math.sin(t*.16));
   ctx.globalAlpha=(bridge?s.bridge/100*.28:.40+depth*.25)*(.35+s.glow*.65/100)*depth;
   ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*(bridge?.6:.75+depth*.5));ctx.stroke();
 }
 ctx.globalAlpha=1;
 return count+' CELLS · 4D → 3D LATTICE → 2D';
}

// An orthographic ambiguity, not a mesh morph: x/y and z/y outlines are fixed.
function visio(t){
 const pair=witnessPairs[s.pair],angle=s.view*Math.PI/180+s.yaw+t*s.orbit/100*.62,pitch=s.pitch;
 const cy=Math.cos(angle),sy=Math.sin(angle),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const view=p=>{let [x,y,z]=p;let xx=x*cy+z*sy,zz=-x*sy+z*cy;return [centerX+xx*scale,centerY-(y*cp-zz*sp)*scale,zz*cp+y*sp]};
 const N=s.rings,R=s.ribs,tw=s.torsion/100*TAU*1.35;
 const surface=(y,q)=>view([pair.x(y)*Math.cos(q),y,pair.z(y)*Math.sin(q)]);
 // Cross-sections verify both profiles while the filaments wind around the same surface.
 for(let j=0;j<=N;j++){const u=j/N,y=2*u-1,points=[];
   for(let i=0;i<=72;i++)points.push(surface(y,i/72*TAU));
   path(points,color(u*.77+.06*Math.sin(t*.25)),.42+.18*Math.sin(Math.PI*u),.85,true);
 }
 for(let j=0;j<R;j++){const u=j/R,points=[];
   for(let i=0;i<=112;i++){const v=i/112,y=2*v-1,q=u*TAU+tw*(v-.5)+t*.19*s.torsion/100;points.push(surface(y,q))}
   path(points,color(u+.07*Math.sin(t*.2)),.68,1.05);
 }
 // The horizontal-view support function of an ellipse is sqrt((rx*cos a)^2+(rz*sin a)^2).
 // It is valid at every yaw, and equals the prescribed profile at the two witness angles.
 if(s.outline>0&&Math.abs(pitch)<1e-6){const left=[],right=[];
   for(let i=0;i<=180;i++){let y=2*i/180-1,r=Math.hypot(pair.x(y)*cy,pair.z(y)*sy);
     left.push([centerX-r*scale,centerY-y*scale]);right.push([centerX+r*scale,centerY-y*scale])}
   path([...left,...right.reverse()],color(.92),s.outline/100,1.85,true);
 }
 const deg=((angle*180/Math.PI)%360+360)%360,axis=Math.round(deg/90)%4;
 const aligned=Math.abs(deg-Math.round(deg/90)*90)<.6&&Math.abs(pitch)<.006;
 return aligned?'WITNESS '+(axis%2?'B · '+pair.b:'A · '+pair.a):'ONE SOLID · '+deg.toFixed(1)+'° VIEW';
}

// Fixed-point zoom through a self-similar tree, with a scale-periodic ancestor ladder.
// T0(z) = ratio * exp(i*twist) * z + distance, fixed point P = distance/(1-ratio*exp(i*twist)).
function quod(t){
 const ratio=s.ratio/100,twist=s.twist*Math.PI/180,B=s.branches,dist=(1-ratio)*s.spacing/100;
 const c=Math.cos(twist),v=Math.sin(twist),den=(1-ratio*c)**2+(ratio*v)**2;
 const P=[dist*(1-ratio*c)/den,dist*ratio*v/den],logStep=Math.log(1/ratio);
 const phase=((s.descent/100+t*s.flow/100*.24)%1+1)%1;
 const minPx=1.65*dpr,maxPx=Math.max(w,h)*5.5,ox=centerX,oy=centerY+Math.sin(s.pitch)*h*.22;
 const lim=1500,levels=Array.from({length:32},()=>[]),groups=Array.from({length:4},()=>Array.from({length:16},()=>[]));
 const spokes=Array.from({length:16},()=>[]);let count=0,limited=false;
 const footprint=(x,y,r)=>r>=minPx&&x+r>=0&&x-r<=w&&y+r>=0&&y-r<=h;
 const child=(node,j)=>{let angle=node.a+j/B*TAU;return {x:node.x+node.r*dist*Math.cos(angle),y:node.y-node.r*dist*Math.sin(angle),r:node.r*ratio,a:angle+twist,opacity:node.opacity}};
 function enqueue(node){if(footprint(node.x,node.y,node.r)){const i=clamp(Math.floor(Math.log2(node.r)),0,31);levels[i].push(node)}}
 function add(node){
   if(!footprint(node.x,node.y,node.r)||node.opacity<.015)return;
   if(count>=lim){limited=true;return}
   count++;
   let hue=(Math.log(node.r/scale)/logStep*.27+.12*Math.sin(node.a)+.45)%1;hue=(hue+1)%1;
   let index=clamp(Math.floor(hue*16),0,15),fade=clamp((node.r/minPx-1)/1.7,0,1)*node.opacity;
   if(fade<.025)return;
   groups[clamp(Math.ceil(fade*4)-1,0,3)][index].push(node);
   if(s.veins>0&&node.r>9*dpr&&node.r<Math.max(w,h)*1.2){for(let j=0;j<B;j++){let p=child(node,j);spokes[index].push([node.x,node.y,p.x,p.y,fade])}}
 }
 // The exponent reindexes at phase=1: position, rotation, and color match phase=0.
 const lo=Math.ceil(Math.log(minPx/scale)/logStep-phase),hi=Math.floor(Math.log(maxPx/scale)/logStep-phase);
 for(let k=lo;k<=hi;k++){
   let exp=k+phase,r=scale*Math.exp(exp*logStep),angle=s.yaw-exp*twist,ca=Math.cos(angle),sa=Math.sin(angle);
   let upper=clamp((maxPx-r)/(maxPx*.65),0,1);
   const node={x:ox-r*(P[0]*ca-P[1]*sa),y:oy+r*(P[0]*sa+P[1]*ca),r,a:angle,opacity:upper};
   add(node);
   // Child zero is the next smaller ancestor-ladder node; only expand the other branches.
   if(upper>.015)for(let j=1;j<B;j++)enqueue(child(node,j));
 }
 // Largest visible copies first. This bounds detail while preserving the primary structure.
 for(let l=31;l>=0;l--){
   for(let i=0;i<levels[l].length;i++){
     const node=levels[l][i];
     if(count>=lim){limited=true;break}
     add(node);
     if(node.r*ratio>=minPx)for(let j=0;j<B;j++)enqueue(child(node,j));
   }
   if(limited)break;
 }
 function contour(p){
   const {x,y,r,a}=p;
   if(s.form===0||r<4*dpr){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU);return}
   const n=s.form===1?6:s.form===2?12:36;
   for(let j=0;j<=n;j++){
     let angle=j/n*TAU,rad=s.form===2?(j%2?.56:1):s.form===3?.72+.28*Math.cos(angle*3):1;
     const px=x+r*rad*Math.cos(angle+a),py=y-r*rad*Math.sin(angle+a);
     if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
   }
 }
 const glow=.35+.65*s.glow/100;
 for(let i=0;i<16;i++)if(spokes[i].length){
   // Only the larger-scale cells get filaments; individual segments fade at cutoffs.
   ctx.strokeStyle=color(i/16);ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.60);
   for(let f=0;f<4;f++){const bucket=spokes[i].filter(p=>clamp(Math.ceil(p[4]*4)-1,0,3)===f);
     if(!bucket.length)continue;ctx.beginPath();for(const p of bucket){ctx.moveTo(p[0],p[1]);ctx.lineTo(p[2],p[3]);}
     ctx.globalAlpha=s.veins/100*.25*glow*(f+1)/4;ctx.stroke();
   }
 }
 for(let f=0;f<4;f++)for(let i=0;i<16;i++)if(groups[f][i].length){
   ctx.beginPath();for(const p of groups[f][i])contour(p);
   ctx.strokeStyle=color(i/16);ctx.globalAlpha=glow*(.15+.55*(f+1)/4);
   ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*(.70+.16*f));ctx.stroke();
 }
 ctx.globalAlpha=1;return count+' CELLS · SCALE '+(Math.exp(phase*logStep)).toFixed(2)+'×'+(limited?' · DETAIL CAPPED':'');
}

// A unit complex pair (cos eta, sin eta exp(i phi)) times a common phase is a Hopf fiber.
function hopfBasis(eta,phi){
 const c=Math.cos(eta),s=Math.sin(eta),p=Math.cos(phi),q=Math.sin(phi);
 return [[c,0,s*p,s*q],[0,c,-s*q,s*p]];
}
function hopfRotate([x,y,z,w],a,b){
 const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
 return [x*ca-w*sa,y*cb-z*sb,y*sb+z*cb,x*sa+w*ca];
}
// Stereographic projection of a great circle on S^3. Align its basis with the pole,
// then sample the analytic projected circle only inside a finite world-space ball.
function hopfProjectedCircle(A,B,reach){
 const m0=Math.hypot(A[3],B[3]),cs=m0>1e-12?A[3]/m0:1,sn=m0>1e-12?B[3]/m0:0;
 const U=A.slice(0,3).map((x,i)=>cs*x+sn*B[i]),V=B.slice(0,3).map((x,i)=>cs*x-sn*A[i]);
 const q=Math.hypot(...U),points=[];
 if(q<1e-8){
   for(let i=0;i<=32;i++){const x=reach*(2*i/32-1);points.push(V.map(v=>v*x))}
   return {points,curvature:0,line:true};
 }
 const u=U.map(x=>x/q),m=Math.sqrt(Math.max(0,1-q*q));
 // Projected radius = 1/q. Use the near-origin arc, centered at angle pi,
 // so cancellation and undersampling are avoided for almost-straight circles.
 const minusM=-q*q/(1+m);
 const half=m>1e-12?2*Math.asin(Math.sqrt(clamp((reach*reach*q*q-minusM*minusM)/(4*m),0,1))):Math.PI;
 if(half<=1e-12)return {points,curvature:q,line:false};
 const segments=Math.max(24,Math.ceil(96*Math.sqrt(half/Math.PI)));
 for(let i=0;i<=segments;i++){
   const delta=half*(2*i/segments-1);
   const x=(minusM+2*Math.sin(delta/2)**2)/q,y=-Math.sin(delta)/q;
   points.push(u.map((v,j)=>v*x+V[j]*y));
 }
 return {points,curvature:q,line:false};
}
function hopf(t){
 const A=s.tilt*Math.PI/180+t*s.rotation/100*.36,B=t*s.rotation/100*.23;
 const yaw=.54+s.yaw+t*s.rotation/100*.06,pitch=.27+s.pitch;
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),magnification=scale*.93;
 const view=([x,y,z])=>{const xx=x*cy+z*sy,zz=-x*sy+z*cy;return [centerX+xx*magnification,centerY-(y*cp-zz*sp)*magnification,y*sp+zz*cp]};
 const groups=Array.from({length:6},()=>Array.from({length:13},()=>[])),axis=[];
 let count=0,lines=0;
 function add(basis,special=false){
   const [a,b]=basis.map(p=>hopfRotate(p,A,B)),circle=hopfProjectedCircle(a,b,s.reach);
   if(circle.line&&!special&&s.poleline>0)return; // do not double-draw the highlighted pole fiber
   if(circle.points.length<2)return;
   count++;if(circle.line)lines++;
   const hue=clamp(Math.round(circle.curvature*12),0,12),p=circle.points.map(view);
   for(let i=1;i<p.length;i++){
     const x=p[i-1],y=p[i];
     if((x[0]<0&&y[0]<0)||(x[0]>w&&y[0]>w)||(x[1]<0&&y[1]<0)||(x[1]>h&&y[1]>h))continue;
     const band=clamp(Math.floor(((x[2]+y[2])*.5/Math.min(s.reach,4)+1)*3),0,5);
     (special?axis:groups[band][hue]).push(x[0],x[1],y[0],y[1]);
   }
 }
 // Equal-area bands on the base S^2. Each pole is one fiber, not an entire degenerate band.
 add(hopfBasis(0,0));add(hopfBasis(Math.PI/2,0));
 for(let j=0;j<s.bands;j++){
   const u=(j+.5)/s.bands,eta=.5*Math.acos(1-2*u);
   for(let i=0;i<s.fibers;i++)add(hopfBasis(eta,TAU*(i+(j%2)*.5)/s.fibers));
 }
 if(s.poleline>0){
   // Exact preimage of the projection pole under the 4D rotation, and its complex phase partner.
   const P=[Math.sin(A),0,0,Math.cos(A)];
   add([P,[-P[1],P[0],-P[3],P[2]]],true);
 }
 function batch(segments){ctx.beginPath();for(let i=0;i<segments.length;i+=4){ctx.moveTo(segments[i],segments[i+1]);ctx.lineTo(segments[i+2],segments[i+3])}}
 const glow=.35+s.glow*.65/100;
 for(let band=0;band<6;band++)for(let hue=0;hue<13;hue++){
   const p=groups[band][hue];if(!p.length)continue;
   batch(p);ctx.strokeStyle=color(hue*.78/12);const depth=.42+band*.10;
   if(s.sheen>0){ctx.globalAlpha=s.sheen/100*.095*depth*glow;ctx.lineWidth=Math.max(.6,dpr*s.stroke/100*4.2);ctx.stroke()}
   ctx.globalAlpha=depth*.70*glow;ctx.lineWidth=Math.max(.45,dpr*s.stroke/100*(.74+.10*band));ctx.stroke();
 }
 if(axis.length){batch(axis);ctx.strokeStyle='#e8fcff';ctx.globalAlpha=s.poleline/100*glow*.82;ctx.lineWidth=Math.max(.5,dpr*s.stroke/100*1.4);ctx.stroke()}
 ctx.globalAlpha=1;
 return count+' FIBERS · '+(lines?'INFINITY LINE VISIBLE':'STEREOGRAPHIC CIRCLES')+' · LINKING |1|';
}

// Antisymmetric edge exchanges have zero total divergence, independently of topology.
const nonTopologyCache=new Map(),goldenAngle=Math.PI*(3-Math.sqrt(5));
function nonTopology(n,layout,neighbors){
 const key=[n,layout,neighbors].join(':');if(nonTopologyCache.has(key))return nonTopologyCache.get(key);
 let points=[];
 if(layout===2){
   const R=Math.ceil(Math.sqrt(n)*.9)+2;
   for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)points.push([i+j*.5,j*Math.sqrt(3)/2]);
   points.sort((a,b)=>(a[0]*a[0]+a[1]*a[1])-(b[0]*b[0]+b[1]*b[1])||Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0]));
   points=points.slice(0,n);const max=Math.max(...points.map(p=>Math.hypot(...p)));points=points.map(p=>p.map(v=>v/max));
 }else for(let i=0;i<n;i++){
   const r=Math.sqrt((i+.5)/n),angle=layout===1?Math.floor(i/2)*.37+(i%2)*Math.PI:i*goldenAngle;
   points.push([r*Math.cos(angle),r*Math.sin(angle)]);
 }
 const edges=[],seen=new Set(),degrees=Array(n).fill(0);
 for(let i=0;i<n;i++){
   const p=points[i],near=[];
   for(let j=0;j<n;j++)if(i!==j){const q=points[j];near.push([(p[0]-q[0])**2+(p[1]-q[1])**2,j])}
   near.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
   for(const [,j] of near.slice(0,neighbors)){
     const a=Math.min(i,j),b=Math.max(i,j),hash=a*n+b;if(seen.has(hash))continue;
     seen.add(hash);edges.push([a,b]);degrees[a]++;degrees[b]++;
   }
 }
 const graph={points,edges,degrees,maxDegree:Math.max(1,...degrees)};
 if(nonTopologyCache.size>=8)nonTopologyCache.delete(nonTopologyCache.keys().next().value);
 nonTopologyCache.set(key,graph);return graph;
}
function nonPhase(graph,t,discord,pulse){
 const N=graph.points.length,global=t*.51;
 const local=Array.from({length:N},(_,i)=>i*goldenAngle+t*(.41+.54*((i*.61803398875)%1)));
 const envelope=1-pulse/100*Math.pow((1+Math.cos(t*.46-Math.PI))/2,5);
 const amplitude=discord/100*TAU*envelope/graph.maxDegree,offsets=new Float64Array(N),flux=[];
 for(const [a,b] of graph.edges){const f=Math.sin(local[b]-local[a]);flux.push(f);offsets[a]+=f*amplitude;offsets[b]-=f*amplitude}
 const residual=offsets.reduce((sum,v)=>sum+v,0);
 return {global,local,offsets,flux,envelope,residual};
}
function nonaliud(t){
 const N=s.cells,g=nonTopology(N,s.layout,s.neighbors),field=nonPhase(g,t,s.discord,s.pulse);
 const turn=s.yaw+t*.035,ca=Math.cos(turn),sa=Math.sin(turn),tilt=.86+.14*Math.cos(s.pitch);
 const points=g.points.map(([x,y],i)=>{
   const q=field.local[i],drift=.026;x+=drift*Math.sin(q*.7);y+=drift*Math.cos(q*.61);
   return [centerX+(x*ca-y*sa)*scale*1.07,centerY-(x*sa+y*ca)*scale*1.07*tilt];
 });
 const glow=.35+s.glow*.65/100;
 if(s.web>0){
   const paths=Array.from({length:11},()=>[]),sparks=Array.from({length:11},()=>[]);
   for(let e=0;e<g.edges.length;e++){
     const [a,b]=g.edges[e],p=points[a],q=points[b],f=field.flux[e]*field.envelope*s.discord/100,k=clamp(Math.round((f+1)*5),0,10);
     const cx=(p[0]+q[0])/2-(q[1]-p[1])*.20*f,cy=(p[1]+q[1])/2+(q[0]-p[0])*.20*f;
     paths[k].push([p[0],p[1],cx,cy,q[0],q[1]]);
     if(Math.abs(f)>.18){let u=((t*.67+e*.173)%1+1)%1;if(f<0)u=1-u;const v=1-u;sparks[k].push([v*v*p[0]+2*v*u*cx+u*u*q[0],v*v*p[1]+2*v*u*cy+u*u*q[1]])}
   }
   for(let k=0;k<11;k++)if(paths[k].length){
     ctx.beginPath();for(const [x,y,cx,cy,xx,yy] of paths[k]){ctx.moveTo(x,y);ctx.quadraticCurveTo(cx,cy,xx,yy)}
     ctx.strokeStyle=color(k/11);ctx.globalAlpha=s.web/100*(.18+.36*Math.abs(k-5)/5)*glow;ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.76);ctx.stroke();
     if(sparks[k].length){ctx.beginPath();for(const [x,y] of sparks[k]){const r=Math.max(.6,dpr*.8);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU)}
       ctx.fillStyle=color(k/11);ctx.globalAlpha=s.web/100*.64*glow;ctx.fill()}
   }
 }
 const groups=Array.from({length:16},()=>[]),ref=[],base=scale*1.42/Math.sqrt(N)*s.size/100;
 for(let i=0;i<N;i++){
   const [x,y]=points[i],offset=field.offsets[i],phase=field.global+offset+turn;
   const r=base*(.70+.30*((i*.754877666)%1))*(.92+.08*Math.cos(field.local[i]));
   const petals=3+i%5,hue=clamp(Math.floor((.5+.48*Math.tanh(offset*.85))*16),0,15);
   groups[hue].push({x,y,r,phase,petals,offset});ref.push([x,y,r]);
 }
 for(let k=0;k<16;k++)if(groups[k].length){
   ctx.beginPath();for(const {x,y,r,phase,petals,offset} of groups[k]){
     for(let layer=0;layer<s.shells;layer++){
       const size=r*(1-layer/(s.shells+1)),tw=phase+layer*.18*offset;
       for(let j=0;j<=36;j++){
         const a=j/36*TAU,rad=size*(.71+.19*Math.cos(petals*a)+.09*Math.cos((petals+2)*a+layer*.8));
         const xx=x+rad*Math.cos(a+tw),yy=y-rad*Math.sin(a+tw);if(j===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy);
       }
     }
     ctx.moveTo(x,y);ctx.lineTo(x+r*.92*Math.cos(phase),y-r*.92*Math.sin(phase));
   }
   ctx.strokeStyle=color(k/16);ctx.globalAlpha=.075*glow;ctx.lineWidth=Math.max(.6,dpr*s.stroke/100*3.6);ctx.stroke();ctx.globalAlpha=.82*glow;ctx.lineWidth=Math.max(.45,dpr*s.stroke/100);ctx.stroke();
 }
 if(s.reference>0){
   const common=field.global+turn,rx=Math.cos(common),ry=Math.sin(common);
   ctx.beginPath();for(const [x,y,r] of ref){ctx.moveTo(x-r*.2*rx,y+r*.2*ry);ctx.lineTo(x+r*1.13*rx,y-r*1.13*ry)}
   ctx.strokeStyle='#e8fff7';ctx.lineWidth=Math.max(.5,dpr*s.stroke/100*.72);ctx.globalAlpha=s.reference/100*.76*glow;ctx.stroke();
 }
 ctx.globalAlpha=1;const degrees=((field.global*180/Math.PI)%360+360)%360;
 return N+' CELLS · MEAN '+degrees.toFixed(1)+'° · Σ OFFSETS '+(Math.abs(field.residual)<1e-8?'0':field.residual.toExponential(1));
}

// Posse Ipsum: a genuine two-coordinate parameter domain of continuous closed curves.
function posseCurve(u,v,m,n,family,theta,phase){
 if(family===2){
   const R=.61+.20*u,r=.10+.29*v,p=n*theta+phase,q=m*theta;
   const norm=R+r;return [(R+r*Math.cos(p))*Math.cos(q)/norm,(R+r*Math.cos(p))*Math.sin(q)/norm,r*Math.sin(p)/norm];
 }
 if(family===1){
   const r=.52+(.03+.25*u)*Math.cos(m*theta+phase)+(.03+.17*v)*Math.sin(n*theta-phase);
   return [(r*Math.cos(theta)+.09*Math.cos((m+n)*theta+phase))/.91,(r*Math.sin(theta)+.09*Math.sin((m+n)*theta+phase))/.91,0];
 }
 const A=.05+1.25*u,B=.04+1.05*v,norm=1+A+B;
 return [(Math.cos(theta)+A*Math.cos(-m*theta+phase)+B*Math.cos(n*theta-phase*.7))/norm,(Math.sin(theta)+A*Math.sin(-m*theta+phase)+B*Math.sin(n*theta-phase*.7))/norm,0];
}
function posseAtlasBounds(grid){
 const side=Math.min(w,h)*.91,spacing=side/grid,span=side-spacing;
 return {left:centerX-span/2,top:centerY-span/2,span,spacing};
}
function updatePosseUI(){
 const selected=active.id==='posse';$('posse-actions').style.display=selected?'':'none';
 if(selected)for(const [id,i] of [['posse-atlas',0],['posse-crystal',1],['posse-overlay',2]])$(id).setAttribute('aria-pressed',String(s.display===i));
}
function possePointer(e){
 if(active.id!=='posse')return;const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const box=posseAtlasBounds(s.grid),px=(e.clientX-rect.left)/rect.width*w,py=(e.clientY-rect.top)/rect.height*h;
 s.latentU=clamp(Math.round((px-box.left)/box.span*100),0,100);
 s.latentV=clamp(Math.round((1-(py-box.top)/box.span)*100),0,100);
 for(const key of ['latentU','latentV']){const input=$('control-'+key),label=$('value-'+key);if(input)input.value=s[key];if(label)label.textContent=s[key]+'%'}
 invalidate();
}
function posse(t){
 const u=s.latentU/100,v=s.latentV/100,grid=s.grid,bounds=posseAtlasBounds(grid),phase=t*s.motion/100*.72;
 const ry=s.yaw+(s.family===2?phase*.18:0),rx=s.pitch+(s.family===2?.48:0),cy=Math.cos(ry),sy=Math.sin(ry),cp=Math.cos(rx),sp=Math.sin(rx);
 function contour(x,y,r,U,V,ph,segments){
   const points=[];
   for(let i=0;i<=segments;i++){
     const p=posseCurve(U,V,s.order,s.counter,s.family,i/segments*TAU,ph);
     let X,Y;
     if(s.family===2){const xx=p[0]*cy+p[2]*sy,zz=-p[0]*sy+p[2]*cy;X=xx;Y=p[1]*cp-zz*sp}
     else{X=p[0]*cy-p[1]*sy;Y=(p[0]*sy+p[1]*cy)*(.82+.18*cp)}
     points.push([x+r*X,y-r*Y]);
   }
   return points;
 }
 const glow=.35+s.glow*.65/100;
 if(s.display!==1){
   const dim=s.display===2?.27:1,r=bounds.spacing*.46*s.zoom/100;
   for(let j=0;j<grid;j++)for(let i=0;i<grid;i++){
     const a=i/(grid-1),b=1-j/(grid-1),x=bounds.left+a*bounds.span,y=bounds.top+j/(grid-1)*bounds.span;
     const points=contour(x,y,r,a,b,phase,96);
     path(points,color(.06+a*.50+b*.37),dim*.84,.82,true);
   }
   // Exact continuous selection marker, not merely the nearest sampled cell.
   const x=bounds.left+u*bounds.span,y=bounds.top+(1-v)*bounds.span;
   ctx.beginPath();ctx.arc(x,y,bounds.spacing*.49,0,TAU);ctx.strokeStyle='#f5d899';ctx.globalAlpha=.68*glow*dim;
   ctx.lineWidth=Math.max(.75,dpr*1.15);ctx.stroke();ctx.globalAlpha=1;
   if(s.display===0)path(contour(x,y,r,u,v,phase,160),'#fff5d0',.96,1.50,true);
 }
 if(s.display!==0){
   // Draw neighboring coordinates from the very same generator; the central crystal is exact.
   const count=s.shells,dist=s.spread/100*.34,r=scale*1.08;
   for(let j=count-1;j>=1;j--){
     const f=j/Math.max(1,count-1),angle=j*goldenAngle+phase*.15;
     const a=clamp(u+dist*f*Math.cos(angle),0,1),b=clamp(v+dist*f*Math.sin(angle),0,1);
     const points=contour(centerX,centerY,r*(.82+.18*f),a,b,phase,192);
     path(points,color(.05+a*.5+b*.36),.19+.37*(1-f),.78,true);
   }
   const selected=contour(centerX,centerY,r,u,v,phase,256);
   path(selected,color(.05+u*.5+v*.36),.11,4.8,true);
   path(selected,color(.05+u*.5+v*.36),.96,1.6,true);
 }
 return 'U '+s.latentU+'% · V '+s.latentV+'% · '+(s.display===1?'CRYSTALLIZED FORM':grid*grid+' SAMPLED POSSIBILITIES');
}

// Angular observations of an m-fold symmetric rotor repeat every 1/m turn.
// A continuously drawn alias reconstructs the discrete samples without a flashing strobe.
function possestAlias(rpm,rate,m,lock=false){
 let trueHz=rpm/60;
 if(lock){const spacing=rate/m,k=clamp(Math.round(trueHz/spacing),1,Math.max(1,Math.floor(20/spacing)));trueHz=k*spacing}
 const alias=trueHz-Math.round(trueHz*m/rate)*rate/m;
 return {trueHz,alias:Math.abs(alias)<1e-10?0:alias};
}
function possestPoint(u,theta,phase,m,fluting,twist){
 const z=(u-.5)*1.65,envelope=.09+.91*Math.pow(Math.max(0,Math.sin(Math.PI*u)),.72);
 const harmonic=m*theta+twist*(u-.5),r=envelope*(1-fluting*.19+fluting*(.15*Math.cos(harmonic)+.04*Math.cos(2*harmonic)));
 const a=theta+phase;return [r*Math.cos(a),r*Math.sin(a),z];
}
function possest(t){
 const speed=possestAlias(s.rpm,s.sampleRate,s.symmetry,!!s.lock),theta=TAU*speed.trueHz*t,aliasTheta=TAU*speed.alias*t;
 const m=s.symmetry,N=s.rings,fl=s.fluting/100,tw=s.twist/100*TAU,tilt=s.tilt*Math.PI/180+s.pitch,ca=Math.cos(tilt),sa=Math.sin(tilt),yaw=s.yaw;
 const cyf=Math.cos(yaw),syf=Math.sin(yaw),glow=.35+s.glow*.65/100;
 function rotor(x,y,r,angle,weight=1){
   const proj=([px,py,pz])=>{let X=px*cyf-py*syf,Y=px*syf+py*cyf;return [x+r*X,y-r*(Y*ca-pz*sa)]};
   const seg=m*Math.max(8,Math.ceil(96/m));
   for(let j=0;j<N;j++){
     const u=j/(N-1),points=[];
     for(let i=0;i<=seg;i++)points.push(proj(possestPoint(u,i/seg*TAU,angle,m,fl,tw)));
     path(points,color(.04+u*.85),weight*(.55+.19*Math.sin(u*Math.PI)),.95,true);
   }
   // Meridians follow the same m-fold symmetry as the ring surfaces.
   for(let k=0;k<m;k++){
     const p=[],a=k/m*TAU;for(let j=0;j<=38;j++)p.push(proj(possestPoint(j/38,a,angle,m,fl,tw)));
     path(p,color(.84),weight*.67,.9);
   }
 }
 function guides(x,y,r){
   if(s.guide<=0)return;
   for(const rr of [.52,1,1.14]){
     const p=[];for(let i=0;i<=100;i++){const a=i/100*TAU;p.push([x+r*rr*Math.cos(a),y-r*rr*Math.sin(a)*ca])}
     path(p,'#d6cbaa',s.guide/100*.42,.64,true);
   }
   path([[x,y-r*.98*sa],[x,y+r*.98*sa]],'#d6cbaa',s.guide/100*.34,.7);
 }
 function exposure(x,y,r){
   const seconds=s.exposure/1000,span=TAU*speed.trueHz*seconds;
   if(span<1e-8){rotor(x,y,r,theta);return}
   // Reduce repeated symmetric turns to one representative period for a stable finite quadrature.
   // Whole-period contribution and the residual interval have separate weights.
   const period=TAU/m,cycles=Math.floor(span/period),rem=span-cycles*period;
   const wholeWeight=cycles*period/span,remWeight=rem/span;
   const groups=[];
   if(cycles>0)groups.push([period,wholeWeight,true]);
   if(rem>1e-9)groups.push([rem,remWeight,false]);
   for(const [width,weight,whole] of groups){
     const n=Math.max(3,Math.round(s.samples*weight));
     // Consecutive full periods are equivalent by symmetry. The phase of the remainder
     // is anchored to the actual trailing shutter interval ending at theta.
     for(let i=0;i<n;i++){const angle=theta-width*(i+.5)/n;rotor(x,y,r,angle,weight/n*2.45)}
   }
 }
 function label(x,y,main,detail){
   ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.9;
   ctx.textAlign='center';ctx.font=Math.round(10*dpr)+'px monospace';ctx.fillStyle='#e5d8c0';ctx.fillText(main,x,y);
   ctx.globalAlpha=.7;ctx.font=Math.round(9*dpr)+'px monospace';ctx.fillText(detail,x,y+13*dpr);
   ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';
 }
 if(s.display===3){
   const vertical=h>w,r=Math.min(w,h)*.215*s.zoom/100;
   const panes=vertical?[[centerX,h*.27],[centerX,h*.71]]:[[w*.26,centerY],[w*.74,centerY]];
   for(let i=0;i<2;i++){
     const [x,y]=panes[i];ctx.save();
     ctx.beginPath();if(vertical)ctx.rect(0,i*h/2,w,h/2);else ctx.rect(i*w/2,0,w/2,h);ctx.clip();
     guides(x,y,r);rotor(x,y,r,i?aliasTheta:theta);
     const labelY=vertical?((i+1)*h/2-26*dpr):Math.min(h-30*dpr,centerY+r*1.24+8*dpr);
     label(x,labelY,i?'APPARENT MOTION':'TRUE ROTATION',i?(speed.alias===0?'AT REST':(speed.alias*60).toFixed(1)+' rpm'):(speed.trueHz*60).toFixed(1)+' rpm');
     ctx.restore();
   }
 }else{
   const r=scale*.94;guides(centerX,centerY,r);
   if(s.display===1)exposure(centerX,centerY,r);
   else rotor(centerX,centerY,r,s.display===2?aliasTheta:theta);
 }
 const signed=(speed.alias>0?'+':'')+(speed.alias*60).toFixed(1);
 return 'TRUE '+(speed.trueHz*60).toFixed(1)+' RPM · APPARENT '+signed+' RPM'+(speed.alias===0?' · RESONANCE':'');
}

// A bounded deterministic rolling sketch; curvature is per unit traveled distance,
// not an attempt at solving an actual non-spherical rigid body's contact forces.
const globiGame={throws:[],current:null,dragging:false},globiCache=new Map();
const globiStart=[0,-.985],globiRadius=1.05;
function globiRoll(config){
 const v0=config.power/100*1.90,drag=.48+config.friction/100*1.18,T=v0/drag,steps=Math.max(1,Math.min(600,Math.ceil(T*110)));
 const points=[{x:globiStart[0],y:globiStart[1],heading:Math.PI/2+config.aim*Math.PI/180,t:0,distance:0}];
 let x=globiStart[0],y=globiStart[1],heading=points[0].heading,distance=0;
 const ecc=config.eccentricity/100,wobble=config.wobble/100;
 const bend=ecc*(.42+config.spin/100*2.75);
 const dt=T/steps;
 for(let i=0;i<steps;i++){
   const time=(i+.5)*dt,v=Math.max(0,v0-drag*time),ds=v*dt;
   const k=bend+ecc*wobble*1.60*Math.sin((distance+ds*.5)*(7+Math.abs(config.spin/100)*7)+config.spin*.032);
   const da=k*ds;heading+=da*.5;x+=Math.cos(heading)*ds;y+=Math.sin(heading)*ds;heading+=da*.5;distance+=ds;
   points.push({x,y,heading,t:(i+1)*dt,distance});
 }
 const end=points[points.length-1],dist=Math.hypot(end.x,end.y),score=dist>globiRadius?0:clamp(10-Math.floor(dist/globiRadius*10),1,10);
 return {points,duration:T,score,dist,launch:{...config}};
}
function globiCached(config){
 const key=['power','aim','eccentricity','spin','friction','wobble'].map(k=>config[k]).join(':');
 if(globiCache.has(key))return globiCache.get(key);
 const roll=globiRoll(config);if(globiCache.size>=96)globiCache.delete(globiCache.keys().next().value);globiCache.set(key,roll);return roll;
}
function globiFinish(){
 if(globiGame.current){globiGame.throws.push(globiGame.current.roll);if(globiGame.throws.length>24)globiGame.throws.shift();globiGame.current=null}
}
function globiClear(){
 globiGame.throws=[];globiGame.current=null;globiGame.dragging=false;
}
function updateGlobiUI(){
 const show=active.id==='globi';$('globi-actions').style.display=show?'':'none';
 if(show)$('globi-auto').setAttribute('aria-pressed',String(!!s.driver));
}
function globiSetControl(key){
 const input=$('control-'+key),out=$('value-'+key),p=active.params.find(p=>p.name===key);
 if(input)input.value=s[key];if(out)out.textContent=p?.format?p.format(s[key]):s[key];
}
function globiThrow(){
 if(active.id!=='globi')return;globiFinish();globiGame.dragging=false;s.driver=0;
 globiGame.current={roll:globiRoll(s),start:time};
 globiSetControl('driver');updateGlobiUI();invalidate();
 if(!playing){playing=true;updatePlay();invalidate()}status('Throw launched. Drag on the target to aim another, or adjust the controls.');
}
function globiAim(e){
 if(active.id!=='globi')return;
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const currentScale=unit*s.zoom/100;
 const x=((e.clientX-rect.left)/rect.width*w-centerX)/currentScale;
 const y=(centerY-(e.clientY-rect.top)/rect.height*h)/currentScale;
 const dx=x-globiStart[0],dy=y-globiStart[1],distance=Math.hypot(dx,dy);
 if(distance>.015){
   let a=Math.atan2(dy,dx)-Math.PI/2;a=((a+Math.PI)%TAU+TAU)%TAU-Math.PI;
   s.aim=clamp(Math.round(a*180/Math.PI),-90,90);
   // The straight-line aiming distance estimates the energy needed; bias may curve it away.
   const resistance=.48+s.friction/100*1.18;
   s.power=clamp(Math.round(Math.sqrt(2*resistance*distance)/1.9*100),0,100);
 }
 s.driver=0;globiGame.dragging=true;globiSetControl('aim');globiSetControl('power');globiSetControl('driver');updateGlobiUI();invalidate();
}
function globiAutoConfig(config,sequence){
 const f=config.variation/100,phase=sequence*2.399963229728653;
 return {...config,
   power:clamp(config.power+f*27*Math.sin(phase*.79),0,100),
   aim:clamp(config.aim+f*86*Math.sin(phase),-90,90),
   eccentricity:clamp(config.eccentricity+f*30*Math.cos(phase*1.31),0,100),
   spin:clamp(config.spin+f*100*Math.sin(phase*.47+1),-100,100),
   wobble:clamp(config.wobble+f*22*Math.cos(phase*.66),0,100)};
}
function globi(t){
 const view=([x,y])=>[centerX+x*scale,centerY-y*scale],glow=.35+s.glow*.65/100;
 const [sx,sy]=view(globiStart),[cx,cy]=view([0,0]);
 if(s.board>0){
   for(let i=10;i>=1;i--){const r=scale*globiRadius*i/10;ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.globalAlpha=s.board/100*(i===10?.70:.32)*glow;ctx.strokeStyle=color((10-i)/10*.70+.1);ctx.lineWidth=Math.max(.45,dpr*s.stroke/100*(i===10?1.3:.68));ctx.stroke()}
   dot(cx,cy,2.8*dpr,'#fff7d5',s.board/100*.9);dot(sx,sy,2*dpr,'#d5b879',s.board/100*.7);
 }
 function trace(roll,elapsed,alpha,ball=false){
   const count=roll.points.length,vs=roll.duration>1e-12?clamp(elapsed/roll.duration,0,1)*(count-1):count-1;
   const index=Math.floor(vs),frac=vs-index,p=roll.points[index],q=roll.points[Math.min(index+1,count-1)];
   const end={x:mix(p.x,q.x,frac),y:mix(p.y,q.y,frac),heading:mix(p.heading,q.heading,frac),distance:mix(p.distance,q.distance,frac)};
   const pts=roll.points.slice(0,index+1).map(p=>view([p.x,p.y]));pts.push(view([end.x,end.y]));
   const hue=roll.score*.071+.13,c=color(hue);
   path(pts,c,alpha*.11,4.4);path(pts,c,alpha*.78,1.25);
   const [x,y]=view([end.x,end.y]);
   if(ball){
     const r=scale*.045,e=roll.launch.eccentricity/100,a=end.heading+end.distance*12,points=[];
     for(let i=0;i<=54;i++){const z=i/54*TAU,rad=r*(1-e*.25*Math.exp(-((Math.cos(z)-1)**2)*7));points.push([x+rad*Math.cos(z+a),y-rad*Math.sin(z+a)])}
     path(points,'#fdf1ca',.93,1.4,true);dot(x,y,r*.14,c,.9);
   }else if(vs>=count-1)dot(x,y,Math.max(.8,dpr*1.45),c,alpha*.8);
 }
 let info='';
 if(s.driver){
   const interval=mix(2.8,.65,s.cadence/100),now=t,epoch=Math.floor(now/interval);
   for(let i=s.count-1;i>=0;i--){
     const index=epoch-i,roll=globiCached(globiAutoConfig(s,index)),elapsed=now-index*interval;
     trace(roll,elapsed,mix(.19,.92,1-i/Math.max(1,s.count-1)),i===0);
   }
   info=s.count+' ROLLING HISTORIES · AUTOMATIC';
 }else{
   const traces=globiGame.throws.slice(-s.count);
   for(let i=0;i<traces.length;i++)trace(traces[i],traces[i].duration,mix(.22,.74,(i+1)/Math.max(1,traces.length)));
   const activeRoll=globiGame.current;
   if(activeRoll){const elapsed=Math.max(0,time-activeRoll.start);trace(activeRoll.roll,elapsed,.98,true);info=elapsed>=activeRoll.roll.duration?'SCORE '+activeRoll.roll.score+'/10 · DISTANCE '+activeRoll.roll.dist.toFixed(2):'ROLLING…'}
   else info='AIM & ROLL';
   if(s.preview>0||globiGame.dragging){
     const preview=globiCached(s),p=preview.points.map(p=>view([p.x,p.y]));ctx.save();ctx.setLineDash([3*dpr,5*dpr]);path(p,'#cbb4ef',Math.max(s.preview/100,globiGame.dragging?.9:0)*.55,.8);ctx.restore();
     const end=preview.points[preview.points.length-1];let [x,y]=view([end.x,end.y]);dot(x,y,2.2*dpr,'#d3baf3',Math.max(.2,s.preview/100)*.7);
   }
   if(!activeRoll){ctx.beginPath();ctx.arc(sx,sy,scale*.045,0,TAU);ctx.strokeStyle='#f7dca6';ctx.globalAlpha=.8;ctx.lineWidth=Math.max(.6,dpr);ctx.stroke()}
   info+=' · '+traces.length+' STORED';
 }
 ctx.globalAlpha=1;return info;
}
// Figura U: the triadic hierarchy of De coniecturis.
// Each parent sphere contains three nonintersecting child spheres. The layout
// interpolates between collinear and equilateral centers, with an exact
// packing scale recomputed from the farthest center and closest pair.
function figuraUPacking(amount,gap){
 const q=clamp(amount,0,1),a=[[0,1,0],[-Math.sqrt(3)/2*q,-.5*q,0],[Math.sqrt(3)/2*q,mix(-1,-.5,q),0]];
 const A=Math.max(...a.map(p=>Math.hypot(...p)));
 const D=Math.min(Math.hypot(...a[0].map((v,i)=>v-a[1][i])),Math.hypot(...a[1].map((v,i)=>v-a[2][i])),Math.hypot(...a[2].map((v,i)=>v-a[0][i])));
 const maxR=D/(2*A+D),r=maxR*(1-clamp(gap,0,1)*.48);
 // Preserve the tangent packing centers; reducing the radii opens a gap.
 return {r,centers:a.map(p=>p.map(v=>v*(1-maxR)/A))};
}
function figuraURotate([x,y,z],ax,ay,az){
 let c=Math.cos(az),d=Math.sin(az);[x,y]=[x*c-y*d,x*d+y*c];
 c=Math.cos(ax);d=Math.sin(ax);[y,z]=[y*c-z*d,y*d+z*c];
 c=Math.cos(ay);d=Math.sin(ay);[x,z]=[x*c+z*d,-x*d+z*c];return [x,y,z];
}
function figuraUNodes(config,t){
 const depth=config.depth,dim=config.dimension/100,tw=config.twist/100;
 const q=clamp(config.layout/100+config.breathe/100*.32*Math.sin(t*.64),0,1);
 const packing=figuraUPacking(q,config.gap/100),nodes=[{p:[0,0,0],r:1,level:0,addr:[],angles:[0,0,0],parent:-1}];
 for(let i=0;i<nodes.length;i++){
   const n=nodes[i];if(n.level>=depth)continue;
   const l=n.level,branch=n.addr.reduce((v,d)=>v*3+d,0);
   // Orthogonal rotations preserve the exact distances used in packing.
   const phase=t*.32+l*1.14+branch*1.618;
   const angles=[dim*(.48+l*.19)*Math.sin(phase),dim*.79*Math.cos(phase*.83),tw*(l*.73+.42*Math.sin(phase))];
   for(let j=0;j<3;j++){
     const off=figuraURotate(packing.centers[j],...angles);
     nodes.push({p:n.p.map((v,k)=>v+n.r*off[k]),r:n.r*packing.r,level:l+1,addr:[...n.addr,j],angles,parent:i});
   }
 }
 return {nodes,q,ratio:packing.r};
}
function figuraU(t){
 const {nodes,ratio}=figuraUNodes(s,t),dim=s.dimension/100,rad=scale*1.08;
 const yrot=s.yaw+dim*(.38+t*.13),xrot=s.pitch+dim*.26;
 const view=p=>{const [x,y,z]=figuraURotate(p,xrot,yrot,0);return [centerX+x*rad,centerY-y*rad,z]};
 const screen=nodes.map(n=>view(n.p)),selected=s.choir-1,second=Math.floor(selected/3),third=selected%3;
 const matches=n=>n.level===2?n.addr[1]===second:n.level>=3?n.addr[1]===second&&n.addr[2]===third:false;
 const corr=s.correspondence/100;
 // Draw the correspondence across all three major worlds, not just one branch.
 if(corr>0&&s.depth>=2){
   const level=Math.min(3,s.depth),hits=nodes.map((n,i)=>({n,i})).filter(({n})=>n.level===level&&matches(n));
   path(hits.map(({i})=>screen[i]),color(.93),corr*.5,1.4);
 }
 if(s.veins>0){
   const lines=s.veins/100;
   for(let wld=0;wld<3;wld++){
     ctx.beginPath();
     for(let i=1;i<nodes.length;i++){
       const n=nodes[i];if(n.addr[0]!==wld||n.r*rad<2*dpr)continue;
       const a=screen[n.parent],b=screen[i];ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
     }
     ctx.strokeStyle=color(.1+wld*.34);ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.7);ctx.globalAlpha=lines*.32;ctx.stroke();
   }
 }
 const sorted=nodes.map((n,i)=>({n,i})).sort((a,b)=>screen[a.i][2]-screen[b.i][2]);
 for(const {n,i} of sorted){
   const [x,y,z]=screen[i],r=n.r*rad,level=n.level;if(r<.75*dpr)continue;
   const highlight=matches(n)?corr:0;
   const hue=level===0?.94:.08+n.addr[0]*.31+n.level*.075+(n.addr.at(-1)-1)*.047;
   const c=color(hue),alpha=clamp(.42+.50*(1-level/(s.depth+1))+.32*highlight,0,1);
   const weight=(level===0?1.5:level===1?1.4:1.05)+highlight*.7;
   if(level>0&&r>4*dpr&&s.skin>0){
     // Translucent colored rim lighting, bounded to the sphere's silhouette.
     const glow=ctx.createRadialGradient(x,y,r*.2,x,y,r);
     const clear=c.replace('rgb(','rgba(').replace(')',',0)');
     glow.addColorStop(0,clear);glow.addColorStop(.60,clear);glow.addColorStop(.91,c);glow.addColorStop(1,clear);
     ctx.globalAlpha=s.skin/100*(.12+.14*highlight)*(level===1?1.0:.72);
     ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
   }
   ctx.globalAlpha=alpha*(.35+.65*s.glow/100);ctx.strokeStyle=c;ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*weight);
   // An orthographic silhouette of a sphere is always a true circle.
   ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.stroke();
   if(level>0&&highlight>.01&&r>3*dpr){ctx.globalAlpha=highlight*.16;ctx.fillStyle=c;ctx.fill();}
   ctx.globalAlpha=1;
   if(r>6*dpr&&dim>.01&&s.shells>0){
     const segments=r>26*dpr?36:18,meridians=r>14*dpr?s.shells:1;
     for(let k=0;k<meridians;k++){
       const points=[],az=k*Math.PI/meridians+t*.13;
       const ca=Math.cos(az),sa=Math.sin(az);
       for(let j=0;j<=segments;j++){
         const a=j/segments*TAU;
         const v=figuraURotate([Math.cos(a)*ca,Math.sin(a),Math.cos(a)*sa],...n.angles);
         points.push(view(n.p.map((p,k)=>p+n.r*v[k])));
       }
       path(points,c,dim*(.43+highlight*.27)/(1+meridians*.14),.85);
     }
   }
   if(r>4*dpr&&highlight>.05)dot(x,y,Math.max(1.2*dpr,Math.min(r*.095,3.5*dpr)),color(.89),highlight*.85);
 }
 ctx.globalAlpha=1;
 const counts=Array.from({length:s.depth+1},(_,i)=>3**i).join(' → ');
 return counts+' · '+nodes.length+' SPHERES · r/R '+ratio.toFixed(3)+(corr>.01?' · CHOIR '+s.choir:'');
}

// Mensura: analytic Gaussian projections and discrete filtered backprojection.
// A finite, modern measurement experiment, not a historical Cusan instrument.
const mensuraCache=new Map(),mensuraN=112;
function mensuraSources(config){
 let state=(config.seed+1)*2654435761>>>0;
 const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 return Array.from({length:config.sources},(_,i)=>{
   const a=i/config.sources*TAU+rand()*.7,dist=.15+.40*rand();
   return {x:dist*Math.cos(a),y:dist*Math.sin(a),sx:.105+.165*rand(),sy:.070+.105*rand(),theta:rand()*TAU,amp:.6+.65*rand()};
 });
}
function mensuraDensity(sources,x,y){
 let total=0;
 for(const g of sources){
   const dx=x-g.x,dy=y-g.y,c=Math.cos(g.theta),v=Math.sin(g.theta),u=dx*c+dy*v,z=-dx*v+dy*c;
   total+=g.amp*Math.exp(-.5*(u*u/(g.sx*g.sx)+z*z/(g.sy*g.sy)));
 }
 return total;
}
function mensuraProjection(sources,angle,offset){
 let total=0,c=Math.cos(angle),v=Math.sin(angle);
 for(const g of sources){
   const d=angle-g.theta,k=Math.cos(d),l=Math.sin(d),variance=g.sx*g.sx*k*k+g.sy*g.sy*l*l;
   const mean=g.x*c+g.y*v;
   total+=g.amp*Math.sqrt(TAU)*g.sx*g.sy/Math.sqrt(variance)*Math.exp(-.5*(offset-mean)**2/variance);
 }
 return total;
}
function mensuraScan(config,sources,center,pass){
 const M=config.views,K=config.detectors,ds=3.2/(K-1),span=config.angleSpan*Math.PI/180,result=[];
 let noiseState=(config.seed+1)*11213+pass*7919;
 const rand=()=>{noiseState=(Math.imul(noiseState,1664525)+1013904223)>>>0;return noiseState/4294967296};
 for(let j=0;j<M;j++){
   const angle=center+((j+.5)/M-.5)*span,raw=Float32Array.from({length:K},(_,i)=>mensuraProjection(sources,angle,-1.6+i*ds));
   const peak=Math.max(...raw);
   if(config.noise>0)for(let k=0;k<K;k++)raw[k]=Math.max(0,raw[k]+(rand()+rand()+rand()-1.5)*peak*config.noise/100*.42);
   // Approximate the inverse Fourier transform of the ramp filter. Zero
   // padding beyond the detector aperture is implicit in the finite sum.
   const ramp=new Float32Array(K);
   for(let i=0;i<K;i++){
     let value=raw[i]/(4*ds*ds);
     for(let j=0;j<K;j++){const k=i-j;if(k%2!==0)value-=raw[j]/(Math.PI*Math.PI*k*k*ds*ds)}
     ramp[i]=value*ds;
   }
   const smooth=config.smoothing/100,filtered=Float32Array.from(ramp,(v,k)=>mix(v,(ramp[Math.max(0,k-1)]+2*v+ramp[Math.min(K-1,k+1)])/4,smooth));
   result.push({a:angle,c:Math.cos(angle),v:Math.sin(angle),raw,filtered,peak,ds});
 }
 return result;
}
function mensuraBackproject(scans,N){
 const field=new Float32Array(N*N),K=scans[0].filtered.length,ds=scans[0].ds;
 // Scale finite quadrature to a half-turn; for a limited angle this is a
 // normalized partial reconstruction, not a claim of a complete inversion.
 const weight=Math.PI/scans.length;
 for(const scan of scans){
   for(let y=0;y<N;y++){
     const yy=1-2*(y+.5)/N,base=(yy*scan.v+1.6)/ds;
     for(let x=0;x<N;x++){
       const f=base+(-1+2*(x+.5)/N)*scan.c/ds,k=Math.floor(f);
       if(k>=0&&k<K-1)field[y*N+x]+=mix(scan.filtered[k],scan.filtered[k+1],f-k)*weight;
     }
   }
 }
 return field;
}
function mensuraData(config){
 const key=['sources','seed','views','detectors','angleSpan','angle','noise','smoothing'].map(k=>config[k]).join('/');
 if(mensuraCache.has(key)){const d=mensuraCache.get(key);mensuraCache.delete(key);mensuraCache.set(key,d);return d}
 const source=mensuraSources(config),N=mensuraN,angle=config.angle*Math.PI/180;
 const scansA=mensuraScan(config,source,angle,0),scansB=mensuraScan(config,source,angle+Math.PI/2,1);
 const a=mensuraBackproject(scansA,N),b=mensuraBackproject(scansB,N),truth=new Float32Array(N*N),difference=new Float32Array(N*N),fused=new Float32Array(N*N);
 let peak=.001,err=0,norm=0;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const i=y*N+x;truth[i]=mensuraDensity(source,-1+2*(x+.5)/N,1-2*(y+.5)/N);peak=Math.max(peak,truth[i]);difference[i]=Math.abs(a[i]-b[i]);fused[i]=(a[i]+b[i])*.5;
   err+=(a[i]-b[i])**2;norm+=truth[i]**2;
 }
 const d={source,a,b,truth,difference,fused,scansA,scansB,peak,N,disagreement:Math.sqrt(err/Math.max(1e-9,norm))*100,images:new Map(),contours:new Map()};
 mensuraCache.set(key,d);if(mensuraCache.size>6)mensuraCache.delete(mensuraCache.keys().next().value);return d;
}
function mensuraImage(d,mode,palette){
 const key=mode+'/'+palette;if(d.images.has(key))return d.images.get(key);
 const c=document.createElement('canvas');c.width=d.N;c.height=d.N;const g=c.getContext('2d');if(!g)return null;
 const img=g.createImageData(d.N,d.N),rgb=v=>color(v).match(/\d+/g).map(Number);
 const ca=rgb(.12),cb=rgb(.75),ct=rgb(.39),neg=rgb(.94);
 const blend=(base,amount)=>{let f=Math.max(0,amount);return base.map(v=>v*f)};
 for(let i=0;i<d.a.length;i++){
   const x=(i%d.N+.5)/d.N*2-1,y=(Math.floor(i/d.N)+.5)/d.N*2-1;
   const fade=clamp((.995-Math.hypot(x,y))/.14,0,1);
   let A=d.a[i]/d.peak,B=d.b[i]/d.peak,T=d.truth[i]/d.peak;
   // Tone mapping and circular edge fade are purely visual. Metrics use
   // unmodified signed reconstructions over the entire square.
   const intensity=v=>Math.pow(clamp(v,0,1.6),.72);
   let values=[];
   if(mode===0)values=[blend(ca,intensity(A)),blend(cb,intensity(B)),blend(neg,intensity(Math.max(0,-A,-B))*.52)];
   else if(mode===1)values=[blend(ca,intensity(A)),blend(neg,intensity(-A)*.65)];
   else if(mode===2)values=[blend(cb,intensity(B)),blend(neg,intensity(-B)*.65)];
   else if(mode===3)values=[blend(ca,intensity(Math.max(0,A-B))),blend(cb,intensity(Math.max(0,B-A)))];
   else values=[blend(ct,intensity(T))];
   const sum=[0,1,2].map(k=>values.reduce((v,a)=>v+a[k],0)),max=Math.max(1,...sum),alpha=clamp(max/255*fade*1.1,0,1);
   for(let k=0;k<3;k++)img.data[4*i+k]=clamp(sum[k]/max*255,0,255);
   img.data[4*i+3]=Math.round(alpha*255);
 }
 g.putImageData(img,0,0);d.images.set(key,c);if(d.images.size>5)d.images.delete(d.images.keys().next().value);return c;
}
function mensuraContours(d,key){
 if(d.contours.has(key))return d.contours.get(key);
 const f=d[key],N=d.N,levels=[.12,.24,.40,.60,.82].map(v=>v*d.peak),out=[];
 for(const target of levels){
   const points=[];
   for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){
     const corners=[[x,y,f[y*N+x]],[x+1,y,f[y*N+x+1]],[x+1,y+1,f[(y+1)*N+x+1]],[x,y+1,f[(y+1)*N+x]]],hits=[];
     for(let j=0;j<4;j++){
       const p=corners[j],q=corners[(j+1)%4];
       if((p[2]>=target)===(q[2]>=target))continue;
       const u=(target-p[2])/(q[2]-p[2]);hits.push([mix(p[0],q[0],u),mix(p[1],q[1],u)]);
     }
     for(let j=0;j+1<hits.length;j+=2){
       const a=hits[j],b=hits[j+1];
       if(Math.hypot((a[0]+.5)/N*2-1,(a[1]+.5)/N*2-1)<.985&&Math.hypot((b[0]+.5)/N*2-1,(b[1]+.5)/N*2-1)<.985)points.push([a,b]);
     }
   }
   out.push(points);
 }
 d.contours.set(key,out);return out;
}
function mensura(t){
 const d=mensuraData(s),mode=s.display,rad=scale*.99,ref=s.reference/100,scan=s.beams/100;
 // Angle of the canvas itself changes independently from measured data.
 const rot=s.yaw+Math.sin(s.pitch)*.6;
 ctx.save();ctx.translate(centerX,centerY);ctx.rotate(rot);ctx.translate(-centerX,-centerY);
 const raster=mensuraImage(d,mode,s.palette);
 if(raster){ctx.globalAlpha=.25+.7*s.glow/100;ctx.imageSmoothingEnabled=true;ctx.drawImage(raster,centerX-rad,centerY-rad,rad*2,rad*2);ctx.globalAlpha=1}
 function contours(key,c,opacity){
   if(opacity<.01)return;
   const groups=mensuraContours(d,key);
   groups.forEach((segments,i)=>{
     ctx.beginPath();for(const [a,b] of segments){ctx.moveTo(centerX+((a[0]+.5)/d.N*2-1)*rad,centerY+((a[1]+.5)/d.N*2-1)*rad);ctx.lineTo(centerX+((b[0]+.5)/d.N*2-1)*rad,centerY+((b[1]+.5)/d.N*2-1)*rad)}
     ctx.strokeStyle=c;ctx.globalAlpha=opacity*(.42+.12*i)*(.4+.6*s.glow/100);ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.8);ctx.stroke();
   });ctx.globalAlpha=1;
 }
 const cA=color(.12),cB=color(.75),cT=color(.39),lines=s.contours/100;
 if(mode===0||mode===1)contours('a',cA,lines);
 if(mode===0||mode===2)contours('b',cB,lines);
 if(mode===3)contours('difference',color(.93),lines);
 if(mode===4||ref>0)contours('truth',cT,mode===4?lines:ref*.8);
 if(scan>0&&mode!==4){
   const passes=mode===1?[[d.scansA,cA]]:mode===2?[[d.scansB,cB]]:[[d.scansA,cA],[d.scansB,cB]];
   for(const [scans,c] of passes){
     const index=((Math.floor(t*2.2)%scans.length)+scans.length)%scans.length;
     for(let j=0;j<scans.length;j++){
       const b=scans[j],normal=[b.c,-b.v],tangent=[-b.v,-b.c],rim=rad*1.08;
       const focus=j===index;
       // Each detector plot shows actual line integral amplitude. The
       // selected angular sample projects luminous chords into the object.
       const plot=b.raw.map(v=>v/Math.max(.001,b.peak)),step=Math.max(1,Math.floor(plot.length/20)),points=[];
       for(let k=0;k<plot.length;k+=step){
         const off=(-1.6+k*b.ds),v=plot[k];if(Math.abs(off)>1.0)continue;
         const rr=rim+rad*.13*v,ax=normal[0]*rr+tangent[0]*off*rad*.36,ay=normal[1]*rr+tangent[1]*off*rad*.36;
         points.push([centerX+ax,centerY+ay]);
       }
       if(focus||j%Math.max(1,Math.floor(scans.length/18))===0)path(points,c,scan*(focus?.85:.15),focus?1.7:.7);
       if(!focus)continue;
       for(let k=0;k<plot.length;k+=step){
         const off=-1.6+k*b.ds;if(Math.abs(off)>.98)continue;
         const span=Math.sqrt(1-off*off)*rad,px=centerX+normal[0]*off*rad,py=centerY+normal[1]*off*rad;
         path([[px-tangent[0]*span,py-tangent[1]*span],[px+tangent[0]*span,py+tangent[1]*span]],c,scan*(.035+.3*plot[k]),.7);
       }
     }
   }
 }
 if(s.beams>0){ctx.globalAlpha=.15*scan;ctx.strokeStyle=color(.9);ctx.lineWidth=dpr;ctx.beginPath();ctx.arc(centerX,centerY,rad*1.035,0,TAU);ctx.stroke();ctx.globalAlpha=1}
 ctx.restore();
 return s.views+' VIEWS × 2 · '+s.angleSpan+'° EACH · A/B Δ '+d.disagreement.toFixed(1)+'% RMS';
}

// Amoebae: sampling the actual zeros of A*w^2+B(z)*w+C(z), with Laurent
// coefficients in z. Log and Arg are two distinct images of those zeros.
const amoebaCache=new Map(),amoebaResolution=200;
const amoAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],amoMul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],amoAbs=a=>Math.hypot(...a);
function amoDiv(a,b){const q=b[0]*b[0]+b[1]*b[1];return q>1e-28?[(a[0]*b[0]+a[1]*b[1])/q,(a[1]*b[0]-a[0]*b[1])/q]:null}
const amoPolar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
function amoebaTerms(config,t=0){
 const phase=config.phaseB*Math.PI/180,phaseC=config.phaseC*Math.PI/180,drift=config.drift/100;
 const defs=[[0,1,config.bZero,0],[0,2,config.quadratic,0],[-1,1,config.bMinus,-phase],[1,1,config.bPlus,phase],
 [0,0,config.cZero,phaseC],[-1,0,config.cMinus,-phaseC*.7],[1,0,config.cPlus,phaseC*.45],
 [-2,0,config.cFarMinus,phaseC*1.7+Math.PI*.3],[2,0,config.cFarPlus,-phaseC*1.3-Math.PI*.22]];
 return defs.filter(d=>d[2]>0).map(([i,j,a,p],k)=>({i,j,amp:a/100,p:p+(i===0&&j===1?0:drift*.9*Math.sin(t*.68+k*1.73))}));
}
function amoebaCoeffs(terms,x,theta){
 let A=[0,0],B=[0,0],C=[0,0];
 for(const m of terms){
   const v=amoPolar(m.amp*Math.exp(m.i*x),m.p+m.i*theta);
   if(m.j===2)A=amoAdd(A,v);else if(m.j===1)B=amoAdd(B,v);else C=amoAdd(C,v);
 }
 return {A,B,C};
}
function amoebaRoots({A,B,C}){
 if(amoAbs(A)<1e-12){const root=amoDiv([-C[0],-C[1]],B);return root?[root]:[]}
 const b2=amoMul(B,B),ac=amoMul(A,C),disc=[b2[0]-4*ac[0],b2[1]-4*ac[1]],sqrt=amoPolar(Math.sqrt(amoAbs(disc)),Math.atan2(disc[1],disc[0])*.5);
 const q1=[-B[0]+sqrt[0],-B[1]+sqrt[1]],q2=[-B[0]-sqrt[0],-B[1]-sqrt[1]],q=amoAbs(q1)>=amoAbs(q2)?q1:q2;
 // Larger numerator avoids catastrophic cancellation; Vieta supplies the
 // other root. When both roots are zero they do not belong to (C*)^2.
 const u=amoDiv(q,[2*A[0],2*A[1]]);if(!u||amoAbs(u)<1e-14)return [];
 const v=amoDiv(C,amoMul(A,u));return v?[u,v]:[u];
}
function amoebaTropical(terms,R){
 const out=[];
 for(let i=0;i<terms.length;i++)for(let j=i+1;j<terms.length;j++){
   const p=terms[i],q=terms[j],a=p.i-q.i,b=p.j-q.j,c=Math.log(p.amp/q.amp),len=Math.hypot(a,b);
   if(len<1e-12)continue;
   const x=-c*a/(len*len),y=-c*b/(len*len),dx=-b/len,dy=a/len;
   let lo=-Infinity,hi=Infinity,ok=true;
   // All inequalities have the form m*t+k >= 0 on the equality line.
   const clip=(m,k)=>{if(Math.abs(m)<1e-12){if(k< -1e-9)ok=false;return}const v=-k/m;if(m>0)lo=Math.max(lo,v);else hi=Math.min(hi,v)};
   clip(dx,x+R);clip(-dx,R-x);clip(dy,y+R);clip(-dy,R-y);
   for(const v of terms){const aa=p.i-v.i,bb=p.j-v.j;clip(aa*dx+bb*dy,Math.log(p.amp/v.amp)+aa*x+bb*y)}
   if(ok&&Number.isFinite(lo)&&Number.isFinite(hi)&&hi-lo>1e-8)out.push({a:[x+lo*dx,y+lo*dy],b:[x+hi*dx,y+hi*dy],p,q});
 }
 return out;
}
function amoebaGrid(N){
 return {N,counts:new Float32Array(N*N),c:new Float32Array(N*N),v:new Float32Array(N*N)};
}
function amoebaSplat(grid,x,y,hue,periodic=false){
 const N=grid.N;if(!periodic&&(x<0||x>1||y<0||y>1))return;
 const px=x*N-.5,py=y*N-.5,ix=Math.floor(px),iy=Math.floor(py),fx=px-ix,fy=py-iy,cc=Math.cos(hue*TAU),vv=Math.sin(hue*TAU);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   let xx=ix+i,yy=iy+j;const weight=(i?fx:1-fx)*(j?fy:1-fy);
   if(periodic){xx=(xx+N)%N;yy=(yy+N)%N}else if(xx<0||xx>=N||yy<0||yy>=N)continue;
   const k=yy*N+xx;grid.counts[k]+=weight;grid.c[k]+=weight*cc;grid.v[k]+=weight*vv;
 }
}
function amoebaData(config,t){
 const tick=config.drift>0?Math.floor(t*3)/3:0,
 key=['quadratic','bZero','bMinus','bPlus','cZero','cMinus','cPlus','cFarMinus','cFarPlus','phaseB','phaseC','range','samples','colorBy','drift'].map(k=>config[k]).join('/')+'/'+tick;
 if(amoebaCache.has(key)){const d=amoebaCache.get(key);amoebaCache.delete(key);amoebaCache.set(key,d);return d}
 const terms=amoebaTerms(config,tick),N=amoebaResolution,R=config.range,log=amoebaGrid(N),arg=amoebaGrid(N);
 const nx=Math.round(148+config.samples*.7),nt=Math.round(72+config.samples*2.2);let count=0,inside=0;
 for(let ix=0;ix<nx;ix++){
   const x=-R+2*R*(ix+.5)/nx;
   for(let j=0;j<nt;j++){
     const theta=TAU*(j+.5+(ix%2)*.5)/nt,roots=amoebaRoots(amoebaCoeffs(terms,x,theta));
     roots.forEach((root,k)=>{
       const mag=amoAbs(root);if(mag<1e-14||!Number.isFinite(mag))return;
       const y=Math.log(mag),phi=Math.atan2(root[1],root[0]);
       let hue=config.colorBy===0?theta/TAU:config.colorBy===1?phi/TAU:config.colorBy===2?.1+k*.55:.5+x/(2*R);
       count++;
       if(Math.abs(y)<=R){amoebaSplat(log,(x+R)/(2*R),(R-y)/(2*R),hue);inside++}
       // Coamoeba angles are toroidal: density wraps at the chart edges.
       const au=((theta/TAU)%1+1)%1,av=((.5-phi/TAU)%1+1)%1;
       amoebaSplat(arg,au,av,config.colorBy===3?clamp(.5+y/(2*R),0,1):hue,true);
     });
   }
 }
 const d={terms,R,log,arg,count,inside,trop:amoebaTropical(terms,R),images:new Map()};
 amoebaCache.set(key,d);while(amoebaCache.size>4)amoebaCache.delete(amoebaCache.keys().next().value);return d;
}
function amoebaRaster(d,kind,config,t){
 const orbit=Math.floor((t*config.orbit/100*.035%1+1)%1*24),key=[kind,config.palette,config.density,orbit].join('/');
 if(d.images.has(key))return d.images.get(key);
 const g=d[kind],N=g.N,c=document.createElement('canvas');c.width=N;c.height=N;const cx=c.getContext('2d');if(!cx)return null;
 const img=cx.createImageData(N,N),cols=Array.from({length:96},(_,i)=>color(i/96+orbit/24).match(/\d+/g).map(Number));
 const gain=(.35+config.density/100*2.5)*N*N/Math.max(1,kind==='log'?d.inside:d.count);
 for(let k=0;k<g.counts.length;k++){
   const n=g.counts[k];if(n<.00001)continue;
   const hue=(Math.atan2(g.v[k],g.c[k])/TAU+1)%1,coh=clamp(Math.hypot(g.v[k],g.c[k])/n,0,1),rgb=cols[Math.min(95,Math.floor(hue*96))];
   const intensity=1-Math.exp(-Math.sqrt(n*gain)*.74);
   // Phase cancellation is represented by reduced saturation, not an
   // imaginary phase of the polynomial at its own zeros.
   for(let j=0;j<3;j++)img.data[k*4+j]=Math.round(mix(210,rgb[j],.52+.48*coh));
   img.data[k*4+3]=Math.round(255*intensity);
 }
 cx.putImageData(img,0,0);d.images.set(key,c);while(d.images.size>5)d.images.delete(d.images.keys().next().value);return c;
}
function amoebae(t){
 const d=amoebaData(s,t),R=d.R,mode=s.display,rad=scale*1.11,rot=s.yaw;
 const map=(x,y)=>[centerX+x/R*rad,centerY-y/R*rad];
 const pal=v=>color(v+t*s.orbit/100*.035);
 const isArg=mode===3,isLoft=mode===4;
 if(!isLoft){
   ctx.save();ctx.translate(centerX,centerY);ctx.rotate(rot);ctx.translate(-centerX,-centerY);
   ctx.beginPath();ctx.rect(centerX-rad,centerY-rad,2*rad,2*rad);ctx.clip();
   if(mode!==2){
     const bmp=amoebaRaster(d,isArg?'arg':'log',s,t);
     if(bmp){ctx.globalAlpha=.40+.58*s.glow/100;ctx.imageSmoothingEnabled=true;ctx.drawImage(bmp,centerX-rad,centerY-rad,2*rad,2*rad);ctx.globalAlpha=1}
   }
   if(!isArg&&mode!==0&&s.skeleton>0){
     for(const edge of d.trop){
       const hue=(edge.p.i+edge.p.j+4)*.11;
       path([map(...edge.a),map(...edge.b)],pal(hue),s.skeleton/100,mode===2?2.2:1.55);
       for(const pt of [edge.a,edge.b])if(Math.abs(pt[0])<R-1e-5&&Math.abs(pt[1])<R-1e-5){const [x,y]=map(...pt);dot(x,y,2*dpr,pal(hue),s.skeleton/100*.9)}
     }
   }
   // Actual zero traces at fixed arg(z) in the log chart. Size-order branch
   // switching can be discontinuous, so never draw across a large jump.
   if(!isArg&&mode!==2&&s.threads>0){
     const n=s.threads,steps=120;
     for(let j=0;j<n;j++){
       const angle=j/n*TAU+t*.22,paths=[[],[]],last=[null,null];
       const flush=k=>{if(paths[k].length>1)path(paths[k],pal(j/n+k*.25),.48,.86);paths[k]=[]};
       for(let k=0;k<=steps;k++){
         const x=-R+2*R*k/steps,roots=amoebaRoots(amoebaCoeffs(d.terms,x,angle));
         for(let b=0;b<2;b++){
           const val=roots[b],y=val?Math.log(amoAbs(val)):Infinity;
           if(!Number.isFinite(y)||Math.abs(y)>R||last[b]!==null&&Math.abs(y-last[b])>R*.17){flush(b)}
           if(Number.isFinite(y)&&Math.abs(y)<=R)paths[b].push(map(x,y));
           last[b]=Number.isFinite(y)?y:null;
         }
       }
       flush(0);flush(1);
     }
   }
   if(s.guides>0){
     const opacity=s.guides/100*.45;
     const divisions=isArg?4:Math.max(2,Math.round(R));
     for(let j=0;j<=divisions;j++){
       const v=-R+2*R*j/divisions;
       path([map(v,-R),map(v,R)],pal(.88),opacity*.4,.6);path([map(-R,v),map(R,v)],pal(.88),opacity*.4,.6);
     }
     path([map(-R,-R),map(R,-R),map(R,R),map(-R,R)],pal(.86),opacity,1,true);
   }
   ctx.restore();
 }else{
   // A phase-as-height art projection, not a faithful embedding of the
   // complex surface. Each point still comes from a genuine zero.
   const n=Math.max(12,s.threads*3),steps=100,depth=s.lift/100,ry=t*.12+.54,rx=.38;
   for(let j=0;j<n;j++){
     const theta=j/n*TAU+t*.15,lines=[[],[]],last=[null,null];
     const flush=k=>{if(lines[k].length>1)path(lines[k],pal(j/n+k*.23),.65,.9);lines[k]=[]};
     for(let i=0;i<=steps;i++){
       const x=-R+2*R*i/steps,roots=amoebaRoots(amoebaCoeffs(d.terms,x,theta));
       for(let k=0;k<2;k++){
         const w=roots[k],y=w?Math.log(amoAbs(w)):Infinity;
         if(!Number.isFinite(y)||Math.abs(y)>R||last[k]!==null&&Math.abs(y-last[k])>R*.17)flush(k);
         if(Number.isFinite(y)&&Math.abs(y)<=R){const phi=Math.atan2(w[1],w[0]);lines[k].push(project([x/R*1.02,y/R*1.02,depth*Math.sin(phi+theta*.5)*.9],ry,rx))}
         last[k]=Number.isFinite(y)?y:null;
       }
     }flush(0);flush(1);
   }
   if(s.skeleton>0)for(const edge of d.trop)path([project([edge.a[0]/R,edge.a[1]/R,0],ry,rx),project([edge.b[0]/R,edge.b[1]/R,0],ry,rx)],pal(.9),s.skeleton/100*.6,1.15);
 }
 return d.terms.length+' MONOMIALS · '+d.count.toLocaleString('en-US')+' ZERO SAMPLES · '+['LOG IMAGE','LOG + TROPICAL','TROPICAL','ARG IMAGE','PHASE LIFT'][mode];
}

// Maxima / Minima: exact Fourier eigenmodes on a flat, periodic 2-torus.
// The mode-bloom envelope is a designed artistic feedback, not an identity
// between extrema or a solution of a reaction-diffusion PDE.
const spectralBasisCache=new Map();
function spectralBasis(seed,limit,count,extra=false){
 const key=[seed,limit,count,+extra].join('/');
 if(spectralBasisCache.has(key))return spectralBasisCache.get(key);
 let state=(seed+1)*2654435761>>>0;
 const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const options=[],high=extra?limit+5:limit;
 for(let kx=0;kx<=high;kx++)for(let ky=-high;ky<=high;ky++){
   if(kx===0&&ky<=0)continue;
   const r=Math.hypot(kx,ky);
   if(r>high+.01||r<1||extra&&r<=limit)continue;
   options.push({kx,ky,r,rank:rand()+.035*r,phase:rand()*TAU,rate:.17+rand()*.85,weight:.55+rand()*.65});
 }
 options.sort((a,b)=>a.rank-b.rank);
 const result=options.slice(0,count);
 spectralBasisCache.set(key,result);while(spectralBasisCache.size>24)spectralBasisCache.delete(spectralBasisCache.keys().next().value);return result;
}
function spectralModes(config,t){
 const cycle=config.cycle/100,basePolarity=config.polarity/100*(cycle>0?Math.cos(t*cycle*.66):1);
 const bloom=(1-config.pressure/100)+config.pressure/100*Math.exp(-((basePolarity*basePolarity)/.075));
 const sign=config.inverse?-1:1,flow=config.flow/100,decay=config.decay/100*1.45,bias=config.bias/100;
 const base=spectralBasis(config.seed,config.frequency,config.modes),extra=spectralBasis(config.injectSeed,config.frequency,config.extraModes,true);
 let norm=0;
 const make=(list,isExtra)=>list.map(m=>{
   const direction=(m.kx*m.kx-m.ky*m.ky)/(m.r*m.r),w=m.weight*Math.pow(m.r, -decay)*mix(1,.24+.76*Math.abs(.5+.5*direction),bias);
   const amplitude=w*(isExtra?config.injection/100*bloom:basePolarity)*sign;
   const phi=m.phase+flow*t*m.rate*(isExtra?-1:1);
   norm+=w*w*(isExtra?(config.injection/100)**2:1)*.5;
   return {...m,a:amplitude,phi};
 });
 const modes=[...make(base,false),...make(extra,true)];
 return {modes,reference:Math.max(.001,Math.sqrt(norm)),basePolarity,bloom,baseCount:base.length,extraCount:extra.length};
}
function spectralAt(modes,x,y){
 let u=0,gx=0,gy=0,xx=0,xy=0,yy=0;
 for(const m of modes){
   const ph=m.kx*x+m.ky*y+m.phi,c=m.a*Math.cos(ph),v=-m.a*Math.sin(ph);
   u+=c;gx+=m.kx*v;gy+=m.ky*v;xx-=m.kx*m.kx*c;xy-=m.kx*m.ky*c;yy-=m.ky*m.ky*c;
 }
 return {u,gx,gy,xx,xy,yy};
}
function spectralGrid(modes,N){
 const L=N*N,u=new Float32Array(L),gx=new Float32Array(L),gy=new Float32Array(L),xx=new Float32Array(L),xy=new Float32Array(L),yy=new Float32Array(L),step=TAU/N;
 for(const m of modes){
   if(Math.abs(m.a)<1e-12)continue;
   const k=m.kx,l=m.ky,cd=Math.cos(k*step),sd=Math.sin(k*step),k2=k*k,l2=l*l,kl=k*l;
   for(let y=0;y<N;y++){
     let phase=l*y*step+m.phi,c=Math.cos(phase)*m.a,v=Math.sin(phase)*m.a;
     for(let x=0;x<N;x++){
       const i=y*N+x;u[i]+=c;gx[i]-=k*v;gy[i]-=l*v;xx[i]-=k2*c;xy[i]-=kl*c;yy[i]-=l2*c;
       const next=c*cd-v*sd;v=v*cd+c*sd;c=next;
     }
   }
 }
 let min=Infinity,max=-Infinity;for(const v of u){if(v<min)min=v;if(v>max)max=v}
 return {N,u,gx,gy,xx,xy,yy,min,max};
}
const spectralWrap=x=>((x%TAU)+TAU)%TAU;
function spectralCritical(modes,grid,reference){
 const {N,gx,gy}=grid,step=TAU/N,roots=[];
 if(grid.max-grid.min<reference*1e-8)return roots;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const x1=(x+1)%N,y1=(y+1)%N,i=y*N+x,j=y*N+x1,k=y1*N+x,l=y1*N+x1;
   if(Math.min(gx[i],gx[j],gx[k],gx[l])>0||Math.max(gx[i],gx[j],gx[k],gx[l])<0||Math.min(gy[i],gy[j],gy[k],gy[l])>0||Math.max(gy[i],gy[j],gy[k],gy[l])<0)continue;
   let px=(x+.5)*step,py=(y+.5)*step,valid=true;
   for(let it=0;it<9;it++){
     const p=spectralAt(modes,px,py),det=p.xx*p.yy-p.xy*p.xy;
     if(Math.hypot(p.gx,p.gy)<reference*1e-7)break;
     if(Math.abs(det)<reference*reference*1e-13){valid=false;break}
     const dx=(p.yy*p.gx-p.xy*p.gy)/det,dy=(p.xx*p.gy-p.xy*p.gx)/det,mag=Math.hypot(dx,dy);
     if(!Number.isFinite(mag)||mag>step*5){valid=false;break}
     px-=dx;py-=dy;
   }
   if(!valid)continue;
   px=spectralWrap(px);py=spectralWrap(py);
   const p=spectralAt(modes,px,py),det=p.xx*p.yy-p.xy*p.xy,trace=p.xx+p.yy;
   if(Math.hypot(p.gx,p.gy)>reference*1e-5||Math.abs(det)<reference*reference*1e-9)continue;
   const kind=det<0?0:trace>0?1:2; // saddle / minimum / maximum
   if(roots.some(r=>Math.hypot(Math.min(Math.abs(r.x-px),TAU-Math.abs(r.x-px)),Math.min(Math.abs(r.y-py),TAU-Math.abs(r.y-py)))<step*.27))continue;
   roots.push({x:px,y:py,z:p.u,kind});
   if(roots.length>=640)return roots;
 }
 return roots;
}
let spectralCanvas=null,spectralContext=null;
function spectralHue(mode,u,gx,gy,xx,xy,yy,ref,shift){
 if(mode===2){
   const trace=xx+yy,det=xx*yy-xy*xy,mag=Math.hypot(xx-yy,2*xy);
   return (det<0?.42+.17*Math.tanh((xx-yy)/(mag+.001)):trace>0?.71:.12)+shift;
 }
 if(mode===3)return Math.atan2(gy,gx)/TAU+shift;
 return .5+.38*Math.tanh(u/(ref*1.4))+shift;
}
function spectralRaster(g,mode,reference,config,t,invert=1){
 const N=g.N;
 if(!spectralCanvas){spectralCanvas=document.createElement('canvas');spectralContext=spectralCanvas.getContext('2d')}
 if(!spectralContext)return null;
 if(spectralCanvas.width!==N)spectralCanvas.width=N;if(spectralCanvas.height!==N)spectralCanvas.height=N;
 const image=spectralContext.createImageData(N,N),cols=Array.from({length:128},(_,i)=>color(i/128).match(/\d+/g).map(Number));
 const shift=t*config.paletteOrbit/100*.024,cont=config.contours/100,bands=config.bands,shade=config.shade/100,
 flat=(g.max-g.min)/reference<1e-7;
 for(let i=0;i<g.u.length;i++){
   const u=g.u[i]*invert,gx=g.gx[i]*invert,gy=g.gy[i]*invert,xx=g.xx[i]*invert,xy=g.xy[i]*invert,yy=g.yy[i]*invert;
   const hue=(spectralHue(mode,u,gx,gy,xx,xy,yy,reference,shift)%1+1)%1;
   const rgb=cols[Math.min(127,Math.floor(128*hue))];
   const q=u/reference;
   // Contour spacing is fixed in reference units, not renormalized as
   // the field flattens; no fabricated activity at the zero field.
   const level=q*bands*.45,dist=Math.abs(level-Math.round(level)),gradient=Math.hypot(gx,gy)/reference*TAU/N*bands*.45;
   const edge=flat?0:Math.exp(-Math.pow(dist/Math.max(.025,gradient*.57),2))*cont*.12;
   const light=.5+.5*(-.55*gx+.83*gy)/Math.sqrt(gx*gx+gy*gy+reference*reference);
   const fine=mode===2?Math.tanh(Math.hypot(xx-yy,2*xy)/reference*.055):mode===3?Math.tanh(Math.hypot(gx,gy)/reference*.28):Math.tanh(Math.abs(q)*.70);
   const opacity=flat?0.08:clamp(.35+.36*fine+edge*.45,0,1);
   for(let j=0;j<3;j++)image.data[i*4+j]=Math.round(clamp(rgb[j]*(.58+shade*light*.50)+edge*95,0,255));
   image.data[i*4+3]=Math.round(opacity*255);
 }
 spectralContext.putImageData(image,0,0);return spectralCanvas;
}
function spectralLandscape(t){
 const data=spectralModes(s,t),{modes,reference}=data,view=s.display,N=Math.round(68+s.resolution*.68),g=spectralGrid(modes,N);
 const roots=s.markers>0?spectralCritical(modes,g,reference):[],counts=[0,0,0];for(const r of roots)counts[r.kind]++;
 const hue=(mode,p,sign=1)=>spectralHue(mode,p.u*sign,p.gx*sign,p.gy*sign,p.xx*sign,p.xy*sign,p.yy*sign,reference,t*s.paletteOrbit/100*.024);
 const markerColor=k=>k===0?color(.40):k===1?color(.72):color(.11);
 let contourLines=null;
 const mapContours=()=>{
   if(contourLines)return contourLines;
   const bins=Array.from({length:16},()=>[]),n=Math.round(46+s.resolution*.24),f=spectralGrid(modes,n),delta=reference/(s.bands*.45);
   if(f.max-f.min>reference*1e-7)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
     const x1=(x+1)%n,y1=(y+1)%n,values=[f.u[y*n+x],f.u[y*n+x1],f.u[y1*n+x1],f.u[y1*n+x]],lo=Math.ceil(Math.min(...values)/delta),hi=Math.floor(Math.max(...values)/delta);
     if(lo>hi)continue;
     const vertices=[[x,y],[x+1,y],[x+1,y+1],[x,y+1]];
     for(let l=lo;l<=hi;l++){
       const level=l*delta,hits=[];
       for(let e=0;e<4;e++){
         const e1=(e+1)%4,a=values[e],b=values[e1];if((a>=level)===(b>=level))continue;
         const t=(level-a)/(b-a),p=vertices[e],q=vertices[e1];hits.push([mix(p[0],q[0],t)/n,mix(p[1],q[1],t)/n]);
       }
       for(let k=0;k+1<hits.length;k+=2)bins[((l%16)+16)%16].push([hits[k],hits[k+1]]);
     }
   }
   contourLines=bins;return bins;
 };
 const drawMap=(cx,cy,rad,mode,sign=1)=>{
   const p=spectralRaster(g,mode,reference,s,t,sign);
   if(p){ctx.globalAlpha=.50+.48*s.glow/100;ctx.imageSmoothingEnabled=true;ctx.drawImage(p,cx-rad,cy-rad,2*rad,2*rad);ctx.globalAlpha=1}
   const map=(x,y)=>[cx+(x/TAU*2-1)*rad,cy+(y/TAU*2-1)*rad];
   if(s.contours>0){const bins=mapContours();
     for(let k=0;k<bins.length;k++){
       if(!bins[k].length)continue;ctx.beginPath();for(const [a,b] of bins[k]){ctx.moveTo(cx+(a[0]*2-1)*rad,cy+(a[1]*2-1)*rad);ctx.lineTo(cx+(b[0]*2-1)*rad,cy+(b[1]*2-1)*rad)}
       ctx.strokeStyle=color((sign*k+16)%16/16+t*s.paletteOrbit/100*.024);ctx.globalAlpha=s.contours/100*.75*(.45+.55*s.glow/100);ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.74);ctx.stroke();
     }ctx.globalAlpha=1;
   }
   if(s.markers>0)for(const r of roots){
     const k=sign<0&&r.kind!==0?3-r.kind:r.kind,[x,y]=map(r.x,r.y),size=Math.max(1.5*dpr,Math.min(4*dpr,rad*.014)),alpha=s.markers/100*.85;
     if(k===0){path([[x-size,y],[x+size,y]],markerColor(k),alpha,.85);path([[x,y-size],[x,y+size]],markerColor(k),alpha,.85)}
     else{ctx.globalAlpha=alpha;ctx.strokeStyle=markerColor(k);ctx.lineWidth=Math.max(.5,dpr*s.stroke/100);ctx.beginPath();ctx.arc(x,y,size,0,TAU);ctx.stroke();ctx.globalAlpha=1;dot(x,y,size*.42,markerColor(k),alpha)}
   }
 };
 if(view!==1){
   if(view===4){
     // Side by side on wide artboards, stacked on portrait artboards.
     const wide=w>=h,rad=Math.min(scale*.62,(wide?w:h)*.22,Math.min(w,h)*.43);
     if(wide){drawMap(centerX-rad*1.10,centerY,rad,0,1);drawMap(centerX+rad*1.10,centerY,rad,0,-1)}
     else{drawMap(centerX,centerY-rad*1.10,rad,0,1);drawMap(centerX,centerY+rad*1.10,rad,0,-1)}
   }else{
     const rad=scale*1.08;
     ctx.save();ctx.translate(centerX,centerY);ctx.rotate(s.yaw);ctx.translate(-centerX,-centerY);drawMap(centerX,centerY,rad,view);ctx.restore();
   }
 }else{
   const n=Math.round(33+s.resolution*.22),meshData=spectralGrid(modes,n),points=[],bins=Array.from({length:24},()=>({faces:[],lines:[]}));
   const ry=t*.105+.46,rx=.72,zoom=.77,amp=s.height/100*.92;
   const lift=u=>Math.tanh(u/reference*.68)*amp;
   const proj=(x,y,u)=>project([(x/TAU*2-1)*zoom,lift(u),(y/TAU*2-1)*zoom],ry,rx);
   // Use the exact Fourier field for the mesh; the periodic edges coincide
   // in field values though this view cuts the torus into a square chart.
   for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){
     const X=x/n*TAU,Y=y/n*TAU,i=(y%n)*n+x%n,p={u:meshData.u[i],gx:meshData.gx[i],gy:meshData.gy[i],xx:meshData.xx[i],xy:meshData.xy[i],yy:meshData.yy[i]},P=proj(X,Y,p.u);
     points.push({p:P,h:((hue(s.meshColor===0?0:s.meshColor===1?2:3,p)%1+1)%1),u:p.u});
   }
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){
     const i=y*(n+1)+x,a=points[i],b=points[i+1],c=points[i+n+2],d=points[i+n+1],bin=Math.min(23,Math.floor(a.h*24));
     bins[bin].faces.push([a.p,b.p,c.p,d.p]);bins[bin].lines.push([a.p,b.p],[a.p,d.p]);
     if(x===n-1)bins[bin].lines.push([b.p,c.p]);if(y===n-1)bins[bin].lines.push([d.p,c.p]);
   }
   for(let j=0;j<bins.length;j++){
     const c=color((j+.5)/24),b=bins[j];
     if(s.surface>0){ctx.beginPath();for(const face of b.faces){ctx.moveTo(face[0][0],face[0][1]);for(let k=1;k<4;k++)ctx.lineTo(face[k][0],face[k][1]);ctx.closePath()}
       ctx.globalAlpha=s.surface/100*.19*(.4+.6*s.glow/100);ctx.fillStyle=c;ctx.fill();}
     if(s.mesh>0){ctx.beginPath();for(const [a,end] of b.lines){ctx.moveTo(a[0],a[1]);ctx.lineTo(end[0],end[1])}
       ctx.strokeStyle=c;ctx.globalAlpha=s.mesh/100*.62*(.35+.65*s.glow/100);ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.72);ctx.stroke();}
   }
   ctx.globalAlpha=1;
   // Actual level crossings along mesh edges form a second family of
   // terrain contours, not decorative stripes detached from the field.
   if(s.contours>0){
     const bins=Array.from({length:16},()=>[]),delta=reference/(s.bands*.45);
     if(g.max-g.min>reference*1e-7)for(let y=0;y<n;y++)for(let x=0;x<n;x++){
       const i=y*(n+1)+x,cs=[points[i],points[i+1],points[i+n+2],points[i+n+1]],lo=Math.ceil(Math.min(...cs.map(p=>p.u))/delta),hi=Math.floor(Math.max(...cs.map(p=>p.u))/delta);
       for(let h0=lo;h0<=hi;h0++){
         const level=h0*delta,hit=[];
         for(let e=0;e<4;e++){const a=cs[e],b=cs[(e+1)%4];if((a.u>=level)===(b.u>=level))continue;const f=(level-a.u)/(b.u-a.u);hit.push([mix(a.p[0],b.p[0],f),mix(a.p[1],b.p[1],f)])}
         for(let j=0;j+1<hit.length;j+=2)bins[((h0%16)+16)%16].push([hit[j],hit[j+1]]);
       }
     }
     for(let j=0;j<16;j++){ctx.beginPath();for(const [a,b] of bins[j]){ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1])}ctx.globalAlpha=s.contours/100*.56;ctx.strokeStyle=color(j/16+t*s.paletteOrbit/100*.024);ctx.lineWidth=Math.max(.4,dpr*s.stroke/100*.85);ctx.stroke()}
   }
   ctx.globalAlpha=1;
   for(const root of roots){const p=proj(root.x,root.y,root.z);dot(p[0],p[1],Math.max(1.2,2.2*dpr),markerColor(root.kind),s.markers/100*.85)}
 }
 return data.baseCount+' + '+data.extraCount+' MODES · RANGE '+(g.max-g.min).toFixed(2)+(s.markers>0?' · ↑'+counts[2]+' ↓'+counts[1]+' ◇'+counts[0]:'')+' · POLARITY '+(data.basePolarity*(s.inverse?-1:1)).toFixed(2);
}

// Sphaera Inversa: Descartes circle packing, FCC sphere packing, and exact
// inversion x -> K*x/|x|^2 relative to a selected pole. The generalized
// sphere equation a|x|² - 2 b·x + c = 0 retains the plane at a=0.
const invPackingCache=new Map();
function invPacking(config){
 const key=[config.family,config.depth].join('/');
 if(invPackingCache.has(key))return invPackingCache.get(key);
 let out=[];
 if(config.family===0){
   const make=(b,x,y)=>({bend:b,x:b*x,y:b*y}),initial=[make(-1,0,0),make(2,-.5,0),make(2,.5,0),make(3,0,2/3)],seen=new Set();
   const add=(d,level)=>{
     if(Math.abs(d.bend)<1e-10)return;
     const p=[d.x/d.bend,d.y/d.bend,0],r=1/d.bend,id=[...p,r].map(v=>v.toFixed(10)).join('/');
     if(seen.has(id))return;seen.add(id);out.push({p,r,level});
   };
   initial.forEach(d=>add(d,0));
   const recurse=(tuple,previous,depth)=>{
     if(depth>config.depth||out.length>=508)return;
     for(let i=0;i<4;i++){
       if(i===previous)continue;
       const old=tuple[i],sum=tuple.reduce((v,d,k)=>k===i?v:[v[0]+d.bend,v[1]+d.x,v[2]+d.y],[0,0,0]),reflected={bend:2*sum[0]-old.bend,x:2*sum[1]-old.x,y:2*sum[2]-old.y};
       if(Math.abs(reflected.bend)<1e-10)continue;
       add(reflected,depth);const next=tuple.slice();next[i]=reflected;recurse(next,i,depth+1);
     }
   };
   recurse(initial,-1,1);
 }else{
   // Integer parity-even points form the FCC lattice. Nearest-neighbor
   // distance sqrt(2)*step gives exact tangent equal spheres.
   const L=Math.min(config.depth,4),step=.92/Math.max(1,L),r=step/Math.sqrt(2);
   for(let x=-L;x<=L;x++)for(let y=-L;y<=L;y++)for(let z=-L;z<=L;z++){
     if((x+y+z)%2!==0||Math.hypot(x,y,z)>L+.35)continue;
     out.push({p:[x*step,y*step,z*step],r,level:Math.round(Math.hypot(x,y,z))});
   }
 }
 out.sort((a,b)=>Math.abs(b.r)-Math.abs(a.r)||a.p[0]-b.p[0]||a.p[1]-b.p[1]||a.p[2]-b.p[2]);
 invPackingCache.set(key,out);while(invPackingCache.size>10)invPackingCache.delete(invPackingCache.keys().next().value);return out;
}
function invPole(config,packing,t){
 const index=clamp(Math.round(config.focus),0,packing.length-1),selected=packing[index],r=Math.abs(selected.r),angle=config.angle*Math.PI/180;
 if(config.poleMode===0)return {p:[config.poleX/100,config.poleY/100,config.poleZ/100],selected,index};
 if(config.poleMode===1)return {p:selected.p.slice(),selected,index};
 const a=angle+(config.poleMode===3?t*.42*config.orbit/100:0),tilt=config.family===0?0:config.tilt*Math.PI/180,d=[Math.cos(a)*Math.cos(tilt),Math.sin(a)*Math.cos(tilt),Math.sin(tilt)];
 const factor=config.poleMode===2?1:config.distance/100;
 return {p:selected.p.map((v,i)=>v+d[i]*r*factor),selected,index};
}
function invEquation(sphere,pole,K,extent,invert){
 const d=sphere.p.map((v,i)=>v-pole[i]),q=d.reduce((a,v)=>a+v*v,0)-sphere.r*sphere.r;
 // Source is centered on the source chart origin in x and y, and on the
 // pole's z for its exact planar section. Inversion is pole-relative.
 if(!invert){
   const b=[sphere.p[0]*extent,sphere.p[1]*extent,d[2]*extent],c=sphere.p[0]**2+sphere.p[1]**2+d[2]**2-sphere.r*sphere.r;
   return {a:extent*extent,b,c,orientation:Math.sign(sphere.r),plane:false};
 }
 const exactPlane=Math.abs(q)<=1e-12*Math.max(1e-8,...d.map(v=>v*v),sphere.r*sphere.r);
 return {a:exactPlane?0:q*extent*extent,b:d.map(v=>K*v*extent),c:K*K,orientation:exactPlane?0:Math.sign(sphere.r*q),plane:exactPlane};
}
function invNormalize(e){
 const k=Math.max(Math.abs(e.a),Math.abs(e.c),...e.b.map(Math.abs),1e-30);
 return {...e,a:e.a/k,b:e.b.map(v=>v/k),c:e.c/k};
}
function invRotate([x,y,z],ax,ay,az=0){
 let c=Math.cos(az),s=Math.sin(az);[x,y]=[x*c-y*s,x*s+y*c];
 c=Math.cos(ay);s=Math.sin(ay);[x,z]=[x*c+z*s,-x*s+z*c];
 c=Math.cos(ax);s=Math.sin(ax);[y,z]=[y*c-z*s,y*s+z*c];return [x,y,z];
}
function invSphere(e){
 const {a,b,c}=e;if(a===0)return null;
 const disc=b.reduce((v,k)=>v+k*k,0)-a*c;
 if(disc<0)return null;
 return {p:b.map(v=>v/a),r:Math.sqrt(disc)/Math.abs(a)};
}
function invClipLine(bx,by,c,L=1){
 const d=bx*bx+by*by;if(d<1e-24)return [];
 const x=bx*c/(2*d),y=by*c/(2*d),vx=-by/Math.sqrt(d),vy=bx/Math.sqrt(d);
 let lo=-Infinity,hi=Infinity,ok=true;
 for(const [p,v] of [[x,vx],[y,vy]]){if(Math.abs(v)<1e-12){if(Math.abs(p)>L)ok=false;continue}const a=(-L-p)/v,b=(L-p)/v;lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b))}
 return ok&&lo<=hi?[[x+lo*vx,y+lo*vy],[x+hi*vx,y+hi*vy]]:[];
}
function invSection(e,z=0){
 const a=e.a,[bx,by,bz]=e.b,c=e.c+a*z*z-2*bz*z,disc=bx*bx+by*by-a*c;
 if(a===0)return {kind:'line',points:invClipLine(bx,by,c)};
 if(disc<=0)return {kind:'none'};
 const x=bx/a,y=by/a,r=Math.sqrt(disc)/Math.abs(a);
 if(!Number.isFinite(r))return {kind:'none'};
 if(r<4&&Math.abs(x)<6&&Math.abs(y)<6){
   if(Math.abs(x)-r>1.02||Math.abs(y)-r>1.02)return {kind:'none'};
   return {kind:'circle',x,y,r};
 }
 // Large spheres can be nearly planar in the chart. Solve the implicit
 // equation along the better-conditioned axis; never cap the radius.
 const swap=Math.abs(by)>Math.abs(bx),bu=swap?by:bx,bv=swap?bx:by,paths=[[],[]],result=[];
 const flush=k=>{if(paths[k].length>1)result.push(paths[k]);paths[k]=[]};
 let last=[null,null];
 for(let j=0;j<=160;j++){
   const v=-1.015+2.03*j/160,k=a*v*v-2*bv*v+c,D=bu*bu-a*k;
   if(D<0){flush(0);flush(1);last=[null,null];continue}
   const q=bu+(bu<0?-1:1)*Math.sqrt(D),roots=Math.abs(q)>1e-24?[q/a,k/q]:[(bu+Math.sqrt(D))/a,(bu-Math.sqrt(D))/a];
   for(let i=0;i<2;i++){
     const u=roots[i];if(!Number.isFinite(u)||Math.abs(u)>1.04||last[i]!==null&&Math.abs(u-last[i])>.24)flush(i);
     if(Number.isFinite(u)&&Math.abs(u)<=1.04)paths[i].push(swap?[v,u]:[u,v]);
     last[i]=Number.isFinite(u)?u:null;
   }
 }
 flush(0);flush(1);return {kind:'paths',paths:result};
}
function invChartLayout(config,pole){
 const R=config.radius/100,K=R*R,sourceExtent=1.12,chosen=Math.abs(pole.selected.r);
 const span=Math.pow(2,(config.span-50)/12),extent=config.fit&&config.poleMode!==0?Math.max(.00001,K/chosen*1.18*span):span;
 const wide=w>=h*.92,rad=Math.min(scale*1.04,(wide?w:h)*.228,Math.min(w,h)*.45);
 const full=scale*1.10,panels=config.display===2?(wide?[{cx:centerX-rad*1.08,cy:centerY,rad,invert:false},{cx:centerX+rad*1.08,cy:centerY,rad,invert:true}]:[{cx:centerX,cy:centerY-rad*1.08,rad,invert:false},{cx:centerX,cy:centerY+rad*1.08,rad,invert:true}]):[{cx:centerX,cy:centerY,rad:full,invert:config.display!==0}];
 return {panels,K,sourceExtent,extent};
}
function invHue(sphere,index,e,pole){
 if(s.colorBy===0)return e.orientation<0?.78:e.plane?.92:.13+.19*Math.tanh(Math.log(Math.abs(sphere.r))*-.5);
 if(s.colorBy===1)return (sphere.level*.15+.08);
 if(s.colorBy===2){const disc=e.b.reduce((v,k)=>v+k*k,0)-e.a*e.c,k=Math.abs(e.a)/Math.sqrt(Math.max(1e-24,disc));return .5+.25*Math.tanh(Math.log(Math.max(1e-12,k))*.7)}
 return index*.61803398875;
}
function sphaeraInversa(t){
 const packing=invPacking(s),pole=invPole(s,packing,t),layout=invChartLayout(s,pole),{K,sourceExtent,extent}=layout;
 const spatial=s.display===3,ry=.43+t*.11+s.yaw,rx=.30+s.pitch,ringCount=s.meridians,opacity=s.skin/100,sw=s.stroke/100;
 let planes=0,visible=0;
 if(!spatial){
   for(const panel of layout.panels){
     const {cx,cy,rad,invert}=panel,E=invert?extent:sourceExtent,map=([x,y])=>[cx+x*rad,cy-y*rad];
     ctx.save();ctx.beginPath();ctx.rect(cx-rad,cy-rad,2*rad,2*rad);ctx.clip();
     for(let i=0;i<packing.length;i++){
       const sphere=packing[i],e=invNormalize(invEquation(sphere,pole.p,K,E,invert)),section=invSection(e),selected=i===pole.index,hue=invHue(sphere,i,e,pole)+t*s.paletteOrbit/100*.025,c=color(hue);
       if(e.plane)planes++;
       const weight=selected?1.65:1,alpha=(.34+.52*s.glow/100)*(selected?1:.82);
       if(section.kind==='circle'){
         const px=cx+section.x*rad,py=cy-section.y*rad,R=section.r*rad;if(R<.6*dpr)continue;
         visible++;
         ctx.beginPath();ctx.arc(px,py,R,0,TAU);
         if(opacity>0&&R>4*dpr&&R<rad*3){
           const clear=c.replace('rgb(','rgba(').replace(')',',0)'),g=ctx.createRadialGradient(px,py,R*.15,px,py,R);
           g.addColorStop(0,clear);g.addColorStop(.68,clear);g.addColorStop(.92,c);g.addColorStop(1,clear);
           ctx.fillStyle=g;ctx.globalAlpha=opacity*.17;ctx.fill();
         }
         ctx.globalAlpha=alpha;ctx.strokeStyle=c;ctx.lineWidth=Math.max(.4,dpr*sw*weight*(R>9*dpr?1.05:.74));ctx.stroke();ctx.globalAlpha=1;
         if(s.rings>0&&R>9*dpr&&R<rad*2){
           // Additional interior rings are optical decoration, not members
           // of the original packing; their visibility has its own control.
           for(let j=1;j<=s.rings;j++){
             const r=R*(1-j/(s.rings+1)*.45),h2=hue+j*.043;
             ctx.beginPath();ctx.arc(px,py,r,0,TAU);ctx.strokeStyle=color(h2);ctx.globalAlpha=.10+.18*opacity;ctx.lineWidth=Math.max(.4,dpr*sw*.65);ctx.stroke();
           }ctx.globalAlpha=1;
         }
       }else if(section.kind==='line'&&section.points.length){visible++;path(section.points.map(map),c,1,2.0)}
       else if(section.kind==='paths'&&section.paths.length){visible++;for(const points of section.paths)path(points.map(map),c,alpha,weight)}
     }
     if(s.guides>0){
       const c=color(.9),a=s.guides/100*.55,point=invert?[0,0]:[pole.p[0]/E,pole.p[1]/E],q=map(point),R=s.radius/100/E*rad;
       ctx.globalAlpha=a;ctx.lineWidth=Math.max(.5,dpr*sw*.9);ctx.strokeStyle=c;ctx.setLineDash([4*dpr,5*dpr]);ctx.beginPath();ctx.arc(q[0],q[1],R,0,TAU);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
       path([[q[0]-6*dpr,q[1]],[q[0]+6*dpr,q[1]]],c,a,1.1);path([[q[0],q[1]-6*dpr],[q[0],q[1]+6*dpr]],c,a,1.1);
     }
     ctx.restore();
     if(layout.panels.length>1){ctx.globalAlpha=.7;ctx.fillStyle=color(.9);ctx.font=Math.max(10,11*dpr)+'px monospace';ctx.textAlign='center';ctx.fillText(invert?'INVERTED':'SOURCE',cx,cy-rad-8*dpr);ctx.globalAlpha=1}
   }
 }else{
   // Rotate the generalized sphere equation before slicing the finite
   // viewing box. Finite ordinary spheres receive true 3D meridians.
   const rad=scale*.94,projected=p=>[centerX+p[0]*rad,centerY-p[1]*rad],L=1;
   ctx.save();ctx.beginPath();ctx.rect(centerX-rad,centerY-rad,2*rad,2*rad);ctx.clip();
   for(let i=0;i<packing.length;i++){
     const sphere=packing[i],e=invNormalize(invEquation(sphere,pole.p,K,extent,true)),q={...e,b:invRotate(e.b,rx,ry)},sp=invSphere(q),hue=invHue(sphere,i,e,pole)+t*s.paletteOrbit/100*.025,c=color(hue);
     if(e.plane)planes++;
     if(sp&&sp.r<2.4&&sp.p.every(v=>Math.abs(v)<3.5)){
       const R=sp.r*rad;if(R<.6*dpr||sp.p.some(v=>Math.abs(v)-sp.r>L))continue;
       visible++;const [x,y]=projected(sp.p);
       ctx.beginPath();ctx.arc(x,y,R,0,TAU);ctx.strokeStyle=c;ctx.globalAlpha=(.36+.44*s.glow/100);ctx.lineWidth=Math.max(.4,dpr*sw*(i===pole.index?1.5:.88));ctx.stroke();ctx.globalAlpha=1;
       if(opacity>0&&R>4*dpr){ctx.globalAlpha=opacity*.12;ctx.fillStyle=c;ctx.fill();ctx.globalAlpha=1}
       if(R>5*dpr){
         const count=R>16*dpr?ringCount:Math.min(2,ringCount),segments=R>20*dpr?40:22;
         for(let j=0;j<count;j++){
           const points=[],phi=j/count*Math.PI;
           for(let k=0;k<=segments;k++){const a=k/segments*TAU,v=invRotate([Math.cos(a)*Math.cos(phi),Math.sin(a),Math.cos(a)*Math.sin(phi)],rx,ry);points.push(projected(v.map((v,i)=>sp.p[i]+v*sp.r)))}
           path(points,c,.32+.20*opacity,.72);
         }
       }
     }else{
       let hit=false;
       // At infinity: exact plane or large-sphere sections of a bounded
       // view box. Each still satisfies the generalized sphere equation.
       for(let j=0;j<=8;j++){
         const z=-1+j*.25,section=invSection(q,z),alpha=.27+j*.045;
         if(section.kind==='circle'&&section.r*rad>.7*dpr){hit=true;ctx.beginPath();ctx.arc(centerX+section.x*rad,centerY-section.y*rad,section.r*rad,0,TAU);ctx.globalAlpha=alpha;ctx.strokeStyle=c;ctx.lineWidth=Math.max(.4,dpr*sw);ctx.stroke();ctx.globalAlpha=1}
         else if(section.kind==='line'&&section.points.length){hit=true;path(section.points.map(projected),c,alpha,1.1)}
         else if(section.kind==='paths'&&section.paths.length){hit=true;for(const line of section.paths)path(line.map(projected),c,alpha,.85)}
         else if(e.plane&&Math.abs(q.b[0])+Math.abs(q.b[1])<1e-12&&Math.abs(q.c-2*q.b[2]*z)<1e-9){hit=true;path([[-1,-1],[1,-1],[1,1],[-1,1]].map(projected),c,.45,1,true)}
       }
       // A plane parallel to the screen has no line intersection for a
       // generic slice depth. Display its exact bounded face at z=c/(2bz).
       if(e.plane&&Math.abs(q.b[0])+Math.abs(q.b[1])<1e-12&&Math.abs(q.b[2])>1e-12&&Math.abs(q.c/(2*q.b[2]))<=1){
         hit=true;for(let j=0;j<=12;j++){const v=-1+j/6;path([[-1,v],[1,v]].map(projected),c,.5,.9);path([[v,-1],[v,1]].map(projected),c,.5,.9)}
       }
       if(hit)visible++;
     }
   }
   ctx.restore();
 }
 return packing.length+' SPHERES · '+visible+' VISIBLE · '+planes+' PLANES · POLE '+(pole.index+1)+' · R '+(s.radius/100).toFixed(2);
}
function updateInverseUI(){
 const is=active.id==='inversa';$('inversa-actions').style.display=is?'':'none';$('inversa-tools').style.display=is?'':'none';
 if(is){const max=invPacking(s).length-1;s.focus=clamp(Math.round(s.focus),0,max);$('control-focus').max=max;$('control-focus').value=s.focus;$('value-focus').textContent=String(s.focus+1);for(const [id,v] of inverseViews)$(id).setAttribute('aria-pressed',String(s.display===v));canvas.style.cursor=berylByMode[active.id].enabled&&berylByMode[active.id].move||s.display===0||s.display===2?'crosshair':'';canvas.setAttribute('aria-label',berylByMode[active.id].enabled&&berylByMode[active.id].move?'Drag to move the Beryllus lens.':s.display===0||s.display===2?'Source packing. Tap a source sphere to choose its center, or move a free pole.':'Inverted packing. Drag to rotate the spatial view.')}
}
function inversePointer(e){
 if(active.id!=='inversa'||s.display!==0&&s.display!==2)return false;
 const packing=invPacking(s),pole=invPole(s,packing,time+s.phase*Math.PI/180),p=invChartLayout(s,pole).panels[0],r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height;
 if(Math.abs(x-p.cx)>p.rad||Math.abs(y-p.cy)>p.rad)return false;
 const X=(x-p.cx)/p.rad*1.12,Y=-(y-p.cy)/p.rad*1.12;
 if(s.snap){
   let best=-1,score=Infinity;
   for(let i=0;i<packing.length;i++){const n=packing[i],d=Math.hypot(n.p[0]-X,n.p[1]-Y),r=Math.abs(n.r),dz=n.p[2]-pole.p[2];if(Math.abs(dz)>r)continue;const section=Math.sqrt(Math.max(0,r*r-dz*dz)),q=d/Math.max(section,.015);if(q<=1.08&&section<score){score=section;best=i}}
   if(best<0)for(let i=0;i<packing.length;i++){const n=packing[i],v=Math.hypot(n.p[0]-X,n.p[1]-Y,n.p[2]-pole.p[2]);if(v<score){score=v;best=i}}
   if(best>=0){s.focus=best;s.poleMode=1}
 }else{s.poleX=clamp(Math.round(X*100),-150,150);s.poleY=clamp(Math.round(Y*100),-150,150);s.poleZ=clamp(Math.round(pole.p[2]*100),-150,150);s.poleMode=0}
 for(const key of ['focus','poleMode','poleX','poleY','poleZ']){
   const param=active.params.find(p=>p.name===key),input=$('control-'+key),out=$('value-'+key);if(input)input.value=s[key];if(out)out.textContent=param.format?param.format(s[key]):s[key];
 }invalidate();return true;
}

const drawings={docta,coinc,trinitas,complicatio,circum,figp,murus,nexus,visio,quod,hopf,nonaliud,posse,possest,globi,figu:figuraU,mensura,amoeba:amoebae,spectral:spectralLandscape,inversa:sphaeraInversa};

// Beryllus is a non-destructive, per-instrument overlay. Only temporary parameter
// snapshots are rendered; stored parameters and the normal animation remain untouched.
function releaseBeryl(){if(berylLayer){berylLayer.width=1;berylLayer.height=1}berylLayer=null;berylContext=null}
function berylRangeText(){
 const L=berylByMode[active.id],p=active.params.find(d=>d.name===L.param)||active.params[0],fmt=v=>p.format?p.format(v):v;
 $('beryl-range').textContent='Minimum: '+fmt(p.min)+' · Maximum: '+fmt(p.max);
}
function berylPositionUI(){
 const L=berylByMode[active.id];
 for(const key of ['radius','x','y','bias']){$('beryl-'+key).value=L[key];$('beryl-'+key+'-out').textContent=L[key]+'%'}
}
function updateBerylUI(){
 const L=berylByMode[active.id],visible=L.enabled;
 $('beryl-toggle').setAttribute('aria-pressed',String(visible));$('beryl-toggle').textContent=visible?'◉ Beryllus on':'◉ Beryllus';
 $('beryl-controls').hidden=!visible;
 canvas.style.cursor=visible&&L.move||(active.id==='posse'||active.id==='globi')?'crosshair':'';
 canvas.setAttribute('aria-label',visible&&L.move?'Animated geometric artwork. Drag to move the Beryllus lens.':active.id==='posse'?'Possibility atlas. Drag to select latent coordinates.':active.id==='globi'?'Rolling target. Drag to aim and release to throw.':'Animated geometric artwork. Drag to change viewpoint.');
 if(!visible){releaseBeryl();return}
 $('beryl-param').replaceChildren(...active.params.map(p=>{const o=document.createElement('option');o.value=p.name;o.textContent=p.label;return o}));
 $('beryl-param').value=L.param;$('beryl-layers').value=L.layers;$('beryl-move').checked=L.move;
 berylPositionUI();berylRangeText();
}
function berylPointer(e){
 const L=berylByMode[active.id],r=canvas.getBoundingClientRect();
 if(!r.width||!r.height)return;
 L.x=clamp(Math.round((e.clientX-r.left)/r.width*100),0,100);L.y=clamp(Math.round((e.clientY-r.top)/r.height*100),0,100);
 berylPositionUI();invalidate();
}
function drawBeryllus(t){
 const L=berylByMode[active.id];if(!L.enabled)return false;
 const p=active.params.find(d=>d.name===L.param)||active.params[0],main=ctx,baseS=s,baseScale=scale;
 const x=w*L.x/100,y=h*L.y/100,r=Math.min(w,h)*L.radius/200;
 const left=Math.max(0,Math.floor(x-r-2)),top=Math.max(0,Math.floor(y-r-2));
 const right=Math.min(w,Math.ceil(x+r+2)),bottom=Math.min(h,Math.ceil(y+r+2));
 const bw=Math.max(1,right-left),bh=Math.max(1,bottom-top);
 if(!berylLayer){berylLayer=document.createElement('canvas');berylContext=berylLayer.getContext('2d',{alpha:true})}
 if(!berylContext){L.enabled=false;updateBerylUI();status('The Beryllus lens is unavailable on this browser.');return false}
 if(berylLayer.width!==bw)berylLayer.width=bw;if(berylLayer.height!==bh)berylLayer.height=bh;
 const bias=L.bias/100,half=L.layers===3?.66:1;
 const variants=[[p.min,(1-bias)*half],[p.max,bias*half]];
 if(L.layers===3)variants.splice(1,0,[baseS[p.name],.34]);
 let success=false;
 main.save();
 try{
   main.globalCompositeOperation='source-over';main.globalAlpha=1;
   main.beginPath();main.arc(x,y,r,0,TAU);main.clip();main.fillStyle='#0b0812';main.fillRect(left,top,bw,bh);
   // A single reusable, lens-sized transparent canvas keeps memory bounded.
   for(const [value,weight] of variants){
     if(weight<.001)continue;
     ctx=berylContext;s={...baseS,[p.name]:value};scale=baseScale;
     ctx.save();
     try{
       ctx.setTransform(1,0,0,1,-left,-top);ctx.clearRect(left,top,bw,bh);
       ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';ctx.lineJoin='round';ctx.lineCap='round';
       drawings[active.id](t);
     }finally{ctx.restore();ctx=main;s=baseS;scale=baseScale}
     main.globalCompositeOperation='lighter';main.globalAlpha=Math.sqrt(weight);main.drawImage(berylLayer,left,top);
   }
   success=true;
 }catch(err){
   L.enabled=false;status('The lens could not render this configuration; it has been turned off.');
   // Restore the normal art in the clipped region if a variant fails.
   ctx=main;s=baseS;scale=baseScale;main.globalCompositeOperation='source-over';main.globalAlpha=1;main.fillStyle='#07060d';main.fillRect(left,top,bw,bh);main.globalCompositeOperation='lighter';drawings[active.id](t);
 }finally{ctx=main;s=baseS;scale=baseScale;main.restore()}
 if(!success){releaseBeryl();updateBerylUI();return false}
 main.save();main.globalCompositeOperation='source-over';main.globalAlpha=.88;
 main.beginPath();main.arc(x,y,r,0,TAU);main.lineWidth=Math.max(1,dpr*1.3);main.strokeStyle='#e6d4a7';main.stroke();
 main.restore();return true;
}
function render(){if(!ctx||!w||!h)return;scale=unit*s.zoom/100;let t=time+s.phase*Math.PI/180;
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
 const fade=dirty?1:1-s.trails/100*.91;ctx.fillStyle='rgba(7,6,13,'+fade+')';ctx.fillRect(0,0,w,h);
 // A subdued vignette keeps the geometric light as the focal material.
 if(dirty||s.trails<12){const g=ctx.createRadialGradient(centerX,centerY,0,centerX,centerY,Math.max(w,h)*.7);g.addColorStop(0,'rgba(25,14,37,.40)');g.addColorStop(1,'rgba(7,6,13,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
 ctx.lineJoin='round';ctx.lineCap='round';ctx.globalCompositeOperation='lighter';
 const metric=drawings[active.id](t);ctx.globalCompositeOperation='source-over';const lensDrawn=drawBeryllus(t);$('metric').textContent=metric+(lensDrawn?' · BERYLLUS':'');$('clock').textContent=time.toFixed(2)+' s';dirty=false;
}
function frame(now){raf=0;if(document.hidden||!visible){last=0;return}if(!last)last=now;let dt=Math.min(.05,(now-last)/1000);last=now;if(playing){time+=dt*s.speed/55;render()}else if(dirty)render();if(playing||dirty)startLoop()}
function startLoop(){if(!raf&&!document.hidden&&visible&&ctx)raf=requestAnimationFrame(frame)}
$('play').onclick=()=>{playing=!playing;last=0;updatePlay();invalidate()};$('reset-view').onclick=()=>{s.yaw=0;s.pitch=0;s.zoom=95;renderUI();invalidate()};
$('reset').onclick=()=>{if(active.id==='globi')globiClear();berylByMode[active.id]=berylDefaults(active);stateByMode[active.id]=defaults(active);s=stateByMode[active.id];time=0;renderUI();invalidate();status('Instrument reset.')};
function setWitness(degrees){if(active.id!=='visio')return;s.view=degrees;s.orbit=0;s.yaw=0;s.pitch=0;renderUI();invalidate();status('Witness '+(degrees===0?'A':'B')+' · same geometry, perpendicular viewpoint.')}
$('witness-a').onclick=()=>setWitness(0);$('witness-b').onclick=()=>setWitness(90);
$('beryl-toggle').onclick=()=>{const L=berylByMode[active.id];L.enabled=!L.enabled;updateBerylUI();invalidate();status(L.enabled?'Beryllus on · drag to move the lens.':'Beryllus off.')};
$('beryl-param').onchange=e=>{const L=berylByMode[active.id];if(active.params.some(p=>p.name===e.target.value))L.param=e.target.value;berylRangeText();invalidate()};
$('beryl-layers').onchange=e=>{berylByMode[active.id].layers=Number(e.target.value)===3?3:2;invalidate()};
$('beryl-move').onchange=e=>{berylByMode[active.id].move=e.target.checked;canvas.style.cursor=e.target.checked||active.id==='posse'?'crosshair':'';canvas.setAttribute('aria-label',e.target.checked?'Animated geometric artwork. Drag to move the Beryllus lens.':'Animated geometric artwork. Drag to change viewpoint.');};
for(const key of ['radius','x','y','bias'])$('beryl-'+key).oninput=e=>{const L=berylByMode[active.id];L[key]=Number(e.target.value);berylPositionUI();invalidate()};
$('beryl-center').onclick=()=>{const L=berylByMode[active.id];L.x=L.y=50;berylPositionUI();invalidate()};
for(const [id,display] of [['posse-atlas',0],['posse-crystal',1],['posse-overlay',2]])$(id).onclick=()=>{if(active.id!=='posse')return;s.display=display;renderUI();invalidate();};
$('globi-throw').onclick=()=>globiThrow();
$('globi-clear').onclick=()=>{if(active.id!=='globi')return;globiClear();s.driver=0;globiSetControl('driver');updateGlobiUI();invalidate();status('Roll history cleared.')};
$('globi-auto').onclick=()=>{if(active.id!=='globi')return;globiFinish();s.driver=s.driver?0:1;globiSetControl('driver');updateGlobiUI();invalidate()};
$('figu-diagram').onclick=()=>{if(active.id!=='figu')return;Object.assign(s,{layout:0,dimension:0,depth:3,gap:0,twist:0,breathe:0,shells:0,skin:0,veins:0,correspondence:0,yaw:0,pitch:0});renderUI();invalidate();status('Diagram U · 1, 3, 9, 27 aligned circles.')};
$('figu-bloom').onclick=()=>{if(active.id!=='figu')return;for(const p of active.params)s[p.name]=p.value;s.yaw=0;s.pitch=0;renderUI();invalidate();status('Spatial bloom · the modern spherical interpretation.')};
function updateMensuraUI(){const is=active.id==='mensura';$('mensura-actions').style.display=is?'':'none';if(is)for(const [id,v] of [['mensura-overlay',0],['mensura-a',1],['mensura-b',2],['mensura-diff',3],['mensura-truth',4]])$(id).setAttribute('aria-pressed',String(s.display===v))}
for(const [id,v] of [['mensura-overlay',0],['mensura-a',1],['mensura-b',2],['mensura-diff',3],['mensura-truth',4]])$(id).onclick=()=>{if(active.id!=='mensura')return;s.display=v;renderUI();invalidate()};
const amoebaViews=[['amoeba-log',0],['amoeba-both',1],['amoeba-trop',2],['amoeba-arg',3],['amoeba-lift',4]];
function updateAmoebaUI(){const is=active.id==='amoeba';$('amoeba-actions').style.display=is?'':'none';$('amoeba-seeds').style.display=is?'':'none';if(is)for(const [id,v] of amoebaViews)$(id).setAttribute('aria-pressed',String(s.display===v))}
for(const [id,v] of amoebaViews)$(id).onclick=()=>{if(active.id!=='amoeba')return;s.display=v;renderUI();invalidate()};
const amoebaForms={
 'amoeba-cathedral':{quadratic:100,bZero:195,bMinus:150,bPlus:130,cZero:160,cMinus:30,cPlus:40,cFarMinus:26,cFarPlus:27,phaseB:36,phaseC:113},
 'amoeba-lattice':{quadratic:100,bZero:190,bMinus:130,bPlus:100,cZero:90,cMinus:175,cPlus:125,cFarMinus:8,cFarPlus:7,phaseB:87,phaseC:250},
 'amoeba-vesica':{quadratic:100,bZero:290,bMinus:50,bPlus:50,cZero:260,cMinus:60,cPlus:60,cFarMinus:8,cFarPlus:8,phaseB:36,phaseC:113},
 'amoeba-line':{quadratic:0,bZero:100,bMinus:0,bPlus:0,cZero:100,cMinus:0,cPlus:100,cFarMinus:0,cFarPlus:0,phaseB:0,phaseC:0}
};
for(const [id,form] of Object.entries(amoebaForms))$(id).onclick=()=>{if(active.id!=='amoeba')return;Object.assign(s,form);renderUI();invalidate();status('Polynomial coefficients replaced; appearance and view preserved.')};
const spectralViews=[['spectral-map',0],['spectral-terrain',1],['spectral-hessian',2],['spectral-gradient',3],['spectral-pair',4]];
function updateSpectralUI(){const is=active.id==='spectral';$('spectral-actions').style.display=is?'':'none';$('spectral-tools').style.display=is?'':'none';if(is){for(const [id,v] of spectralViews)$(id).setAttribute('aria-pressed',String(s.display===v));$('spectral-invert').setAttribute('aria-pressed',String(!!s.inverse));}}
for(const [id,v] of spectralViews)$(id).onclick=()=>{if(active.id!=='spectral')return;s.display=v;renderUI();invalidate()};
$('spectral-invert').onclick=()=>{if(active.id!=='spectral')return;s.inverse=1-s.inverse;renderUI();invalidate();status('Whole field sign reversed: maxima and minima exchange.')};
$('spectral-inject').onclick=()=>{if(active.id!=='spectral')return;if(s.extraModes<14)s.extraModes=Math.min(14,s.extraModes+2);else s.injectSeed=(s.injectSeed+1)%100;s.injection=Math.max(35,s.injection);renderUI();invalidate();status('Higher eigenmodes injected.')};
$('spectral-pure').onclick=()=>{if(active.id!=='spectral')return;s.extraModes=0;s.injection=0;renderUI();invalidate();status('Base Fourier modes only.')};
const inverseViews=[['inversa-source',0],['inversa-inverted',1],['inversa-split',2],['inversa-spatial',3]];
for(const [id,v] of inverseViews)$(id).onclick=()=>{if(active.id!=='inversa')return;s.display=v;renderUI();invalidate()};
$('inversa-center').onclick=()=>{if(active.id!=='inversa')return;s.poleMode=1;renderUI();invalidate();status('Inversion pole is the selected sphere’s center.')};
$('inversa-surface').onclick=()=>{if(active.id!=='inversa')return;s.poleMode=2;renderUI();invalidate();status('Inversion pole is on the selected sphere: that sphere maps to a plane.')};
$('inversa-next').onclick=()=>{if(active.id!=='inversa')return;s.focus=(Math.min(s.focus,invPacking(s).length-1)+1)%invPacking(s).length;s.poleMode=1;renderUI();invalidate();status('Another sphere is now the center.')};
$('random').onclick=()=>variation(false);$('mutate').onclick=()=>variation(true);
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if($('shell').requestFullscreen)await $('shell').requestFullscreen();else status('Fullscreen is unavailable on this browser.')}catch{status('Fullscreen is unavailable on this browser.')}};
const download=(blob,filename)=>{const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)};
const stamp=()=>new Date().toISOString().replace(/[:.]/g,'-');
$('png').onclick=()=>{if(!ctx)return status('Canvas unavailable.');canvas.toBlob(b=>b?download(b,'cusan-'+active.id+'-'+stamp()+'.png'):status('PNG export failed.'),'image/png')};
$('save').onclick=()=>download(new Blob([JSON.stringify({version:1,instrument:active.id,parameters:{...s},beryllus:{...berylByMode[active.id]}},null,2)],{type:'application/json'}),'cusan-'+active.id+'-preset.json');
$('load').onclick=()=>$('preset-file').click();$('preset-file').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{let obj=JSON.parse(await f.text()),m=modes.find(x=>x.id===obj.instrument);if(obj.version!==1||!m||!obj.parameters)throw Error('Invalid preset');let p=defaults(m);for(const d of [...m.params,...appearance])if(Number.isFinite(obj.parameters[d.name]))p[d.name]=clamp(Math.round(obj.parameters[d.name]/d.step)*d.step,d.min,d.max);if(Number.isInteger(obj.parameters.palette))p.palette=clamp(obj.parameters.palette,0,palettes.length-1);for(const key of ['yaw','pitch'])if(Number.isFinite(obj.parameters[key]))p[key]=clamp(obj.parameters[key],-TAU,TAU);stateByMode[m.id]=p;berylByMode[m.id]=validatedBeryl(m,obj.beryllus);choose(m);status('Preset loaded.')}catch{status('Could not load that preset.')}e.target.value=''};
$('record').onclick=()=>{if(recorder&&recorder.state==='recording'){recorder.stop();return}
 if(!canvas.captureStream||!window.MediaRecorder)return status('Recording is not supported in this browser; PNG still works.');
 const candidates=['video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'];const mime=candidates.find(x=>MediaRecorder.isTypeSupported(x));
 let stream;const recordedMode=active.id;try{stream=canvas.captureStream(30);recorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:7000000}:{videoBitsPerSecond:7000000});recordChunks=[];recorder.ondataavailable=e=>{if(e.data.size)recordChunks.push(e.data)};recorder.onstop=()=>{const type=recorder.mimeType||'video/webm';if(recordChunks.length)download(new Blob(recordChunks,{type}),'cusan-'+recordedMode+'-'+stamp()+'.'+(type.includes('mp4')?'mp4':'webm'));stream.getTracks().forEach(t=>t.stop());$('record').textContent='● Record';$('record').classList.remove('recording');status('Recording finished.');recorder=null};recorder.onerror=()=>{status('Recording error.');if(recorder&&recorder.state==='recording')recorder.stop()};recorder.start(500);if(!playing){playing=true;updatePlay();invalidate()}$('record').textContent='■ Stop';$('record').classList.add('recording');status('Recording canvas — press Stop to save.')}catch{stream?.getTracks().forEach(t=>t.stop());recorder=null;status('Could not start the recording.')}};
let pointer=null;canvas.addEventListener('pointerdown',e=>{pointer={id:e.pointerId,x:e.clientX,y:e.clientY,lens:berylByMode[active.id].enabled&&berylByMode[active.id].move};pointer.possibility=active.id==='posse'&&!pointer.lens;pointer.globi=active.id==='globi'&&!pointer.lens;pointer.inversa=active.id==='inversa'&&!pointer.lens&&(s.display===0||s.display===2);canvas.setPointerCapture(e.pointerId);if(pointer.lens)berylPointer(e);else if(pointer.possibility)possePointer(e);else if(pointer.globi)globiAim(e);else if(pointer.inversa)inversePointer(e)});
canvas.addEventListener('pointermove',e=>{if(!pointer||pointer.id!==e.pointerId)return;if(pointer.lens){if(berylByMode[active.id].enabled)berylPointer(e);return}if(pointer.possibility){possePointer(e);return}if(pointer.globi){globiAim(e);return}if(pointer.inversa){inversePointer(e);return}s.yaw+= (e.clientX-pointer.x)*.006;s.pitch=clamp(s.pitch+(e.clientY-pointer.y)*.006,-Math.PI,Math.PI);pointer.x=e.clientX;pointer.y=e.clientY;invalidate()});canvas.addEventListener('pointerup',e=>{if(pointer&&pointer.id===e.pointerId&&pointer.globi&&active.id==='globi'){globiAim(e);globiThrow()}pointer=null});for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{if(pointer?.globi){globiGame.dragging=false;invalidate()}pointer=null});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){last=0;invalidate()}});if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){last=0;invalidate()}}, {threshold:0.01}).observe(canvas);
if(ctx){new ResizeObserver(resize).observe(canvas);resize()}else $('fallback').hidden=false;
renderUI();startLoop();





