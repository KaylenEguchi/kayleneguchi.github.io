// Add an entry and its images to dist to include a new project.
// Images are [filename, alt text, optional caption]. Set sample to false when replacing concept images.
const projects=[
 {id:"fan", title:"8051 Fan Controller", category:"Engineering", type:"Microcontrollers", sample:false,
 images:[["photos/8051-fan-controller.webp","8051 fan controller with a breadboard, three seven-segment displays, a DIP switch and a cooling fan"]],
 intro:"A fan speed controller using an 8051 microcontroller, a PWM signal and a three-digit, seven-segment display.",
 notes:[["Controlling the fan","I varied the duty cycle of a square wave to change the fan’s speed. I tested the output with slow changes so I could see how the fan responded."],["Driving the display","The three digits share seven segment lines. The controller selects one digit at a time and cycles through them fast enough that all three appear lit. I started with one display to check the wiring before adding the others."]],
 specs:{"Platform":"8051","Language":"C","Control":"PWM","Display":"3 multiplexed digits"}},
 {id:"hydraulic-jack", title:"Hydraulic Car Jack", category:"Engineering", type:"Machine design", sample:false,
 images:[
  ["photos/jack/assembly.jpeg","Our team’s assembled hydraulic floor jack in SolidWorks"],
  ["photos/jack/exploded.jpeg","Exploded view of the chassis, lifting arm and hydraulic cylinder"],
  ["photos/jack/sketches.png","My dimensioned sketches: the socket cutout with a close-up, the socket hole and slot, the socket profile and bend radii, and a bolt with a domed head","Clockwise from top left: the socket cutout with an enlarged view, the hole and slot, the bolt with its domed head and six-notch end view, and the socket profile with bend radii."],
  ["photos/jack/retainer.jpeg","The team’s redesigned pivot support, circled in red", "We added the circled retainer to spread the load around the main pivot, where the first simulation showed high stress."]
 ],
 intro:"Our five-person team designed a hydraulic floor jack for a 3,000 lbf load. We used SolidWorks to see where the frame would bend and how to reinforce it.",
 notes:[["My contribution","I drew the dimensioned sketches for the handle socket, which transfers torque from the handle to the jack’s release mechanism. I also modelled parts of the assembly, calculated the required hydraulic cylinder size and ran finite element analyses."],["What changed","Our first simulation showed the chassis walls bending and stress concentrating around the main pivot. We added flanges along the walls and a retainer around the pivot. The revised model showed less bending and a more even stress distribution."]],
 specs:{"Course":"MSE 320","Term":"Fall 2025","Software":"SolidWorks","Design load":"3,000 lbf"}},
 {id:"robot", title:"Raspberry Pi Mobile Robot", category:"Engineering", type:"Robotics", sample:false,
 images:[["photos/raspberry-pi-robot.webp","Raspberry Pi robot with a raised gripper on a green line between two printed animal faces"]],
 intro:"Our team built a Raspberry Pi robot that followed a marked path and used a three-joint arm to pick up and move objects.",
 notes:[["My role","I helped assemble the robot, test its functions and troubleshoot problems during trial runs."],["Navigation and recognition","The robot used line tracking to follow the route, LiDAR to measure distance and a machine learning model to recognize faces. The team’s Python software controlled the motors through the Raspberry Pi’s GPIO pins."]],
 specs:{"Course":"MSE 112","Term":"Spring 2025","Platform":"Raspberry Pi","My role":"Assembly, testing and troubleshooting"}},
 {id:"hydro", title:"Run-of-River Hydroelectric System", category:"Engineering", type:"Fluid mechanics", sample:false,
 images:[
  ["photos/hydro-pid.svg","Piping and instrumentation diagram showing parallel branches for two Francis turbines","The valves direct water to the smaller turbine at low flows or the larger turbine at high flows."],
  ["photos/hydro-output.svg","Modelled monthly electrical output under normal and drought conditions","In August, projected output fell from 100 kW under normal conditions to about 50 kW in the drought scenario."]
 ],
 intro:"Our team designed a run-of-river system to reduce diesel use at a remote facility with a constant 100 kW demand. The challenge was choosing turbines that could use the spring runoff and still generate power in winter.",
 notes:[["My contribution","I did most of the initial design calculations, which a teammate later refined. I compared piping and valve options based on head loss, pressure ratings and cost, and prepared the piping and instrumentation diagram (P&ID) and bill of materials."],["Why two turbines?","I made the case to my team for placing two Francis turbines in parallel. The smaller turbine could run at winter flows but topped out near 50 kW. The larger one could meet the full demand in spring but needed more water to operate. Our team chose the parallel layout so we could switch turbines as flows changed."],["Seasonal output","Under normal conditions, we estimated 100 kW from April through August and about 33 kW in January. Diesel generation would cover the shortfall."]],
 specs:{"Course":"SEE 225","Term":"Spring 2026","Design head":"210 m","Facility demand":"100 kW"}},
 {id:"spine", title:"Adjustable Wheelchair Support", category:"Engineering", type:"Biomechanics", sample:false,
 images:[
  ["photos/wheelchair-support.svg","Side view of the wheelchair with a lumbar cushion that expands forward and a seat cushion that expands upward"],
  ["photos/disc-shortening.webp","Simulated changes in disc shortening at the front and rear during alternating loading, relative to upright sitting", "The solid lines show the alternating cycle. When one region compresses more than it does during upright sitting, the other compresses less."]
 ],
 intro:"Our goal was to make adjustable wheelchair seating more affordable and easier to use for people who have trouble shifting their weight on their own. We wanted to help them stay comfortable during long periods of sitting.",
 notes:[["Adjustable support","We explored using a small air pump to adjust cushions on the seat and behind the lower back. Inflating either cushion would let the user make small changes to their sitting position."],["Design trade-offs","A single cushion was simpler to build and maintain. Multiple cushions gave users more control over where they needed support, but added parts and cost."],["Simulation results","In our MATLAB model, two cushions reduced compressive stress in the more heavily loaded region of the spinal disc by 14.3%. We would need to build and test a prototype to assess comfort, ease of use and actual cost."]],
 specs:{"Course":"MSE 420","Software":"MATLAB","Model":"Standard linear solid"}},
];
const builds = [
  {id:"qubeley-damned", title:"MG Qubeley Damned", images:[
    ["photos/qubeley-damned.webp","Qubeley Damned with white shoulder armour spread wide and an open hand"]
  ]},
  {id:"sword-impulse", title:"MG Sword Impulse", images:[
    ["photos/sword-impulse-front.webp","Sword Impulse from the front with sword and shield"],
    ["photos/sword-impulse-back.webp","Rear view of the red Sword Silhouette pack"],
    ["photos/sword-impulse-side.webp","Sword Impulse reaching over its shoulder for a sword"]
  ]},
  {id:"barbatos-lupus", title:"MG Barbatos Lupus", images:[
    ["photos/barbatos-lupus-front.webp","Barbatos Lupus showing weathering along the edges of the white armour"],
    ["photos/barbatos-lupus-back.webp","Rear view of the exposed frame and red pistons behind the knees"]
  ]},
  {id:"astray-red-frame", title:"MG Astray Red Frame", images:[
    ["photos/astray-red-frame-detail.webp","Close-up of the Astray Red Frame helmet, shoulder markings and sword hilt"],
    ["photos/astray-red-frame-draw.webp","Astray Red Frame in a wide stance drawing a sword"],
    ["photos/astray-red-frame-standing.webp","Standing pose with both swords sheathed"]
  ]}
];
projects.push(...builds.map(build=>({...build,category:'Model Kit Builds',type:build.images.length===1?'1 photo':build.images.length+' photos'})));

projects.push({id:"midi", title:"STM32 MIDI Platform", category:"Engineering", type:"Embedded systems", sample:false,
 images:[["photos/midi-pinout.svg","STM32 pin assignments for the SD card, LCD, audio channels and skip button","Detail from our KiCad schematic, in progress."]],
 intro:"A four-channel MIDI project built around an STM32 microcontroller. My part in the project was helping with the PCB layout in KiCad and analyzing the circuit.",
 notes:[["Circuit analysis","I worked from a teammate’s circuit design, tracing the connections between components to understand how each part fit into the board."],["PCB layout","Working on the layout in KiCad gave me a way to connect the schematic to the physical board, from component positions to the paths between pins."]],
 specs:{"Platform":"STM32","Channels":"4","Tools":"KiCad","My role":"Circuit analysis and PCB assistance"}});
