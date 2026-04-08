export interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  students: number;
  duration: string;
  lessons?: number;
  instructor: string;
  instructorImage?: string;
  instructors?: {
    name: string;
    image: string;
  }[];
  category: string;
  level: string;
  objectives?: string[];
  requirements?: string[];
  curriculum?: {
    module: string;
    topics: string[];
  }[];
  topics?: string[];
  features?: string[];
}

export const trainingData: Course[] = [
  {
    id: "t1",
    title: "Civil 3D – Roads Designing",
    description: "Comprehensive training program for designing and modeling roads, highways, and transportation infrastructure using Autodesk Civil 3D. Master alignments, profiles, corridors, intersections, and roundabouts.",
    image: "/traning-images/01-Civil 3D Roads Designing_02.jpg",
    price: 1990,
    rating: 4.9,
    students: 4230,
    duration: "8-10 weeks",
    lessons: 95,
    instructor: "Ehsanullah Harooni",
    instructorImage: "/Trainers/Ehsan-haroni.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master Civil 3D for road and highway design projects",
      "Create complete road designs from survey data to final corridor models",
      "Design intersections, roundabouts, and complex road networks",
      "Generate accurate quantity takeoffs and grading plans",
      "Produce professional plan and profile sheets for road projects"
    ],
    requirements: [
      "Basic knowledge of AutoCAD or Civil 3D",
      "Understanding of civil engineering and road design concepts",
      "Access to Autodesk Civil 3D software",
      "Windows-based computer (Civil 3D requirement)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Civil 3D",
        topics: [
          "Introduction of Interface of Civil 3D",
          "Brief introduction of Civil 3D"
        ]
      },
      {
        module: "Module 2: Points/Data Management",
        topics: [
          "How to insert coordinates (points) from excel to Civil 3D",
          "How to insert Topography Survey Data into Civil 3D",
          "How to make points Group while from Excel or AutoCAD in Civil 3D",
          "How to insert Geolocation Google Map in Civil 3D",
          "How to show Points Table",
          "How to Convert AutoCAD points into Civil 3D cogo points",
          "How to Convert AutoCAD Blocks Points into Civil 3D Cogo Points",
          "How to Extract Data (Coordinates) from M-Text File",
          "How to insert Google Map in Civil 3D",
          "How to Make KML/KMZ file via Civil 3D",
          "How to Import KMZ/KML file in Civil 3D",
          "How to Convert UTM Coordinates in Dubai-DLTM Coordinates",
          "How to Export/Convert Civil 3D file into Cad file",
          "How to Export Coordinates from Google Earth to Excel File",
          "How to Open Shape Files in Civil 3D"
        ]
      },
      {
        module: "Module 3: Coordinates Systems",
        topics: [
          "Wgs84",
          "LL84",
          "UTM",
          "Dubai-DLTM",
          "Universal Transverse Marceter",
          "Degree Minutes System"
        ]
      },
      {
        module: "Module 4: Surface",
        topics: [
          "How to create Surface Directly from Excell Files or from Existing points in Civil 3D",
          "How to create Surface From Boundaries, Break lines and contours",
          "How to calculate Quantity from two Surfaces",
          "How to change/Adjust surface properties",
          "How to break Delete the Surface Lines From Different places",
          "How to present Surfaces Quantity with Report in the Drawing",
          "How to prepare contours Surface",
          "How to create Surface From DEM Files and From Drawing Objects",
          "How to Deal with Surfaces Styles while preparing presentation",
          "How to Add Data/Points in Surfaces",
          "How to Show Contour Interval and Elevation on Surfaces",
          "How to show Slope arrows on surfaces and their tables",
          "How to Show directions on surfaces",
          "How to erase unnecessary parts of surfaces",
          "How to Calculate Stock Pile Volume in Civil 3D"
        ]
      },
      {
        module: "Module 5: Alignment",
        topics: [
          "How to Create Alignment of Road",
          "How to import/Export Alignment in land XML file",
          "How to Create Traffic Directions Arrows on Alignment",
          "How to Make Alignment from Reference File",
          "How to Create Alignment of roundabout",
          "Setting Up of Alignment Geometry for Text, Direction, Colors & Properties",
          "How to show high & low Points on Alignment",
          "How to Drive on Alignment",
          "How to Make Offset Alignment",
          "How to Set Curves on the Tangents of Alignment",
          "How to Create Alignment Setting out in Civil 3D",
          "How to Set Design Speed of Road on Alignment in Civil 3D",
          "How to Change Stations Intervals of Alignment in Civil 3D",
          "How to Create Alignment From Polyline in Civil 3D",
          "How to Make Connected Alignment"
        ]
      },
      {
        module: "Module 6: Display Options",
        topics: [
          "How to Set Engineering Viewports Styles",
          "How to make Display Settings",
          "How to Set Surface Show Styles",
          "How to Changing the Colors & in Display Settings",
          "How to Show Presentation Styles of Surfaces, Alignments, Corridors"
        ]
      },
      {
        module: "Module 7: Profile",
        topics: [
          "How to create Profile From Surface",
          "Introduction of Profile View",
          "Setting of Bands Title Boxes of Profile",
          "How to Set Bands Labels Sets of Profile",
          "How to Change Profile View Graph as per Requirements",
          "How to Add new Bands in Profile View",
          "How to Import Bands Labels Set From Other Files",
          "How to Add Difference of Levels Band in Profile View",
          "How to Add Gate Levels in Profile View & setting up of its Properties",
          "How to Draw Design Line on Profile View",
          "Properties and Description of Design Line in Profile",
          "How to Export Data from Design Line of Profile in Excel File",
          "How to Create Profile From File",
          "How to add Super Elevation View in Profile",
          "Super Elevation Setting & its View in Profile"
        ]
      },
      {
        module: "Module 8: Feature Lines",
        topics: [
          "What is Feature Line?",
          "How to create Feature Lines?",
          "Create Feature Lines from Polylines",
          "Feature Lines properties and editing",
          "Grading from Feature Lines"
        ]
      },
      {
        module: "Module 9: Grading",
        topics: [
          "What is Grading?",
          "What are the Grading Creation Tools?",
          "Description about Grading Infill",
          "Grading of a Project"
        ]
      },
      {
        module: "Module 10: Grading Plan",
        topics: [
          "What is grading plan & where it is used",
          "How to prepare Grading plan of Roads",
          "What is traverse boundary",
          "How to prepare grading plan of roundabout",
          "How to create grading infill",
          "How to make traverse adjustments",
          "How to make grading plan of intersection"
        ]
      },
      {
        module: "Module 11: Vehicle Tracking",
        topics: [
          "Introduction About Vehicle Tracking",
          "How to Select and Explore the Vehicles?",
          "How to create Boundaries of Vehicle Tracking",
          "How to show Vehicle tracking Vehicles Diagram",
          "How to create 3D Environment for Vehicles",
          "How to create Animations for Vehicles running"
        ]
      },
      {
        module: "Module 12: Assembly & Sub-Assembly",
        topics: [
          "How to create an assembly from polyline",
          "How to create an assembly by adding sub assembly",
          "How to add curbstones, interlock, shoulders, and barriers into assembly as a subassembly",
          "How to change/adjust assembly and sub-assembly properties",
          "How to add/apply conditional cut/fill in assembly as sub-assembly",
          "How to add ditch of different/required shapes in assembly as sub-assembly",
          "How to add Link Width & Slope in Assembly as Sub-Assembly",
          "How to add daylight bench slope in assembly as a subassembly",
          "How to Add Marked Points in Assembly As Sub-Assembly",
          "How to Add General Daylight Slope in Assembly As Sub-Assembly",
          "How to add Daylight Cut & Ditch in Assembly As Sub-Assembly"
        ]
      },
      {
        module: "Module 13: Corridor & Corridor Surfaces",
        topics: [
          "How to prepare Corridors of roads",
          "How to set frequencies and target in corridor",
          "How to import/Export corridor from/to Land XML File",
          "How to prepare surfaces of corridor & their adjustments",
          "How to add boundaries in corridor surfaces given Section",
          "How to split a corridor while road section is changed for specific part of corridor",
          "How to add new assembly/region in corridor",
          "How to Analyze the Quantities from corridor surfaces & generating reports",
          "How to Prepare Base Line for Corridor",
          "How to Prepare Grading Plan of Corridors",
          "How to Generate Report of Corridor in Excel",
          "How to Set Profile Target in Corridor",
          "How to Prepare Corridor Surfaces (Display & Styles)"
        ]
      },
      {
        module: "Module 14: Round About & Intersection",
        topics: [
          "How to Design Round About in Civil 3D",
          "How to Create Intersection of Roads in Civil 3D"
        ]
      },
      {
        module: "Module 15: Creating Sample Lines",
        topics: [
          "How to add Sample lines on Alignment & corridor",
          "How to change or adjust of Sample line Group Properties",
          "How to add sample lines Group in material Selection list/ground surfaces",
          "How to add a single section on alignment and corridor",
          "How to add Sample Lines Group on Round About",
          "How to Add Sample Lines Group on Intersection"
        ]
      }
    ]
  },
  {
    id: "t2",
    title: "Civil 3D Wet Utilities Networks",
    description: "Comprehensive training program for designing and modeling pipe networks in Civil 3D. Master gravity networks (storm water, sewerage) and pressure networks (potable water, irrigation, gas) with detailed styling, labeling, and documentation.",
    image: "/traning-images/02-Civil 3D Wet Utilities Designing_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 4780,
    duration: "8-10 weeks",
    lessons: 85,
    instructor: "Daniyal Khan",
    instructorImage: "/Trainers/Daniyal Khan.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master Civil 3D for gravity and pressure pipe network design",
      "Create comprehensive storm water and sewerage networks",
      "Design potable water, irrigation, and gas pressure networks",
      "Configure part lists, styles, and labels for professional documentation",
      "Generate accurate profiles, bands, and reports for pipe networks"
    ],
    requirements: [
      "Basic knowledge of AutoCAD or Civil 3D",
      "Understanding of pipe network design concepts",
      "Access to Autodesk Civil 3D software",
      "Windows-based computer (Civil 3D requirement)"
    ],
    curriculum: [
      {
        module: "Module 1: Brief Introduction of Pipe Networks",
        topics: [
          "Gravity Pipes Networks",
          "Pressure Pipes Networks"
        ]
      },
      {
        module: "Module 2: Pipe Networks",
        topics: [
          "GRAVITY NETWORKS: Storm Water Networks",
          "GRAVITY NETWORKS: Sewerage (Sanitary) Networks",
          "PRESSURE NETWORKS: Potable Water",
          "PRESSURE NETWORKS: Irrigation",
          "PRESSURE NETWORKS: Gas"
        ]
      },
      {
        module: "Module 3: Chapter #1: Storm Water (Detailed Topics)",
        topics: [
          "Part list: What are the Parts?",
          "What is the Part List?",
          "How to Prepare the Part list?",
          "How to prepare the Part Families?",
          "How to add Part sizes?",
          "How to add the structure sizes?",
          "Editing of Part list",
          "Pipes Styles: What are the Pipes Styles?",
          "How to create New Pipes Styles?",
          "Properties of Pipe in Plan",
          "Properties of Pipe in Profile",
          "Display settings of Pipes in Plan and model View",
          "Structure Styles: What are the Structure Styles?",
          "How to create New Structure Styles?",
          "Properties and Display options of structure in Plan View",
          "Properties and Display options of structure in Profile View",
          "Display settings of Pipes in Plan and model View",
          "Pipe Labels Styles: What are the Pipe Styles?",
          "How to create New Labels Pipe Styles?",
          "How to show the flow direction Arrows on Pipes",
          "How to set the description Formulas on Pipes Labels, such as Pipe Die, Pipe name, material, categories, size etc",
          "How to set the Pipe labels description geometry",
          "Structure Labels Styles: What are the Structure Label Styles?",
          "How to create New Structure Label Styles?",
          "How to add description components with Structure Part?",
          "How to set description formulas for structure required properties?",
          "How to set Structure Labels Description geometry?",
          "Draw Storm Water Networks: What are the Pipe Networks creation tools?",
          "Setting up of parts list, FRL Surface, Alignment, Pipes and structure labels styles",
          "Creating storm water Network in layout",
          "Selection of structure and pipes in network layout tools",
          "How to change the invert levels of pipes",
          "How to edit the parts in created Networks?",
          "How to make changing in pipes and structure in created Networks",
          "How to change the block of structure in layout/plan view",
          "How to create and fix concrete ducts in Networks",
          "How to change the rotation of the structure and fixing exact location of pipes from Inlet to Inlet and manhole to manhole",
          "How to change the structure names and pipe invert levels?",
          "How to create profiles for Storm Water Networks",
          "Setting up of Structure, Pipes and Labels styles in profile view",
          "Setting up of Data sources for Storm Water Networks",
          "Bands of Storm Water Networks as per standards",
          "Setting up of bands values and formulas setting",
          "Editing the bands as per required details"
        ]
      },
      {
        module: "Module 4: Chapter #2: Sewerage (Sanitary) Networks",
        topics: [
          "Briefly Description of parts of sewerage Networks",
          "Preparation of sewerage Networks",
          "Setting up of styles of Structure of Networks",
          "Setting up of Labels styles of structure for sewerage Networks",
          "Setting up of pipes styles and pipe labels styles for sewerage Networks",
          "Creating Sewerage Networks in layers",
          "What are the standards of slope sewerage Networks",
          "Briefly explanation of creating profiles for sewerage Networks"
        ]
      },
      {
        module: "Module 5: Pressure Networks: Part List",
        topics: [
          "Description of Pressure Networks",
          "Description about pressure networks part list",
          "What is content catalogue editor",
          "Briefly description of content catalogue editor with details",
          "How to set the names, properties, materials, sizes of different part families such as pipe, Fittings and Appurtenances",
          "How to import or export pressure pipes fitting and Appurtenances catalogue in content catalogue editor",
          "Description about content files",
          "Creating one of used Material in Civil 3D Modeling and Importing in content Catalogue Editor"
        ]
      },
      {
        module: "Module 6: Chapter #3: Potable Water",
        topics: [
          "Creation of part list for pressure Networks",
          "How to use the catalogue for pressure networks in the part list",
          "How to change the style of pipes, fittings and Appurtenances for pressure Networks",
          "How to change the labels styles of pipes fittings and Appurtenances for portable water Networks",
          "Creating the portable water Network in layout",
          "Editing the portable Water Network as per standard and details",
          "Briefly description about creating the portable water Networks Profiles"
        ]
      },
      {
        module: "Module 7: Chapter #4: Irrigation",
        topics: [
          "Creation of part list for pressure Networks",
          "How to use the catalogue for pressure networks in the part list",
          "How to change the style of pipes, fittings and Appurtenances for pressure Networks",
          "How to change the labels styles of pipes fittings and Appurtenances for Irrigation Networks",
          "Creating the Irrigation Network in layout",
          "Editing the Irrigation Network as per standard and details",
          "Briefly description about creating the Irrigation Networks Profiles"
        ]
      },
      {
        module: "Module 8: Chapter #5: Gas",
        topics: [
          "Creation of part list for pressure Networks",
          "How to use the catalogue for pressure networks in the part list",
          "How to change the style of pipes, fittings and Appurtenances for pressure Networks",
          "How to change the labels styles of pipes fittings and Appurtenances for Gas Networks",
          "Creating the Gas Network in layout",
          "Editing the Gas Network as per standard and details",
          "Briefly description about creating the Gas Networks Profiles"
        ]
      }
    ]
  },
  {
    id: "t3",
    title: "Civil 3D – Dry Utilities Networks",
    description: "Master the design and management of dry utilities (electrical, telecom, gas, irrigation) using Autodesk Civil 3D. Learn to create compliant utility networks, perform clash detection, and produce professional documentation.",
    image: "/traning-images/03-Civil 3D Dry Utilities Designing_05.jpg",
    price: 1990,
    rating: 4.9,
    students: 3420,
    duration: "6-8 weeks",
    lessons: 80,
    instructor: "Muhammad Nasir",
    instructorImage: "/Trainers/Muhammad Nasir.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master Civil 3D for dry utilities design and documentation",
      "Design complete utility networks including electrical, telecom, gas, and irrigation systems",
      "Create professional plan and profile sheets for project submission",
      "Implement clash detection and coordinate with other utility teams",
      "Generate accurate quantity takeoffs and project deliverables"
    ],
    requirements: [
      "Basic knowledge of AutoCAD or Civil 3D",
      "Understanding of civil engineering concepts",
      "Access to Autodesk Civil 3D software",
      "Windows-based computer (Civil 3D requirement)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Civil 3D for Dry Utilities",
        topics: [
          "Overview of Civil 3D interface & workspaces for utility design",
          "Difference between wet utilities (sewer, water) and dry utilities (electrical, telecom, gas, irrigation)",
          "Civil 3D Objects relevant to utilities (Alignments, Profiles, Pipe Networks, Pressure Networks)",
          "Understanding project standards (layers, styles, templates, parts lists)"
        ]
      },
      {
        module: "Module 2: Project Setup & Data Preparation",
        topics: [
          "Creating project templates (company standards for dry utilities)",
          "Setting coordinate system & project base drawings",
          "Working with external references (Xrefs) for survey, topography, and roadway plans",
          "Understanding design criteria and utility codes/standards"
        ]
      },
      {
        module: "Module 3: Parts Lists & Utility Catalog Setup",
        topics: [
          "Creating & customizing parts lists for different utilities (electrical ducts, telecom conduits, gas lines, irrigation)",
          "Defining pipe/conduit materials, sizes, and fittings",
          "Structure types: handholes, manholes, junction boxes, pull boxes, valve chambers, etc.",
          "Importing & modifying part catalogs"
        ]
      },
      {
        module: "Module 4: Alignments & Profiles for Utility Networks",
        topics: [
          "Creating alignments for dry utility corridors (parallel to roads)",
          "Generating existing ground profiles",
          "Designing utility profiles with proper cover depths & clearance requirements",
          "Using offset alignments for multiple parallel utilities",
          "Clash detection with other utilities"
        ]
      },
      {
        module: "Module 5: Creating Utility Networks",
        topics: [
          "Creating pipe networks for conduits/duct banks",
          "Assigning correct parts list (e.g., 4-way telecom duct, 11kV electrical, gas pipeline)",
          "Using structures for chambers/handholes/manholes",
          "Editing pipe/structure properties (size, material, labeling)",
          "Applying design rules (minimum cover, clearance from roads and other utilities)"
        ]
      },
      {
        module: "Module 6: Advanced Utility Design Techniques",
        topics: [
          "Designing multi-duct banks for electrical & telecom",
          "Using pressure networks for gas & irrigation lines",
          "Crossing utilities – vertical separation rules & clearance checks",
          "Utility corridor modeling (multiple utilities in common trench)",
          "Clash detection and conflict resolution"
        ]
      },
      {
        module: "Module 7: Annotation & Documentation",
        topics: [
          "Labeling conduits, structures, and profiles",
          "Customizing label styles for different utilities (telecom, gas, electrical)",
          "Creating profile views for utility crossings",
          "Preparing plan & profile sheets for submission",
          "Quantity takeoff (length of conduits, number of structures)"
        ]
      },
      {
        module: "Module 8: Collaboration & Data Management",
        topics: [
          "Data shortcuts & project sharing in Civil 3D",
          "Using Autodesk Vault or BIM360 for utility projects",
          "Exporting utility models for Navisworks (for 3D coordination & clash detection)",
          "Preparing deliverables for clients/authorities"
        ]
      },
      {
        module: "Module 9: Real Project Case Study",
        topics: [
          "Complete workflow from survey data → alignment → profile → dry utility design → plan/profile sheets → BOQ",
          "Designing a telecom & electrical network for a residential development",
          "Best practices in coordination with roadway, drainage, and wet utilities teams"
        ]
      },
      {
        module: "Module 10: Advanced Tips & Automation",
        topics: [
          "Customizing Civil 3D styles for utility projects",
          "Using Subassemblies for utility trenches (Corridor approach)",
          "Introduction to Dynamo/AutoLISP for Civil 3D automation",
          "QA/QC checks before final submission"
        ]
      }
    ]
  },
  {
    id: "t4",
    title: "Civil 3D Structure Design ",
    description: "Master structural design workflows in Civil 3D—bridges, culverts, retaining walls, drainage, and earthworks—with BIM integration and professional documentation.",
    image: "/traning-images/04-Civil 3D Structure Designing_03.avif",
    price: 1990,
    rating: 4.8,
    students: 2890,
    duration: "40–60 hours",
    lessons: 50,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Navigate Civil 3D and prepare project workspaces for structural design",
      "Model culverts, bridges, retaining walls and drainage structures",
      "Integrate structural elements with corridors and alignments",
      "Generate plan, profile and section sheets with annotations",
      "Collaborate via BIM 360, Revit, InfraWorks and Navisworks"
    ],
    requirements: [
      "Basic knowledge of Civil Engineering concepts",
      "Familiarity with AutoCAD environment",
      "Understanding of surveying and design principles",
      "Access to Autodesk Civil 3D software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Civil 3D for Structural Design",
        topics: [
          "Overview of Autodesk Civil 3D environment and interface",
          "Understanding BIM and its role in infrastructure design",
          "Comparison between Civil 3D and other design tools (Revit, InfraWorks, etc.)",
          "Setting up project templates and drawing standards",
          "Managing coordinate systems and project data"
        ]
      },
      {
        module: "Module 2: Understanding Design Data and Base Mapping",
        topics: [
          "Importing and managing survey data (points, surfaces, alignments)",
          "Creating base maps and terrain models",
          "Understanding topography and site analysis for structure placement",
          "Data referencing and management using Civil 3D tools"
        ]
      },
      {
        module: "Module 3: Roadway and Corridor Design Essentials (Pre-Structural Context)",
        topics: [
          "Creating alignments and profiles",
          "Designing corridors and assemblies",
          "Integrating structures like culverts, bridges, and retaining walls within corridors",
          "Setting design criteria and design checks"
        ]
      },
      {
        module: "Module 4: Structural Elements in Civil 3D",
        topics: [
          "Introduction to Pipe Networks and Pressure Networks",
          "Designing culverts, manholes, and other subsurface structures",
          "Creating retaining walls, headwalls, and abutments",
          "Integrating bridge components using Civil 3D and InfraWorks workflow",
          "Structural annotation and labeling standards"
        ]
      },
      {
        module: "Module 5: Bridge and Culvert Design Workflow",
        topics: [
          "Defining bridge geometry and structural constraints",
          "Importing alignment and profile data into InfraWorks or Revit Structure",
          "Modeling bridge superstructure and substructure",
          "Using Civil 3D–InfraWorks interoperability",
          "Creating detailed drawings and documentation for bridges and culverts"
        ]
      },
      {
        module: "Module 6: Drainage and Stormwater Structures",
        topics: [
          "Designing stormwater networks and structures",
          "Hydraulic and hydrologic analysis tools integration (Storm and Sanitary Analysis)",
          "Designing manholes, inlets, and junctions",
          "Reporting and labeling pipe network data"
        ]
      },
      {
        module: "Module 7: Earthwork and Retaining Structure Design",
        topics: [
          "Grading design principles for structure sites",
          "Cut and fill analysis for foundation design",
          "Retaining wall design and visualization",
          "Quantity takeoffs and earthwork volume reports"
        ]
      },
      {
        module: "Module 8: Structural Detailing and Documentation",
        topics: [
          "Generating plan, profile, and section views for structural components",
          "Customizing labels and annotations",
          "Creating construction sheets using Civil 3D Sheet Set Manager",
          "Exporting to Revit or Navisworks for further detailing and visualization"
        ]
      },
      {
        module: "Module 9: Collaboration and BIM Integration",
        topics: [
          "Working with BIM 360 / Autodesk Docs for collaboration",
          "Data shortcuts and references for large projects",
          "Integration with Revit, InfraWorks, and Navisworks",
          "Clash detection and coordination workflows"
        ]
      },
      {
        module: "Module 10: Final Project – Comprehensive Structural Design",
        topics: [
          "Select a site alignment and terrain",
          "Design a bridge/culvert or retaining structure",
          "Model drainage networks and site grading",
          "Produce complete drawing sets and quantity reports"
        ]
      }
    ]
  },
  {
    id: "t5",
    title: "InfraWorks Modeling Professional Training",
    description: "Master Autodesk InfraWorks for infrastructure design and visualization. Create 3D models, design roads, railways, drainage systems, and produce stunning presentations for infrastructure projects.",
    image: "/traning-images/05-Infraworks Modeling_01.avif",
    price: 1990,
    rating: 4.7,
    students: 3890,
    duration: "6-8 weeks",
    lessons: 70,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master InfraWorks for infrastructure design and 3D modeling",
      "Create comprehensive infrastructure models integrating multiple data sources",
      "Design roads, railways, drainage networks, and environmental features",
      "Generate professional presentations and storyboards for infrastructure projects",
      "Coordinate with Civil 3D, Revit, and other design software"
    ],
    requirements: [
      "Basic knowledge of AutoCAD or Civil 3D",
      "Understanding of infrastructure design concepts",
      "Access to Autodesk InfraWorks software",
      "Windows-based computer (InfraWorks requirement)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction of Infraworks Software",
        topics: [
          "What is Infraworks",
          "What are the Uses of Infraworks",
          "Introduction of Interface of Infraworks"
        ]
      },
      {
        module: "Module 2: Model Builder",
        topics: [
          "What is Model Builder",
          "How to Create a Model of the Project",
          "How to Open & Save the Model?"
        ]
      },
      {
        module: "Module 3: Import / Export of Data",
        topics: [
          "How to Import/Export Civil 3D Model in Infraworks",
          "How to Import/Export IMX Files in Infraworks",
          "How to Import/Export Land XML Files in Infraworks",
          "How to Import Revit Model in Infraworks",
          "How to Import/Export City GML Models in Infraworks",
          "How to Import Raster Images in Infraworks",
          "How to Insert Drone Survey Images in Infraworks",
          "How to Import SHP Files in Infraworks",
          "How to Import SQLite Files in Infraworks",
          "How to Import 3D Models / Sketch up Models in Infraworks"
        ]
      },
      {
        module: "Module 4: Connection with Data Source",
        topics: [
          "How to Connect with ArchGIS Data Source in Infraworks",
          "How to Configure the Data Sources",
          "Brief Description of Connections with Different Softwares & Configuration"
        ]
      },
      {
        module: "Module 5: Coordinates Systems",
        topics: [
          "Wgs84",
          "LL84",
          "UTM",
          "Dubai-DLTM",
          "Universal Transverse Marceter",
          "Degree Minutes System"
        ]
      },
      {
        module: "Module 6: Display Options",
        topics: [
          "How to Set Engineering & Conceptual Views",
          "How to show the Layers & Setting up of Layers",
          "How to Set/Show Terrain Themes Layers",
          "What is Component Mapping & it's Setting",
          "How to set Sun & Sky"
        ]
      },
      {
        module: "Module 7: Point Clouds",
        topics: [
          "What is Point Clouds theme",
          "What is Point Clouds Terrain",
          "What is Linear Feature Extraction",
          "What is Vertical Features Extraction",
          "How to Export Point Clouds"
        ]
      },
      {
        module: "Module 8: Roads Designing",
        topics: [
          "What are the Road Components",
          "Different Types of Road Components",
          "Implementation of Road Components",
          "Cross Sections of Roads",
          "Longitudinal Sections of Roads",
          "Cutting Filling Calculations of Roads",
          "Slope Percentages of Roads",
          "Countours Mapping of Roads",
          "How to Design Intersection of Roads",
          "How to Design Roundabouts",
          "Preparation of Grading Plan using Infraworks"
        ]
      },
      {
        module: "Module 9: Infra Designing",
        topics: [
          "How to Design Pipe Networks in Infraworks",
          "How to Design Pipe Networks Connection",
          "Calculation of Water",
          "How to Design a Culvert",
          "Comprehensive Lecture of Drainage Network Design",
          "Briefly Description of Pipelines Connectors"
        ]
      },
      {
        module: "Module 10: Railway Tracks",
        topics: [
          "How to Draw Railway Track in Infraworks",
          "How to Setting up of Tracks",
          "Sections of Tracks",
          "Profiles for Tracks",
          "Setting up of Right of Ways of Roads & Railway Tracks"
        ]
      },
      {
        module: "Module 11: Environmental Designing",
        topics: [
          "Setting up of City Furniture",
          "Creating Water Area on Site/Project",
          "Creating River Area on Site/Project",
          "Creating Trees or Landscaping Areas",
          "Creating Parking Areas",
          "Creating Parcels",
          "Creating Project Sites",
          "Placing of Vehicles & Transportation",
          "Placing of Peoples"
        ]
      },
      {
        module: "Module 12: Presentation",
        topics: [
          "What is Story Board Creator",
          "Information & Setting in Story board Player",
          "Setting up Environment Videos",
          "Presentation Videos"
        ]
      }
    ]
  },
  {
    id: "t6",
    title: "Navisworks Architecture and Infrastructure",
    description: "Comprehensive training program for Autodesk Navisworks. Master 3D model coordination, clash detection, visualization, and collaboration workflows. Learn to navigate complex BIM models, perform clash detection, create animations, and coordinate multidisciplinary projects.",
    image: "/traning-images/06-Navisworks_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 3650,
    duration: "6-8 weeks",
    lessons: 75,
    instructor: "Muhammad Nasir",
    instructorImage: "/Trainers/Muhamad Nasir.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master Navisworks for 3D model coordination and visualization",
      "Perform comprehensive clash detection and resolution workflows",
      "Create professional animations and presentations for project reviews",
      "Coordinate multidisciplinary models from Revit, Civil 3D, and other platforms",
      "Generate detailed clash reports and documentation for project teams"
    ],
    requirements: [
      "Basic knowledge of BIM concepts and 3D modeling",
      "Understanding of construction or engineering workflows",
      "Access to Autodesk Navisworks software",
      "Windows-based computer (Navisworks requirement)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction & Getting Started",
        topics: [
          "Coordination workflow - overview",
          "Understanding Navisworks file formats",
          "Getting started with Navisworks",
          "Working with Revit files in Navisworks"
        ]
      },
      {
        module: "Module 2: Navigation & Viewing",
        topics: [
          "Selection Tree and properties",
          "Navigating through the model",
          "Working with view points",
          "Creating Sections"
        ]
      },
      {
        module: "Module 3: Selection & Object Management",
        topics: [
          "Selecting Objects",
          "Controlling objects visibility",
          "Selection Sets and Selection Inspector",
          "Search Sets",
          "Model Objects manipulations",
          "Changing Object's appearance"
        ]
      },
      {
        module: "Module 4: Visualization & Presentation",
        topics: [
          "Creating Animations",
          "Redline and Measurement Tools",
          "Tags and Comments",
          "Summary and Homework"
        ]
      },
      {
        module: "Module 5: Clash Detection Basics",
        topics: [
          "Clash Detective - Select Tab",
          "Clash Detective - Result Tab",
          "Creating and saving multidisciplinary model",
          "Clash Detective - Rules",
          "Clash Detective - Reports"
        ]
      },
      {
        module: "Module 6: Advanced Coordination Workflows",
        topics: [
          "Looking at traditional and improved Navisworks coordination workflow",
          "Preparing models for checking",
          "Setting up BIM Track account",
          "Internal Coordination - Part 1",
          "Internal Coordination - Part 2",
          "Multidisciplinary Coordination - Part 1",
          "Multidisciplinary Coordination - Part 2"
        ]
      }
    ]
  },
  {
    id: "t7",
    title: "LOD 400 & 500 BIM for Roads and Infrastructure Projects",
    description: "Advanced BIM program for civil & BIM engineers to create construction-ready (LOD 400) and as-built (LOD 500) digital twins of roads and infrastructure using Civil 3D, InfraWorks, Revit, Navisworks and BIM 360. Aligns with ISO 19650 and BEPs.",
    image: "/traning-images/07-LOD 400 & LOD 500 Models Prepration_06.png",
    price: 1990,
    rating: 4.9,
    students: 1870,
    duration: "8 weeks",
    lessons: 60,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Professional",
    level: "Advanced",
    objectives: [
      "Develop detailed LOD 400 road corridor and infrastructure models",
      "Integrate multidisciplinary models for construction and fabrication planning",
      "Extract accurate quantities, drawings, and reports",
      "Conduct model coordination, clash detection, and QA/QC verification",
      "Deliver as-built (LOD 500) digital twins with complete asset information",
      "Align deliverables with BIM Execution Plans (BEPs) and client standards"
    ],
    requirements: [
      "Solid understanding of Civil 3D and basic BIM concepts",
      "Familiarity with road design and infrastructure workflows",
      "Access to Autodesk suite: Civil 3D, InfraWorks, Revit, Navisworks, Recap, BIM 360",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: BIM & LOD Fundamentals for Infrastructure",
        topics: [
          "Overview of BIM in Infrastructure (Levels 0–3)",
          "LOD (100–500) explained — with examples",
          "BIM standards (ISO 19650, PAS 1192, AASHTO)",
          "LOD in Roads, Utilities, and Structures",
          "Project Information Management (CDE & BEP)",
          "Data formats: DWG, IFC, RVT, IMX, XML",
          "Practical: Create a sample LOD Matrix for a road project"
        ]
      },
      {
        module: "Module 2: Road & Infrastructure Design Workflow",
        topics: [
          "Design stages (Concept → Detailed → Construction → As-built)",
          "Survey & terrain data integration (LiDAR, Drone, Total Station)",
          "Civil 3D Corridors, Assemblies, and Subassemblies",
          "InfraWorks conceptual modeling and import/export to Civil 3D",
          "Revit for structures and Infra components (bridges, culverts)",
          "Integration with Navisworks for coordination",
          "Practical: Create an InfraWorks model and refine in Civil 3D"
        ]
      },
      {
        module: "Module 3: LOD 400 – Construction-Level Modeling",
        topics: [
          "Transition from LOD 300 → LOD 400",
          "Detailing of pavement structure (layers, slopes, joints)",
          "Utilities modeling: drainage, electrical, telecom, water",
          "Structures detailing (retaining walls, bridges)",
          "Model accuracy, tolerances, and coordinate systems",
          "Clash detection (Navisworks Manage)",
          "Constructability checks and simulation (4D scheduling)",
          "Lab: Develop LOD 400 corridor, clash detection, 4D simulation"
        ]
      },
      {
        module: "Module 4: Quantity Takeoff, 4D & 5D BIM Integration",
        topics: [
          "Quantity extraction from Civil 3D and Navisworks",
          "Linking model elements with cost (5D) and time (4D)",
          "Material and component-level analysis",
          "Work package structuring and visualization",
          "Integration with MS Project or Primavera",
          "Practical: Extract quantities and link schedule data"
        ]
      },
      {
        module: "Module 5: LOD 500 – As-Built Modeling & Asset Management",
        topics: [
          "Transitioning LOD 400 → 500",
          "Laser scanning, photogrammetry, and point cloud integration (Recap)",
          "As-built verification and updates",
          "Metadata & asset tagging (COBie / IFC)",
          "Integration with GIS & Asset Management Systems",
          "Data exchange formats and documentation",
          "Practical: Import point cloud, update model, export COBie"
        ]
      },
      {
        module: "Module 6: Model Validation, QA/QC & Collaboration",
        topics: [
          "Model audits and LOD verification tools",
          "Clash-free coordination and issue tracking",
          "Model Review checklists and approval workflows",
          "Coordination with BEP, QA/QC templates",
          "Common Data Environment (BIM 360 / ACC)",
          "Final deliverables & documentation",
          "Practical: Validate LOD compliance, publish on BIM 360"
        ]
      },
      {
        module: "Capstone Project: Full Road Corridor BIM Delivery",
        topics: [
          "Build LOD 400 model of 1 km road segment",
          "Add drainage and utility networks",
          "Conduct clash detection and 4D simulation",
          "Update to LOD 500 using as-built data",
          "Deliver final model, BoQ, BEP extract, QC report"
        ]
      }
    ]
  },
  {
    id: "t8",
    title: "Twinmotion for Infrastructure visualization",
    description: "Master real-time architectural visualization with Twinmotion. Create stunning renders, animations, and immersive presentations for architecture, interior design, and landscape projects.",
    image: "/traning-images/08-Twinmotion_05.jpeg",
    price: 1990,
    rating: 4.8,
    students: 5670,
    duration: "4-6 weeks",
    lessons: 65,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Visualization",
    level: "Beginner",
    objectives: [
      "Create photorealistic architectural visualizations and animations",
      "Master real-time rendering techniques for fast project presentations",
      "Integrate Twinmotion with Revit, SketchUp, ArchiCAD, and Rhino",
      "Produce professional walkthroughs, panoramas, and VR experiences",
      "Optimize scenes for performance and achieve stunning visual quality"
    ],
    requirements: [
      "Basic understanding of 3D modeling concepts",
      "Access to Twinmotion software (trial or licensed version)",
      "Windows or macOS computer with dedicated graphics card",
      "Interest in architectural visualization and presentation"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Twinmotion",
        topics: [
          "What is Twinmotion?",
          "Overview of real-time visualization",
          "Difference between Twinmotion, Unreal Engine, and Lumion",
          "Interface Tour",
          "Navigation controls",
          "UI layout overview (toolbar, library, scene graph, settings)",
          "System Requirements and Installation",
          "Downloading Twinmotion",
          "Setting up your project folder"
        ]
      },
      {
        module: "Module 2: Importing and Managing 3D Models",
        topics: [
          "Supported File Formats (FBX, OBJ, SKP, C4D, Revit, etc.)",
          "Direct Link and Live Sync with SketchUp",
          "Direct Link and Live Sync with Revit",
          "Direct Link and Live Sync with ArchiCAD",
          "Direct Link and Live Sync with Rhino",
          "Managing imported objects",
          "Scene organization",
          "Replacing assets",
          "Scaling and positioning"
        ]
      },
      {
        module: "Module 3: Materials and Textures",
        topics: [
          "Applying Materials from Twinmotion Library",
          "Custom Materials and Textures",
          "Using your own textures",
          "Adjusting reflection, roughness, normal maps, opacity",
          "Material replacement and optimization"
        ]
      },
      {
        module: "Module 4: Lighting and Environment",
        topics: [
          "Sun and Sky System",
          "Weather Controls",
          "Time of Day and Seasons",
          "Artificial Lights (Spot, Point, Area lights)",
          "Global Illumination Basics"
        ]
      },
      {
        module: "Module 5: Landscaping and Vegetation",
        topics: [
          "Terrain Tools (sculpt, paint, flatten)",
          "Adding Grass, Soil, and Water",
          "Vegetation Tools",
          "Adding trees and plants",
          "Using the Vegetation Paint tool",
          "Adding Roads, Paths, and Fences"
        ]
      },
      {
        module: "Module 6: Cameras and Animation",
        topics: [
          "Creating and Managing Camera Views",
          "Camera Paths and Animations",
          "Walkthrough Mode and Drone Mode",
          "Animating Objects and People",
          "Setting Up Keyframes"
        ]
      },
      {
        module: "Module 7: Adding Life and Context",
        topics: [
          "People, Vehicles, and Animals",
          "Particle Effects (Rain, Smoke, Fire, etc.)",
          "3D Sound Placement",
          "Traffic and Crowd Animation"
        ]
      },
      {
        module: "Module 8: Rendering and Output",
        topics: [
          "Image Rendering Settings",
          "Panorama and 360° Views",
          "Video Rendering",
          "Output settings (resolution, frame rate, format)",
          "Presentation Mode",
          "Exporting for VR and Web"
        ]
      },
      {
        module: "Module 9: Advanced Features",
        topics: [
          "Using Phasing for Construction Animation",
          "Scene States for Design Variations",
          "Twinmotion Cloud Sharing",
          "Integration with Unreal Engine"
        ]
      },
      {
        module: "Module 10: Practical Projects",
        topics: [
          "Project 1: Residential Exterior Visualization",
          "Project 2: Interior Design Rendering",
          "Project 3: Architectural Animation (Flythrough)",
          "Project 4: Landscape Visualization"
        ]
      },
      {
        module: "Module 11: Tips, Tricks & Optimization",
        topics: [
          "Performance Optimization",
          "Lighting & Reflection Tips",
          "Realistic Material Tweaks",
          "Common Rendering Mistakes to Avoid",
          "Final Project & Certification",
          "Create a complete architectural walkthrough (import → animate → render → present)"
        ]
      }
    ]
  },
  {
    id: "t9",
    title: "Lumion for Infrastructure Visualization",
    description: "Professional Lumion training for civil and BIM experts. Learn to transform Civil 3D, InfraWorks, Revit and SketchUp models into photorealistic renders, animations and fly-throughs of roads, bridges, tunnels and drainage projects.",
    image: "/traning-images/09-Lumion_01.webp",
    price: 1990,
    rating: 4.8,
    students: 2340,
    duration: "6–8 Weeks (40–60 Hours)",
    lessons: 55,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Visualization",
    level: "Intermediate",
    objectives: [
      "Import and prepare large infrastructure models from Civil 3D, InfraWorks, Revit into Lumion",
      "Apply realistic civil-specific materials and build site environments",
      "Use lighting, weather and seasonal effects for outdoor realism",
      "Animate construction phasing, traffic flow and camera fly-throughs",
      "Produce photorealistic stills, videos, 360° panoramas and optimize render times"
    ],
    requirements: [
      "Basic knowledge of Civil 3D, InfraWorks or Revit",
      "Lumion Pro (latest version) installed",
      "Windows PC with dedicated GPU (RTX or GTX series recommended)",
      "Sample infrastructure models (provided or personal)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Lumion for Infrastructure",
        topics: [
          "What is Lumion and its role in civil engineering visualization",
          "Integration with Civil 3D, InfraWorks, and Revit",
          "Lumion interface, navigation, and file management",
          "Project setup and scene organization",
          "Hardware optimization for large-scale models",
          "Practical: Import a Civil 3D or InfraWorks road model into Lumion"
        ]
      },
      {
        module: "Module 2: Model Import, Scaling, and Optimization",
        topics: [
          "File types supported (.FBX, .DAE, .SKP, .DWG, .IFC)",
          "Model cleanup and optimization before import",
          "Maintaining coordinate systems for site accuracy",
          "Handling large terrains and corridor models",
          "Organizing imported objects and grouping layers",
          "Practical: Import a full road corridor from Civil 3D and adjust terrain"
        ]
      },
      {
        module: "Module 3: Materials & Texturing for Infrastructure Elements",
        topics: [
          "Using Lumion’s material library for infrastructure assets",
          "Custom road, asphalt, concrete, guardrail, and metal textures",
          "Layered materials for road marking, signage, and utilities",
          "Transparent water and glass for drainage/bridges",
          "Saving and reusing custom materials",
          "Practical: Create realistic multilayer road and bridge materials"
        ]
      },
      {
        module: "Module 4: Environment, Terrain, and Landscaping",
        topics: [
          "Editing terrains and integrating imported topography",
          "Adding landscape features: vegetation, grass, trees, rocks",
          "Water surfaces, rivers, and drainage elements",
          "Environmental context: rural, desert, coastal, urban scenes",
          "Weather control and natural conditions (sun, rain, fog)",
          "Practical: Build a realistic environment around a highway section"
        ]
      },
      {
        module: "Module 5: Lighting, Shadows, and Realism",
        topics: [
          "Sun and sky settings for time-of-day simulation",
          "Real Skies and HDRI background techniques",
          "Artificial lighting for tunnels, bridges, and urban roads",
          "Shadows and ambient occlusion",
          "Rendering nighttime highway scenes",
          "Practical: Create day and night versions of the same highway scene"
        ]
      },
      {
        module: "Module 6: Animation & Traffic Simulation",
        topics: [
          "Camera animation and keyframing",
          "Object and vehicle movement",
          "Time-lapse and weather transitions",
          "Construction phasing and progress animation",
          "Path animation for cars, trucks, and people",
          "Combining drone-style flythroughs with ground shots",
          "Practical: Animate traffic on a road or bridge and create a flythrough"
        ]
      },
      {
        module: "Module 7: Rendering & Output Optimization",
        topics: [
          "Rendering still images, video sequences, and 360° panoramas",
          "Balancing render quality with performance",
          "Camera composition and cinematography for civil projects",
          "Render presets for outdoor projects (Ultra, High, Custom)",
          "Post-processing filters and visual effects (depth of field, vignette, bloom)"
        ]
      },
      {
        module: "Module 8: Capstone Project – Infrastructure Visualization",
        topics: [
          "Import Civil 3D/InfraWorks model (road, bridge, or interchange)",
          "Apply materials and environmental context",
          "Add vehicles, people, and landscaping",
          "Animate traffic and camera movements",
          "Render final stills and a 1–2 minute project video",
          "Deliverables: 5 photorealistic renders + presentation video"
        ]
      }
    ]
  },

  {
    id: "t11",
    title: "Revit Architecture – BIM for Building Design",
    description: "Complete professional training in Revit Architecture: from BIM basics and 3D modeling to parametric families, construction documentation, rendering and multidisciplinary coordination. Delivered in 8 weeks with a capstone project.",
    image: "/traning-images/11-Revit Architecture_01.png",
    price: 1990,
    rating: 4.9,
    students: 4120,
    duration: "6–8 Weeks (40–60 Hours)",
    lessons: 68,
    instructor: "Shafiq Hussain",
    instructorImage: "/Trainers/Muhammad-shafiq.jpeg",
    category: "Professional",
    level: "Beginner to Intermediate",
    objectives: [
      "Understand BIM workflow and master the Revit Architecture interface",
      "Create full 3D building models with walls, doors, windows, roofs, floors, stairs and railings",
      "Develop parametric families and manage component libraries",
      "Generate plans, sections, elevations, schedules and construction drawings",
      "Apply materials, lighting and produce photorealistic renders & walk-throughs",
      "Collaborate with structural & MEP teams using work-sharing and BIM 360",
      "Deliver complete project packages (DWG, PDF, IFC, Navisworks) for clients"
    ],
    requirements: [
      "Basic knowledge of building design concepts",
      "Access to Autodesk Revit (latest version)",
      "Windows 10/11 PC or compatible Mac (Bootcamp/Parallels)",
      "No prior Revit experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to BIM & Revit Architecture",
        topics: [
          "What is BIM and why Revit?",
          "Revit Architecture interface overview",
          "Understanding the Revit project environment",
          "Project setup: units, templates, levels, grids",
          "Views, navigation, and visibility settings",
          "Saving and managing project files",
          "Practical: Create a new project template and add levels/grids"
        ]
      },
      {
        module: "Module 2: Basic Building Elements",
        topics: [
          "Walls (architectural, structural, curtain walls)",
          "Doors and windows (insertion and customization)",
          "Floors, ceilings, and roofs",
          "Stairs, ramps, and railings",
          "Model editing tools (align, trim, offset, mirror, copy)",
          "Practical: Model a simple two-story building with openings and stairs"
        ]
      },
      {
        module: "Module 3: Families & Parametric Components",
        topics: [
          "Family types: system, loadable, and in-place families",
          "Parameters and constraints",
          "Creating and modifying custom families",
          "Working with furniture, fixtures, and annotation families",
          "Family library management",
          "Practical: Create a custom parametric window family and furnish the building"
        ]
      },
      {
        module: "Module 4: Views, Sections, and Visualization",
        topics: [
          "View templates and visibility graphics",
          "Section and elevation creation",
          "3D views and camera placement",
          "Sun path, shadows, and lighting",
          "Materials and textures",
          "Rendering setup and output",
          "Practical: Create a 3D camera walkthrough and render interior/exterior scenes"
        ]
      },
      {
        module: "Module 5: Annotations, Dimensions & Documentation",
        topics: [
          "Adding dimensions, text, and tags",
          "Legends, schedules, and quantities",
          "Room and area calculations",
          "Detail components and callouts",
          "Sheet creation and title blocks",
          "Printing and exporting drawing sets",
          "Practical: Generate sheets for plans, elevations, sections and schedules"
        ]
      },
      {
        module: "Module 6: Collaboration & Coordination",
        topics: [
          "Worksharing concepts and Revit links",
          "Collaborating between architectural, structural, and MEP models",
          "Coordination tools and model management",
          "Interference checking and clash detection",
          "Using Autodesk BIM 360 / ACC for cloud collaboration",
          "Practical: Link structural and MEP models and perform a coordination check"
        ]
      },
      {
        module: "Module 7: Advanced Modeling & Detailing",
        topics: [
          "Conceptual massing and adaptive components",
          "Advanced roof and façade modeling",
          "Curtain wall customization",
          "Detailing in Revit (2D details, detail components)",
          "Using phases and design options for alternatives",
          "Practical: Model a conceptual façade and add 2D detailing"
        ]
      },
      {
        module: "Module 8: Project Management & Output",
        topics: [
          "Project browser organization",
          "Templates, view filters, and project standards",
          "Exporting to CAD, IFC, and Navisworks formats",
          "Rendering settings and walkthrough creation",
          "Final project presentation preparation",
          "Capstone: Deliver a complete Revit project package (model + documentation + PDF/DWG/IFC)"
        ]
      }
    ]
  },
  {
    id: "t12",
    title: "Revit Structure – BIM for Structural Engineering",
    description: "Professional Revit Structure course covering structural BIM modeling, reinforcement, analysis integration, multidisciplinary coordination and construction documentation. Deliver construction-ready models aligned to BIM Level 2 and ISO 19650.",
    image: "/traning-images/12-Revit Structure_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 3250,
    duration: "6–8 Weeks (40–60 Hours)",
    lessons: 72,
    instructor: "Shafiq Hussain",
    instructorImage: "/Trainers/Muhammad-shafiq.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master Revit Structure interface and BIM workflows for structural engineering",
      "Model columns, beams, slabs, foundations, braces and trusses with full parametric control",
      "Create detailed 3D reinforcement and generate bar schedules",
      "Prepare and export analytical models to Robot, ETABS or STAAD",
      "Coordinate with architectural and MEP models using worksharing and clash detection",
      "Produce complete construction drawing sets with tags, dimensions and schedules"
    ],
    requirements: [
      "Basic knowledge of structural engineering principles",
      "Familiarity with AutoCAD or Revit is helpful but not mandatory",
      "Access to Autodesk Revit Structure (latest version)",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to BIM & Revit Structure",
        topics: [
          "BIM overview: benefits in structural design",
          "Revit Structure interface and navigation",
          "Understanding project templates and file setup",
          "Setting units, levels, and grids",
          "Managing structural project standards and views",
          "Practical: Create a new Revit structural project and add levels/grids"
        ]
      },
      {
        module: "Module 2: Structural Modeling Fundamentals",
        topics: [
          "Structural columns, beams, and braces",
          "Beam systems and framing layouts",
          "Structural walls and slabs",
          "Foundations: isolated, wall, and pile foundations",
          "Copy/monitor coordination with architectural model",
          "Practical: Model the frame structure of a 2-story RC or steel building"
        ]
      },
      {
        module: "Module 3: Reinforcement & Concrete Detailing",
        topics: [
          "Rebar and reinforcement tools",
          "Reinforcing beams, columns, and slabs",
          "Rebar shapes and bar numbering",
          "Path reinforcement and area reinforcement",
          "Rebar schedules and tagging",
          "3D reinforcement visualization",
          "Practical: Add rebar to columns and slabs and generate rebar schedules"
        ]
      },
      {
        module: "Module 4: Structural Analysis Integration",
        topics: [
          "Physical vs analytical models",
          "Boundary conditions and supports",
          "Load cases, load combinations, and loads application",
          "Analytical model adjustment tools",
          "Linking Revit with Robot Structural Analysis, ETABS, STAAD",
          "Practical: Prepare analytical model and export to analysis software"
        ]
      },
      {
        module: "Module 5: Advanced Structural Components",
        topics: [
          "Structural connections (steel and concrete)",
          "Trusses and space frames",
          "Curved beams, ramps, and retaining walls",
          "Structural families: parametric creation and modification",
          "Using Revit extensions for advanced modeling",
          "Practical: Create custom truss and connection families"
        ]
      },
      {
        module: "Module 6: Documentation & Detailing",
        topics: [
          "Creating plans, sections, and elevation views",
          "Detailing tools: symbols, callouts, annotations",
          "Tags, dimensions, and notes",
          "Sheet creation and title blocks",
          "Reinforcement detailing and schedules",
          "Printing, exporting, and document sets",
          "Practical: Create detailed drawings and a complete sheet set"
        ]
      },
      {
        module: "Module 7: Collaboration & Coordination",
        topics: [
          "Worksharing and model collaboration",
          "Linking and managing Revit Architecture and MEP files",
          "Interference detection and coordination",
          "Shared coordinates and project origin management",
          "Using Autodesk BIM 360 / ACC for cloud collaboration",
          "Practical: Link architectural model and run interference check"
        ]
      },
      {
        module: "Module 8: Project Management & Output",
        topics: [
          "Project browser management and templates",
          "Phasing and design options",
          "Material takeoff and quantity extraction",
          "Exporting to DWG, IFC, and Navisworks",
          "Rendering and presentation techniques",
          "Project documentation best practices",
          "Capstone: Generate quantities and export final deliverables"
        ]
      },
      {
        module: "Capstone Project – Structural BIM Delivery",
        topics: [
          "Model a reinforced concrete or steel multi-story structure",
          "Add rebar and structural connections",
          "Link architectural and MEP models for coordination",
          "Create analytical model and load definitions",
          "Generate construction drawings and schedules",
          "Deliverables: RVT model, drawings, schedules, BoQ and presentation"
        ]
      }
    ]
  },
  {
    id: "t13",
    title: "SewerGEMS Professional Training",
    description: "Master SewerGEMS for gravity sewer network design and analysis. Learn to model, size, and optimize sanitary systems, automate design, check hydraulic performance, and generate compliant construction documents.",
    image: "/traning-images/13-Sewergems_02.jpg",
    price: 1990,
    rating: 4.8,
    students: 3560,
    duration: "6–8 weeks",
    lessons: 60,
    instructor: "Muhammad Taimoor Sultan",
    instructorImage: "/Trainers/Taimoor Sultan leader ship.jpg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Build accurate gravity sewer models with pipes, manholes and outfalls",
      "Apply sanitary loads, peaking factors and infiltration using industry methods",
      "Size pipes and slopes automatically while meeting self-cleansing and capacity criteria",
      "Interpret hydraulic results, fix surcharged pipes and validate HGL",
      "Run scenario comparisons and sensitivity analyses for design alternatives",
      "Export profiles, reports and GIS data for client deliverables"
    ],
    requirements: [
      "Basic knowledge of hydraulic engineering concepts",
      "Understanding of sewer system design principles",
      "Access to SewerGEMS software (latest version)",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: Getting Started with SewerGEMS",
        topics: [
          "Introduction to SewerGEMS and its applications",
          "Exploring the user interface and toolbars",
          "Setting up preferences and units",
          "Creating a new model and saving project files"
        ]
      },
      {
        module: "Module 2: Setting Up a Sewer Model",
        topics: [
          "Creating a new model and selecting units",
          "Adding pipes, manholes, and outfalls",
          "Ensuring proper connectivity and network layout",
          "Using layout tools and snapping options",
          "Importing background maps and CAD files"
        ]
      },
      {
        module: "Module 3: Understanding Sewer Loads",
        topics: [
          "Assigning sanitary loads based on population and land use",
          "Applying peaking factors and diurnal patterns",
          "Accounting for infiltration and inflow (I/I)",
          "Using load categories and load generators",
          "Importing load data from Excel or GIS"
        ]
      },
      {
        module: "Module 4: Basic Gravity Sewer Design",
        topics: [
          "Understanding pipe flow calculations using Manning’s equation",
          "Setting minimum and maximum slopes for self-cleansing flow",
          "Checking velocity, depth, and capacity constraints",
          "Manually sizing pipes and adjusting invert levels",
          "Verifying cover depths and pipe class selection"
        ]
      },
      {
        module: "Module 5: Using Automated Design for Sewer Networks",
        topics: [
          "Defining design constraints (min/max slopes, depth, diameter)",
          "Running the SewerGEMS ‘Design’ function for automatic pipe sizing",
          "Reviewing and refining the automatic design outputs",
          "Accepting or rejecting design proposals and iterating"
        ]
      },
      {
        module: "Module 6: Checking Model Results",
        topics: [
          "Identifying surcharged and flooded pipes",
          "Analyzing hydraulic grade line (HGL)",
          "Resolving disconnected elements and continuity errors",
          "Using color coding and annotation tools",
          "Reviewing velocity, depth, and Froude number plots"
        ]
      },
      {
        module: "Module 7: Introduction to Scenario Management and Design Alternatives",
        topics: [
          "Creating and managing different design scenarios",
          "Comparing various peak flow conditions (dry weather, storm, future)",
          "Running sensitivity analysis for different parameters",
          "Duplicating base scenarios and editing alternatives",
          "Exporting scenario comparison tables"
        ]
      },
      {
        module: "Module 8: Exporting Reports, Maps, and Profiles for Documentation",
        topics: [
          "Generating hydraulic summary reports and tabular results",
          "Creating profile views for network visualization",
          "Exporting model data to AutoCAD, GIS, and Excel",
          "Customizing report templates and adding logos",
          "Producing manhole schedules and pipe books"
        ]
      },
      {
        module: "Module 9: Best Practices for Sewer Modeling and Design Compliance",
        topics: [
          "Ensuring compliance with relevant standards (local codes, ASTM, ASCE)",
          "Validating model accuracy and performing quality checks",
          "Avoiding common mistakes and troubleshooting issues",
          "Model auditing checklist and peer review process",
          "Maintaining model version control and backup strategies"
        ]
      }
    ]
  },
  {
    id: "t14",
    title: "WaterGEMS Professional Training",
    description: "Master WaterGEMS for water-distribution network design and analysis. Build models, assign demands, size pipes & pumps, run scenarios, and produce compliant reports ready for construction.",
    image: "/traning-images/14-Watergems_01.webp",
    price: 1990,
    rating: 4.8,
    students: 4120,
    duration: "6–8 weeks",
    lessons: 65,
    instructor: "Muhammad Taimoor Sultan",
    instructorImage: "/Trainers/Taimoor Sultan leader ship.jpg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Construct complete water-distribution models with pipes, nodes, reservoirs and tanks",
      "Apply demand loads, patterns and fire-flow requirements using industry methods",
      "Size pipes, pumps and tanks automatically while meeting pressure/velocity limits",
      "Interpret hydraulic results, fix pressure violations and balance zones",
      "Compare design scenarios (peak, average, fire, future) and optimise networks",
      "Export profiles, reports and GIS data that comply with local standards"
    ],
    requirements: [
      "Basic knowledge of hydraulic engineering concepts",
      "Understanding of water-supply system design principles",
      "Access to WaterGEMS software (latest version)",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: Getting Started with WaterGEMS",
        topics: [
          "Introduction to WaterGEMS and its applications",
          "Exploring the user interface and toolbars",
          "Setting up units, preferences and background files",
          "Creating a new model and saving project files"
        ]
      },
      {
        module: "Module 2: Setting Up a Water Distribution Model",
        topics: [
          "Creating a new model and selecting units",
          "Adding pipes, junctions, reservoirs, and tanks",
          "Defining connectivity and layout best practices",
          "Importing base maps, CAD and GIS shapefiles",
          "Using element prototypes and snapping tools"
        ]
      },
      {
        module: "Module 3: Defining Water Demands",
        topics: [
          "Assigning water demands to nodes (population, area, fixture units)",
          "Using demand patterns for different land uses",
          "Using different methods to assign demands (loadBuilder, meter data)",
          "Applying fire-flow demands and peaking factors",
          "Importing demand data from Excel or GIS"
        ]
      },
      {
        module: "Module 4: Basic Pipeline Design",
        topics: [
          "Understanding pipe hydraulics (Hazen-Williams, Darcy-Weisbach)",
          "Setting velocity and pressure limits for design",
          "Checking for excessive head loss and cavitation",
          "Manual pipe sizing and roughness selection",
          "Verifying minimum residual pressures and coverage"
        ]
      },
      {
        module: "Module 5: Pumping Stations and Storage Tanks",
        topics: [
          "Selecting appropriate pumps and defining pump curves",
          "Sizing storage tanks for peak demand and fire flow",
          "Simulating pump controls and tank operations (on/off, VFD, float)",
          "Setting tank elevations, diameters and overflow levels",
          "Evaluating energy consumption and cost"
        ]
      },
      {
        module: "Module 6: Using Automated Design for Pipe Sizing and Network Optimization",
        topics: [
          "Understanding design constraints (diameter, velocity, pressure, slope)",
          "Running the WaterGEMS ‘Design’ or ‘Optimizer’ engine",
          "Reviewing automatic sizing results and cost indices",
          "Accepting/rejecting proposals and iteration strategies",
          "Multi-objective optimization (cost vs. reliability)"
        ]
      },
      {
        module: "Module 7: Checking Model Results",
        topics: [
          "Viewing color-coded pressure zones and contours",
          "Identifying high/low-pressure areas and fixing errors",
          "Analyzing flow paths and checking continuity errors",
          "Using graphs, flex tables and transient probes",
          "Reviewing velocity, head-loss and water-age plots"
        ]
      },
      {
        module: "Module 8: Introduction to Scenario Management and Design Alternatives",
        topics: [
          "Creating and managing multiple design scenarios",
          "Comparing peak, average, and fire flow conditions",
          "Running sensitivity analysis for demand, roughness, pump curves",
          "Scenario comparison reports and decision dashboards",
          "Future growth and master-planning scenarios"
        ]
      },
      {
        module: "Module 9: Exporting Reports, Maps, and Hydraulic Profiles",
        topics: [
          "Generating hydraulic summary reports and graphs",
          "Creating network profile plots for presentation",
          "Exporting model data to AutoCAD, GIS, and Excel",
          "Customizing report templates and adding company logos",
          "Producing pump schedules, pipe books and valve lists"
        ]
      },
      {
        module: "Module 10: Best Practices for Water Network Modeling and Compliance",
        topics: [
          "Ensuring compliance with relevant standards (AWWA, BS-EN, local codes)",
          "Validating model accuracy and performing quality checks",
          "Calibration guidelines using field measurements (pressure, flow)",
          "Maintaining model version control and backup strategies",
          "Model auditing checklist and peer-review workflow"
        ]
      }
    ]
  },
  {
    id: "t15",
    title: "InfoDrainage for Infrastructure & Road Design",
    description: "Professional InfoDrainage training for roads, highways and urban corridors. Model storm-water networks, culverts, SuDS and detention ponds, integrate with Civil 3D, and deliver compliant reports per AASHTO, DM, QCS and UK SuDS standards.",
    image: "/traning-images/15-InforDrainage_02.webp",
    price: 1990,
    rating: 4.8,
    students: 2180,
    duration: "6–8 Weeks (40–50 Hours)",
    lessons: 58,
    instructor: "Muhammad Taimoor Sultan",
    instructorImage: "/Trainers/Taimoor Sultan leader ship.jpg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Design and analyse road/highway drainage systems in InfoDrainage",
      "Import Civil 3D surfaces, corridors and catchments for coordinated workflows",
      "Perform hydraulic simulations under design storms and assess flood risk",
      "Model culverts, open channels, flow controls and energy dissipaters",
      "Integrate SuDS components (detention basins, swales, soakaways) and prove compliance",
      "Export submission-ready reports, long sections and BIM files for authority approval"
    ],
    requirements: [
      "Basic knowledge of storm-water hydrology and hydraulics",
      "Familiarity with Autodesk Civil 3D (surface and alignment creation)",
      "Access to Autodesk InfoDrainage (latest version)",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Drainage in Infrastructure Projects",
        topics: [
          "Role of drainage design in road & highway projects",
          "Overview of storm-water management in infrastructure",
          "BIM integration and digital workflows",
          "Introduction to InfoDrainage environment and UI",
          "Project setup and configuration for infrastructure sites",
          "Practical: Create new project and import Civil 3D terrain"
        ]
      },
      {
        module: "Module 2: Catchment Delineation & Data Preparation",
        topics: [
          "Surface and flow-direction analysis (from Civil 3D)",
          "Catchment delineation from road and pavement geometry",
          "Defining runoff coefficients for different pavement types",
          "Assigning rainfall data and design storms (ARI, NOAA, UAE)",
          "Linking catchments to network inlets",
          "Practical: Create catchments and import rainfall XML"
        ]
      },
      {
        module: "Module 3: Road Drainage Network Creation",
        topics: [
          "Modeling inlets, gulleys, manholes and pipes",
          "Defining pipe materials, roughness and slope criteria",
          "Outfall setup and boundary conditions (free, fixed, tidal)",
          "Network connectivity and flow-direction checks",
          "Assigning catchments to inlets and validation tools",
          "Practical: Build highway drainage network (mainline + side roads)"
        ]
      },
      {
        module: "Module 4: Hydraulic Simulation & System Analysis",
        topics: [
          "Flow routing principles and storm-event setup",
          "Hydraulic grade line (HGL) and energy grade line (EGL)",
          "Checking surcharging, flooding and ponding depths",
          "Flow paths, velocity maps and ponding volumes",
          "Network validation and result interpretation",
          "Practical: Run 1-yr and 100-yr storms and optimise pipe sizes"
        ]
      },
      {
        module: "Module 5: Design of Culverts, Channels & Outfalls",
        topics: [
          "Culvert modeling (box, pipe, multi-cell)",
          "Open-channel and trapezoidal drain design",
          "Flow control devices (weirs, orifices, headwalls, flap valves)",
          "Energy dissipation and outlet protection",
          "Connecting multiple outfalls or discharge points",
          "Practical: Model highway culvert crossing and verify capacity"
        ]
      },
      {
        module: "Module 6: Sustainable Drainage Systems (SuDS) for Infrastructure",
        topics: [
          "SuDS hierarchy and application in road corridors",
          "Infiltration trenches, soakaways and filter strips",
          "Detention and retention basins for highways",
          "Flow control and attenuation structures",
          "Integrating SuDS with pipe networks",
          "Practical: Add detention pond and prove peak-flow reduction"
        ]
      },
      {
        module: "Module 7: Civil 3D Integration & BIM Workflow",
        topics: [
          "Exporting networks from Civil 3D to InfoDrainage (.imx, .dwg)",
          "Round-trip editing workflow (update → simulate → reimport)",
          "Using Civil 3D corridors for inlet placement and labels",
          "Surface updates and drainage connectivity checks",
          "Exporting final results back to Civil 3D for plotting",
          "Practical: Push updated network to Civil 3D and create plans"
        ]
      },
      {
        module: "Module 8: Design Validation, Optimization & Reporting",
        topics: [
          "Design compliance checks (AASHTO, DM, QCS, UK SuDS)",
          "Pipe and manhole sizing optimization tools",
          "Flood risk analysis and mitigation planning",
          "Generating hydraulic reports and long-section profiles",
          "Exporting submission-ready documents and BIM data",
          "Capstone: Validate full network, optimise and generate client report"
        ]
      },
      {
        module: "Capstone Project – Road Drainage Design",
        topics: [
          "Import Civil 3D terrain and corridor data",
          "Delineate catchments and assign design storms",
          "Design and simulate storm-water network with SuDS",
          "Add culvert and detention pond",
          "Validate, optimise and generate authority submission package"
        ]
      }
    ]
  },
  {
    id: "t16",
    title: "InfoWater Pro – Infrastructure Water Network Design & Analysis",
    description: "Professional InfoWater Pro training inside ArcGIS Pro. Build, calibrate and optimise pressurised water networks, run steady-state & EPS simulations, perform fire-flow & zone analysis, and export Civil 3D / BIM-ready deliverables compliant with AWWA, ISO 24512 and DM standards.",
    image: "/traning-images/16-InfoWater Pro_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 2890,
    duration: "6–8 Weeks (40–50 Hours)",
    lessons: 62,
    instructor: "Muhammad Taimoor Sultan",
    instructorImage: "/Trainers/Taimoor Sultan leader ship.jpg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Build GIS-integrated hydraulic models of water distribution systems",
      "Run steady-state and extended-period simulations (EPS) for peak, fire and outage cases",
      "Calibrate models with field pressures/flows and manage multiple design scenarios",
      "Optimise pipe sizing, pump scheduling and pressure zones for energy and cost savings",
      "Produce regulatory reports, thematic maps and long-section profiles for client submission",
      "Exchange data with Civil 3D, InfraWorks and Navisworks for coordinated BIM delivery"
    ],
    requirements: [
      "Basic understanding of water-supply hydraulics and GIS concepts",
      "Access to Autodesk InfoWater Pro (latest) and ArcGIS Pro",
      "Familiarity with Autodesk Civil 3D beneficial but not mandatory",
      "Windows-based computer with 64-bit OS"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Water Network Modeling & InfoWater Pro",
        topics: [
          "Basics of pressurised water distribution systems",
          "Key hydraulic parameters and network components",
          "Overview of ArcGIS Pro integration",
          "InfoWater Pro interface, toolbars and data structure",
          "Creating and managing project workspaces",
          "Practical: Set up a new InfoWater Pro project and import DEM/base map"
        ]
      },
      {
        module: "Module 2: Building the Hydraulic Model",
        topics: [
          "Nodes, junctions and reservoirs",
          "Pipes, valves and pumps configuration",
          "Elevations, diameters and roughness coefficients",
          "Assigning base demands and demand patterns",
          "Pressure zones and district metered areas (DMAs)",
          "Practical: Build a sample network with tanks, pumps and demands"
        ]
      },
      {
        module: "Module 3: Hydraulic Simulation & Analysis",
        topics: [
          "Steady-state and extended period simulation (EPS)",
          "Head loss calculations (Hazen-Williams / Darcy-Weisbach)",
          "Pressure, velocity and flow analysis",
          "Pump performance and energy consumption",
          "Network validation and error checking",
          "Practical: Run steady-state simulation and review pressure contours"
        ]
      },
      {
        module: "Module 4: Calibration & Scenario Management",
        topics: [
          "Data calibration using observed field data",
          "Adjusting roughness, demand and control settings",
          "Scenario creation and management",
          "Control rules for valves and pumps",
          "Using pattern and control sets for dynamic simulations",
          "Practical: Calibrate model with pressure logger data and create design scenarios"
        ]
      },
      {
        module: "Module 5: Fire Flow & Pressure Zone Analysis",
        topics: [
          "Fire flow simulation principles",
          "Identifying critical nodes and bottlenecks",
          "Evaluating network reliability and redundancy",
          "Pressure zone planning for urban infrastructure",
          "Pump scheduling and control optimization",
          "Practical: Conduct fire-flow test and optimise pressure zones"
        ]
      },
      {
        module: "Module 6: Advanced Network Design & Optimization",
        topics: [
          "Automated design and optimization techniques",
          "Pipe sizing and replacement analysis",
          "Energy cost optimization and pump operation",
          "Leakage detection and network efficiency improvement",
          "Modeling system expansion and rehabilitation",
          "Practical: Optimise pipe diameters for minimum life-cycle cost"
        ]
      },
      {
        module: "Module 7: GIS Integration, Data Management & Reporting",
        topics: [
          "Working with GIS data layers (DEM, parcels, land use)",
          "Spatial analysis and thematic mapping",
          "Data import/export (Shapefile, CSV, EPANET)",
          "Generating thematic maps (pressure, flow, head loss)",
          "Creating hydraulic reports and graphs",
          "Practical: Produce pressure contour map and fire-flow zone map"
        ]
      },
      {
        module: "Module 8: Integration with Civil 3D, BIM & Real-World Applications",
        topics: [
          "Importing Civil 3D pipe networks to InfoWater Pro",
          "Linking hydraulic data with 3D models",
          "Collaboration with InfraWorks and Navisworks",
          "Generating output for BIM and GIS databases",
          "Preparing final deliverables for project stakeholders",
          "Practical: Round-trip Civil 3D network and export simulation results"
        ]
      },
      {
        module: "Capstone Project – Urban Water Supply Network Design",
        topics: [
          "Create GIS-based hydraulic model for city water network",
          "Assign demands, patterns and pump controls",
          "Run peak and fire-flow simulations",
          "Optimise zones and generate energy report",
          "Deliverables: InfoWater Pro file, maps, reports and presentation"
        ]
      }
    ]
  },
  {
    id: "t17",
    title: "Infrastructure Draftsman (CAD/BIM for Roads & Utilities Design)",
    description: "Become job-ready infrastructure draftsman. Master AutoCAD, Civil 3D and BIM workflows to produce road, drainage, utility and structural drawings per AASHTO, BS, DM, MoRTH and ISO 19650 standards. Includes capstone submission package.",
    image: "/traning-images/17-Infrastructure Draftsman_03.webp",
    price: 1990,
    rating: 4.8,
    students: 2780,
    duration: "8 Weeks (60–80 Hours)",
    lessons: 88,
    instructor: "Fahad Aziz",
    instructorImage: "/Trainers/fahad-aziz.jpeg",
    category: "Professional",
    level: "Beginner to Intermediate",
    objectives: [
      "Prepare accurate 2D/3D infrastructure drawings for roads, drainage, sewer, water and utilities",
      "Create and manage Civil 3D surfaces, alignments, corridors, pipe networks and sheet sets",
      "Apply international CAD standards (ISO, BS, DM, MoRTH) and BIM Level 2 documentation",
      "Draft structural details for culverts, retaining walls and reinforcement schedules",
      "Perform clash detection, QC checks and produce as-built/record drawings",
      "Deliver full submission package: plans, profiles, cross-sections, details and drawing register"
    ],
    requirements: [
      "Basic computer literacy and interest in infrastructure design",
      "Access to AutoCAD, Civil 3D and Revit/Navisworks (student or professional versions)",
      "Windows-based computer (8 GB RAM or higher recommended)",
      "No prior drafting experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Infrastructure Drafting & Industry Standards",
        topics: [
          "Overview of infrastructure projects (roads, bridges, drainage, utilities)",
          "Draftsman’s role in design and construction workflow",
          "Introduction to CAD/BIM in infrastructure",
          "Engineering drawing standards: ISO, BS, DM, MoRTH",
          "Sheet naming, scale, title block conventions",
          "Layers, line types, annotation standards",
          "Practical: Create project template with layers, title block and sheet layout"
        ]
      },
      {
        module: "Module 2: AutoCAD Fundamentals for Infrastructure Drafting",
        topics: [
          "Coordinate systems and units setup",
          "Drawing tools (lines, arcs, polylines, splines)",
          "Editing tools (trim, extend, offset, fillet, array)",
          "Dimensioning, hatching, text and multileaders",
          "Working with Xrefs and external references",
          "Blocks, attributes and dynamic symbols",
          "Layouts, viewports and plotting to PDF/DWF",
          "Practical: Draft simple road alignment and cross-section sheets"
        ]
      },
      {
        module: "Module 3: Civil 3D for Roads & Site Design (Weeks 3–4)",
        topics: [
          "Civil 3D interface, templates and settings",
          "Surface creation from survey points and contours",
          "Alignment and profile layout tools",
          "Assembly and corridor modeling for roads and highways",
          "Cross-sections, quantity take-off and earthwork reports",
          "Label styles, band sets and annotation standards",
          "Plan-production tools and sheet generation",
          "Practical: Deliver complete road plan-profile sheet set with quantities"
        ]
      },
      {
        module: "Module 4: Drainage & Utility Drafting",
        topics: [
          "Utility types: storm, sewer, water, telecom, electrical, gas",
          "Pipe network creation in Civil 3D (parts list, rules, styles)",
          "Manhole, inlet and catch basin detailing",
          "Slope annotation, flow arrows and invert labels",
          "Multi-utility layer management and colour coding",
          "Clash detection and clearance checks",
          "Practical: Draft storm and sewer networks for road corridor with schedules"
        ]
      },
      {
        module: "Module 5: Structural Drafting for Infrastructure",
        topics: [
          "Reinforcement detailing basics (slabs, beams, footings)",
          "Bridge abutment, wing wall and retaining wall details",
          "Typical culvert and headwall drawings",
          "Rebar schedules and bar bending shapes",
          "Section, elevation and detail call-outs",
          "Practical: Prepare reinforced box culvert drawings with rebar schedule"
        ]
      },
      {
        module: "Module 6: BIM & LOD Concepts for Infrastructure Drafting",
        topics: [
          "BIM Levels (0–3) and LOD 100–500 concepts",
          "Model-based drafting vs. traditional 2D",
          "Linking Civil 3D surfaces into Revit for coordination",
          "Using Navisworks for clash detection and mark-ups",
          "Exporting IFC and COBie data for client handover",
          "Document control with BIM 360 / ACC (revisions, approvals)",
          "Practical: Create coordinated drawing sheet combining Civil 3D and Revit views"
        ]
      },
      {
        module: "Module 7: Drafting Quality, Documentation & Submission",
        topics: [
          "QA/QC checklists for CAD/BIM drawings",
          "Layer naming standards (AIA, ISO 13567) and CAD audit",
          "Preparing as-built and record drawings",
          "Sheet indexing, revision clouds and document numbering",
          "Export formats: PDF, DWF, DWG, DGN, IFC",
          "Project file management and archiving",
          "Practical: Perform full QC check and compile final PDF submission set"
        ]
      },
      {
        module: "Capstone Project – Infrastructure Drafting Package",
        topics: [
          "Create road alignment and corridor in Civil 3D",
          "Draft storm, sewer and water networks with annotations",
          "Generate plan, profile and cross-section sheets",
          "Add structural details (culvert, retaining wall)",
          "Compile all sheets into final submission set with drawing register",
          "Deliverables: DWG set, PDF plots, quantity reports and title sheet"
        ]
      }
    ]
  },
  {
    id: "t18",
    title: "MicroStation for Road Design – Professional Training",
    description: "Master Bentley MicroStation CONNECT Edition for end-to-end road design: 2D/3D geometry, corridors, cross-sections, drainage coordination and deliverable production. Includes hands-on project from alignment to submission sheets.",
    image: "/traning-images/18-Microstation_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 3120,
    duration: "30–40 Hours",
    lessons: 55,
    instructor: "Muhammad Rizwan",
    instructorImage: "/Trainers/Rizwan-director.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Navigate MicroStation CONNECT interface and set up road-design workspaces",
      "Create precise horizontal & vertical alignments with spirals, superelevation and design rules",
      "Build 3D corridor models, templates and quantity reports for pavements, shoulders and medians",
      "Generate annotated cross-sections, plan/profile sheets and automate sheet production",
      "Import/export survey data, DTMs and collaborate with OpenRoads, InfoDrainage and GIS",
      "Deliver complete construction drawing set (DWG, PDF, LandXML) compliant with highway standards"
    ],
    requirements: [
      "Basic knowledge of road design terminology",
      "Access to Bentley MicroStation CONNECT Edition (student or professional)",
      "Familiarity with Windows file management",
      "No prior MicroStation experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to MicroStation CONNECT Edition",
        topics: [
          "Overview of MicroStation for infrastructure projects",
          "User interface and workspace setup",
          "Understanding the road-design environment",
          "File management: DGN files, seed files and project standards",
          "Coordinate systems and georeferencing for road projects",
          "Practical: Create project folder structure and seed file"
        ]
      },
      {
        module: "Module 2: Drafting Fundamentals for Road Layout",
        topics: [
          "Project units, levels, line styles, colours and weights",
          "Drawing tools for road layout (lines, arcs, complex chains)",
          "AccuDraw and AccuSnap for precise geometry",
          "References: base maps, survey data, CAD/GIS imports",
          "Annotation tools: dimensions, text, labels and tags",
          "Working with raster images and Bing Maps",
          "Practical: Draft existing road centreline and add chainage labels"
        ]
      },
      {
        module: "Module 3: Terrain and Survey Data Management",
        topics: [
          "Importing survey points and ASCII terrain data",
          "Creating and editing terrain models (DTM/TIN)",
          "Contour generation and slope analysis",
          "Existing ground profiles and cross-sections",
          "Integration with Bentley Civil Tools (OpenRoads data references)",
          "Practical: Build existing ground DTM and export profile for design"
        ]
      },
      {
        module: "Module 4: Horizontal Road Geometry",
        topics: [
          "Understanding road alignments and design speeds",
          "Creating centreline geometry (horizontal alignments)",
          "Design elements: tangents, arcs, spirals and transitions",
          "Checking and annotating alignment geometry (bearings, radii)",
          "Best practices for highway and urban road layouts",
          "Practical: Design horizontal alignment with spirals and superelevation"
        ]
      },
      {
        module: "Module 5: Vertical Road Geometry",
        topics: [
          "Profile creation along alignment",
          "Importing and editing vertical profile data",
          "Designing grades and vertical curves (K-values)",
          "Annotating profiles for drawings and reports",
          "Practical: Finalise vertical profile with gradients and V-curves"
        ]
      },
      {
        module: "Module 6: Corridor Modeling (3D Road Model)",
        topics: [
          "Introduction to 3D road design concepts",
          "Defining templates (pavement layers, shoulders, medians, sub-base)",
          "Creating corridor along alignment and applying superelevation",
          "Editing template drops and transition lengths",
          "Analysing corridor cross-sections and earthwork volumes",
          "Practical: Generate 3D corridor and compute quantities"
        ]
      },
      {
        module: "Module 7: Cross Section and Sheet Production",
        topics: [
          "Generating cross-sections from corridor",
          "Customising cross-section annotation (levels, offsets)",
          "Creating and editing drawing sheets with sheet indexes",
          "Automating sheet production and labeling (batch plot)",
          "Plotting standards for road projects (PDF, DWF, printer)",
          "Practical: Produce full set of cross-section sheets"
        ]
      },
      {
        module: "Module 8: Drainage and Utility Coordination",
        topics: [
          "Overview of drainage layout in MicroStation",
          "Importing drainage networks from OpenRoads/InfoDrainage",
          "Coordinating road and utility layouts",
          "Clash detection and design review workflows",
          "Practical: Reference drainage DGN and highlight conflicts"
        ]
      },
      {
        module: "Module 9: Advanced Road Design Tools",
        topics: [
          "Working with 3D models for visualization and review",
          "Road design quality checks (minimum radius, stopping sight)",
          "Using Civil Cells for intersections, turnouts and roundabouts",
          "Exporting road models to OpenRoads, LumenRT and IFC",
          "Practical: Insert roundabout Civil Cell and create rendered view"
        ]
      },
      {
        module: "Module 10: Documentation & Deliverables",
        topics: [
          "Generating plan, profile and section drawings",
          "Quantity take-offs and reporting (volumes, areas)",
          "Exporting data to DWG, LandXML, IFC formats",
          "Preparing submission drawings per road standards",
          "Best practices for managing large road projects in MicroStation",
          "Practical: Compile final PDF package and drawing register"
        ]
      },
      {
        module: "Module 11: Project-Based Workshop",
        topics: [
          "Design a two-lane road with alignment, profile, corridor and cross-sections",
          "Produce construction drawings and 3D visualization",
          "Apply annotations, labels and prepare final deliverables",
          "Final assessment and certification (optional)",
          "Deliverables: Complete MicroStation road project, templates and checklists"
        ]
      }
    ]
  },
  {
    id: "t19",
    title: "ETABS – Structural Analysis & Design (Professional)",
    description: "Master ETABS from scratch: model, analyse and design RC & steel buildings per IS/ACI/BS/Eurocode. Perform static, seismic, wind and nonlinear analyses; generate design reports and BIM-linked drawings.",
    image: "/traning-images/19-ETABS_02.webp",
    price: 1990,
    rating: 4.9,
    students: 4850,
    duration: "40–50 Hours",
    lessons: 70,
    instructor: "Ehsanullah Harooni",
    instructorImage: "/Trainers/Ehsan-haroni.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Model RC & steel high-rise buildings using beams, columns, slabs, shear walls and cores",
      "Apply gravity, wind, seismic and temperature loads per international codes",
      "Run linear, response-spectrum, time-history and push-over analyses",
      "Design & detail beams, columns, slabs, shear walls and steel frames",
      "Check deflection, drift, stability and optimise member sizes",
      "Export reinforcement quantities and integrate with Revit, SAFE, Tekla for BIM workflows"
    ],
    requirements: [
      "Basic understanding of structural mechanics and building design",
      "Access to ETABS (latest CSI version) and Excel",
      "Windows 10/11 PC (8 GB+ RAM recommended)",
      "No prior ETABS experience needed"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to ETABS & Structural Design Concepts",
        topics: [
          "Overview of ETABS software capabilities",
          "Applications in building & infrastructure projects",
          "Understanding structural systems and design philosophy",
          "Overview of IS codes / ACI / BS / Eurocode standards",
          "Structural modelling workflow in ETABS"
        ]
      },
      {
        module: "Module 2: User Interface & Project Setup",
        topics: [
          "ETABS interface and navigation",
          "Unit settings and preferences",
          "Grid, levels and story data setup",
          "Material definition (concrete, steel, rebar grades)",
          "Section properties: beams, columns, slabs, walls",
          "Importing architectural drawings (DXF, DWG)"
        ]
      },
      {
        module: "Module 3: Structural Modeling",
        topics: [
          "Modelling beams, columns and slabs",
          "Shear walls, cores and staircases",
          "Assigning supports and boundary conditions",
          "Creating and modifying structural grids",
          "3D model generation and visualization tips",
          "Practical: Model a 10-storey RC frame-shear wall building"
        ]
      },
      {
        module: "Module 4: Load Applications",
        topics: [
          "Dead, live, wind, seismic, snow, temperature loads",
          "Load patterns, cases and combinations",
          "Auto-generation of seismic and wind loads per code",
          "Area, line and point load assignment",
          "Load distribution and verification tools",
          "Practical: Apply gravity, wind and EQ loads to building"
        ]
      },
      {
        module: "Module 5: Analysis of Structures",
        topics: [
          "Linear static analysis",
          "Load combination analysis and envelopes",
          "Resolving modelling errors and warnings",
          "Deflection, drift and storey-displacement checks",
          "Modal analysis and natural frequency calculation",
          "Understanding stiffness and instability issues",
          "Practical: Run analysis and check drift limits"
        ]
      },
      {
        module: "Module 6: Seismic Analysis and Design",
        topics: [
          "Earthquake engineering concepts",
          "Seismic zone parameters and code inputs",
          "Equivalent static vs response-spectrum method",
          "Response spectrum function and base-shear checks",
          "Modal participation factors and mode shapes",
          "Intro to time-history analysis",
          "Practical: Perform response-spectrum analysis per IS 1893"
        ]
      },
      {
        module: "Module 7: Design of RC Structures",
        topics: [
          "Design parameters and code settings (IS 456 / ACI 318 / BS 8110)",
          "Beam, column and slab design and optimisation",
          "Shear wall and core-wall design",
          "Reinforcement detailing and bar schedules",
          "Design reports and auto-detailing overview",
          "Practical: Design all RC members and export rebar quantities"
        ]
      },
      {
        module: "Module 8: Design of Steel Structures",
        topics: [
          "Material and section database (Indian, AISC, Euro)",
          "Load assignments for steel design",
          "Analysis and design of steel frames and trusses",
          "Member checks: axial, bending, shear, deflection",
          "Steel connection modelling overview",
          "Design output and report interpretation",
          "Practical: Design steel roof truss and multi-storey frame"
        ]
      },
      {
        module: "Module 9: Foundation Modeling and Design (Optional)",
        topics: [
          "Modelling isolated, combined and raft foundations",
          "Assigning support reactions from ETABS model",
          "Exporting loads to SAFE or STAAD Foundation",
          "Verification of base reactions and stability checks",
          "Practical: Export column loads to SAFE and design raft"
        ]
      },
      {
        module: "Module 10: Detailing, Reporting & Documentation",
        topics: [
          "Reviewing analysis results: forces, moments, reactions",
          "Generating reinforcement layouts and quantity take-offs",
          "Exporting design data and sketches to AutoCAD/Excel",
          "Creating calculation reports and model documentation",
          "Printing and presentation techniques",
          "Practical: Compile design report with sketches and quantities"
        ]
      },
      {
        module: "Module 11: Advanced Topics (Professional Level)",
        topics: [
          "Performance-based design (PBD) concepts",
          "Non-linear static (pushover) analysis setup",
          "Dynamic time-history analysis overview",
          "Design optimisation and value engineering",
          "Model integration with Revit / BIM platforms",
          "Interoperability with SAFE, AutoCAD, Tekla"
        ]
      },
      {
        module: "Module 12: Project-Based Workshop",
        topics: [
          "Model, analyse and design a multi-storey RCC building",
          "Apply seismic loads and check drift/displacement",
          "Perform design checks for all structural members",
          "Generate final design reports and reinforcement drawings",
          "Deliverables: Complete ETABS file, design reports, rebar schedules, QA checklist"
        ]
      }
    ]
  },
  {
    id: "t20",
    title: "AutoCAD Architecture – Design & Documentation (Professional)",
    description: "Master AutoCAD Architecture from scratch: intelligent walls, doors, schedules, 3D modelling, rendering and BIM-ready construction docs. Deliver a complete residential/commercial project with plans, elevations, sections and presentation boards.",
    image: "/traning-images/20-Autocad Architecture_01.webp",
    price: 1990,
    rating: 4.8,
    students: 3940,
    duration: "40–50 Hours",
    lessons: 68,
    instructor: "Muhammad Rizwan",
    instructorImage: "/Trainers/Rizwan-director.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Create intelligent 2D architectural plans using AEC objects (walls, doors, windows, stairs)",
      "Generate live elevations, sections, schedules and room tags that update automatically",
      "Build 3D architectural models and produce photorealistic renders with lights & materials",
      "Manage sheet sets, title blocks, plot styles and deliver construction-ready PDF/DWF sets",
      "Coordinate drawings with structural/MEP teams via Xrefs, IFC and Navisworks",
      "Develop custom tool palettes, styles and templates for office BIM standards"
    ],
    requirements: [
      "Basic computer skills and interest in building design",
      "Access to AutoCAD Architecture (latest version) and AutoCAD (included)",
      "Windows-based computer (8 GB+ RAM recommended)",
      "No prior AutoCAD experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to AutoCAD Architecture",
        topics: [
          "AutoCAD Architecture vs plain AutoCAD",
          "User interface and workspace overview",
          "Project Browser and Tool Palettes explained",
          "File types (DWG, DWT, DWS) and project setup",
          "Architectural objects (walls, doors, windows) overview",
          "Layers, standards and layer keys for architecture"
        ]
      },
      {
        module: "Module 2: Project Setup and Drawing Management",
        topics: [
          "Units, drawing limits and scales",
          "Project Navigator: Constructs, Elements, Views, Sheets",
          "Organising large architectural projects",
          "Creating and linking external references (Xrefs)",
          "Using templates and title blocks for consistency",
          "Practical: Set up a multi-storey residential project structure"
        ]
      },
      {
        module: "Module 3: 2D Drafting and Annotation Tools",
        topics: [
          "Lines, polylines, arcs, hatch and gradients",
          "Layers, linetypes and object properties",
          "Dimension styles and text styles for architecture",
          "Room tags, area tags and callouts",
          "Blocks and attributes for doors, fixtures, furniture",
          "Practical: Draft ground-floor plan with annotations"
        ]
      },
      {
        module: "Module 4: Architectural Object Modeling",
        topics: [
          "Intelligent walls: styles, heights, justification",
          "Inserting and modifying doors and windows (dynamic blocks)",
          "Structural elements: columns, beams, slabs",
          "Roofs, stairs, railings and openings",
          "Design rules and constraints (automatic cleanup)",
          "Editing with grips and Properties palette",
          "Practical: Build full floor plan with AEC objects"
        ]
      },
      {
        module: "Module 5: Floor Plans and Elevations",
        topics: [
          "Creating ground and typical floor plans",
          "Generating live building elevations",
          "Curtain walls and façade design tools",
          "Visual styles for presentation drawings",
          "Section and elevation markers setup",
          "Practical: Produce four elevations and one section automatically"
        ]
      },
      {
        module: "Module 6: 3D Architectural Modeling",
        topics: [
          "3D navigation: orbit, walk, flythrough",
          "Extruding, PressPull and Boolean operations",
          "3D walls, roofs, dormers and skylights",
          "Modelling furniture, windows and doors in 3D",
          "Converting 2D plans to 3D building model",
          "Practical: Create 3D model and perspective views"
        ]
      },
      {
        module: "Module 7: Visualization and Rendering",
        topics: [
          "Applying materials and textures (library + custom)",
          "Lighting: sun, sky, artificial lights and shadows",
          "Render settings: quality, output size, background",
          "Realistic views for client presentation",
          "Creating camera paths and walkthroughs",
          "Practical: Render exterior and interior perspectives"
        ]
      },
      {
        module: "Module 8: Sections, Details & Schedules",
        topics: [
          "Automatic sections and details from model",
          "Editing section views and adding detail components",
          "Door, window and room schedules (live data)",
          "Keynotes and construction callouts",
          "Automatic tagging and label management",
          "Practical: Generate door/window schedule and wall section"
        ]
      },
      {
        module: "Module 9: Documentation & Sheet Set Management",
        topics: [
          "Layouts, viewports and plot styles (CTB/STB)",
          "Title blocks, sheet indexes and revision tables",
          "Generating plan, section and elevation sheets",
          "Sheet set manager for large projects",
          "Publishing to PDF, DWF and plotting",
          "Practical: Create full sheet set with cover sheet"
        ]
      },
      {
        module: "Module 10: Collaboration & BIM Coordination",
        topics: [
          "Import/export DWG, DXF, IFC and PDF",
          "External references and shared projects",
          "Coordinating with structural and MEP drawings",
          "Linking AutoCAD Architecture with Revit and Navisworks",
          "Drawing standards and quality control checklists",
          "Practical: Export IFC and run Navisworks clash check"
        ]
      },
      {
        module: "Module 11: Advanced Tools & Customisation",
        topics: [
          "Custom tool palettes and content browser",
          "Creating/editing wall, door and window styles",
          "Annotation and display configurations",
          "Layer keys and property sets (data tags)",
          "Macros and scripts introduction (LISP, script files)",
          "Practical: Build office template with custom styles"
        ]
      },
      {
        module: "Module 12: Project-Based Workshop",
        topics: [
          "Architectural modelling of a 2-storey residential/commercial building",
          "Generate floor plans, elevations, sections and 3D views",
          "Produce construction documentation sheets",
          "Create door/window schedules and material lists",
          "Final renderings and layout presentation",
          "Deliverables: Full project file, DWG/DWF set, PDF portfolio and project report"
        ]
      }
    ]
  },
  {
    id: "t21",
    title: "3ds Max – Architectural Visualization & Rendering",
    description: "Professional 3ds Max training: model, texture, light and render photorealistic buildings. Create walk-through animations, master V-Ray/Corona, and produce client-ready visuals using AutoCAD/Revit links.",
    image: "/traning-images/21-3DS Max Modeling_03.jpg",
    price: 1990,
    rating: 4.9,
    students: 4220,
    duration: "40–50 Hours",
    lessons: 72,
    instructor: "Muhammad Rizwan",
    instructorImage: "/Trainers/Rizwan-director.jpeg",
    category: "Visualization",
    level: "Beginner to Advanced",
    objectives: [
      "Model detailed architectural interiors & exteriors using editable poly, spline and modifier workflows",
      "Create realistic materials with bitmaps, UVW mapping, normal/bump maps and PBR workflows",
      "Light scenes with Sun & Sky, HDRI, IES and photometric fixtures for day/night shots",
      "Set up V-Ray/Corona renderer, optimise settings, use denoisers and render elements for post",
      "Produce camera walk-through animations and fly-throughs with keyframes and curve editor",
      "Integrate AutoCAD plans and Revit models via FBX/Link for seamless BIM visualisation"
    ],
    requirements: [
      "Basic computer skills and interest in 3D/visualisation",
      "Access to Autodesk 3ds Max (latest) and V-Ray or Corona Renderer (educational or commercial)",
      "Windows 10/11 PC (16 GB+ RAM, GTX/RTX GPU recommended)",
      "Optional: AutoCAD/Revit for import exercises (files provided)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to 3ds Max & Visualization",
        topics: [
          "Overview of 3ds Max for architectural visualisation",
          "3D workflow: modelling → materials → lighting → rendering → animation",
          "Interface: viewports, command panel, menus, ribbon",
          "Project folder management and file organisation",
          "Units, scale and coordinate system setup",
          "Integration with AutoCAD, Revit and SketchUp files"
        ]
      },
      {
        module: "Module 2: Basic 3D Modeling Tools",
        topics: [
          "Standard and extended primitives (box, cylinder, plane)",
          "Sub-object levels: vertex, edge, polygon, element",
          "Editable poly modelling concepts",
          "Transformations: move, rotate, scale, align, array",
          "Snapping and precision modelling tools",
          "Layer and object management for architectural projects",
          "Practical: Model a simple table and chair set"
        ]
      },
      {
        module: "Module 3: Architectural Modeling Techniques",
        topics: [
          "Importing 2D CAD plans (DWG/DXF) and setting scale",
          "Creating walls, doors, windows and floors from CAD lines",
          "Building facades and structural elements",
          "Compound objects: Boolean, ProBoolean, Loft, Scatter",
          "Modifiers: Bend, Taper, Shell, Lattice, FFD",
          "Modelling interior elements (furniture, fixtures, stairs)",
          "Practical: Model a two-storey villa shell from CAD plan"
        ]
      },
      {
        module: "Module 4: Advanced Modeling & Topology",
        topics: [
          "Editable poly techniques for curved architecture",
          "Modelling domes, arches, columns and cornices",
          "Spline modelling and extrusion for profiles",
          "Terrain and site models from survey contours",
          "Using XRef scenes for large projects",
          "Practical: Create curved balcony and entrance canopy"
        ]
      },
      {
        module: "Module 5: Materials and Texturing",
        topics: [
          "Material Editor (Slate) vs Compact",
          "Standard vs Physical materials (PBR)",
          "Bitmap textures, UVW Map and Unwrap UVW",
          "Bump, normal, displacement and reflection maps",
          "Creating glass, metal, wood, concrete, fabric",
          "Material libraries and consistency across scenes",
          "Practical: Apply realistic brick, marble and glass to villa"
        ]
      },
      {
        module: "Module 6: Lighting Techniques",
        topics: [
          "Lighting principles in 3D visualisation",
          "Photometric vs standard lights",
          "Sun & Sky system and Daylight controller",
          "HDRI environment lighting setup",
          "IES lights for interior fixtures",
          "Exposure control and white balance",
          "Practical: Light interior scene with IES and exterior with HDRI"
        ]
      },
      {
        module: "Module 7: Cameras and Composition",
        topics: [
          "Target vs free cameras",
          "Focal length, sensor size and depth of field",
          "Rule of thirds and safe frames",
          "Camera path animation for walkthroughs",
          "Using clipping planes and atmosphere",
          "Practical: Set up golden-hour exterior camera"
        ]
      },
      {
        module: "Module 8: Rendering Fundamentals",
        topics: [
          "Render engines: Scanline, Arnold, V-Ray, Corona overview",
          "Render setup: resolution, aspect ratio, time limits",
          "Global illumination (GI), ambient occlusion, caustics",
          "Render elements for post (Z-depth, reflection, alpha)",
          "Batch rendering and network rendering concepts",
          "Scene optimisation and polygon count reduction",
          "Practical: Produce high-res still images with Arnold"
        ]
      },
      {
        module: "Module 9: V-Ray or Corona Renderer (Professional Focus)",
        topics: [
          "Installing and configuring V-Ray/Corona",
          "Material editor (V-RayMtl, CoronaMtl) and libraries",
          "GI settings: Brute force, Light cache, Path tracing",
          "Interior and exterior rendering workflows",
          "Denoising and render-time management",
          "LightMix and post-processing inside frame buffer",
          "Practical: Produce photorealistic interior with Corona"
        ]
      },
      {
        module: "Module 10: Environment & Landscaping",
        topics: [
          "Sky backgrounds and gradient ramps",
          "Adding trees, cars and people (RPC & proxy objects)",
          "Forest Pack / Scatter for grass and vegetation",
          "Ground materials, roads and curb textures",
          "Water surfaces and reflection tweaks",
          "Practical: Populate villa site with landscaping and vehicles"
        ]
      },
      {
        module: "Module 11: Animation & Walkthroughs",
        topics: [
          "Keyframe animation basics",
          "Camera path constraint for walkthrough",
          "Object animation (doors, elevators, lights)",
          "Timeline, curve editor and easing",
          "Rendering animation sequences (AVI, MP4, image sequence)",
          "Frame rate, motion blur and output settings",
          "Practical: Create 30-second villa walkthrough"
        ]
      },
      {
        module: "Module 12: Post-Production & Presentation",
        topics: [
          "Render output formats and bit depth",
          "Compositing in Photoshop (layers, masks, colour correction)",
          "Adding backgrounds, people cut-outs and lens effects",
          "Client presentation boards and render contact sheets",
          "Portfolio preparation and file naming conventions",
          "Capstone: Produce 4K stills and 1080p animation for portfolio"
        ]
      },
      {
        module: "Module 13: Project-Based Workshop",
        topics: [
          "Full 3D modelling of a residential or commercial building",
          "Material application and lighting setup",
          "Interior and exterior rendering with V-Ray/Corona",
          "Camera animation for walkthrough",
          "Final render and presentation output",
          "Deliverables: Complete 3D model, high-res renders, walkthrough video, material library"
        ]
      }
    ]
  },
  {
    id: "t22",
    title: "SketchUp – 3D Modeling & Visualization for Architecture",
    description: "Professional SketchUp training: from 3D massing to photorealistic renders. Master modelling, V-Ray/Enscape, Layout docs, walk-throughs and BIM links with Revit/AutoCAD. Deliver full presentation package.",
    image: "/traning-images/22-Sketchup_02.webp",
    price: 1990,
    rating: 4.8,
    students: 3650,
    duration: "30–40 Hours",
    lessons: 60,
    instructor: "Muhammad Rizwan",
    instructorImage: "/Trainers/Rizwan-director.jpeg",
    category: "Visualization",
    level: "Beginner to Advanced",
    objectives: [
      "Create accurate 3D architectural models from CAD plans using native and extension tools",
      "Apply realistic materials, map textures and manage component libraries for interiors & exteriors",
      "Perform daylight studies with Shadow Tools and prepare models for V-Ray/Enscape rendering",
      "Generate construction documents in Layout: plans, elevations, sections, dims and title blocks",
      "Produce camera walk-through animations and real-time fly-throughs for client presentations",
      "Exchange DWG, IFC and 3DS files with Revit, AutoCAD and Lumion for coordinated BIM workflows"
    ],
    requirements: [
      "Basic computer skills and interest in architectural design",
      "SketchUp Pro (latest) and Layout installed",
      "V-Ray or Enscape (educational/commercial) for rendering modules",
      "Windows or macOS computer (8 GB+ RAM recommended)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to SketchUp",
        topics: [
          "Interface, toolbars and shortcut keys",
          "3D modelling workflow overview",
          "Navigation: orbit, pan, zoom, fit",
          "Units, scales and template selection",
          "File management and project organisation"
        ]
      },
      {
        module: "Module 2: Drawing and Editing Tools",
        topics: [
          "Line, arc, rectangle, circle, polygon",
          "Move, rotate, scale, Push/Pull, Offset",
          "Groups vs components: best practices",
          "Snapping, inference and precision entry",
          "Dynamic components introduction"
        ]
      },
      {
        module: "Module 3: Architectural 3D Modeling",
        topics: [
          "Importing 2D CAD plans (DWG/DXF)",
          "Creating walls, floors, roofs and openings",
          "Doors, windows and stair components",
          "Using 3D Warehouse and model libraries",
          "Interior and exterior feature detailing"
        ]
      },
      {
        module: "Module 4: Advanced Modeling Techniques",
        topics: [
          "Follow Me tool for complex profiles",
          "Curved and organic forms with Sandbox",
          "Terrain modelling from survey contours",
          "Layers (Tags) and Outliner hierarchy",
          "Section planes for interior views"
        ]
      },
      {
        module: "Module 5: Materials and Textures",
        topics: [
          "Applying and editing materials",
          "Custom textures and UV mapping",
          "Material libraries for architecture",
          "Transparency, reflection and bump maps",
          "Optimising materials for rendering"
        ]
      },
      {
        module: "Module 6: Lighting & Shadows",
        topics: [
          "Sun and Shadow settings for daylight studies",
          "Real-time shadow analysis",
          "Preparing model for V-Ray/Enscape lighting",
          "HDRI sky and artificial light placement"
        ]
      },
      {
        module: "Module 7: Components, Groups & Model Organisation",
        topics: [
          "Creating reusable components",
          "Outliner for hierarchy control",
          "Scenes and styles for visualisation",
          "Template and library management"
        ]
      },
      {
        module: "Module 8: Layout & Documentation",
        topics: [
          "SketchUp Layout interface",
          "Linking 3D model to 2D sheets",
          "Plans, elevations, sections auto-generated",
          "Dimensions, labels and title blocks",
          "Export PDF/DWG for construction"
        ]
      },
      {
        module: "Module 9: Rendering & Visualization (V-Ray/Enscape)",
        topics: [
          "Renderer installation and settings",
          "Materials and light placement",
          "Camera settings for photorealism",
          "Render output and denoising",
          "Post-processing basics"
        ]
      },
      {
        module: "Module 10: Animation & Walkthroughs",
        topics: [
          "Scene tabs for keyframes",
          "Camera path and timing",
          "Exporting video (MP4/AVI)",
          "Real-time walkthrough with Enscape"
        ]
      },
      {
        module: "Module 11: Collaboration & BIM Integration",
        topics: [
          "DWG, IFC, 3DS import/export",
          "Revit, AutoCAD, Lumion link",
          "Model coordination for BIM",
          "Extensions and plugin ecosystem"
        ]
      },
      {
        module: "Module 12: Project-Based Workshop",
        topics: [
          "3D model residential/commercial building",
          "Apply materials, lights, render",
          "Generate Layout sheets and walkthrough",
          "Deliverables: 3D model, PDF docs, render images, animation"
        ]
      }
    ]
  },

  {
    id: "t23",
    title: "3D Models Rendering – Arch | Infra | Product (Professional)",
    description: "Master multi-engine rendering workflows: V-Ray, Lumion, Enscape, Corona, Twinmotion. Learn to texture, light and render buildings, roads, bridges and products. Produce photoreal stills, animations and VR panoramas for client presentations.",
    image: "/traning-images/23-Models Rendering_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 4180,
    duration: "40–50 Hours",
    lessons: 75,
    instructor: "Muhammad Rizwan",
    instructorImage: "/Trainers/Rizwan-director.jpeg",
    category: "Visualization",
    level: "Intermediate to Advanced",
    objectives: [
      "Clean, optimise and UV-map models from SketchUp, 3ds Max, Revit, Rhino for render",
      "Create PBR materials (metal, glass, concrete, water, vegetation) and manage libraries",
      "Light interiors/exteriors with sun, sky, HDRI, IES; control exposure and white balance",
      "Set up cameras, depth of field and composition rules for architecture, infra & product shots",
      "Render with V-Ray, Corona, Lumion, Enscape, Twinmotion; balance quality vs speed",
      "Post-process passes in Photoshop/After Effects and build client presentation boards"
    ],
    requirements: [
      "Intermediate 3D modelling skills (any platform)",
      "Access to at least one rendering engine (V-Ray, Corona, Lumion, Enscape or Twinmotion)",
      "Windows 10/11 PC with GTX/RTX GPU (8 GB+ VRAM recommended)",
      "Photoshop or After Effects for post-production modules"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Rendering & Visualization",
        topics: [
          "Rendering pipeline overview (model → materials → lighting → camera → render → post)",
          "Real-time vs offline rendering pros/cons",
          "Engine comparison: V-Ray, Corona, Lumion, Enscape, Twinmotion",
          "Integration workflows with SketchUp, 3ds Max, Revit, Rhino",
          "System specs and GPU/CPU optimisation tips"
        ]
      },
      {
        module: "Module 2: Preparing 3D Models for Rendering",
        topics: [
          "Model cleanup: delete unused geometry, materials, layers",
          "Scale and units verification",
          "Layer/tag organisation for render passes",
          "Import/export formats: FBX, DWG, DAE, IFC, SKP",
          "UV mapping basics and texture alignment",
          "Proxy objects and instancing for heavy scenes"
        ]
      },
      {
        module: "Module 3: Materials and Texturing",
        topics: [
          "PBR theory: diffuse/albedo, reflection, gloss, roughness, normal, bump, displacement",
          "Creating metal, glass, concrete, wood, fabric, water, vegetation materials",
          "Using material libraries and Substance textures",
          "UVW mapping vs box mapping for large surfaces",
          "Customising material properties per engine (V-Ray, Corona, Lumion, etc.)",
          "Practical: Build a master material library for architecture & infra"
        ]
      },
      {
        module: "Module 4: Lighting Techniques",
        topics: [
          "Light physics: colour temperature, intensity, falloff",
          "Natural lighting: Sun & Sky, HDRI domes, physical sky",
          "Artificial lighting: spot, omni, IES, area, emissive",
          "Interior vs exterior lighting setups",
          "Global Illumination (GI), ambient occlusion, light portals",
          "Optimising light samples for speed vs quality",
          "Practical: Day and night lighting for an exterior building shot"
        ]
      },
      {
        module: "Module 5: Camera Setup & Composition",
        topics: [
          "Camera types: target, free, physical",
          "Focal length, sensor size, depth of field",
          "Exposure, shutter, ISO, white balance",
          "Composition rules: rule of thirds, leading lines, eye level",
          "Multiple view setup and batch camera rendering",
          "Walkthrough path planning for animation",
          "Practical: Compose hero shots for villa, bridge and product"
        ]
      },
      {
        module: "Module 6: Rendering with V-Ray (SketchUp / 3ds Max / Revit)",
        topics: [
          "V-Ray asset editor and material workflow",
          "V-Ray Sun & Sky vs HDRI dome light",
          "Render settings: quality sliders, noise threshold, denoiser",
          "Render elements (Z-depth, reflection, lighting, AO) for post",
          "Batch rendering and cloud credits",
          "Practical: Produce 4K exterior and interior stills with V-Ray"
        ]
      },
      {
        module: "Module 7: Real-Time Engines – Lumion / Enscape / Twinmotion",
        topics: [
          "Model import and material replacement workflow",
          "Real-time lighting and weather controls",
          "Adding entourage: trees, people, cars, furniture",
          "Camera path and fly-through recording",
          "Output: stills, videos, 360° panoramas, VR",
          "Practical: 30-second fly-through of urban infrastructure scene"
        ]
      },
      {
        module: "Module 8: Environment & Detailing",
        topics: [
          "Site context: roads, sidewalks, terrain",
          "Vegetation scatter (Forest Pack, Lumion library, Twinmotion paint)",
          "Vehicles, people and animated entourage",
          "Water surfaces and reflection planes",
          "Atmospheric effects: fog, rain, snow, bloom",
          "Practical: Populate a highway bridge scene with full context"
        ]
      },
      {
        module: "Module 9: Rendering Optimization & Workflow",
        topics: [
          "Balancing quality vs speed: sampling, GI bounces, light cache",
          "Render layers and passes for flexibility",
          "GPU vs CPU rendering, memory management",
          "Network rendering and render farm overview",
          "Automating batch jobs with scripts/back-burner"
        ]
      },
      {
        module: "Module 10: Post-Production & Final Output",
        topics: [
          "Exporting render passes (lighting, shadow, reflection, AO, Z-depth)",
          "Photoshop compositing: levels, curves, colour grading",
          "After Effects: sky replacement, lens effects, motion blur",
          "Creating presentation boards and render contact sheets",
          "Portfolio preparation and file naming conventions",
          "Practical: Build 3 presentation boards (arch, infra, product)"
        ]
      },
      {
        module: "Module 11: Specialised Rendering Projects",
        topics: [
          "Architectural exterior – building + landscape context",
          "Architectural interior – artificial & natural lighting mix",
          "Infrastructure – roads, bridges, rail with night lighting",
          "Product – furniture, industrial parts, studio setup",
          "Landscape – terrain, vegetation, water bodies",
          "Night renders – artificial light glow and bloom"
        ]
      },
      {
        module: "Module 12: Project-Based Workshop",
        topics: [
          "Rendering a residential or commercial building (exterior + interior)",
          "Infrastructure model (road / bridge / urban scene)",
          "Product visualization project (furniture or equipment)",
          "Creating complete presentation package with post-production",
          "Deliverables: High-res stills, 30-sec animation, PSD boards, material/light preset library"
        ]
      }
    ]
  },
  {
    id: "t24",
    title: "Beyond CAD / Civil Engine – 3D Visualization & Infrastructure Design",
    description: "Master Beyond CAD (Unreal-based) for transportation visuals: import CAD/InfraWorks models, place 3D assets, simulate traffic, create fly-throughs and produce stakeholder-ready stills/videos for roads, bridges and utilities.",
    image: "/traning-images/24-Civil Engine_01.webp",
    price: 1990,
    rating: 4.8,
    students: 1890,
    duration: "30–40 Hours",
    lessons: 50,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Visualization",
    level: "Intermediate to Advanced",
    objectives: [
      "Import and georeference CAD/InfraWorks/SU models into Beyond CAD with correct units and origin",
      "Use Typicals module to place lanes, medians, barriers, signage and vegetation from built-in libraries",
      "Create traffic simulation paths, assign vehicles/pedestrians and preview real-time animations",
      "Set up cameras (static, fly-through, drive-through) and compose scenes for public outreach",
      "Apply materials, lighting, weather and shadow settings for photoreal stills and 4K videos",
      "Optimise large scenes, manage asset count and export MP4/PNG deliverables for stakeholder meetings"
    ],
    requirements: [
      "Intermediate CAD skills (AutoCAD, Civil 3D, InfraWorks or SketchUp)",
      "Beyond CAD (latest) installed and licensed (student or commercial)",
      "Windows 10/11 PC with GTX 1060+ or RTX GPU (8 GB VRAM recommended)",
      "Basic understanding of road/transport terminology"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Beyond CAD / Civil Engine",
        topics: [
          "Software overview: visualisation vs traditional CAD",
          "System requirements, installation, licensing",
          "UI tour: viewport, content browser, timeline, typicals",
          "Workflow: import → asset placement → traffic → render",
          "Project folder structure and file management"
        ]
      },
      {
        module: "Module 2: Model Import & Preparation",
        topics: [
          "Supported formats: DWG, DXF, FBX, OBJ, SKP",
          "Importing from Civil 3D, InfraWorks, SketchUp",
          "Georeferencing, units (metric/imperial) and origin alignment",
          "Terrain import and surface cleanup",
          "Optimising geometry: poly count, layer purge, material merge"
        ]
      },
      {
        module: "Module 3: Asset Placement & Scene Building",
        topics: [
          "Built-in library: vehicles, signage, vegetation, utilities",
          "Typicals module: lanes, medians, shoulders, barriers",
          "Drag-and-drop placement and snapping options",
          "Material application: road surfaces, asphalt, concrete, grass",
          "Environment settings: sun/sky, background, weather presets"
        ]
      },
      {
        module: "Module 4: Animation & Visualization Techniques",
        topics: [
          "Camera types: static, path, drone, drive-through",
          "Keyframe timeline and speed control",
          "Scene sequencing: construction phasing, design alternatives",
          "Real-time vs offline render choices",
          "Compositing with site photos (overlay mode)"
        ]
      },
      {
        module: "Module 5: Infrastructure-specific Workflows",
        topics: [
          "Highway lanes, markings, guardrails, noise barriers",
          "Bridge decks, piers, abutments from library",
          "Utility placement: drainage, manholes, street lighting",
          "Traffic control: signals, signs, cones, work-zone visuals",
          "Public outreach: annotation overlays and storyboards"
        ]
      },
      {
        module: "Module 6: Rendering, Output & Presentation",
        topics: [
          "Output settings: still (4K), video (MP4), 360° panorama",
          "Render quality presets and time vs quality trade-off",
          "Batch export and naming conventions",
          "Creating presentation packages for reports/meetings",
          "Best practices: camera composition, lighting, asset density"
        ]
      },
      {
        module: "Module 7: Advanced Topics & Optimization",
        topics: [
          "Performance: LOD, culling, instancing, texture streaming",
          "Custom asset import (FBX/OBJ) and material reassignment",
          "Phasing and alternatives in one scene",
          "Future roadmap: AI traffic, live data feeds",
          "Integration with Unreal Editor for custom scripting"
        ]
      },
      {
        module: "Module 8: Capstone Project & Workshop",
        topics: [
          "Select urban street redesign case",
          "Import CAD base → terrain → typicals → assets",
          "Add traffic simulation and camera paths",
          "Render stills and 30-second walkthrough",
          "Package: model files + MP4 + report on visual approach"
        ]
      }
    ]
  },
  {
    id: "t25",
    title: "Dynamo Scripts for Civil 3D – Roads & Infrastructure Automation",
    description: "Advanced Dynamo for Civil 3D: automate alignments, corridors, surfaces, pipe networks, quantity reports and QA/QC. Integrate Python, Excel and deliver rule-based road & drainage design workflows.",
    image: "/traning-images/25-Civil 3D Dynamo Scripts_011.jpg",
    price: 2000,
    rating: 4.9,
    students: 1560,
    duration: "40–60 Hours",
    lessons: 70,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Professional",
    level: "Advanced",
    objectives: [
      "Automate repetitive Civil 3D tasks: alignments, corridors, surfaces, pipe networks, sheets",
      "Build parametric road templates, offset alignments, curb returns and superelevation rules",
      "Create grading scripts, cut/fill volumes and slope-check visuals with colour coding",
      "Generate pipe networks, assign invert levels, detect clashes and export drainage tables",
      "Link Excel/CSV for bulk editing, quantities and reports; write back to Civil 3D",
      "Extend Dynamo with Python (Civil 3D API) for batch exports and custom calculations"
    ],
    requirements: [
      "Solid Civil 3D skills (alignments, corridors, pipe networks, surfaces)",
      "Access to Civil 3D (latest) and Dynamo for Civil 3D",
      "Basic Python helpful but not mandatory",
      "Windows PC with 16 GB+ RAM"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Dynamo for Civil 3D",
        topics: [
          "Visual programming concepts vs traditional CAD",
          "Dynamo UI: workspace, nodes, connectors, packages",
          "Civil 3D object model through Dynamo",
          "Node types: input, action, output, list, geometry",
          "Practical: place points along alignment, extract station data"
        ]
      },
      {
        module: "Module 2: Connecting Dynamo with Civil 3D Elements",
        topics: [
          "Read/write alignments, profiles, surfaces, corridors, pipes",
          "Object IDs, handles and CivilConnection package",
          "Filter and sort Civil 3D entities",
          "Practical: extract alignment geometry to Excel"
        ]
      },
      {
        module: "Module 3: Parametric Road Design Automation",
        topics: [
          "Parametric road templates with Dynamo",
          "Offset alignments for edges/medians dynamically",
          "Automated curb returns and turning radii",
          "Superelevation assignment via script",
          "Target mapping for assemblies",
          "Practical: create entire corridor from centreline"
        ]
      },
      {
        module: "Module 4: Terrain, Grading & Surface Management",
        topics: [
          "Create TIN surfaces from points/lines",
          "Extract elevations and feature lines",
          "Batch grading from polylines",
          "Slope/elevation check scripts",
          "Cut & fill volume reports",
          "Practical: finish ground surface from design points"
        ]
      },
      {
        module: "Module 5: Drainage & Utility Network Automation",
        topics: [
          "Read pipe network data",
          "Auto-create pipes & structures along alignment",
          "Assign invert levels and slope rules",
          "Clash detection pipe vs corridor",
          "Export drainage tables to Excel",
          "Practical: generate storm network with manholes"
        ]
      },
      {
        module: "Module 6: Data Management & Excel Integration",
        topics: [
          "Read/write Excel via Dynamo",
          "Bulk edit object properties",
          "Auto-annotate and update labels",
          "Quantity reports and data tables",
          "QA/QC export scripts",
          "Practical: update alignment names from spreadsheet"
        ]
      },
      {
        module: "Module 7: Visualization, QA/QC and Reports",
        topics: [
          "Design compliance checks (slope, superelevation)",
          "Colour-code non-compliance zones",
          "Auto-create section views",
          "Report generation from Dynamo outputs",
          "Navisworks/InfraWorks link for visuals",
          "Practical: colour-code slopes > 5 %"
        ]
      },
      {
        module: "Module 8: Python Integration in Dynamo",
        topics: [
          "Python node overview",
          "Civil 3D .NET API basics",
          "Error handling and debugging",
          "Batch processing loops",
          "Practical: batch export profiles with Python"
        ]
      },
      {
        module: "Module 9: Practical Automation Projects",
        topics: [
          "Urban road corridor full automation",
          "Stormwater network generation",
          "Grading and volume reports",
          "Sheet production automation",
          "Practical: deliver complete project scripts"
        ]
      },
      {
        module: "Module 10: Capstone Project",
        topics: [
          "Design & automate road + drainage infrastructure",
          "Parametric corridor, utility layout, surfaces",
          "Quantity reports and QA visuals",
          "Deliverables: .dyn scripts, DWG, Excel report, workflow PDF"
        ]
      }
    ]
  },
  {
    id: "t26",
    title: "Professional Quantity Surveying – Cost Management & BIM",
    description: "Comprehensive QS training: measurement (SMM7/NRM2), estimating, contract law, BIM 5D, CostX/Bluebeam, Excel cash-flow, Primavera scheduling. Deliver tender docs, BoQ and capstone project aligned to RICS/AIQS/NIQS.",
    image: "/traning-images/26-Quantity Surveying_02.jpg",
    price: 1990,
    rating: 4.8,
    students: 2340,
    duration: "10 Weeks (80 Hours)",
    lessons: 85,
    instructor: "Sarah Mitchell",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Prepare accurate Bills of Quantities using SMM7, NRM2, CESMM4 and digital take-off tools",
      "Produce cost plans, estimates and tender documents with risk and value engineering",
      "Administer FIDIC, NEC, JCT contracts, handle claims and dispute resolution",
      "Control project budgets with cash-flow, EVM, change control and BIM 5D workflows",
      "Use CostX, Bluebeam, Excel QS, Primavera P6 and Revit 5D for integrated cost management",
      "Deliver capstone tender package and present to professional panel (RICS/AIQS/NIQS aligned)"
    ],
    requirements: [
      "Basic construction or engineering knowledge",
      "Access to CostX (or Bluebeam/PlanSwift), Excel, Primavera P6 student version",
      "Windows PC with 8 GB+ RAM",
      "No prior QS experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Quantity Surveying",
        topics: [
          "QS roles, responsibilities, ethics (RICS, AIQS, NIQS)",
          "Construction stakeholders and project stages",
          "History and evolution of the profession",
          "Learning outcome: understand QS scope and importance"
        ]
      },
      {
        module: "Module 2: Construction Technology & Materials",
        topics: [
          "Materials properties: concrete, steel, timber, composites",
          "Sub/super-structure methods and plant",
          "Building services: MEP, HVAC, fire",
          "Sustainable & green materials",
          "Outcome: link materials/methods to cost drivers"
        ]
      },
      {
        module: "Module 3: Measurement & Quantification of Works",
        topics: [
          "SMM7, NRM2, CESMM4 rules and formats",
          "Principles of taking-off: order, accuracy, waste",
          "Digital measurement with CostX/Bluebeam/PlanSwift",
          "Practical take-offs from drawings",
          "Outcome: produce accurate BoQ"
        ]
      },
      {
        module: "Module 4: Construction Economics",
        topics: [
          "Cost planning vs cost control",
          "Life-cycle costing and whole-life value",
          "Value engineering and value management",
          "Inflation and escalation management",
          "Outcome: apply economic principles across project life"
        ]
      },
      {
        module: "Module 5: Estimating and Tendering",
        topics: [
          "Estimate types: preliminary, detailed, definitive",
          "Unit rate, approximate quantities, elemental analysis",
          "Tender docs, bid evaluation, contractor selection",
          "Risk assessment in estimating",
          "Outcome: prepare tender package and evaluate bids"
        ]
      },
      {
        module: "Module 6: Contract Administration & Procurement",
        topics: [
          "Lump sum, cost-plus, design-build, target cost",
          "FIDIC, NEC, JCT core clauses",
          "Procurement routes: traditional, D&B, PPP",
          "Claims, variations and dispute resolution",
          "Outcome: administer contracts and manage claims"
        ]
      },
      {
        module: "Module 7: Project Management & Cost Control",
        topics: [
          "Gantt, CPM, PERT using Primavera P6",
          "Cash-flow forecasting and S-curves",
          "Budgetary control, cost reports, change control",
          "Earned value management (EVM)",
          "Outcome: monitor and control project costs"
        ]
      },
      {
        module: "Module 8: Construction Law & Ethics",
        topics: [
          "Legal systems and construction legislation",
          "Contractual obligations and liabilities",
          "Professional negligence and ethics",
          "Health & safety regulations",
          "Outcome: operate within legal and ethical framework"
        ]
      },
      {
        module: "Module 9: Digital Quantity Surveying (BIM Integration)",
        topics: [
          "BIM levels and 5D cost estimation",
          "Revit 5D take-off and Navisworks coordination",
          "CostX BIM measure and IFC import",
          "Data interoperability and COBie",
          "Outcome: leverage digital tools for collaborative cost management"
        ]
      },
      {
        module: "Module 10: Software Labs & Tools Training",
        topics: [
          "AutoCAD: interpreting drawings for take-off",
          "CostX/Bluebeam/PlanSwift: digital measure and mark-up",
          "Excel QS: rate build-ups, cash-flow, pivot tables",
          "Primavera P6: schedule integration with cost",
          "Outcome: proficient in industry-standard QS software"
        ]
      },
      {
        module: "Module 11: Capstone Project – Full Tender Package",
        topics: [
          "Real-life case study: residential/commercial/infra",
          "Prepare full BoQ, cost plan, risk register, tender docs",
          "Schedule integration and cash-flow forecast",
          "Present to professional panel (mock RICS/AIQS interview)",
          "Deliverables: PDF tender set, Excel cost model, P6 schedule, presentation slides"
        ]
      }
    ]
  },
  {
    id: "t27",
    title: "QA/QC Short Course – Construction & Engineering Quality Control",
    description: "Practical QA/QC training: master ISO 9001, ITPs, NCRs, site inspections, NDT basics, codes (ASTM/ACI/BS/ASME) and digital reporting. Deliver compliant quality plans and earn QA/QC Inspector certificate.",
    image: "/traning-images/27-QAQC_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 2760,
    duration: "40 Hours (5 Days Intensive)",
    lessons: 45,
    instructor: "James Wilson",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Implement ISO 9001-compliant QMS and prepare Inspection & Test Plans (ITPs)",
      "Conduct site inspections for civil, structural, mechanical & electrical works",
      "Interpret ASTM, ACI, BS, ASME codes and verify material/test compliance",
      "Manage NCRs, CARs, MIRs and compile final quality dossiers for handover",
      "Use Excel, Procore, Aconex for digital QA/QC reporting and audit trails",
      "Pass oral/practical exam and earn QA/QC Inspector certificate"
    ],
    requirements: [
      "Basic construction or engineering background",
      "Access to MS Excel and PDF reader (templates provided)",
      "Windows PC or Mac for online modules",
      "No prior QA/QC experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to QA/QC",
        topics: [
          "QA vs QC definitions and project lifecycle roles",
          "Quality concepts: inspection, testing, verification, validation",
          "Professional ethics and responsibilities of QA/QC inspectors",
          "Learning outcome: understand QA/QC fundamentals and inspector duties"
        ]
      },
      {
        module: "Module 2: Quality Management Systems (QMS)",
        topics: [
          "ISO 9001:2015 structure and key principles",
          "Quality policy, objectives and manual preparation",
          "Document control and record management",
          "NCRs and CARs workflow",
          "Outcome: develop and maintain a compliant QMS"
        ]
      },
      {
        module: "Module 3: Inspection & Testing Procedures",
        topics: [
          "ITP preparation: hold, witness, review points",
          "Material inspection and MTR verification",
          "Visual inspection techniques and checklists",
          "Sampling plans and destructive vs NDT overview",
          "Outcome: create and execute ITPs on site"
        ]
      },
      {
        module: "Module 4: QA/QC in Construction Projects",
        topics: [
          "Concrete, steel, formwork, rebar checks per ACI/ASTM",
          "Earthworks, blockwork, plaster, tiling QA",
          "Material approval procedures (MAR, MIR)",
          "Site audits and inspection logs",
          "Outcome: apply civil/structural QC procedures"
        ]
      },
      {
        module: "Module 5: QA/QC in Mechanical & Piping Works",
        topics: [
          "WPS, PQR, WQT documentation and review",
          "Welding inspection visual and NDT (RT, UT, PT, MT)",
          "Hydrostatic/pneumatic testing procedures",
          "Material traceability and heat-number tracking",
          "Outcome: inspect mechanical works per ASME/API"
        ]
      },
      {
        module: "Module 6: QA/QC in Electrical & Instrumentation",
        topics: [
          "Cable, transformer, switch-gear inspection",
          "Continuity, insulation resistance and loop testing",
          "Instrument calibration certificates",
          "IEC/NEC compliance checks",
          "Outcome: conduct electrical QC safely"
        ]
      },
      {
        module: "Module 7: Codes, Standards & Specifications",
        topics: [
          "Civil: ASTM, ACI, BS, IS, EN overview",
          "Mechanical: ASME, API, AWS basics",
          "Electrical: IEC, NEC quick reference",
          "Reading project specs and compliance matrices",
          "Outcome: interpret and apply relevant standards"
        ]
      },
      {
        module: "Module 8: Quality Documentation & Reporting",
        topics: [
          "Daily inspection reports, MTRs, test logs",
          "Checklist templates and digital signatures",
          "Final quality dossier and turnover package",
          "Root cause analysis and continuous improvement",
          "Outcome: maintain complete audit trail"
        ]
      },
      {
        module: "Module 9: Audit & Continuous Improvement",
        topics: [
          "Internal/external audit procedures",
          "Non-conformity and preventive action tracking",
          "PDCA, 5 Whys, fishbone diagrams",
          "Outcome: lead audits and drive quality improvements"
        ]
      },
      {
        module: "Module 10: Digital Tools & Software Labs",
        topics: [
          "Excel: quality dashboards, pivot tables, S-curves",
          "Procore/Aconex: document control and NCR workflow",
          "Inspection report templates (provided)",
          "Outcome: use digital tools for efficient QA/QC management"
        ]
      },
      {
        module: "Module 11: Final Assessment / Project",
        topics: [
          "Case study: develop ITP and quality plan for sample project",
          "Practical site inspection simulation",
          "Oral examination and presentation to panel",
          "Outcome: earn QA/QC Inspector certificate"
        ]
      }
    ]
  },
  {
    id: "t28",
    title: "STAAD.Pro – Structural Analysis & Design (Professional)",
    description: "Master STAAD.Pro for RC & steel buildings, bridges and industrial structures. Learn static, seismic, wind and dynamic analyses per IS/ACI/BS/Eurocode; design foundations and produce BIM-linked reports.",
    image: "/traning-images/28-CSI & SAFE_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 3120,
    duration: "50 Hours",
    lessons: 72,
    instructor: "Ehsanullah Harooni",
    instructorImage: "/Trainers/Ehsan-haroni.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Model 2D/3D RC and steel structures using wizard and manual methods",
      "Apply gravity, wind, seismic and temperature loads per IS, ACI, ASCE, BS, Eurocode",
      "Run static, P-delta, buckling, response-spectrum and time-history analyses",
      "Design beams, columns, slabs, trusses and shear walls with auto-reinforcement reports",
      "Use STAAD Foundation Advanced for isolated, combined and pile-cap design",
      "Export results to Excel, AutoCAD, Revit and prepare client-ready calculation packages"
    ],
    requirements: [
      "Basic structural engineering knowledge (forces, moments, codes)",
      "Access to STAAD.Pro CONNECT Edition (student or commercial)",
      "Windows PC (8 GB+ RAM recommended)",
      "No prior STAAD experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to STAAD.Pro & Structural Fundamentals",
        topics: [
          "Structural engineering concepts overview",
          "STAAD.Pro UI, units, coordinate systems",
          "Project workflow and file types",
          "Types of structures: 2D, 3D, RC, steel, truss",
          "Practical: model a simple portal frame"
        ]
      },
      {
        module: "Module 2: Geometry Modeling & Structure Creation",
        topics: [
          "Structure wizard vs manual node/beam input",
          "Member properties and material constants",
          "Support conditions: fixed, pinned, roller",
          "Grouping and reference planes",
          "Practical: model G+3 building frame"
        ]
      },
      {
        module: "Module 3: Loading & Load Combinations",
        topics: [
          "Dead, live, wind, snow, seismic, temperature loads",
          "Auto wind and seismic per IS 875, IS 1893, ASCE 7",
          "Load combinations manual and automatic",
          "Load assignment to members/nodes/areas",
          "Practical: apply full load set to building"
        ]
      },
      {
        module: "Module 4: Structural Analysis",
        topics: [
          "Static, P-delta, buckling analysis",
          "Response spectrum and time history",
          "Moment, shear, deflection diagrams",
          "Error checking and output interpretation",
          "Practical: analyse building for drift limits"
        ]
      },
      {
        module: "Module 5: RCC Design in STAAD.Pro",
        topics: [
          "IS 456, ACI 318, BS 8110, Eurocode 2 setup",
          "Beam, column, slab design and detailing",
          "Shear, torsion, deflection checks",
          "Foundation design basics",
          "Practical: design G+3 RC frame and generate rebar report"
        ]
      },
      {
        module: "Module 6: Steel Structure Design",
        topics: [
          "IS 800, AISC, BS 5950, Eurocode 3 setup",
          "Section database and custom sections",
          "Truss and portal frame modelling",
          "Tension, compression, bending checks",
          "Connection design overview",
          "Practical: design steel truss roof"
        ]
      },
      {
        module: "Module 7: Foundation & Footing Design",
        topics: [
          "STAAD Foundation Advanced interface",
          "Isolated, combined, raft and pile-cap design",
          "Soil-structure interaction basics",
          "Import base reactions from STAAD.Pro",
          "Practical: design footing for column loads"
        ]
      },
      {
        module: "Module 8: Advanced Analysis Features",
        topics: [
          "Response spectrum seismic analysis",
          "Time history earthquake loading",
          "Wind load simulation and dynamic load",
          "Modal analysis and frequency extraction",
          "Practical: perform seismic analysis per IS 1893"
        ]
      },
      {
        module: "Module 9: Report Generation & Documentation",
        topics: [
          "Calculation reports customization",
          "Export to Excel, Word, PDF",
          "3D rendered views and drawings",
          "Model verification checklist",
          "Practical: compile client submission package"
        ]
      },
      {
        module: "Module 10: Integration & Interoperability",
        topics: [
          "Import/export DXF, CIS/2, IFC",
          "Link with AutoCAD and Revit Structures",
          "BIM workflow and model coordination",
          "Interface with STAAD Foundation, RCDC, RAM",
          "Practical: export model to Revit for BIM"
        ]
      },
      {
        module: "Module 11: Capstone Project",
        topics: [
          "Real-life project: G+5 RC building or industrial shed",
          "Complete model → analyse → design → report",
          "Presentation and documentation review",
          "Deliverables: DWG, PDF reports, Excel quantities, BIM model"
        ]
      }
    ]
  },
  {
    id: "t29",
    title: "Primavera P6 – Project Planning & Management (Professional)",
    description: "Master Primavera P6 from scratch: create WBS, schedules, resources, cost control, baselines, EVM, risk analysis and dashboards. Align with PMI/PMBOK, generate S-curves and earn Professional Planner certificate.",
    image: "/traning-images/29-STAD PRO_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 2890,
    duration: "60 Hours (2–3 Months)",
    lessons: 78,
    instructor: "Daniyal Khan",
    instructorImage: "/Trainers/Daniyal Khan.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Create complete WBS, activity lists, logic links and calendars in Primavera P6",
      "Perform CPM scheduling, identify critical path and manage float for time control",
      "Assign and level labour, material and cost resources; generate S-curves and EVM metrics",
      "Set baselines, update progress, track variance (SPI/CPI) and forecast completion dates",
      "Build risk registers, run what-if scenarios and produce stakeholder Gantt/dashboard reports",
      "Integrate with Excel, AutoCAD, Navisworks and Primavera Cloud for collaborative planning"
    ],
    requirements: [
      "Basic understanding of construction or project processes",
      "Access to Oracle Primavera P6 Professional (student or trial version)",
      "Microsoft Excel for data exchange exercises",
      "Windows PC (8 GB+ RAM recommended)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Project Management & Primavera P6",
        topics: [
          "PMI/PMBOK fundamentals and project life-cycle",
          "P6 interface, modules (Professional, EPPM, Cloud)",
          "Key terms: WBS, activities, resources, baseline, critical path",
          "ISO 21500 and planning standards overview",
          "Practical: open sample project and navigate views"
        ]
      },
      {
        module: "Module 2: Creating a New Project",
        topics: [
          "Project creation wizard: start date, calendar, currency, units",
          "EPS and OBS hierarchies for multi-project environments",
          "Global vs project calendars and holidays",
          "Saving and database management",
          "Practical: create a construction project and assign calendars"
        ]
      },
      {
        module: "Module 3: Work Breakdown Structure (WBS)",
        topics: [
          "WBS principles and coding standards",
          "Creating phases, work packages and deliverables",
          "Hierarchical numbering and organisation",
          "WBS for progress tracking and reporting",
          "Practical: build WBS for a 10-storey building"
        ]
      },
      {
        module: "Module 4: Defining & Managing Activities",
        topics: [
          "Activity types: task dependent, resource dependent, level of effort",
          "Activity IDs, descriptions, durations and calendars",
          "Logical relationships: FS, SS, FF, SF with lags/leads",
          "Constraints and milestones",
          "Practical: create 200+ activities with logic links"
        ]
      },
      {
        module: "Module 5: Relationships & Scheduling",
        topics: [
          "Critical Path Method (CPM) concepts",
          "Total float vs free float interpretation",
          "Schedule calculation (F9) and critical path display",
          "Schedule comparison and variance analysis",
          "Practical: identify critical path and float for sample project"
        ]
      },
      {
        module: "Module 6: Resource Management",
        topics: [
          "Resource types: labour, non-labour, material",
          "Resource calendars, roles and rates",
          "Assigning resources to activities",
          "Resource histograms and levelling",
          "Practical: load resources and resolve over-allocations"
        ]
      },
      {
        module: "Module 7: Cost Management & Budgeting",
        topics: [
          "Project budget and cost accounts",
          "Resource costing and activity cost loading",
          "S-curve generation and cash-flow forecasts",
          "Earned Value Management (EVM): SPI, CPI, CV, SV",
          "Practical: produce cost-loaded schedule and S-curve"
        ]
      },
      {
        module: "Module 8: Baselines & Progress Updating",
        topics: [
          "Creating and maintaining baselines",
          "Progress update methods: percent complete, actual dates, remaining duration",
          "Variance analysis: schedule vs baseline",
          "Handling delays and revisions",
          "Practical: update progress after 3 months of construction"
        ]
      },
      {
        module: "Module 9: Monitoring, Reporting & Dashboards",
        topics: [
          "Layouts, filters, groups and sorting for reports",
          "Custom Gantt charts and timescaled logic",
          "Progress curves and earned value reports",
          "Export to Excel, PDF and Power BI",
          "Practical: create executive dashboard with KPIs"
        ]
      },
      {
        module: "Module 10: Project Control & Risk Management",
        topics: [
          "Risk register within P6",
          "What-if scenarios and fast-tracking/crashing",
          "Schedule risk analysis (optional Primavera Risk)",
          "Forecasting and trend analysis",
          "Practical: mitigate 2-week delay using scenario comparison"
        ]
      },
      {
        module: "Module 11: Project Integration & Collaboration",
        topics: [
          "Import/export with Excel, MS Project, AutoCAD",
          "Multi-user database and user security",
          "Primavera Cloud (EPPM) overview and collaboration",
          "Report sharing and communication tools",
          "Practical: synchronise local file with Cloud project"
        ]
      },
      {
        module: "Module 12: Final Project / Capstone",
        topics: [
          "Develop full project plan: WBS, activities, resources, costs, baseline",
          "Update progress, run EVM, generate risk analysis",
          "Present Gantt, S-curve, resource histogram and dashboard to panel",
          "Deliverables: XER file, PDF reports, presentation, certificate"
        ]
      }
    ]
  },
  {
    id: "t30",
    title: "Part Builder for Civil 3D – Infrastructure Applications",
    description: "Master parametric part creation for drainage, culverts, manholes and custom utilities. Build, manage and deploy shared catalogs, integrate with BIM workflows and ensure LOD compliance.",
    image: "/traning-images/30-Part Builder_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 1340,
    duration: "30–40 Hours",
    lessons: 48,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Professional",
    level: "Advanced",
    objectives: [
      "Create dynamic parametric parts (pipes, structures, appurtenances) using Part Builder",
      "Apply dimensional/geometric constraints, formulas and variable geometry for size ranges",
      "Build project-specific catalogs for drainage, sewer, water, culverts and headwalls",
      "Publish, version-control and share catalogs across teams with Content Catalog Editor",
      "Integrate custom parts into Civil 3D pipe networks and coordinate with Revit/InfraWorks",
      "Validate parts against BIM LOD, client specs and perform clash detection in Navisworks"
    ],
    requirements: [
      "Solid Civil 3D skills (pipe networks, corridors, assemblies)",
      "Understanding of infrastructure components (manholes, culverts, pipes)",
      "Access to Civil 3D (latest) and Part Builder (included)",
      "Windows PC with 16 GB+ RAM"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Part Builder",
        topics: [
          "Civil 3D parts catalog overview",
          "Parametric vs static parts",
          "Infrastructure part types and applications",
          "Imperial vs metric catalogs",
          "Workflow: create → validate → publish → deploy"
        ]
      },
      {
        module: "Module 2: Interface & Fundamentals",
        topics: [
          "Part Builder UI walkthrough",
          "Part families and size tables",
          "Parametric constraints (dimensional, geometric)",
          "Work planes, points, dimensions",
          "XML catalog structure overview"
        ]
      },
      {
        module: "Module 3: Parametric Modeling Concepts",
        topics: [
          "Base geometries: extrude, revolve, loft, sweep",
          "Constraints and relationships (formulas, expressions)",
          "Insertion points and connectors/ports",
          "Creating size parameters and ranges",
          "Best practices for reusable parts"
        ]
      },
      {
        module: "Module 4: Creating Custom Parts for Infrastructure",
        topics: [
          "Custom pipes: RC, HDPE, ductile iron, box culverts",
          "Custom structures: manholes, catch basins, chambers, headwalls",
          "Flow connections and invert offsets",
          "Multiple part sizes in one family",
          "Integration with Civil 3D pipe networks"
        ]
      },
      {
        module: "Module 5: Managing and Publishing Part Catalogs",
        topics: [
          "Content Catalog Editor usage",
          "Catalog paths and shared libraries",
          "Import/export and version control",
          "Project-specific part sets",
          "QA/QC process for enterprise catalogs"
        ]
      },
      {
        module: "Module 6: Integration with BIM & Infra Models",
        topics: [
          "Insert parts into Civil 3D networks",
          "Coordinate with Revit/InfraWorks via IFC/IMX",
          "Metadata and attribute mapping (BIM LOD)",
          "Navisworks clash detection for custom parts",
          "Maintaining parametric linkage"
        ]
      },
      {
        module: "Module 7: Advanced Part Builder Techniques",
        topics: [
          "Expressions and formulas for automation",
          "Nested parts and dependent relationships",
          "Variable geometry and conditional visibility",
          "Troubleshooting validation errors",
          "Performance optimisation tips"
        ]
      },
      {
        module: "Module 8: Real-World Case Studies & Project Implementation",
        topics: [
          "Build drainage network part library",
          "Develop highway culvert/headwall catalog",
          "Test parts in live Civil 3D model",
          "Documentation and organisational standards",
          "Handover and maintenance guidelines"
        ]
      },
      {
        module: "Module 9: QA/QC and Standardization",
        topics: [
          "Naming conventions and catalog structure",
          "Version management for multi-disciplinary teams",
          "LOD and client compliance checks",
          "Validation checklists and testing protocols",
          "Outcome: enterprise-ready catalog"
        ]
      }
    ]
  },
  {
    id: "t31",
    title: "Autodesk Inventor for Infrastructure Projects",
    description: "Create custom parametric infrastructure components—culverts, drainage, sign gantries, precast elements—and integrate with Civil 3D / Revit BIM workflows. Generate fabrication drawings, BOMs and cloud-based collaboration.",
    image: "/traning-images/31-Inventor_03.jpg",
    price: 3333,
    rating: 4.8,
    students: 1180,
    duration: "40–50 Hours",
    lessons: 66,
    instructor: "Muhammad Usman Ahmad Khan",
    instructorImage: "/Usman CEO.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Model parametric infrastructure parts using sketches, 3D features and adaptive assemblies",
      "Create sheet-metal components, flat patterns and CNC-ready fabrication drawings",
      "Design precast concrete and steel assemblies with connection detailing and reinforcement placeholders",
      "Export custom parts to Civil 3D Part Builder, Revit RFA and Navisworks for clash detection",
      "Perform FEA stress checks and motion simulation on load-bearing and movable infrastructure elements",
      "Manage Vault/Cloud workflows, version control and deliver client-ready drawing sets"
    ],
    requirements: [
      "Basic CAD skills (AutoCAD or Civil 3D)",
      "Access to Autodesk Inventor Professional (latest)",
      "Windows PC (16 GB+ RAM recommended)",
      "No prior Inventor experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Inventor in Infrastructure Context",
        topics: [
          "Inventor UI and 3D workflow overview",
          "Role in AEC/BIM ecosystem",
          "Integration with Civil 3D, Revit, Naviswork",
          "Use cases: drainage, precast, steel, bridge accessories"
        ]
      },
      {
        module: "Module 2: Core 3D Modeling Tools",
        topics: [
          "Sketch constraints and dimensions",
          "Extrude, revolve, sweep, loft features",
          "Work planes, axes, coordinate control",
          "Project setup for infra components"
        ]
      },
      {
        module: "Module 3: Parametric & Adaptive Modeling",
        topics: [
          "Parameters and equations",
          "Adaptive parts for variable geometry",
          "Excel-driven design tables",
          "Example: variable manhole cover, culvert"
        ]
      },
      {
        module: "Module 4: Assemblies & Top-Down Design",
        topics: [
          "Assembly constraints and joints",
          "Top-down methodology",
          "Example: precast box culvert, drainage inlet"
        ]
      },
      {
        module: "Module 5: Sheet Metal & Fabrication",
        topics: [
          "Sheet-metal environment and flat patterns",
          "Road signage, drainage grates, enclosures",
          "CNC export formats"
        ]
      },
      {
        module: "Module 6: Structural & Precast Components",
        topics: [
          "Frame Generator for steel",
          "Precast concrete modeling",
          "Reinforcement placeholders",
          "Connection detailing"
        ]
      },
      {
        module: "Module 7: BIM Interoperability",
        topics: [
          "Export .ADSK, .RFA, .DWG, .IFC",
          "Link with Civil 3D Part Builder",
          "Navisworks clash detection",
          "Metadata and LOD compliance"
        ]
      },
      {
        module: "Module 8: Visualization & Simulation",
        topics: [
          "Materials and realistic rendering",
          "FEA stress and deflection checks",
          "Motion simulation for floodgates",
          "Client presentation views"
        ]
      },
      {
        module: "Module 9: Documentation & Detailing",
        topics: [
          "2D drawing creation from 3D",
          "Automated dimensions and annotations",
          "BOM generation and balloons",
          "Fabrication drawing templates"
        ]
      },
      {
        module: "Module 10: Advanced Techniques & Case Studies",
        topics: [
          "Case study 1: precast box culvert family",
          "Case study 2: highway sign gantry",
          "Case study 3: drainage chamber",
          "QA/QC and model validation"
        ]
      },
      {
        module: "Module 11: Collaboration & Cloud Workflows",
        topics: [
          "Vault and Autodesk Docs",
          "Cloud collaboration",
          "Revision control",
          "Client submittal workflow"
        ]
      }
    ]
  },
  {
    id: "t32",
    title: "AutoCAD Electrical – Professional Design & Automation for Electrical Systems",
    description: "Master schematic design, panel layouts, PLC I/O, wire numbering, BOMs and BIM integration. Create highway-lighting, pump-station and building-automation projects with IEC/IEEE/NFPA standards and Vault/Excel workflows.",
    image: "/traning-images/32-Autocad Electrical_03.jpg",
    price: 1990,
    rating: 4.8,
    students: 2210,
    duration: "40–50 Hours",
    lessons: 70,
    instructor: "James Wilson",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Create intelligent electrical schematics with automatic wire numbering and cross-references",
      "Design control-panel layouts, PLC I/O drawings and generate accurate BOMs/reports",
      "Build custom symbol libraries, templates and company standards for IEC/IEEE/NFPA compliance",
      "Integrate with Inventor Electrical, Revit MEP and Vault for BIM and data-management workflows",
      "Automate tagging, updating and batch processing using built-in tools and macros",
      "Deliver complete project documentation: schematics, panel layouts, cable schedules and 3D models"
    ],
    requirements: [
      "Basic AutoCAD 2D skills and understanding of electrical circuits",
      "Access to AutoCAD Electrical (latest version) and MS Excel",
      "Windows PC (8 GB+ RAM recommended)",
      "No prior Electrical experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to AutoCAD Electrical",
        topics: [
          "Electrical vs plain AutoCAD differences",
          "Project lifecycle and use cases (infra, control, utilities)",
          "UI, workspaces, tool palettes overview",
          "Project-based workflow introduction"
        ]
      },
      {
        module: "Module 2: Project Setup and Management",
        topics: [
          "Creating new project and project manager",
          "Drawing organisation and naming conventions",
          "Project properties and templates",
          "Project-wide updates and standards"
        ]
      },
      {
        module: "Module 3: Schematic Design Fundamentals",
        topics: [
          "Wire creation, trimming, numbering",
          "Inserting symbols: contacts, relays, terminals, PLCs",
          "Error checking and component tracking",
          "Source/destination signal arrows",
          "Wire layers and standards setup"
        ]
      },
      {
        module: "Module 4: Component & Symbol Management",
        topics: [
          "Symbol libraries: JIC, IEC, NFPA",
          "Component tagging and retagging",
          "Parent/child relationships",
          "Custom symbols and attribute templates",
          "Catalog data management"
        ]
      },
      {
        module: "Module 5: Panel Layout Design",
        topics: [
          "Panel drawings from schematics",
          "Footprint symbols and enclosure layout",
          "Schematic-to-panel tool",
          "Wire connection tables",
          "Terminal strip drawings"
        ]
      },
      {
        module: "Module 6: PLC Design & I/O Documentation",
        topics: [
          "PLC modules and I/O layouts",
          "Tag naming and addressing",
          "Excel import/export for I/O data",
          "PLC database management",
          "Parametric PLC updates"
        ]
      },
      {
        module: "Module 7: Automation & Productivity Tools",
        topics: [
          "Automatic wire numbering and component swap",
          "Batch updates and project-wide changes",
          "Electrical audit for errors",
          "Macros for repetitive tasks",
          "Drawing templates and standards"
        ]
      },
      {
        module: "Module 8: Report Generation & Documentation",
        topics: [
          "BOM, wire list, terminal list, cable schedule",
          "Custom report templates",
          "Excel/CSV export and auto-update",
          "Cable and connector schedules",
          "Title block automation"
        ]
      },
      {
        module: "Module 9: Customization & Standardization",
        topics: [
          "Custom symbol libraries",
          "Project templates with pre-configured settings",
          "Layers, wire styles, linetypes",
          "Manufacturer parts database editing",
          "Enterprise-wide standards"
        ]
      },
      {
        module: "Module 10: Advanced Topics & Integration",
        topics: [
          "Link with Inventor Electrical for 3D panel",
          "Data exchange with Revit MEP",
          "Vault for revision control",
          "Multi-disciplinary infrastructure collaboration",
          "Import/export DWG, DXF, XML, Excel"
        ]
      },
      {
        module: "Module 11: Practical Case Studies",
        topics: [
          "Highway lighting control system",
          "Pump station MCC design",
          "Water treatment plant PLC layout",
          "Building automation & fire-alarm",
          "Power distribution board"
        ]
      },
      {
        module: "Module 12: Quality Control & Best Practices",
        topics: [
          "Design validation and cross-checking",
          "Project audit tools and error correction",
          "IEC/IEEE/NFPA compliance",
          "Document control and revision management",
          "Final project deliverables review"
        ]
      }
    ]
  },
  {
    id: "t33",
    title: "Autodesk Storm & Sanitary Analysis (SSA) – Infrastructure Drainage Design",
    description: "Master complete storm-water and sanitary network modeling: hydrology (Rational/SCS), hydraulics (dynamic wave), detention ponds, pump stations, Civil 3D integration, BIM workflows and regulatory reports.",
    image: "/traning-images/34-Storm Water & Sanitary Analysis_02.jpg",
    price: 1990,
    rating: 4.8,
    students: 1760,
    duration: "32–40 Hours",
    lessons: 60,
    instructor: "Muhammad Taimoor Sultan",
    instructorImage: "/Trainers/Taimoor Sultan leader ship.jpg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Build complete storm-water and sanitary network models importing Civil 3D pipe networks",
      "Apply hydrologic methods (Rational, SCS, SWMM) and IDF curves for design storms",
      "Perform hydraulic routing (dynamic wave, steady flow) and analyse HGL, velocity, capacity",
      "Design detention ponds, pumps, culverts and control structures with stage-storage curves",
      "Run scenario comparisons, model calibration and generate regulatory-ready reports (Excel/PDF)",
      "Integrate with InfraWorks/Revit for BIM coordination and export results to GIS formats"
    ],
    requirements: [
      "Solid Civil 3D skills (pipe networks, surfaces, catchments)",
      "Basic hydrology/hydraulics knowledge",
      "Access to Autodesk SSA and Civil 3D (latest)",
      "Windows PC (16 GB+ RAM recommended)"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Storm and Sanitary Analysis (SSA)",
        topics: [
          "SSA environment and .STM file structure",
          "Civil 3D ↔ SSA integration overview",
          "Comparison with SWMM, InfoWorks, MIKE",
          "Nodes, links, catchments, outfalls definitions",
          "Workflow for storm and sanitary projects"
        ]
      },
      {
        module: "Module 2: Interface & Data Flow",
        topics: [
          "SSA workspace and Model Explorer",
          "Civil 3D pipe network export to SSA",
          "Import/export formats: XML, CSV, DWG",
          "Large-model management techniques",
          "Synchronising design changes"
        ]
      },
      {
        module: "Module 3: Hydrologic Modeling Fundamentals",
        topics: [
          "Rational, SCS, SWMM runoff methods",
          "Catchment delineation and flow paths",
          "IDF curves and rainfall data input",
          "Runoff coefficients and time of concentration",
          "Infiltration models: Horton, Green-Ampt, CN"
        ]
      },
      {
        module: "Module 4: Hydraulic Modeling Fundamentals",
        topics: [
          "Dynamic wave, steady flow, kinematic wave",
          "Conduits, manholes, junctions, outfalls",
          "Inlets, weirs, orifices, pumps, storage",
          "Boundary conditions and head losses",
          "Network validation and error handling"
        ]
      },
      {
        module: "Module 5: Data Import from Civil 3D",
        topics: [
          "Prepare Civil 3D model for SSA",
          "Export pipe network and catchments",
          "Surface linkage and structure mapping",
          "Version control between models",
          "QA/QC on imported data"
        ]
      },
      {
        module: "Module 6: Stormwater System Analysis",
        topics: [
          "Storm simulation setup and events",
          "Detention pond and swale modeling",
          "Culvert, inlet, outfall design",
          "Flood/surcharge analysis",
          "Pipe size and slope optimisation",
          "Peak flow and velocity checks"
        ]
      },
      {
        module: "Module 7: Sanitary Sewer System Analysis",
        topics: [
          "Dry weather flow and peaking factors",
          "Infiltration/inflow (I&I) modeling",
          "Pumps, wet wells, force mains",
          "HGL and surcharge analysis",
          "Pump cycle and storage sizing",
          "Capacity and performance reports"
        ]
      },
      {
        module: "Module 8: Storage & Detention Design",
        topics: [
          "Pond and storage chamber creation",
          "Stage-storage curves",
          "Outlet structures: weir/orifice",
          "Detention routing and outflow control",
          "Pre vs post-development comparison",
          "Release rate compliance"
        ]
      },
      {
        module: "Module 9: Simulation, Results & Interpretation",
        topics: [
          "Simulation controls and convergence",
          "Steady-state vs dynamic runs",
          "HGL, flow profile, velocity plots",
          "Bottleneck and overflow identification",
          "Scenario comparison and animation",
          "Model calibration with observed data"
        ]
      },
      {
        module: "Module 10: Reporting & Documentation",
        topics: [
          "Tabular and graphical outputs",
          "Hydrographs, profiles, volume curves",
          "Custom report templates",
          "Excel/PDF export",
          "Regulatory submission sheets",
          "Design assumptions documentation"
        ]
      },
      {
        module: "Module 11: Advanced Modeling Techniques",
        topics: [
          "Combined sewer systems (CSS)",
          "Flow control devices (valves, gates)",
          "Time-series rainfall data",
          "Multiple storm events",
          "Sensitivity and scenario analysis",
          "Model calibration best practices"
        ]
      },
      {
        module: "Module 12: Integration with BIM & GIS",
        topics: [
          "Civil 3D → SSA → InfraWorks workflow",
          "Results export to Revit/Navisworks",
          "GIS shapefile/DEM import",
          "Catchment and land-use linkage",
          "Coordinated drainage design",
          "BIM 5D cost integration"
        ]
      },
      {
        module: "Module 13: Real-World Case Studies",
        topics: [
          "Urban drainage network (10-yr & 100-yr storms)",
          "Sanitary sewer upgrade and surcharge mitigation",
          "Highway roadside ditches and culverts",
          "Industrial area detention and treatment",
          "Model comparison and optimisation"
        ]
      },
      {
        module: "Module 14: QA/QC and Best Practices",
        topics: [
          "Model verification and error checking",
          "Design standards compliance (Rational/SCS)",
          "Common modeling pitfalls",
          "File management and version control",
          "Documentation and review protocols"
        ]
      }
    ]
  },
  {
    id: "t34",
    title: "Professional Certification in Real Estate Agency & Property Sales Management",
    description: "Comprehensive real estate training program covering property laws, valuation, marketing, sales techniques, documentation, and PropTech. Learn RERA compliance, negotiation skills, CRM usage, and earn professional certification as a Real Estate Agent & Property Consultant.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&h=600&q=90&auto=format&fit=crop",
    price: 1990,
    rating: 4.8,
    students: 2450,
    duration: "60–80 Hours (6–8 Weeks)",
    lessons: 85,
    instructor: "Faiza Nasir",
    instructorImage: "/Trainers/Faiza-nasir.jpeg",
    category: "Professional",
    level: "Beginner to Intermediate",
    objectives: [
      "Understand property laws, documentation, and registration processes",
      "Gain proficiency in real estate marketing and client management",
      "Learn valuation, negotiation, and sales closing techniques",
      "Operate professionally within legal and ethical frameworks",
      "Build digital marketing and CRM skills for modern property sales"
    ],
    requirements: [
      "Minimum high school education (Bachelor's degree preferred)",
      "Good communication and interpersonal skills",
      "Basic knowledge of computers and internet usage",
      "No prior real estate experience required"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Real Estate Industry",
        topics: [
          "Overview of real estate industry and its economic impact",
          "Types of real estate: residential, commercial, industrial, land, retail",
          "Roles and responsibilities of a Real Estate Agent",
          "Brokerage vs. Property Consultancy vs. Developer Sales",
          "Understanding the property development cycle",
          "Stakeholders: Buyers, Developers, Builders, Financiers, Government"
        ]
      },
      {
        module: "Module 2: Real Estate Market Fundamentals",
        topics: [
          "Supply, demand, and pricing trends",
          "Market research and analysis",
          "Understanding property appreciation and depreciation",
          "Identifying emerging markets and growth corridors",
          "Reading market indicators and reports",
          "Impact of infrastructure projects on property value"
        ]
      },
      {
        module: "Module 3: Real Estate Laws, Regulations & Compliance",
        topics: [
          "RERA (Real Estate Regulation & Development Act) overview",
          "Builder-buyer agreements and escrow norms",
          "Stamp duty, registration, and documentation process",
          "Land titles, zoning, and land-use regulations",
          "Encumbrances and due diligence",
          "Role of local development authorities and municipal bodies",
          "Understanding lease vs. freehold properties"
        ]
      },
      {
        module: "Module 4: Property Valuation & Investment Principles",
        topics: [
          "Methods of property valuation (Comparative, Cost, Income approach)",
          "Rental yield and ROI calculation",
          "Factors affecting property prices",
          "Assessing market value vs. distress value",
          "Investment strategies: short-term, long-term, flipping",
          "Property feasibility analysis",
          "Understanding real estate financing and loan processes"
        ]
      },
      {
        module: "Module 5: Marketing and Lead Generation",
        topics: [
          "Traditional vs. Digital Marketing in real estate",
          "Branding and positioning as an agent",
          "Advertising platforms: print, signage, online listings",
          "Social media marketing (Facebook, Instagram, LinkedIn)",
          "Google Ads and SEO for property promotion",
          "Developing marketing collaterals (brochures, virtual tours)",
          "Event marketing and property exhibitions"
        ]
      },
      {
        module: "Module 6: Sales Techniques & Client Relationship Management",
        topics: [
          "Understanding client needs and qualification",
          "Conducting effective property presentations",
          "Objection handling and persuasive communication",
          "Negotiation techniques and deal structuring",
          "Closing sales and finalizing agreements",
          "CRM (Customer Relationship Management) software use",
          "Post-sale service and referral generation"
        ]
      },
      {
        module: "Module 7: Real Estate Documentation & Transactions",
        topics: [
          "Offer letters, booking forms, and MoUs",
          "Sale agreements, sale deeds, and conveyance documents",
          "Title search, encumbrance certificates, and verification",
          "Loan sanction documentation and coordination with banks",
          "Due diligence checklist for buyers and sellers",
          "Registration process and e-filing procedures"
        ]
      },
      {
        module: "Module 8: Professional Ethics & Legal Conduct",
        topics: [
          "Code of Conduct for Real Estate Agents",
          "Ethical dilemmas and conflict management",
          "Anti-money laundering and KYC compliance",
          "Avoiding misrepresentation and fraud",
          "Maintaining client confidentiality",
          "Regulatory compliance under RERA"
        ]
      },
      {
        module: "Module 9: Real Estate Technology (PropTech)",
        topics: [
          "Introduction to PropTech and digital real estate platforms",
          "CRM and property management software (Salesforce, HubSpot, etc.)",
          "Online listing platforms (99acres, MagicBricks, Zillow, etc.)",
          "Virtual reality (VR) and 3D property showcasing",
          "Use of GIS and mapping tools in site evaluation",
          "Digital documentation and e-signature systems"
        ]
      },
      {
        module: "Module 10: Real Estate Finance & Taxation",
        topics: [
          "Home loan process and mortgage concepts",
          "Bank financing vs. private financing",
          "GST, TDS, and Capital Gains Tax in real estate",
          "Tax benefits on home loans and investments",
          "Project funding and pre-launch investments",
          "Financial due diligence for large transactions"
        ]
      },
      {
        module: "Module 11: Real Estate Project Management (for Developers & Consultants)",
        topics: [
          "Project life cycle (pre-launch, launch, execution, handover)",
          "Coordination between sales, legal, and construction teams",
          "Reading layout plans, floor plans, and master plans",
          "Project amenities, specifications, and approvals",
          "Understanding building codes and FSI/FAR"
        ]
      },
      {
        module: "Module 12: Real Estate Negotiation & Conflict Resolution",
        topics: [
          "The psychology of negotiation",
          "Win-win negotiation techniques",
          "Handling disputes and complaints",
          "Client expectation management",
          "Legal remedies for contract breaches"
        ]
      },
      {
        module: "Module 13: Real Estate Entrepreneurship & Personal Branding",
        topics: [
          "Setting up a real estate agency or brokerage",
          "Licensing and registration under RERA",
          "Developing personal brand identity",
          "Networking and client retention strategies",
          "Scaling through teams and partnerships",
          "Long-term career path and business growth planning"
        ]
      },
      {
        module: "Module 14: Case Studies & Practical Assignments",
        topics: [
          "Case Study 1: Residential Apartment Sale Process",
          "Case Study 2: Commercial Lease Negotiation",
          "Case Study 3: Land Purchase Due Diligence",
          "Case Study 4: Marketing Strategy for a New Project Launch",
          "Role Plays: Buyer-Seller Interactions, Objection Handling, Deal Closure",
          "Final Project: End-to-End Real Estate Transaction Plan"
        ]
      }
    ]
  },
  {
    id: "t35",
    title: "CSI Structural Engineering Software (ETABS, SAP2000, SAFE, CSiBridge)",
    description: "Professional course to equip learners with technical skills required to model, analyze, and design structural systems using CSI software suite — ETABS, SAP2000, SAFE, and CSiBridge — following international codes and practical engineering practices.",
    image: "/traning-images/end-courses/28-CSI-SAFE_02.jpg",
    price: 1990,
    rating: 4.9,
    students: 2150,
    duration: "12 weeks",
    lessons: 120,
    instructor: "Ehsanullah Harooni",
    instructorImage: "/Trainers/Ehsan-haroni.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Model complex structures efficiently using CSI tools",
      "Perform static and dynamic analysis with confidence",
      "Design concrete, steel, and foundation elements to code",
      "Generate professional analysis and design reports",
      "Integrate CSI tools in real-world structural projects"
    ],
    requirements: [
      "Basic knowledge of structural engineering concepts",
      "Understanding of building codes and design principles",
      "Access to CSI software (ETABS, SAP2000, SAFE, CSiBridge)",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to CSI Software Suite",
        topics: [
          "Overview of CSI software ecosystem",
          "Key differences: ETABS vs SAP2000 vs SAFE vs CSiBridge",
          "User interface and workflow",
          "Understanding modeling concepts: nodes, elements, loads, and supports",
          "Coordinate systems and units",
          "Exercise: Create a simple beam model in SAP2000"
        ]
      },
      {
        module: "Module 2: Fundamentals of Structural Modeling",
        topics: [
          "Types of structures: 2D frames, 3D frames, shells, and solids",
          "Defining geometry using grids and coordinates",
          "Assigning material and section properties (concrete, steel, composite)",
          "Boundary conditions and restraints",
          "Importing CAD drawings",
          "Exercise: Model a single-story frame building"
        ]
      },
      {
        module: "Module 3: Load Definitions and Applications",
        topics: [
          "Types of loads: dead, live, wind, seismic, temperature, etc.",
          "Load patterns and load cases",
          "Load combinations (manual and auto-generated)",
          "Applying area, line, and point loads",
          "Auto wind and seismic load generation",
          "Exercise: Define load combinations as per IS 456 / ACI / Eurocode"
        ]
      },
      {
        module: "Module 4: Structural Analysis Concepts",
        topics: [
          "Static and dynamic analysis",
          "Linear vs nonlinear analysis",
          "Response spectrum analysis",
          "Time history analysis",
          "P-Delta and buckling effects",
          "Exercise: Perform response spectrum analysis of a G+5 RC building in ETABS"
        ]
      },
      {
        module: "Module 5: Reinforced Concrete Design (ETABS)",
        topics: [
          "Design codes (IS 456, ACI, Eurocode, etc.)",
          "Beam and column design",
          "Slab design (one-way, two-way, flat slab)",
          "Shear wall and core design",
          "Detailing and rebar layouts",
          "Exercise: Design and detail a multi-story RC building"
        ]
      },
      {
        module: "Module 6: Steel Structure Design (SAP2000)",
        topics: [
          "Modeling steel frames and trusses",
          "Steel design codes (IS 800, AISC)",
          "Member checks and design reports",
          "Connection design basics",
          "Exercise: Analyze and design a steel warehouse frame"
        ]
      },
      {
        module: "Module 7: Slab and Foundation Design using SAFE",
        topics: [
          "Importing geometry from ETABS",
          "Modeling mat foundations and isolated footings",
          "Slab design and punching shear checks",
          "Detailing and report generation",
          "Exercise: Design a raft foundation for a multi-story building"
        ]
      },
      {
        module: "Module 8: Bridge Analysis and Design using CSiBridge",
        topics: [
          "Bridge modeling concepts",
          "Defining bridge deck, piers, and supports",
          "Vehicle load definitions and lane setups",
          "Moving load and influence line analysis",
          "Code-based design and rating",
          "Exercise: Model and analyze a two-span concrete bridge"
        ]
      },
      {
        module: "Module 9: Result Interpretation and Report Generation",
        topics: [
          "Reviewing deformation, forces, and moments",
          "Extracting results for design",
          "Generating custom reports and tables",
          "Exporting data to Excel and AutoCAD",
          "Exercise: Prepare a complete analysis and design report"
        ]
      },
      {
        module: "Module 10: Project Integration and Case Study",
        topics: [
          "Complete workflow: modeling → analysis → design → detailing",
          "Project documentation standards",
          "Quality checks and model verification",
          "Final Project: Full building or bridge model with detailed design report and presentation"
        ]
      }
    ]
  },
  {
    id: "t36",
    title: "STAAD.Pro - Structural Analysis and Design",
    description: "In-depth training on structural analysis and design using STAAD.Pro. Learn to model, analyze, interpret, and design different types of structures (RCC, Steel, Foundations) according to international design codes including IS, ACI, BS, AISC, and Eurocodes.",
    image: "/traning-images/end-courses/29-STAD-PRO_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 2890,
    duration: "10-12 weeks",
    lessons: 110,
    instructor: "Ehsan Haroni",
    instructorImage: "/Trainers/Ehsan-haroni.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Model, analyze, and design concrete and steel structures using STAAD.Pro",
      "Apply international codes (IS, ACI, BS, AISC, Eurocodes)",
      "Generate professional reports and design documentation",
      "Integrate STAAD.Pro with other design and BIM software",
      "Work confidently as a Structural Design Engineer / Analyst"
    ],
    requirements: [
      "Basic knowledge of structural engineering concepts",
      "Understanding of structural analysis fundamentals",
      "Access to STAAD.Pro CONNECT Edition software",
      "Windows-based computer"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to STAAD.Pro & Structural Fundamentals",
        topics: [
          "Overview of Structural Engineering Concepts",
          "Introduction to STAAD.Pro Interface and Environment",
          "Understanding Coordinate Systems and Units",
          "Overview of Structural Analysis and Design Process",
          "Types of Structures Supported in STAAD.Pro (2D, 3D, RCC, Steel, Truss, etc.)",
          "Project Workflow in STAAD.Pro",
          "Learning Outcome: Understand STAAD.Pro environment, coordinate systems, and basic project workflow"
        ]
      },
      {
        module: "Module 2: Geometry Modeling & Structure Creation",
        topics: [
          "Structure Wizard and Manual Geometry Creation",
          "Node, Beam, and Plate Creation",
          "Member Properties and Constants",
          "Creating Support Conditions (Fixed, Pinned, Roller, etc.)",
          "Assigning Material Properties (Concrete, Steel, Custom)",
          "Grouping and Use of Reference Planes",
          "Practical Exercise: Model a simple building frame using both manual and wizard tools",
          "Learning Outcome: Develop complete 2D and 3D structural models efficiently"
        ]
      },
      {
        module: "Module 3: Loading & Load Combinations",
        topics: [
          "Types of Loads: Dead, Live, Wind, Snow, Seismic, Temperature",
          "Load Assignments to Members, Nodes, and Surfaces",
          "Generating Wind Loads Automatically (IS, ASCE, BS, Euro Codes)",
          "Seismic Loads – Dynamic and Response Spectrum Methods",
          "Load Combinations (Manual and Automatic) as per IS 875, IS 1893, ASCE 7, etc.",
          "Practical Exercise: Apply realistic loading conditions to a multi-storey structure",
          "Learning Outcome: Define and apply load cases and combinations according to design codes"
        ]
      },
      {
        module: "Module 4: Structural Analysis",
        topics: [
          "Types of Analysis in STAAD.Pro: Static Analysis",
          "P-Delta and Buckling Analysis",
          "Dynamic Analysis (Response Spectrum, Time History)",
          "Viewing and Interpreting Bending Moment and Shear Force Diagrams",
          "Deflection Checks and Member Force Results",
          "Understanding Output Files and Error Debugging",
          "Learning Outcome: Perform and interpret different types of structural analyses accurately"
        ]
      },
      {
        module: "Module 5: RCC Design in STAAD.Pro",
        topics: [
          "Design Parameters for RCC Structures (IS 456, ACI 318, BS 8110, Eurocode 2)",
          "Member Design and Reinforcement Detailing",
          "Beam, Column, and Slab Design Procedures",
          "Shear and Torsion Checks",
          "Foundation and Footing Design Basics",
          "Generating RCC Design Reports",
          "Practical Exercise: Analyze and design a G+3 RC building using IS 456 or ACI 318",
          "Learning Outcome: Perform reinforced concrete design and generate design outputs"
        ]
      },
      {
        module: "Module 6: Steel Structure Design",
        topics: [
          "Introduction to Steel Design Codes (IS 800, AISC, BS 5950, Eurocode 3)",
          "Section Property Assignment (Rolled, Built-up, Custom Sections)",
          "Truss and Portal Frame Modeling",
          "Member Design for Tension, Compression, and Bending",
          "Connection Design Overview",
          "Deflection and Stability Checks",
          "Practical Exercise: Design a steel truss roof and portal frame",
          "Learning Outcome: Design and analyze steel structures using international standards"
        ]
      },
      {
        module: "Module 7: Foundation & Footing Design",
        topics: [
          "Introduction to STAAD Foundation Advanced",
          "Isolated, Combined, and Raft Footing Design",
          "Pile Cap Design and Detailing",
          "Soil-Structure Interaction Concepts",
          "Exporting Base Reactions from STAAD.Pro to STAAD Foundation",
          "Learning Outcome: Design different types of foundations and interpret foundation design reports"
        ]
      },
      {
        module: "Module 8: Advanced Analysis Features",
        topics: [
          "Seismic Analysis Using Response Spectrum Method (IS 1893, ASCE 7)",
          "Time History Analysis (Earthquake Loading)",
          "Wind Load Analysis and Simulation",
          "Dynamic Load Generation and Vibration Analysis",
          "Modal Analysis and Frequency Extraction",
          "Learning Outcome: Perform advanced dynamic analyses for seismic and wind-sensitive structures"
        ]
      },
      {
        module: "Module 9: Report Generation & Documentation",
        topics: [
          "Generating Calculation Reports",
          "Creating and Customizing Output Files",
          "Exporting Results to Excel and Word",
          "Creating 3D Rendered Views and Drawings",
          "Model Verification and Error Checking",
          "Learning Outcome: Prepare professional-quality reports and documentation for client submissions"
        ]
      },
      {
        module: "Module 10: Integration & Interoperability",
        topics: [
          "Linking STAAD.Pro with AutoCAD / Revit Structures",
          "Importing and Exporting Models (DXF, CIS/2, IFC)",
          "Interfacing with Other Bentley Tools (STAAD Foundation, RAM, RCDC)",
          "BIM Workflow and Model Coordination",
          "Learning Outcome: Integrate STAAD.Pro with other design tools and BIM workflows"
        ]
      },
      {
        module: "Module 11: Capstone Project",
        topics: [
          "Real-Life Project: Model → Analyze → Design → Report",
          "Example: G+5 Building / Industrial Shed / Bridge Substructure",
          "Presentation and Documentation of Complete Structural Project",
          "Learning Outcome: Apply all learned concepts to a complete structural analysis and design project"
        ]
      }
    ]
  },
  {
    id: "t37",
    title: "Civil 3D Sub Assembly Composer for Infrastructure Components.",
    description: "Professional training on Autodesk Subassembly Composer (SAC) for infrastructure and railway corridor projects. Learn to build custom, parameter-driven subassemblies for roads and railways, integrate SAC designs into Civil 3D corridors, and create reusable libraries for enterprise-level projects.",
    image: "/traning-images/end-courses/33-Sub Assembly Composer_02.png",
    price: 3333,
    rating: 4.9,
    students: 1650,
    duration: "32-40 hours (5-Day Intensive / 2-Week Program)",
    lessons: 95,
    instructor: "Zaman Ali Waseer",
    instructorImage: "/Trainers/Zaman Ali Waseer .jpeg",
    category: "Professional",
    level: "Advanced",
    objectives: [
      "Build custom, parameter-driven subassemblies for roads and railways",
      "Integrate SAC designs into Civil 3D corridors efficiently",
      "Model multi-layer rail formation structures with dynamic control",
      "Create conditional logic for varied site conditions",
      "Establish a reusable SAC library for enterprise-level infrastructure projects"
    ],
    requirements: [
      "Proficiency in AutoCAD Civil 3D (Corridors, Assemblies, Targets)",
      "Understanding of alignment, profile, and section geometry",
      "Basic knowledge of railway or road design principles",
      "Access to Autodesk Subassembly Composer and Civil 3D software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Subassembly Composer (SAC)",
        topics: [
          "Overview of Subassembly Composer and .PKT files",
          "SAC vs. stock Civil 3D subassemblies",
          "Applications in highway, railway, and drainage corridors",
          "Workflow from SAC → Civil 3D",
          "Integration with Railway Design Modules (Ballast, Track Formation, and Subgrade)",
          "Real-world use cases in linear infrastructure"
        ]
      },
      {
        module: "Module 2: Interface & Workflow Fundamentals",
        topics: [
          "Overview of Subassembly Composer workspace",
          "Flowchart view and logical operations",
          "Geometry and preview window navigation",
          "Input, Output, and Target parameters explained",
          "Decision-making in corridor modeling",
          "Typical SAC workflow for rail and road projects"
        ]
      },
      {
        module: "Module 3: Subassembly Geometry & Structure",
        topics: [
          "Points, Links, and Shapes overview",
          "Geometry definition and direction control",
          "Offset, slope, and delta X/Y definitions",
          "Creating multi-point link chains",
          "Adding material and surface codes",
          "Developing rail track cross-section with formation layers"
        ]
      },
      {
        module: "Module 4: Input, Output, and Target Parameters",
        topics: [
          "Defining Input Parameters (widths, slopes, offsets, depths)",
          "Configuring Target Parameters (alignment, profile, and surface control)",
          "Output parameters for reporting (ballast volume, subgrade depth, etc.)",
          "Linking target parameters for conditional geometry",
          "Parameter naming and standardization",
          "Example: Rail embankment adapting to ground surface targets"
        ]
      },
      {
        module: "Module 5: Conditional Logic & Design Intelligence",
        topics: [
          "Using Decisions, Switches, and Conditions",
          "Logical branching for variable design standards",
          "Different sub-ballast depth for mainline vs. siding",
          "Shoulder widening in high embankment areas",
          "Drainage ditch condition based on slope or elevation",
          "Multi-condition workflows for urban vs. rural sections"
        ]
      },
      {
        module: "Module 6: Point, Link & Shape Coding for Civil 3D Integration",
        topics: [
          "Assigning Point, Link, and Shape Codes",
          "Creating closed shapes for material takeoffs",
          "Code consistency with Civil 3D style sets",
          "Material segregation for railway layers: Ballast, Sub-ballast, Blanket, Formation",
          "Managing and documenting code sets",
          "Integration with corridor material quantity reports"
        ]
      },
      {
        module: "Module 7: Building Complex Multi-Layer Subassemblies",
        topics: [
          "Building multi-layer pavement or track formations",
          "Adding ballast, sub-ballast, and formation layers",
          "Creating shoulder, cess, and side drain elements",
          "Modeling cut/fill daylight conditions",
          "Transitioning between different layer configurations",
          "Design example: Double-track cross-section with adjustable spacing"
        ]
      },
      {
        module: "Module 8: Advanced Targeting & Dynamic Behavior",
        topics: [
          "Horizontal and vertical target application",
          "Conditional daylighting based on ground surface",
          "Variable offset control (based on rail alignment superelevation)",
          "Dynamic slope control using expressions",
          "Multi-baseline corridor management for complex railway geometry",
          "Creating switch zones and turnout area transitions"
        ]
      },
      {
        module: "Module 9: Testing, Debugging & Validation",
        topics: [
          "Visual debugging in Preview window",
          "Error tracking in flowchart logic",
          "Testing variable parameter values",
          "Output verification and code validation",
          "Exporting and loading PKT files into Civil 3D",
          "Testing under different corridor assemblies and surfaces"
        ]
      },
      {
        module: "Module 10: Integration with Civil 3D Corridors",
        topics: [
          "Importing and managing PKT files in Civil 3D",
          "Building assemblies using custom SAC components",
          "Using subassemblies in rail and road corridor models",
          "Editing and reloading updated SAC components",
          "Corridor frequency, target, and parameter management",
          "Example: Corridor modeling of a railway alignment with station platform zone"
        ]
      },
      {
        module: "Module 11: Railway-Specific Case Studies",
        topics: [
          "Case Study 1: Railway Embankment Subassembly (Ballast, Sub-ballast, Formation layers)",
          "Variable shoulder width and cess slope",
          "Conditional daylighting with side drain",
          "Case Study 2: Cutting Section Subassembly with variable benching",
          "Case Study 3: Track Transition Zone with gradual ballast depth transition",
          "Case Study 4: Rail-Road Interface and composite surface handling"
        ]
      },
      {
        module: "Module 12: Best Practices, QA/QC & Subassembly Libraries",
        topics: [
          "Documentation and annotation of SAC logic",
          "Naming conventions and parameter management",
          "Standardization for multi-project consistency",
          "Version control for subassembly updates",
          "QA/QC workflows before deployment",
          "Building organization-wide Railway SAC Library"
        ]
      },
      {
        module: "Module 13: Advanced Topics & Automation",
        topics: [
          "Using Expressions & Formulas for automation",
          "Linking Excel parameter sheets for design variants",
          "Nested subassemblies and hierarchical logic",
          "Integration with BIM tools (InfraWorks, Navisworks)",
          "Managing complex rail corridor templates",
          "Automation with custom scripts and XML editing"
        ]
      }
    ]
  },
  {
    id: "t38",
    title: "Survey Engineering - Professional Diploma",
    description: "Develop professional skills in measurement, mapping, and analysis of land and built environments using traditional and modern surveying techniques, digital instruments, and GIS applications. Comprehensive training covering chain surveying to GPS/GNSS and Total Station operations.",
    image: "/traning-images/end-courses/36-Survey Engineering_01.png",
    price: 1990,
    rating: 4.8,
    students: 2340,
    duration: "16 weeks (One Semester)",
    lessons: 100,
    instructor: "Iqbal",
    instructorImage: "/Trainers/Iqbal.jpeg",
    category: "Professional",
    level: "Beginner to Intermediate",
    objectives: [
      "Apply surveying principles to civil engineering projects",
      "Operate traditional and modern surveying instruments confidently",
      "Perform levelling, traversing, and contour mapping accurately",
      "Integrate GPS, Total Station, and GIS for advanced surveys",
      "Prepare professional survey maps and reports"
    ],
    requirements: [
      "Basic knowledge of mathematics and geometry",
      "Understanding of civil engineering fundamentals",
      "Access to surveying instruments (provided during practical sessions)",
      "Laptop with AutoCAD Civil 3D or QGIS installed"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Surveying",
        topics: [
          "Definition, importance, and objectives of surveying",
          "Classification of surveys (Plane, Geodetic, Cadastral, Topographical, etc.)",
          "Principles of surveying (working from whole to part, location by measurement)",
          "Units of measurement, accuracy, and errors in surveying",
          "Practical Exercise: Chain surveying of a small area"
        ]
      },
      {
        module: "Module 2: Chain and Tape Surveying",
        topics: [
          "Instruments used: Chain, Tape, Arrows, Pegs",
          "Measurement of distances and offsets",
          "Ranging and chaining",
          "Errors and corrections in linear measurement",
          "Field notes and plotting",
          "Practical Exercise: Chain triangulation and plotting on graph paper"
        ]
      },
      {
        module: "Module 3: Compass Surveying",
        topics: [
          "Prismatic and surveyor's compass",
          "Magnetic bearing, true bearing, and magnetic declination",
          "Local attraction and its correction",
          "Traversing with compass",
          "Plotting and adjustment of closing error",
          "Practical Exercise: Compass traverse of a given field and computation of bearings"
        ]
      },
      {
        module: "Module 4: Levelling",
        topics: [
          "Definition and purpose of levelling",
          "Types of levels: Dumpy, Tilting, Automatic",
          "Leveling staff and its reading",
          "Methods of levelling: Fly levelling, Profile levelling, Cross-sectioning",
          "Booking and reduction of levels (Rise & Fall, Height of Collimation methods)",
          "Contouring: characteristics, methods, and uses",
          "Practical Exercise: Longitudinal and cross-section levelling; contour map preparation"
        ]
      },
      {
        module: "Module 5: Theodolite Surveying",
        topics: [
          "Introduction to theodolite and its parts",
          "Temporary and permanent adjustments",
          "Measurement of horizontal and vertical angles",
          "Traversing and computation of coordinates",
          "Plotting and balancing of traverse",
          "Practical Exercise: Measurement of horizontal angles by repetition method"
        ]
      },
      {
        module: "Module 6: Tachometric Surveying",
        topics: [
          "Principle of tachometry",
          "Stadia method and tangential method",
          "Determination of constants",
          "Height and distance calculations",
          "Practical Exercise: Determination of RLs and distances using a tacheometer"
        ]
      },
      {
        module: "Module 7: Modern Surveying Instruments",
        topics: [
          "Introduction to Electronic Distance Measurement (EDM)",
          "Total Station: components, working principles, and data collection",
          "GPS/GNSS surveying – fundamentals and applications",
          "Field data processing and error management",
          "Practical Exercise: Setting out using Total Station and GPS"
        ]
      },
      {
        module: "Module 8: Topographical and Engineering Surveying",
        topics: [
          "Topographic mapping and contour interpolation",
          "Setting out of curves (simple, compound, and transition curves)",
          "Route surveys for roads, canals, and railways",
          "Construction and hydrographic surveying",
          "Area and volume calculations",
          "Practical Exercise: Setting out a circular curve and calculating area by coordinates"
        ]
      },
      {
        module: "Module 9: Remote Sensing and GIS in Surveying",
        topics: [
          "Fundamentals of Remote Sensing (RS)",
          "Satellite imagery interpretation",
          "Introduction to Geographic Information Systems (GIS)",
          "Spatial data input, storage, and analysis",
          "Integration of GIS with Total Station/GPS data",
          "Practical Exercise: Prepare a simple GIS map using field survey data"
        ]
      },
      {
        module: "Module 10: Error Adjustment and Data Processing",
        topics: [
          "Types of errors and their sources",
          "Least squares adjustment",
          "Balancing of traverse and level networks",
          "Data processing using software (AutoCAD Civil 3D, ArcGIS, or QGIS)",
          "Practical Exercise: Data adjustment and plotting in software environment"
        ]
      },
      {
        module: "Module 11: Survey Project & Field Work",
        topics: [
          "Topographical survey of a hilly area",
          "Road alignment and profile levelling",
          "Layout of a building foundation",
          "Preparation of contour map with volume calculation",
          "Deliverables: Field book, plotting sheets, report, and presentation"
        ]
      }
    ]
  },
  {
    id: "t39",
    title: "BIM ISO 19650 - Complete Professional Program",
    description: "Comprehensive training on BIM ISO 19650 framework for information management throughout the lifecycle of built assets. Master EIR, BEP, CDE workflows, LOIN, and digital transformation strategies. Includes practical workshops, templates, and optional certification preparation.",
    image: "/traning-images/end-courses/37-BIM ISO 19650_01.png",
    price: 5333,
    rating: 4.9,
    students: 1890,
    duration: "3-5 days (Intensive to Masterclass)",
    lessons: 85,
    instructor: "Daniyal Khan",
    instructorImage: "/Trainers/Daniyal Khan.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Understand ISO 19650 framework and its application in BIM projects",
      "Develop compliant EIR, BEP, MIDP, and TIDP documentation",
      "Implement Common Data Environment (CDE) workflows effectively",
      "Apply Level of Information Need (LOIN) principles to project stages",
      "Manage information quality, security, and asset handover processes"
    ],
    requirements: [
      "Basic understanding of BIM concepts and workflows",
      "Familiarity with construction project delivery processes",
      "Experience with BIM software (Revit, Civil 3D, or similar)",
      "Understanding of project management fundamentals"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to BIM & ISO 19650 Framework",
        topics: [
          "Understanding BIM: Definition and evolution of BIM",
          "BIM maturity levels and the shift to digital construction",
          "BIM benefits for owners, designers, contractors, FM teams",
          "Overview of ISO 19650: What ISO 19650 is and why it matters",
          "Relationship to PAS 1192",
          "Global adoption and industry impact",
          "Scope & Structure of ISO 19650 Series (Parts 1-6)"
        ]
      },
      {
        module: "Module 2: Core Concepts of Information Management",
        topics: [
          "Information Management Principles: Information lifecycle",
          "Data consistency, accuracy, and traceability",
          "Collaborative information environments",
          "Key Terminology: OIR, AIR, PIR, EIR, BEP, MIDP, TIDP, CDE, RACI, LOIN",
          "Roles & Responsibilities: Appointing Party, Lead Appointed Party, Task Teams, Information Manager"
        ]
      },
      {
        module: "Module 3: The ISO 19650 Workflow",
        topics: [
          "Appointing Party Responsibilities: Development of OIR, AIR, EIR",
          "Invitation to Tender process",
          "Exchange Information Requirements (EIR) structure",
          "Appointed Party Responsibilities: Pre-appointment BEP development",
          "Post-appointment BEP, Responsibility matrix, Resource planning",
          "Information Delivery Cycle: Planning, production, quality assurance, delivery and acceptance"
        ]
      },
      {
        module: "Module 4: Common Data Environment (CDE)",
        topics: [
          "CDE Concept & Structure: Functions of the CDE",
          "Workflow states: Work In Progress, Shared, Published, Archive",
          "CDE Technologies: Market-leading platforms (ACC, BIM 360, Dalux, ProjectWise, Aconex)",
          "File naming, metadata, version control",
          "Information Exchange Requirements (Part 4): Structured vs unstructured information",
          "OpenBIM standards (IFC, BCF, COBie)"
        ]
      },
      {
        module: "Module 5: Level of Information Need (LOIN)",
        topics: [
          "Understanding LOIN (ISO 19650 Part 1 & 2): Concept and purpose",
          "Geometry, alphanumeric data, documentation",
          "LOIN Templates & Examples: Design stage LOIN",
          "Construction stage LOIN",
          "Asset handover LOIN"
        ]
      },
      {
        module: "Module 6: Documentation & Templates",
        topics: [
          "Creating Effective EIRs: Technical requirements, Management requirements, Commercial requirements",
          "Developing BEP: Pre- and post-appointment BEP, BEP structure and best practices",
          "Information Delivery Plans (MIDP & TIDP): Task information breakdown, Integration into project schedules",
          "Model Production & Delivery Table (MPDT): Coordination requirements, Discipline responsibilities"
        ]
      },
      {
        module: "Module 7: Information Quality, Auditing & Validation",
        topics: [
          "Quality Assurance Procedures: Data validation rules",
          "Checking, approval, and authorization workflows",
          "Clash detection and model coordination",
          "ISO 19650 Compliance Audits: Documentation review",
          "CDE audit procedures",
          "Risk-based assessments"
        ]
      },
      {
        module: "Module 8: Security, Risk & Legal Compliance",
        topics: [
          "ISO 19650-5 Security Principles: Security-minded BIM",
          "Risk assessments",
          "Data protection and access control",
          "Contractual & Legal Considerations: BIM execution in contracts",
          "Intellectual property",
          "Information ownership and responsibility"
        ]
      },
      {
        module: "Module 9: Operational Phase & Asset Information (ISO 19650-3)",
        topics: [
          "Asset Operation Requirements: AIM (Asset Information Model)",
          "Maintenance and facilities management integration",
          "Information Transfer from Project to Operations: PIM → AIM transition",
          "COBie and structured asset handover"
        ]
      },
      {
        module: "Module 10: Practical Workshops",
        topics: [
          "Hands-On Exercise: Create EIR template",
          "Develop BEP (pre- and post-contract)",
          "Build MIDP + TIDP",
          "Model naming conventions exercise",
          "Using CDE for workflows",
          "LOIN implementation exercise"
        ]
      },
      {
        module: "Module 11: Case Studies & Industry Best Practices",
        topics: [
          "Real-world ISO 19650 implementation examples",
          "Success factors and lessons learned",
          "Digital transformation strategies",
          "Automation and BIM workflows",
          "Aligning BIM with organizational goals"
        ]
      },
      {
        module: "Module 12: Certification Exam Preparation (Optional)",
        topics: [
          "Exam Areas: Concepts & principles",
          "Documentation mastery",
          "Workflow understanding",
          "Practical scenario-based questions",
          "Mock Exam & Review"
        ]
      }
    ]
  },
  {
    id: "t40",
    title: "Synchro 4D - Professional Construction Planning & Simulation",
    description: "Master 4D BIM construction planning and simulation using Synchro 4D. Learn to integrate 3D models with project schedules, create construction sequence visualizations, manage resources and costs, and leverage cloud collaboration for field management and progress tracking.",
    image: "/traning-images/end-courses/38-Syncro 4D_01.png",
    price: 1990,
    rating: 4.9,
    students: 1560,
    duration: "2-12 days (Fast Track to Expert Level)",
    lessons: 75,
    instructor: "Daniyal Khan",
    instructorImage: "/Trainers/Daniyal Khan.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Master 4D BIM concepts and construction planning workflows",
      "Integrate 3D models with project schedules for simulation",
      "Create professional construction sequence visualizations",
      "Manage resources, costs, and track project progress",
      "Leverage Synchro Control for cloud collaboration and field management"
    ],
    requirements: [
      "Basic understanding of construction project management",
      "Familiarity with scheduling software (MS Project or Primavera P6)",
      "Experience with 3D modeling software (Revit, Navisworks, or similar)",
      "Access to Synchro 4D software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Synchro 4D",
        topics: [
          "Overview of Synchro 4D and 4D BIM concepts",
          "Role of 4D scheduling in construction planning",
          "User interface and navigation essentials",
          "Project setup workflow and file management",
          "Introduction to supported file formats (Primavera, MS Project, Revit, IFC, etc.)"
        ]
      },
      {
        module: "Module 2: Data Import & Project Setup",
        topics: [
          "Importing schedules (MS Project, P6, CSV)",
          "Importing 3D models (Revit, Navisworks, IFC, DWG)",
          "Understanding hierarchical model structures",
          "Model cleanliness, units, layers, and categories",
          "Mapping model objects to schedule tasks",
          "Best practices for file coordination"
        ]
      },
      {
        module: "Module 3: Schedule Development & Management",
        topics: [
          "Viewing and editing schedules inside Synchro",
          "Creating tasks and Work Breakdown Structure (WBS)",
          "Critical path development and float analysis",
          "Milestones, constraints, and relationships",
          "Resource assignment (labor, equipment, materials)",
          "Calendars and project time settings"
        ]
      },
      {
        module: "Module 4: 3D–Schedule Integration (4D Linking)",
        topics: [
          "Auto-matching rules for object-task association",
          "Manual linking and verification workflows",
          "Appearance profiles and selection sets",
          "Handling complex assemblies and repeated elements",
          "Batch linking for efficiency",
          "Best practices for maintaining link integrity"
        ]
      },
      {
        module: "Module 5: 4D Simulation Creation",
        topics: [
          "Time-liner simulation basics",
          "Configuring simulation settings",
          "Animation smoothing and playback control",
          "Construction sequence visualization",
          "Temporary works modeling (scaffolding, formworks, cranes)",
          "Logistics planning (laydown areas, site access, traffic flows)",
          "Visual styles and rendering options"
        ]
      },
      {
        module: "Module 6: Advanced Simulation Techniques",
        topics: [
          "Using Synchro's 3D Path tools (crane paths, equipment movement)",
          "Material flow and installation visualization",
          "Custom animation and camera paths",
          "Clash detection and construction conflict analysis",
          "Progress simulation vs planned simulation",
          "Lean construction integration (Takt planning)"
        ]
      },
      {
        module: "Module 7: Resource & Cost Management (Optional / Advanced)",
        topics: [
          "3D resource loading and productivity modeling",
          "Cost-loaded schedule integration",
          "Earned Value Management tracking",
          "Resource utilization simulation",
          "Integrating cost curves and project dashboards"
        ]
      },
      {
        module: "Module 8: Field Management & Synchro Control Integration",
        topics: [
          "Synchro Control (cloud platform) overview",
          "Model sharing and collaboration workflows",
          "Real-time progress tracking",
          "Site capture integration (photos, videos, drones)",
          "Issue tracking and coordination",
          "Mobile app workflows (Synchro Field)"
        ]
      },
      {
        module: "Module 9: Reporting & Deliverables",
        topics: [
          "Creating professional 4D simulation videos",
          "Exporting MP4 animations & presentations",
          "Capturing viewpoints, annotations, and snapshots",
          "Generating schedule reports",
          "4D construction sequencing reports",
          "Client presentations and stakeholder communication tips"
        ]
      },
      {
        module: "Module 10: Case Studies & Hands-on Projects",
        topics: [
          "Real-world 4D BIM use cases",
          "Infrastructure, high-rise, and industrial project examples",
          "End-to-end project simulation exercise",
          "Troubleshooting common errors",
          "Evaluation & project submission"
        ]
      }
    ]
  },
  {
    id: "t41",
    title: "Autodesk Construction Cloud - Complete Professional Program",
    description: "Comprehensive training on Autodesk Construction Cloud (ACC) platform including Autodesk Docs, BIM Collaborate, Build, and Takeoff. Master document management, design collaboration, model coordination, field management, cost controls, and enterprise integration workflows.",
    image: "/traning-images/end-courses/39-Autodesk Construction Cloud_02.webp",
    price: 1990,
    rating: 4.9,
    students: 2120,
    duration: "2-10 days (Fast Track to Advanced)",
    lessons: 95,
    instructor: "Daniyal Khan",
    instructorImage: "/Trainers/Daniyal Khan.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Master Autodesk Construction Cloud platform and ecosystem",
      "Implement effective document management and CDE workflows",
      "Coordinate multidisciplinary BIM models and resolve clashes",
      "Manage field operations, RFIs, submittals, and quality control",
      "Control project costs, budgets, and change orders effectively"
    ],
    requirements: [
      "Basic understanding of construction project management",
      "Familiarity with BIM concepts and workflows",
      "Experience with Autodesk products (Revit, Navisworks, or Civil 3D)",
      "Access to Autodesk Construction Cloud account"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Autodesk Construction Cloud",
        topics: [
          "What is ACC? Overview of the platform and ecosystem",
          "Relationship between Autodesk Docs, Build, BIM Collaborate, and Takeoff",
          "ACC user roles, permissions, and project lifecycle",
          "Interface overview and navigation",
          "Key terminology and cloud workflows"
        ]
      },
      {
        module: "Module 2: Project Setup & Administration",
        topics: [
          "Creating and configuring ACC projects",
          "Folder structure planning and best practices",
          "Permission management and user access guidelines",
          "Templates, standards, and naming conventions",
          "Document control policies",
          "Project settings (locations, cost settings, units, automations)"
        ]
      },
      {
        module: "Module 3: Autodesk Docs (Common Data Environment)",
        topics: [
          "Document upload, versioning, and file management",
          "Review and approval workflows",
          "Publishing vs. non-published workflows",
          "Markups, comments, redlines, and file comparison",
          "Document transmittals and audit trails",
          "Working with Revit cloud models",
          "Best practices for CDE governance"
        ]
      },
      {
        module: "Module 4: Design Collaboration (BIM Collaborate / Pro)",
        topics: [
          "Model coordination workflows",
          "Creating and managing design teams and workspaces",
          "Package creation, sharing, and consumption",
          "3D model viewer tools",
          "Clash detection and issue tracking",
          "Change analysis and comparison",
          "Multidisciplinary model management strategies"
        ]
      },
      {
        module: "Module 5: Model Coordination",
        topics: [
          "Automated clash detection and rule-based filtering",
          "Running coordination sessions",
          "Assigning and tracking issues",
          "Creating viewpoints and clash groups",
          "Integrating Revit, Navisworks, IFC, and Civil 3D models",
          "Model aggregation best practices"
        ]
      },
      {
        module: "Module 6: Autodesk Build – Project Management",
        topics: [
          "Document & Issue Management: RFI workflows",
          "Submittals process (spec section setup, routing, review)",
          "Meetings, minutes, and action items",
          "Forms and checklists (safety, quality, inspections)",
          "Issue creation, resolution workflows, and dashboards",
          "Field Collaboration: Daily logs and site reports",
          "Photos and videos, Mobile app workflows (offline/online)",
          "Location-based project tracking, Punch lists and commissioning workflows"
        ]
      },
      {
        module: "Module 7: Autodesk Build – Cost & Project Controls",
        topics: [
          "Cost management module overview",
          "Budget setup and contract management",
          "Change orders, pay applications, and cost forecasting",
          "Integrating cost with schedule and progress",
          "Review and approval workflows",
          "Dashboards and financial reporting"
        ]
      },
      {
        module: "Module 8: Autodesk Takeoff (2D + 3D Quantification)",
        topics: [
          "Project setup for Takeoff",
          "2D takeoff creation (areas, lengths, counts)",
          "3D model-based takeoff",
          "Classification systems and scope management",
          "Cost grouping and quantification strategies",
          "Exporting quantities and reports"
        ]
      },
      {
        module: "Module 9: Construction Scheduling Integration",
        topics: [
          "Linking ACC with Primavera, MS Project",
          "Schedule visualization within ACC",
          "Progress tracking and harmonizing schedule with issues",
          "Using ACC for look-ahead planning",
          "Connecting schedule to BIM Collaborate"
        ]
      },
      {
        module: "Module 10: Insights & Analytics",
        topics: [
          "Dashboards and reporting tools",
          "Risk analysis and project health metrics",
          "Issue tracking analytics",
          "Data connector (Power BI integration)",
          "Portfolio-level insights and benchmarking"
        ]
      },
      {
        module: "Module 11: Collaboration & Integration Ecosystem",
        topics: [
          "Integrating ACC with Revit, Navisworks, AutoCAD",
          "BIM 360 legacy projects migration",
          "Power BI integration",
          "Procore / PMWeb / other platforms",
          "API and automation possibilities"
        ]
      },
      {
        module: "Module 12: Security, Compliance & Governance",
        topics: [
          "Data retention and lifecycle planning",
          "User accountability and tracking",
          "Audit logs and compliance workflows",
          "ISO 19650 workflows in ACC",
          "Best practices for enterprise rollouts"
        ]
      },
      {
        module: "Module 13: Hands-On Workshops",
        topics: [
          "End-to-end project setup exercise",
          "Real design collaboration & clash resolution session",
          "Field form creation and execution",
          "Cost management and change order scenario",
          "2D/3D takeoff challenge",
          "Final project submission"
        ]
      }
    ]
  },
  {
    id: "t42",
    title: "LOD 400 & LOD 500 BIM for Building Construction Projects",
    description: "Advanced BIM training for fabrication-level (LOD 400) and as-built (LOD 500) modeling for Architecture, Structure, and MEP disciplines. Master shop drawing generation, scan-to-BIM workflows, COBie data delivery, and facility management integration for complete project handover.",
    image: "/traning-images/end-courses/40-LOD 400 & 500 For Building Projects_BIM-LODs-Explained.png",
    price: 1990,
    rating: 4.9,
    students: 1450,
    duration: "8-10 weeks",
    lessons: 90,
    instructor: "Shafiq Hussain",
    instructorImage: "/Trainers/Muhammad-shafiq.jpeg",
    category: "Professional",
    level: "Advanced",
    objectives: [
      "Develop detailed LOD 400 fabrication and installation models",
      "Generate shop drawings and fabrication documentation from BIM",
      "Create verified LOD 500 as-built models using scan-to-BIM workflows",
      "Deliver COBie-compliant asset data for facility management",
      "Conduct quality control and model auditing for handover acceptance"
    ],
    requirements: [
      "Strong proficiency in Revit (Architecture, Structure, or MEP)",
      "Understanding of construction processes and fabrication",
      "Familiarity with BIM coordination and clash detection",
      "Access to Revit, Navisworks, and point cloud software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to BIM LOD Framework",
        topics: [
          "Understanding Levels of Development (LOD): Definition of LOD (100–500)",
          "Purpose and application in design, coordination & construction",
          "Differences between Level of Detail and Level of Information",
          "BIM Execution Plan (BEP) alignment with LOD",
          "Standards & Guidelines: AIA G202 / E202, BIMForum LOD Specification",
          "ISO 19650 information delivery concepts",
          "COBie requirements overview"
        ]
      },
      {
        module: "Module 2: Transition from Design LODs to Fabrication / As-Built",
        topics: [
          "LOD 300 vs LOD 400 vs LOD 500: Accuracy, Geometry detail level",
          "Associated metadata and required deliverables for each stage",
          "Contractor vs Designer Responsibilities",
          "When LOD 400 models are required",
          "As-built handover requirements at LOD 500",
          "Model ownership, approvals & quality checks"
        ]
      },
      {
        module: "Module 3: LOD 400 Modeling Requirements",
        topics: [
          "Architectural LOD 400: Fabrication-level wall assemblies & finishes",
          "Doors/windows with hardware sets, Precast elements, façade panels, cladding systems",
          "Shop drawings derived from BIM model",
          "Structural LOD 400: Rebar modeling to fabrication level",
          "Steel structure: connections, bolts, welds, Precast embeds, lifting hooks",
          "MEP LOD 400: HVAC duct fabrication, flanges, insulation, hangers",
          "Plumbing: pipe spool modeling, valves, fittings, sleeves, supports",
          "Electrical: conduits, cable trays, junction boxes, panelboards, supports"
        ]
      },
      {
        module: "Module 4: Shop Drawing Generation & Validation",
        topics: [
          "Creating fabrication drawings directly from LOD 400 models",
          "Spool drawings for pipes, ducts & steel",
          "Material BOQ and procurement lists",
          "Cross-discipline review workflows",
          "Quality control checklist for LOD 400",
          "Navisworks clash detection for constructability"
        ]
      },
      {
        module: "Module 5: Construction Sequencing & 4D–5D Integration",
        topics: [
          "LOD 400 model integration with project schedules (4D)",
          "Quantity extraction & cost control (5D)",
          "Visual planning & site logistics",
          "Linking model updates with procurement & fabrication"
        ]
      },
      {
        module: "Module 6: Field Implementation with LOD 400",
        topics: [
          "Site installation using model-generated drawings",
          "Use of tablets/field BIM",
          "Laser scanning for progress tracking",
          "RFI and change management workflows"
        ]
      },
      {
        module: "Module 7: LOD 500 Requirements & Purpose",
        topics: [
          "Understanding LOD 500: As-built accuracy expectations",
          "Verification & validation protocols",
          "Required documentation at handover",
          "LOD 500 vs Asset Information Model (AIM)",
          "COBie data delivery",
          "FM/CMMS integration",
          "O&M manuals, warranties, serial numbers"
        ]
      },
      {
        module: "Module 8: Creating LOD 500 As-Built Models",
        topics: [
          "Architectural As-Built Modeling: Final spaces, dimensions, finishes",
          "Verified material specs, Updated model after site changes",
          "Structural As-Built Modeling: Updated rebar based on site deviations",
          "Final steel fabrication and installed configuration",
          "MEP As-Built Modeling: HVAC installed ductwork, equipment, balancing data",
          "Plumbing: final pipe routing, slopes, fixture locations",
          "Electrical: installed lighting, panels, cable tray routes",
          "Serial numbers, maintenance data, commissioning reports"
        ]
      },
      {
        module: "Module 9: Laser Scanning & Scan-to-BIM for LOD 500",
        topics: [
          "Point cloud capture methods",
          "Registration & cleanup",
          "Accuracy levels",
          "Converting scans to verified as-built models",
          "Validation reports"
        ]
      },
      {
        module: "Module 10: Asset Data & Facility Management Integration",
        topics: [
          "COBie spreadsheets",
          "Tagging and unique asset IDs",
          "Linking O&M manuals & warranty documents",
          "Connecting with FM systems (Maximo, Archibus, Planon)",
          "Digital Twin concepts"
        ]
      },
      {
        module: "Module 11: Handover Deliverables",
        topics: [
          "Full LOD 500 BIM model",
          "Operation & Maintenance manuals",
          "Commissioning reports",
          "Asset register / COBie sheets",
          "Final drawings (as-built)",
          "Facility management training & documentation"
        ]
      },
      {
        module: "Module 12: Quality Control, Auditing & Certification",
        topics: [
          "QA/QC process for LOD 400 and LOD 500",
          "Model audit tools (Solibri, Navisworks, Revit checks)",
          "Handover acceptance criteria",
          "Compliance with client BIM standards",
          "Final assessment & certification exam"
        ]
      }
    ]
  },
  {
    id: "t43",
    title: "DIALux Calculation for Street Lighting - Professional Course",
    description: "Master street lighting design and photometric calculations using DIALux evo. Learn to design compliant roadway lighting systems following EN 13201, IES RP-8, and CIE standards. Cover luminaire selection, pole layout optimization, energy analysis, and professional report generation.",
    image: "/traning-images/end-courses/41-Dailux Calculation For Street Lighting_02.webp",
    price: 1990,
    rating: 4.8,
    students: 1780,
    duration: "4-6 weeks",
    lessons: 70,
    instructor: "Muhammad Nasir",
    instructorImage: "/Trainers/Muhamad Nasir.jpeg",
    category: "Professional",
    level: "Intermediate",
    objectives: [
      "Master DIALux evo for professional street lighting design",
      "Apply EN 13201, IES RP-8, and CIE standards to roadway projects",
      "Optimize luminaire selection and pole layout for compliance",
      "Perform energy analysis and lifecycle cost calculations",
      "Generate professional lighting calculation reports and documentation"
    ],
    requirements: [
      "Basic understanding of lighting principles",
      "Familiarity with electrical engineering concepts",
      "Access to DIALux evo software (free download)",
      "Computer with Windows operating system"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Street Lighting",
        topics: [
          "Fundamentals of Roadway Lighting: Purpose and importance",
          "Key performance indicators (KPIs): safety, visibility, energy efficiency",
          "Types of street lighting applications: Highways, urban streets, pedestrian pathways",
          "Residential streets, Parking and public areas",
          "International Standards and Guidelines: EN 13201 – Road lighting requirements",
          "CIE standards overview, IES RP-8 roadway lighting guidelines",
          "Local authority requirements and typical tender specifications"
        ]
      },
      {
        module: "Module 2: Lighting Concepts & Photometric Basics",
        topics: [
          "Photometry Essentials: Luminous flux, illuminance, luminance",
          "Light distribution curves (IES/LDT files)",
          "Color temperature and CRI",
          "Road Lighting Terminology: ME, CE, S-class road categories (EN 13201)",
          "TI (Threshold Increment), SR (Surrounding Ratio)",
          "UI (Uniformity: Overall & Longitudinal)",
          "Glare control and luminance parameters"
        ]
      },
      {
        module: "Module 3: Introduction to DIALux evo for Street Lighting",
        topics: [
          "Software Overview: Interface navigation",
          "Project settings and units",
          "Importing maps, CAD files, and GIS backgrounds",
          "DIALux Project Configuration: Setting geolocation",
          "Environmental settings (atmosphere, reflection, surfaces)",
          "Selecting street lighting module"
        ]
      },
      {
        module: "Module 4: Street Geometry Setup in DIALux",
        topics: [
          "Creating Road Layouts: Single carriageway, Dual carriageway",
          "Parking lanes and sidewalks, Intersections and curves",
          "Setting Road Parameters: Road classes (ME1–ME6, CE1–CE5, S-classes)",
          "Lane widths, number of lanes",
          "Calculation grid setup according to standards"
        ]
      },
      {
        module: "Module 5: Luminaire Selection & Data Handling",
        topics: [
          "Photometric File (IES/LDT) Import: Reading and interpreting photometric files",
          "Luminaire mounting restrictions and classification",
          "Selecting Fixtures for Road Projects: LED streetlights vs. conventional systems",
          "Optics selection (asymmetrical, symmetrical, wide/narrow beam)",
          "Pole-top, side-entry, and bracket types"
        ]
      },
      {
        module: "Module 6: Street Pole Layout Design",
        topics: [
          "Pole Placement Techniques: Single-sided arrangement",
          "Staggered (alternate) arrangement, Opposite arrangement, Median mounting",
          "Mechanical and Practical Considerations: Mounting height",
          "Overhang and setback, Pole spacing calculations",
          "Tilt angle and boom length"
        ]
      },
      {
        module: "Module 7: Performing Calculations in DIALux",
        topics: [
          "Core Calculation Workflow: Defining calculation surfaces",
          "Configuring luminance/illuminance grids",
          "Running standard compliance calculations",
          "Evaluating TI, SR, Uo, Ul",
          "Advanced Calculations: Glare evaluation",
          "Environmental impact and light spill",
          "Energy consumption modeling"
        ]
      },
      {
        module: "Module 8: Optimization & Design Validation",
        topics: [
          "Optimizing Lighting Performance: Adjusting pole heights and spacing",
          "Optimizing luminaire type and optics",
          "Power reduction and dimming strategies",
          "Energy & Cost Analysis: LED power efficiency",
          "Comparison of different lighting schemes",
          "ROI and lifecycle cost analysis (LCC)"
        ]
      },
      {
        module: "Module 9: Documenting & Exporting Reports",
        topics: [
          "Extracting Calculation Results: Luminance charts, Illuminance tables",
          "Uniformity, TI, SR, and compliance checks",
          "DIALux Report Preparation: Customizing templates",
          "Adding project drawings and layouts",
          "Exporting: PDF, DWG, XLS"
        ]
      },
      {
        module: "Module 10: Practical Workshops & Case Studies",
        topics: [
          "Guided Hands-On Tutorials: Residential street lighting design",
          "Highway ME-class roadway project",
          "Pedestrian pathway lighting, Tunnel entrance lighting basics",
          "End-to-End Project Simulation: Designing from scratch",
          "Selecting correct road class, Applying standards",
          "Running full project calculation, Generating final documentation package"
        ]
      },
      {
        module: "Module 11: Common Errors & Best Practices",
        topics: [
          "Typical mistakes in road lighting design",
          "How to avoid glare and improve uniformity",
          "Ensuring compliance with EN 13201 / IES RP-8",
          "Practical engineering tips"
        ]
      },
      {
        module: "Module 12: Final Assessment & Certification",
        topics: [
          "Practical exam (DIALux project submission)",
          "Theory test on standards and lighting principles",
          "Feedback & improvement recommendations"
        ]
      }
    ]
  },
  {
    id: "t44",
    title: "ETAP - Electrical Transient Analyzer Program (Complete Professional Course)",
    description: "Comprehensive training on ETAP for electrical power system analysis and design. Master load flow, short circuit, arc flash, protection coordination, harmonic analysis, motor starting, transient stability, and grounding studies. Industry-standard software for utility, industrial, and commercial applications.",
    image: "/traning-images/end-courses/42-ETAP_02.avif",
    price: 1990,
    rating: 4.9,
    students: 1920,
    duration: "8-10 weeks",
    lessons: 105,
    instructor: "Muhammad Nasir",
    instructorImage: "/Trainers/Muhamad Nasir.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Master ETAP for comprehensive power system analysis and design",
      "Perform load flow, short circuit, and arc flash studies",
      "Design and coordinate protective device systems",
      "Conduct harmonic analysis and motor starting simulations",
      "Generate professional electrical engineering reports and documentation"
    ],
    requirements: [
      "Strong understanding of electrical engineering fundamentals",
      "Knowledge of power systems and electrical distribution",
      "Familiarity with electrical codes and standards (IEC, ANSI, IEEE)",
      "Access to ETAP software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to ETAP",
        topics: [
          "Overview: What is ETAP?",
          "Key capabilities and applications",
          "Industry usage (utility, oil & gas, industrial plants, data centers)",
          "ETAP Interface & Navigation: Project workspace & toolbars",
          "Data toolbar, palette, and model views",
          "Working with libraries and database structure"
        ]
      },
      {
        module: "Module 2: Building a Power System Model",
        topics: [
          "Creating a New ETAP Project: Project creation and settings",
          "Unit system and system base settings",
          "One-Line Diagram Construction: Adding buses, lines, transformers, loads, generators",
          "Assigning ID, ratings, and properties",
          "Modeling AC and DC systems, Importing AutoCAD/SKD backgrounds",
          "Data Entry & Validation: Entering manufacturer data",
          "Library selection and custom library creation, Data validation using 'Rule Check'"
        ]
      },
      {
        module: "Module 3: Load Flow Analysis (Power Flow)",
        topics: [
          "Fundamentals: Purpose of load flow, Balanced vs unbalanced load flow",
          "Newton-Raphson, Gauss-Seidel methods",
          "Load Flow in ETAP: Setting up load flow parameters",
          "Running simulations & interpreting results, Voltage profile evaluation",
          "Reactive power control, Transformer tap optimization",
          "Reporting: Voltage drop analysis, Power losses, Single-line color coding, Exporting reports"
        ]
      },
      {
        module: "Module 4: Short Circuit Analysis",
        topics: [
          "Short Circuit Theory: Symmetrical & asymmetrical faults",
          "Fault types: 3-phase, LLG, LG, LL, IEC vs ANSI standards",
          "Short Circuit in ETAP: Configuring system conditions",
          "Calculating fault currents using IEC 60909 / ANSI C37",
          "Equipment duty evaluation, Current limitation using reactors",
          "Fault Analysis Reporting: Fault current tables, Device duty comparison"
        ]
      },
      {
        module: "Module 5: Arc Flash Analysis",
        topics: [
          "Arc Flash Concepts: Incident energy, flash boundary, PPE categories",
          "IEEE 1584 methodology",
          "Arc Flash in ETAP: Preparing the model, Automatic protective device selection",
          "Incident energy calculations",
          "Mitigation strategies: zone-selective interlocking, differential schemes",
          "Arc Flash Labels & Reports: Generating labels, Custom label templates, PPE recommendations"
        ]
      },
      {
        module: "Module 6: Protection & Coordination (Star Module)",
        topics: [
          "Relay & Protection Basics: Overcurrent, differential, distance, ground fault protection",
          "Protection & Coordination in ETAP: Time-current curves (TCC)",
          "Relay modeling and settings, Auto-coordination features",
          "Evaluating coordination margins, Circuit breaker & fuse selection",
          "Reporting: TCC plots, Relay setting sheets"
        ]
      },
      {
        module: "Module 7: Harmonic Analysis",
        topics: [
          "Harmonic Fundamentals: THD, TDD, resonance, filter types",
          "Harmonic Study in ETAP: Harmonic current sources",
          "Resonance frequency scan, Harmonic load flow",
          "Designing passive filters",
          "IEEE 519 compliance evaluation"
        ]
      },
      {
        module: "Module 8: Motor Starting Analysis",
        topics: [
          "Motor Starting Concepts: Voltage dip, acceleration time",
          "Static vs dynamic motor models",
          "Motor Starting in ETAP: Motors, reduced voltage starters, VFDs",
          "Dynamic simulation, Multiple motor acceleration, Impact on upstream system",
          "Results & Reports: Voltage drop summary, Network stability check"
        ]
      },
      {
        module: "Module 9: Transient Stability Analysis",
        topics: [
          "Transient Stability Fundamentals: Swing curves, Generator modeling, System disturbances",
          "Transient Stability in ETAP: Creating dynamic models",
          "Fault clearing simulations, Load shedding strategies",
          "Governor & exciter models, Evaluating system stability"
        ]
      },
      {
        module: "Module 10: Ground Grid & Earthing Analysis",
        topics: [
          "Grounding Concepts: Touch & step voltage, Grid design basics",
          "ETAP Ground Grid Module: Modeling a substation grounding grid",
          "Soil resistivity modeling, IEEE 80 compliance, Report generation"
        ]
      },
      {
        module: "Module 11: Cable Pulling, Sizing & Thermal Analysis",
        topics: [
          "Cable Engineering: Ampacity, derating, Installation methods",
          "Cable Analysis in ETAP: Sizing, Thermal analysis",
          "Underground system modeling",
          "Voltage drop & short-circuit capacity"
        ]
      },
      {
        module: "Module 12: Reliability Assessment & System Optimization",
        topics: [
          "Reliability Concepts: SAIFI, SAIDI, CAIDI indicators, Markov models",
          "Reliability Tools in ETAP: System reliability assessment",
          "Failure & repair rates, Optimal device placement"
        ]
      },
      {
        module: "Module 13: ETAP Advanced Tools & Features",
        topics: [
          "Scenario Manager",
          "Star Auto",
          "Equipment Evaluation",
          "Network reduction",
          "Template modeling",
          "Working with databases"
        ]
      },
      {
        module: "Module 14: Project Documentation & Reporting",
        topics: [
          "Generating project reports",
          "Custom reporting templates",
          "Export formats (PDF, Excel, DWG)",
          "Project versioning & backups"
        ]
      },
      {
        module: "Module 15: Hands-On Workshops & Case Studies",
        topics: [
          "Industrial power system modeling",
          "Short circuit and arc flash assessment",
          "Protection coordination for a substation",
          "Load flow and optimization for a data center",
          "Motor starting analysis in a refinery",
          "Harmonic analysis for a variable-speed plant"
        ]
      },
      {
        module: "Module 16: Final Assessment & Certification",
        topics: [
          "Practical Exam (Complete ETAP Project)",
          "Technical Theory Exam",
          "Feedback & Performance Review"
        ]
      }
    ]
  },
  {
    id: "t45",
    title: "Siemens PSS® SINCAL - Power System Analysis (Complete Professional Course)",
    description: "Comprehensive training on Siemens PSS® SINCAL for power system analysis and network planning. Master load flow, short circuit, protection coordination, reliability analysis, harmonic studies, motor starting, transient stability, and GIS integration for transmission, distribution, and industrial systems.",
    image: "/traning-images/end-courses/43-Sincal_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 1650,
    duration: "8-10 weeks",
    lessons: 100,
    instructor: "Muhammad Nasir",
    instructorImage: "/Trainers/Muhamad Nasir.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Master SINCAL for comprehensive power system analysis and planning",
      "Perform load flow, short circuit, and reliability studies",
      "Design and coordinate protection systems for networks",
      "Conduct harmonic analysis and dynamic stability simulations",
      "Integrate GIS data and generate professional engineering reports"
    ],
    requirements: [
      "Strong understanding of electrical power systems",
      "Knowledge of electrical distribution and transmission networks",
      "Familiarity with IEC and ANSI standards",
      "Access to Siemens PSS® SINCAL software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to Siemens PSS® SINCAL",
        topics: [
          "Overview of SINCAL: Purpose and capabilities",
          "Application areas: transmission, distribution, industrial systems",
          "Comparison with other tools (ETAP, DIgSILENT, PSCAD)",
          "Software Interface & Navigation: Workspace overview",
          "Project tree, palettes, bars",
          "Database and libraries"
        ]
      },
      {
        module: "Module 2: Power Network Modeling Fundamentals",
        topics: [
          "Creating a New Project: Base settings (units, frequency, standards)",
          "Network configuration options",
          "Building the Network Model: Buses, lines, transformers",
          "Loads, generators, motors, Switchgear, protection devices",
          "Underground cables and overhead lines",
          "Importing GIS, CAD, or external grid data",
          "Data Validation: Checking model completeness, Error handling and warnings"
        ]
      },
      {
        module: "Module 3: Load Flow Analysis",
        topics: [
          "Theory & Fundamentals: Balanced and unbalanced load flow",
          "Newton-Raphson and Fast-Decoupled methods",
          "Load Flow in SINCAL: Running simulations",
          "Voltage profile, power losses, Tap changer control",
          "Capacitor switching and reactive compensation",
          "Reporting: Power flow tables and color-coded network diagrams, Exporting results"
        ]
      },
      {
        module: "Module 4: Short Circuit Analysis",
        topics: [
          "Fault Theory: IEC 60909/2016 and ANSI standards",
          "Types of faults (3-phase, L-G, L-L, L-L-G)",
          "Short Circuit in SINCAL: Setting fault parameters",
          "Calculating short circuit levels, Checking equipment fault duties",
          "Arc flash input preparation",
          "Documentation: Fault level summaries, Breaking capacity analysis"
        ]
      },
      {
        module: "Module 5: Protection Simulation & Coordination",
        topics: [
          "Protection Device Fundamentals: Fuses, relays, reclosers, circuit breakers",
          "Overcurrent, distance, differential protection",
          "SINCAL Protection Functions: Relay settings and configuration",
          "Time-current characteristic curves (TCC)",
          "Checking coordination margins, Protection selectivity analysis",
          "Reporting: Relay setting sheets, TCC diagrams"
        ]
      },
      {
        module: "Module 6: Reliability Analysis",
        topics: [
          "Reliability Concepts: SAIFI, SAIDI, CAIDI, ENS indicators",
          "FMEA of power systems",
          "Reliability in SINCAL: Failure rate input, Contingency analysis",
          "Network reliability optimization",
          "Reliability Reports: Failure statistics, Customer outage impact"
        ]
      },
      {
        module: "Module 7: Harmonic Analysis",
        topics: [
          "Harmonic Basics: THD, resonance issues, IEEE 519 requirements",
          "Harmonic Tools in SINCAL: Harmonic source modeling",
          "Harmonic load flow",
          "Frequency scanning and resonance detection",
          "Filter design support"
        ]
      },
      {
        module: "Module 8: Motor Starting & Dynamic Simulation",
        topics: [
          "Motor Starting Theory: Voltage dips, Inrush current, Sequential motor starting",
          "Motor Studies in SINCAL: Static vs dynamic motor models",
          "Running motor acceleration simulations",
          "Mitigation techniques (soft starters, VFDs)"
        ]
      },
      {
        module: "Module 9: Transient Stability Analysis",
        topics: [
          "Transient Stability Fundamentals: Generator modeling",
          "Excitation and governor systems, Swing equations",
          "Dynamic Studies in SINCAL: Disturbance modeling (faults, switching)",
          "Fault clearing time simulations, Load shedding strategies",
          "System stability assessments"
        ]
      },
      {
        module: "Module 10: Arc Flash Analysis (If Licensed)",
        topics: [
          "Arc Flash Concepts: Incident energy, Working distance, PPE categories",
          "Arc Flash in SINCAL: Calculation parameters",
          "Mitigation evaluation",
          "Arc flash label generation"
        ]
      },
      {
        module: "Module 11: Optimal Power Flow & Network Optimization",
        topics: [
          "Optimization Concepts: Loss reduction, Voltage improvement, VAR optimization",
          "Optimization in SINCAL: Configuring constraints",
          "Solver settings",
          "Analyzing cost/benefit model"
        ]
      },
      {
        module: "Module 12: Ground Grid & Earthing Calculations (Advanced)",
        topics: [
          "Earthing Theory: Touch & step voltage criteria, Earth grid design basics",
          "SINCAL Earthing Module: Soil models, Grid simulation",
          "Compliance evaluation"
        ]
      },
      {
        module: "Module 13: GIS Integration & Advanced Modeling",
        topics: [
          "GIS Import: Shapefiles, georeferencing, Network mapping",
          "Advanced Features: Multi-area network modeling",
          "Dynamic libraries",
          "Scenario management"
        ]
      },
      {
        module: "Module 14: Reporting & Documentation",
        topics: [
          "Standard and custom report generation",
          "Exporting: PDF, Excel, CAD",
          "Creating templates",
          "Project versioning & backups"
        ]
      },
      {
        module: "Module 15: Hands-On Workshops & Case Studies",
        topics: [
          "Industrial plant modeling",
          "Transmission and distribution system design",
          "Load flow and reactive compensation",
          "Protection coordination project",
          "Reliability assessment for a power network",
          "Motor starting analysis",
          "Dynamic stability evaluation"
        ]
      },
      {
        module: "Module 16: Final Assessment & Certification",
        topics: [
          "Individual project simulation",
          "Theory test",
          "Performance evaluation",
          "Certification of completion"
        ]
      }
    ]
  },
  {
    id: "t46",
    title: "OpenRoads Designer (ORD) - Complete Professional Course",
    description: "Comprehensive training on Bentley OpenRoads Designer for highway and infrastructure design. Master terrain modeling, horizontal/vertical alignment, corridor design, intersections, roundabouts, drainage networks, earthwork calculations, 3D visualization, and construction plan production.",
    image: "/traning-images/end-courses/44-Open Roads_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 1580,
    duration: "8-10 weeks",
    lessons: 110,
    instructor: "Depali",
    instructorImage: "/Trainers/Depali.jpeg",
    category: "Professional",
    level: "Intermediate to Advanced",
    objectives: [
      "Master OpenRoads Designer for highway and infrastructure design",
      "Create comprehensive 3D corridor models with templates and constraints",
      "Design intersections, roundabouts, and drainage networks",
      "Perform earthwork calculations and quantity takeoffs",
      "Produce construction-ready plans and documentation"
    ],
    requirements: [
      "Basic understanding of civil engineering and road design",
      "Familiarity with CAD software concepts",
      "Knowledge of design standards (AASHTO or local)",
      "Access to Bentley OpenRoads Designer software"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to OpenRoads Designer",
        topics: [
          "Overview: What is OpenRoads Designer?",
          "Key applications: highways, urban roads, rail, drainage, land development",
          "ORD ecosystem: MicroStation, OpenRail, OpenSite",
          "User Interface & Workflows: Ribbon layout & tools",
          "Workspace, worksets, standards",
          "File organization and project templates",
          "Understanding Design Stages (2D/3D integration)"
        ]
      },
      {
        module: "Module 2: Terrain Modeling",
        topics: [
          "Terrain Fundamentals: Types of terrain data (LiDAR, survey, DEM)",
          "Feature definitions",
          "Terrain Modeling in ORD: Importing & creating terrain models",
          "Editing, cleaning, and merging terrains",
          "Analyzing slopes, contours, and elevations",
          "Creating existing and proposed terrains"
        ]
      },
      {
        module: "Module 3: Geometry – Horizontal Alignment",
        topics: [
          "Design Principles: AASHTO/Local standards",
          "PI, tangent, curve, spiral geometry",
          "Horizontal Geometry Tools: Creating horizontal alignments",
          "Complex geometry creation",
          "Geometry rules & constraints",
          "Editing alignment using dynamic tools"
        ]
      },
      {
        module: "Module 4: Geometry – Vertical Alignment",
        topics: [
          "Vertical Design Concepts: Profile components (grades, vertical curves)",
          "Design standards",
          "Vertical Alignment Tools: Creating and modifying profiles",
          "Managing multiple profile views",
          "Assigning profiles to alignments"
        ]
      },
      {
        module: "Module 5: Corridor Modeling",
        topics: [
          "Corridor Fundamentals: Templates (typicals), Point controls, parametric constraints",
          "Template Design: Creating templates, Superelevation rules",
          "Conditional and decision rules",
          "Corridor Creation: Building corridors from templates",
          "Modeling lanes, shoulders, medians, Applying superelevation",
          "Corridor transitions, Interaction with terrain and 3D modeling"
        ]
      },
      {
        module: "Module 6: Civil Cells",
        topics: [
          "Introduction: What are Civil Cells? Reusable roadway components",
          "Working with Civil Cells: Applying intersections, roundabouts",
          "Creating custom civil cells",
          "Editing and updating models"
        ]
      },
      {
        module: "Module 7: Intersections & Roundabouts",
        topics: [
          "Intersection Fundamentals: Types: Two-way, T-junction, 4-leg, complex",
          "Modeling Road Intersections: Civil cell intersections, Curb returns",
          "Tie-ins to existing roads",
          "Roundabout Modeling: Template approach, Geometry rules",
          "Superelevation considerations"
        ]
      },
      {
        module: "Module 8: Earthwork & Quantities",
        topics: [
          "Earthwork Concepts: Cut/fill calculations, End-area volumes",
          "Earthwork in ORD: Mesh and terrain-based volume analysis",
          "Corridor earthwork reports",
          "Material quantities & quantity takeoff (QTO)"
        ]
      },
      {
        module: "Module 9: Drainage & Utilities (OpenRoads Drainage)",
        topics: [
          "Drainage Design Basics: Stormwater concepts, Major/minor systems",
          "Drainage Tools: Creating hydraulic networks",
          "Catch basins, manholes, pipes",
          "Hydraulic analysis (rational method, SCS), Sewer models",
          "Clash detection in 3D",
          "Reports & Profiles: Longitudinal utility profiles, Drainage labeling and documentation"
        ]
      },
      {
        module: "Module 10: Survey & Reality Modeling",
        topics: [
          "Survey Concepts: Field-to-finish workflows, Feature definitions",
          "Survey Processing: Importing survey data, Editing survey features",
          "Creating terrain from survey data",
          "Reality Mesh Integration: ContextCapture, Using point clouds for design"
        ]
      },
      {
        module: "Module 11: 3D Modeling & Visualization",
        topics: [
          "3D Model Building: Corridor 3D model refinement",
          "Sidewalks, barriers, retaining walls, Driveways and custom 3D components",
          "Visualization: Models, animations, flyovers",
          "Rendering settings, Asset appearance definitions"
        ]
      },
      {
        module: "Module 12: Plan Production & Documentation",
        topics: [
          "Drawing Production: Sheet creation, Named boundaries",
          "Drawing models, sheet models",
          "Annotation & Labeling: Dimensions, Roadway labeling",
          "Automatic annotation tools",
          "Plotting & Deliverables: PDF production, Export to DWG, LandXML, IFC"
        ]
      },
      {
        module: "Module 13: Project Collaboration & Data Management",
        topics: [
          "ProjectWise Integration: Worksharing and design review, Version control workflows",
          "Model Federation: Multi-discipline coordination",
          "Clash detection (OpenRoads + OpenBuildings + OpenBridge)"
        ]
      },
      {
        module: "Module 14: Advanced Topics",
        topics: [
          "Modeling tunnels and complex structures",
          "Superelevation advanced control",
          "Multi-corridor integration",
          "Utility conflict analysis",
          "Dynamic cross sections",
          "BIM integration and iModels"
        ]
      },
      {
        module: "Module 15: Hands-On Workshops",
        topics: [
          "Creating an alignment and profile",
          "Building a full 3D corridor",
          "Earthwork calculations",
          "Designing an intersection with civil cells",
          "Stormwater network design",
          "Producing construction-ready plans"
        ]
      },
      {
        module: "Module 16: Final Assessment & Certification",
        topics: [
          "Practical design project",
          "Objective test on ORD tools",
          "Project evaluation",
          "Certificate of Completion"
        ]
      }
    ]
  },
  {
    id: "t47",
    title: "Revit Electrical - Professional MEP Training Course",
    description: "Comprehensive training on Autodesk Revit for electrical engineering and MEP design. Master lighting and power system design, cable tray/conduit modeling, panel schedules, electrical families, coordination workflows, and complete electrical documentation for BIM projects.",
    image: "/traning-images/end-courses/45-Revit Electrical_01.jpg",
    price: 1990,
    rating: 4.8,
    students: 2340,
    duration: "24-40 hours (3-5 weeks)",
    lessons: 85,
    instructor: "Shafiq Hussain",
    instructorImage: "/Trainers/Muhammad-shafiq.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Build complete electrical systems in Revit for MEP projects",
      "Create lighting and power circuits with panel schedules",
      "Model cable trays, raceways, and conduits",
      "Generate complete electrical documentation and schedules",
      "Coordinate effectively with other disciplines using BIM workflows"
    ],
    requirements: [
      "Basic understanding of electrical engineering principles",
      "Familiarity with BIM concepts (helpful but not required)",
      "Access to Autodesk Revit (latest version)",
      "Windows-based computer meeting Revit system requirements"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to BIM & Revit for MEP",
        topics: [
          "Understanding BIM concepts and workflows",
          "Role of Revit in electrical engineering",
          "Revit interface, ribbon, project browser, properties",
          "Electrical discipline overview",
          "Templates, families, and project setup fundamentals"
        ]
      },
      {
        module: "Module 2: Project Setup for Electrical Systems",
        topics: [
          "Starting a new MEP project using electrical templates",
          "Setting project units, levels, and grids",
          "Linking architectural and structural models",
          "Coordination settings and worksharing basics",
          "View templates, visibility/graphics, discipline filters"
        ]
      },
      {
        module: "Module 3: Electrical Families & Components",
        topics: [
          "Types of Revit families (System Families, Loadable Families)",
          "Electrical family categories (lighting fixtures, devices, equipment)",
          "Working with connectors and parameters",
          "Creating simple custom electrical families",
          "Modifying and loading families into the project"
        ]
      },
      {
        module: "Module 4: Lighting System Design",
        topics: [
          "Adding lighting fixtures to architectural links",
          "Light fixture properties & photometrics",
          "Circuiting lighting fixtures",
          "Creating lighting control systems",
          "Lighting panel schedule generation",
          "Reflected ceiling plans for lighting layout"
        ]
      },
      {
        module: "Module 5: Power System Design",
        topics: [
          "Inserting electrical equipment (transformers, switchboards, panels)",
          "Adding power outlets, receptacles, and appliances",
          "Creating electrical circuits",
          "Panelboard configuration & panel schedules",
          "Load classification and balancing techniques",
          "Power distribution system modeling"
        ]
      },
      {
        module: "Module 6: Cable Tray & Conduit Modeling",
        topics: [
          "Creating cable tray networks",
          "Fittings, bends, transitions",
          "Cable tray sizing and parameters",
          "Modeling conduits and setting routing preferences",
          "Coordination with architecture & structure",
          "Managing clearance and clash avoidance"
        ]
      },
      {
        module: "Module 7: Electrical Annotation & Documentation",
        topics: [
          "Creating electrical legends",
          "Annotation tools (tags, keynotes, notes)",
          "Creating and controlling schedules",
          "Sheet creation and title blocks",
          "Customizing electrical symbols and annotation styles"
        ]
      },
      {
        module: "Module 8: Analysis & Calculations (Revit + External Tools)",
        topics: [
          "Load analysis tools in Revit",
          "Understanding analytical connections",
          "Generating load reports",
          "Exporting project data for external electrical calculation software",
          "Introduction to Revit Insight/Lighting analysis tools"
        ]
      },
      {
        module: "Module 9: Coordination & Clash Detection",
        topics: [
          "Interdisciplinary coordination concepts",
          "Working with Revit Links (MEP, Architecture, Structure)",
          "Using Copy/Monitor effectively",
          "Interference check in Revit",
          "Collaboration with BIM 360/ACC (optional advanced module)"
        ]
      },
      {
        module: "Module 10: Advanced Electrical Workflows",
        topics: [
          "Creating advanced parametric electrical families",
          "Custom circuit naming & advanced panel schedules",
          "Using filters for system visualization",
          "Dynamo for electrical automation (optional advanced)",
          "Managing Revit models in large projects"
        ]
      },
      {
        module: "Module 11: Best Practices & Project Standards",
        topics: [
          "Naming conventions and file management",
          "Electrical modeling best practices",
          "QA/QC processes",
          "Creating company-wide Revit Electrical Templates",
          "Deliverables for LOD 100–400"
        ]
      },
      {
        module: "Module 12: Capstone Project",
        topics: [
          "Linking an architectural model",
          "Designing lighting, power, emergency systems",
          "Modeling cable trays and conduits",
          "Creating panel schedules",
          "Generating sheets and documentation",
          "Final project presentation"
        ]
      }
    ]
  },
  {
    id: "t48",
    title: "Revit HVAC & Plumbing - Professional MEP Training Course",
    description: "Comprehensive training on Autodesk Revit for HVAC and plumbing engineering. Master airside/waterside HVAC systems, domestic water supply, drainage networks, fire fighting systems, equipment modeling, load calculations, coordination workflows, and complete MEP documentation.",
    image: "/traning-images/end-courses/46-Revit HVAC & Plumbing_01.jpg",
    price: 1990,
    rating: 4.9,
    students: 2180,
    duration: "30-50 hours (4-7 weeks)",
    lessons: 95,
    instructor: "Shafiq Hussain",
    instructorImage: "/Trainers/Muhammad-shafiq.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Model complete HVAC systems (airside & waterside)",
      "Model plumbing systems (water supply, drainage, vent, firefighting)",
      "Perform basic load and system sizing inside Revit",
      "Produce professional MEP drawings and schedules",
      "Manage BIM coordination with other disciplines and create custom MEP families"
    ],
    requirements: [
      "Basic understanding of HVAC and plumbing engineering principles",
      "Familiarity with BIM concepts (helpful but not required)",
      "Access to Autodesk Revit (latest version)",
      "Windows-based computer meeting Revit system requirements"
    ],
    curriculum: [
      {
        module: "Module 1: Introduction to BIM & Revit MEP",
        topics: [
          "BIM fundamentals and LOD levels (100–500)",
          "MEP role in BIM collaboration",
          "Revit interface, navigation, view control",
          "Discipline settings for HVAC & Plumbing",
          "Revit templates, system families, loadable families"
        ]
      },
      {
        module: "Module 2: Project Setup & Coordination",
        topics: [
          "Starting a Revit MEP project",
          "Importing/Linking architectural & structural models",
          "Setting up levels, grids, and views",
          "Worksharing for multi-user collaboration",
          "View templates, filters, and visibility graphics",
          "Copy/Monitor tools for coordination"
        ]
      },
      {
        module: "Module 3: HVAC System Design",
        topics: [
          "HVAC Fundamentals in Revit: HVAC family categories (air terminals, VAVs, FCUs, AHUs, ducts)",
          "Understanding mechanical connectors",
          "System types: supply, return, exhaust, outside air, chilled water, hot water",
          "Airside System Modeling: Placing air terminals and diffusers",
          "Routing supply & return air ductwork, Duct fittings: transitions, elbows, tees, dampers",
          "Duct sizing and pressure drop calculations, Creating mechanical equipment schedules",
          "HVAC Equipment & Plant Rooms: Modeling AHU rooms, VRF systems, chiller plants"
        ]
      },
      {
        module: "Module 4: Hydronic System Design (Chilled & Hot Water)",
        topics: [
          "Placing pumps, chillers, boilers, heaters",
          "Creating chilled water supply/return loops",
          "Creating hot water heating circuits",
          "Pipe routing preferences",
          "Pipe sizing using flow and velocity parameters",
          "Hydronic system schedules and legends"
        ]
      },
      {
        module: "Module 5: Plumbing System Design",
        topics: [
          "Domestic Water System: Cold & hot water system layout",
          "Placing plumbing fixtures (sinks, WCs, water heaters)",
          "Creating hot water return (HWR) loops, Pipe sizing for water supply systems",
          "Drainage & Vent System: Gravity pipe slope configuration",
          "Creating drainage, waste & vent systems, Floor drains, cleanouts, manholes",
          "Fire Fighting (optional): Fire sprinkler families, Sprinkler pipe networks",
          "Pump room, headers, zone control valves"
        ]
      },
      {
        module: "Module 6: Cable Tray, Duct & Pipe Coordination",
        topics: [
          "Understanding clashes with architecture & structure",
          "Clash detection using Revit Interference Check",
          "Clearance rules & modeling standards",
          "Avoiding rigid offsets & best practice routing",
          "Coordination using Navisworks (optional advanced module)"
        ]
      },
      {
        module: "Module 7: Advanced Equipment & Family Creation",
        topics: [
          "Loadable family creation basics",
          "Mechanical connectors setup",
          "Shared parameters for MEP families",
          "Creating parametric HVAC/Plumbing families",
          "Best practices for manufacturable BIM families"
        ]
      },
      {
        module: "Module 8: Annotation, Documentation & Sheets",
        topics: [
          "Creating HVAC and plumbing legends",
          "Tagging ducts, pipes, fixtures, equipment",
          "Creating schedules (equipment, duct, pipe, fixture schedules)",
          "Sheet creation and title block usage",
          "View organization & annotation standards"
        ]
      },
      {
        module: "Module 9: Analysis & Calculation Tools",
        topics: [
          "Space and zone configuration",
          "HVAC load calculations (Revit or external software)",
          "Duct & pipe pressure drop analysis",
          "Exporting to Excel / external tools",
          "GBXML exports for energy modeling",
          "Revit Insight (optional module)"
        ]
      },
      {
        module: "Module 10: Revit Templates & Standards",
        topics: [
          "Setting company standards & naming conventions",
          "Creating custom view templates for HVAC/Plumbing",
          "Mechanical system color schemes",
          "Creating MEP templates for repetitive projects",
          "Quality control and BIM execution plans"
        ]
      },
      {
        module: "Module 11: Collaboration & Model Management",
        topics: [
          "Worksets and element borrowing",
          "Linking multiple disciplines and maintaining coordination",
          "BIM 360 / Autodesk Construction Cloud workflows",
          "Managing large model performance",
          "Model audits, cleanup, and versioning"
        ]
      },
      {
        module: "Module 12: Final Project (Capstone)",
        topics: [
          "Creating HVAC zones & performing load calc",
          "Modeling supply/return/exhaust ducting",
          "Creating chilled water & hot water piping",
          "Complete domestic water supply & drainage system",
          "Sheet setup with HVAC & Plumbing drawings",
          "Schedules, legends, and BOQs",
          "Exporting the coordinated model"
        ]
      }
    ]
  },
  {
    id: "t49",
    title: "Professional GIS Training Program – 1 Month (20 Days)",
    description: "Build strong GIS foundations with this 1-month professional training program. Master ArcMap (ArcGIS Desktop), coordinate systems, shapefiles, spatial analysis, DEM & terrain analysis, and integrate CAD & drone data. Includes a final project on LULC & Hydrology.",
    image: "/traning-images/Gis.jpeg",
    price: 1990,
    rating: 4.8,
    students: 0,
    duration: "1 Month (20 Working Days)",
    lessons: 20,
    instructor: "Engr. Awais",
    instructorImage: "/Trainers/Awais-gis.jpeg",
    category: "Professional",
    level: "Beginner to Advanced",
    objectives: [
      "Understand GIS concepts, coordinate systems, and map projections",
      "Create and edit Shapefiles (Point, Line, Polygon) and Geodatabases",
      "Perform digitization, attribute management, and spatial analysis (Buffer, Overlay)",
      "Work with DEMs for surface analysis (Slope, Aspect, Hillshade) and hydrology",
      "Integrate CAD and Drone data, and produce professional map layouts"
    ],
    requirements: [
      "Basic computer literacy",
      "Laptop/PC for practice",
      "ArcMap (ArcGIS Desktop) software installed"
    ],
    curriculum: [
      {
        module: "Day 1 – Introduction & Coordinate Systems",
        topics: [
          "Understand what GIS is and its professional applications",
          "Learn about coordinate systems and map projections",
          "Overview of Gulf and international mapping standards",
          "Hands-on: Open ArcMap project",
          "Assign the correct coordinate system to a project",
          "Verify projection and spatial reference accuracy"
        ]
      },
      {
        module: "Day 2 – Creating Shapefiles",
        topics: [
          "Learn types of shapefiles: Point, Line, Polygon",
          "Understand when and why to use each type in projects",
          "Hands-on: Create a point shapefile with attributes",
          "Hands-on: Create a line shapefile with attributes",
          "Hands-on: Create a polygon shapefile with attributes",
          "Save all shapefiles in organized project folders"
        ]
      },
      {
        module: "Day 3 – Geodatabase & Raster Basics",
        topics: [
          "Understand File Geodatabase and feature classes",
          "Learn about raster formats: GeoTIFF, ECW",
          "Hands-on: Create a new File Geodatabase",
          "Add feature classes to the geodatabase",
          "Load GeoTIFF and ECW raster datasets into ArcMap"
        ]
      },
      {
        module: "Day 4 – Digitization & Geometry Editing",
        topics: [
          "Learn digitization of points, lines, and polygons",
          "Use reshape, cut polygons, add/delete vertices tools",
          "Apply basic symbology to features",
          "Hands-on: Digitize sample features",
          "Edit geometries and correct errors",
          "Apply symbols to represent features clearly"
        ]
      },
      {
        module: "Day 5 – Labeling & Map Display",
        topics: [
          "Learn professional labeling for points, lines, polygons",
          "Adjust fonts, placement, visibility, and label properties",
          "Hands-on: Apply labels to digitized features",
          "Adjust map display settings for clarity and presentation"
        ]
      },
      {
        module: "Day 6 – Attribute Tables & Centroid Generation",
        topics: [
          "Manage attribute tables: add/delete fields, edit records",
          "Calculate feature geometry",
          "Generate centroids from polygons",
          "Hands-on: Practice on sample datasets"
        ]
      },
      {
        module: "Day 7 – Spatial Analysis Tools",
        topics: [
          "Learn buffering: create zones around features",
          "Learn overlay: intersect and union layers",
          "Use merge and dissolve for polygons",
          "Hands-on: Apply buffer, overlay, merge, and dissolve on sample data"
        ]
      },
      {
        module: "Day 8 – DEM & Surface Analysis",
        topics: [
          "Understand Digital Elevation Models (DEM) and applications",
          "Extract elevation for points, lines, polygons",
          "Generate contour maps from DEM",
          "Hands-on: Load DEM and perform extraction"
        ]
      },
      {
        module: "Day 9 – Terrain Analysis",
        topics: [
          "Learn to create slope maps",
          "Learn to generate aspect maps",
          "Create hillshade layers for visualization",
          "Hands-on: Analyze terrain using slope, aspect, and hillshade"
        ]
      },
      {
        module: "Day 10 – Data Conversion & Data Frames",
        topics: [
          "Convert KML to Shapefile and Shapefile to KML",
          "Import Excel points (Lat/Long) into GIS",
          "Organize layers in data frames",
          "Hands-on: Convert sample data, import Excel points, organize layers"
        ]
      },
      {
        module: "Day 11 – Map Layout & Cartography Basics",
        topics: [
          "Learn map layout elements: legend, north arrow, scale bar, title",
          "Apply professional cartographic design principles",
          "Hands-on: Design complete map layout"
        ]
      },
      {
        module: "Day 12 – CAD Data Integration",
        topics: [
          "Understand the importance of CAD data in GIS",
          "Import CAD files into ArcMap",
          "Convert CAD layers to GIS feature classes",
          "Verify attribute accuracy",
          "Hands-on: Process sample CAD files"
        ]
      },
      {
        module: "Day 13 – Drone Data Integration",
        topics: [
          "Introduction to orthomosaics, DSM, DTM",
          "Check projection and coordinate system of drone data",
          "Visualize surfaces from drone imagery",
          "Hands-on: Load drone data and explore surfaces in ArcMap"
        ]
      },
      {
        module: "Day 14 – Map Exporting & Presentation",
        topics: [
          "Learn export formats: JPG, PNG, PDF",
          "Understand DPI, resolution, and scale for print and digital",
          "Hands-on: Export sample maps at proper resolution"
        ]
      },
      {
        module: "Day 15 – Review & Practical Assessment",
        topics: [
          "Full review: Digitization, DEM, CAD & Drone Integration",
          "Conduct mini practical assessment to evaluate skills",
          "Instructor provides guidance and corrections"
        ]
      },
      {
        module: "Day 16 – LULC Data Acquisition",
        topics: [
          "Understand Land Use/Land Cover (LULC) concepts",
          "Identify free LULC data sources",
          "Hands-on: Download and import LULC datasets"
        ]
      },
      {
        module: "Day 17 – LULC Classification & Mapping",
        topics: [
          "Classify land use types: urban, vegetation, water, etc.",
          "Calculate area statistics for each class",
          "Hands-on: Prepare LULC maps with accurate calculations"
        ]
      },
      {
        module: "Day 18 – Hydrological Analysis",
        topics: [
          "Preprocess DEM for hydrological studies",
          "Generate flow direction and flow accumulation",
          "Create streams and watershed delineations",
          "Hands-on: Complete hydrological analysis in ArcMap"
        ]
      },
      {
        module: "Day 19 – Final Project Development",
        topics: [
          "Select a study area for the project",
          "Integrate LULC, DEM, hydrology, CAD, and drone data",
          "Apply professional symbology, labeling, and layout",
          "Hands-on: Prepare a final map presentation"
        ]
      },
      {
        module: "Day 20 – Final Project Presentation",
        topics: [
          "Present the final GIS project",
          "Receive instructor feedback",
          "Skill evaluation for professional competency"
        ]
      }
    ]
  },
];

