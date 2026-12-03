window.PROJECTS_DATA = [
  {
    id: 'el-mostawsaf',
    name: 'El-Mostawsaf Smart Hospital Ecosystem',
    repo: 'El-Mostawsaf',
    category: 'software',
    categoryLabel: 'Flagship · Full-Stack & IoT',
    badge: 'Grade A+ · Team Leader',
    image: 'assets/img/elmostawsaf-arch.png',
    summary: 'End-to-end AI-powered smart hospital ecosystem connecting a Flutter patient mobile app, doctor/admin web portals, a Node.js + PostgreSQL RLS backend, FastAPI AI/data microservice, and an ESP32 BLE wearable medical band.',
    highlights: [
      'Built cloud EMR, lab/radiology upload, AI triage chatbot, Agora video teleconsultation, and SOS dispatch.',
      'Implemented PostgreSQL Row-Level Security (RLS), JWT auth, and AES-256-CBC field-level encryption.',
      'Engineered ESP32 BLE wearable firmware (MAX30105, MAX30205, MPU6050) with offline packet caching.'
    ],
    tags: ['Flutter', 'Node.js', 'PostgreSQL RLS', 'FastAPI', 'ESP32 BLE', 'Agora RTC'],
    url: 'https://github.com/Mo-3mad/El-Mostawsaf'
  },
  {
    id: 'smart-campus',
    name: 'Smart Campus Navigation & Event Hub',
    repo: 'smart-campus',
    category: 'software',
    categoryLabel: 'Mobile & Cloud',
    badge: 'Flutter · Firebase',
    image: 'assets/img/smart-campus-map.png',
    summary: 'Cross-platform Flutter campus companion featuring corridor-constrained A* routing across interactive multi-floor vector building/room maps, Cloud Firestore event management, and bilingual Arabic/English support.',
    highlights: [
      'Interactive FlutterMap vector canvas rendering JSON building & room polygons with floor switching (0–8) and A* pathfinding.',
      'Role-aware event discovery and admin management screens backed by Cloud Firestore, FCM push alerts & Firebase Storage.',
      'Includes Firebase Auth + Google Sign-In, App Check, encrypted session storage, and Neo Campus dark/light UI themes.'
    ],
    tags: ['Flutter', 'Dart', 'Corridor A*', 'Cloud Firestore', 'Firebase Auth'],
    url: 'https://github.com/Mo-3mad/smart-campus'
  },
  {
    id: 'optimized-flight-trip',
    name: 'Optimized Flight Trip',
    repo: 'Optimized-Flight-Trip',
    category: 'ai',
    categoryLabel: 'AI & Search Algorithms',
    badge: 'Python · Streamlit',
    image: 'assets/img/covers/optimized-flight-trip.svg',
    summary: 'Flight route optimization engine comparing 7 search algorithms (BFS, DFS, DLS, IDS, UCS, Greedy Best-First, and A*) across a real global airport graph dataset with an interactive Streamlit & Plotly interface.',
    highlights: [
      'Models global airports and haversine/distance heuristics as an undirected weighted graph problem.',
      'Visualizes optimal multi-leg flight paths on interactive world maps and compares execution runtimes.',
      'Includes Streamlit web UI, Jupyter notebook evaluation, and live demo video.'
    ],
    tags: ['Python', 'Streamlit', 'Plotly', 'A* / UCS / BFS', 'Pandas'],
    url: 'https://github.com/Mo-3mad/Optimized-Flight-Trip'
  },
  {
    id: 'customer-service-expert-system',
    name: 'Customer Service Expert System',
    repo: 'Customer-Service-Expert-System',
    category: 'ai',
    categoryLabel: 'AI & Logic Programming',
    badge: 'Prolog',
    image: 'assets/img/covers/customer-service-expert-system.svg',
    summary: 'Rule-based Prolog expert system designed to classify customer support inquiries (account management, transactions, technical troubleshooting) and guide interactive issue resolution.',
    highlights: [
      'Structured facts and inference rules for multi-category digital finance customer support.',
      'Interactive menu-driven CLI workflow handling fallbacks and escalation paths.',
      'Includes predicate architecture diagrams and full demo walkthrough.'
    ],
    tags: ['Prolog', 'Expert Systems', 'Rule-Based AI', 'Knowledge Base'],
    url: 'https://github.com/Mo-3mad/Customer-Service-Expert-System'
  },
  {
    id: 'smart-home-8051-lcd-keypad',
    name: 'Smart Home 8051 (I2C LCD & Keypad)',
    repo: 'Smart-Home-8051-LCD-Keypad',
    category: 'embedded',
    categoryLabel: 'Embedded Systems',
    badge: 'AT89S52 · Keil C',
    image: 'assets/img/covers/smart-home-8051-lcd-keypad.svg',
    summary: 'AT89S52 (8051) embedded smart home automation system supporting local 4x4 matrix keypad control, I2C 16x2 LCD status display, UART Bluetooth/serial commands, and 4-channel relay actuation.',
    highlights: [
      'Bit-banged I2C driver for PCF8574 LCD display and debounced 4x4 keypad scanner.',
      'Interrupt-driven UART serial receiver (9600 baud) for wireless/Bluetooth control of fan, lighting, LEDs, and buzzer.',
      'Tested in Proteus simulation and built on real breadboard hardware.'
    ],
    tags: ['8051 / AT89S52', 'Embedded C', 'I2C LCD', 'UART', 'Proteus', 'Keil uVision'],
    url: 'https://github.com/Mo-3mad/Smart-Home-8051-LCD-Keypad'
  },
  {
    id: 'smart-home-8051-serial',
    name: 'Smart Home 8051 (Serial C & Assembly)',
    repo: 'Smart-Home-8051-Serial-C-ASM',
    category: 'embedded',
    categoryLabel: 'Embedded & Assembly',
    badge: '8051 C + ASM',
    image: 'assets/img/covers/smart-home-8051-serial.svg',
    summary: 'Dual implementation of an 8051 serial smart home controller written in both Embedded C and native 8051 Assembly using Timer0 and UART serial interrupts.',
    highlights: [
      '8051 Assembly (ASS.txt) configuring Timer1 Mode 2 baud generator (9600 baud) and Timer0/Serial ISRs.',
      'Equivalent Embedded C implementation (main.c) with active-low relay control.',
      'Verified with Proteus schematic simulation and EdSim51DI register/UART traces.'
    ],
    tags: ['8051 Assembly', 'Embedded C', 'UART ISR', 'Timer0/1', 'Proteus'],
    url: 'https://github.com/Mo-3mad/Smart-Home-8051-Serial-C-ASM'
  },
  {
    id: 'control-flow-syntax-analyzer',
    name: 'Control Flow Syntax Analyzer & AST',
    repo: 'Control-Flow-Syntax-Analyzer',
    category: 'software',
    categoryLabel: 'Compilers',
    badge: 'Java · ANTLR4',
    image: 'assets/img/covers/control-flow-syntax-analyzer.svg',
    summary: 'Compiler front-end parser and semantic AST visualizer built with ANTLR4 and Java supporting if/if-else conditionals, for loops, operator precedence, and custom syntax error pointers.',
    highlights: [
      'Custom ANTLR4 context-free grammar (Test.g4) with labeled alternatives for AST construction.',
      'Generates both graphical Swing parse tree visualization and semantic AST output (ASTVisitor.java).',
      'Custom MyErrorListener pinpointing syntax errors.'
    ],
    tags: ['Java', 'ANTLR4', 'Compilers', 'AST', 'Swing'],
    url: 'https://github.com/Mo-3mad/Control-Flow-Syntax-Analyzer'
  },
  {
    id: 'cpu-scheduling-algorithms',
    name: 'CPU Scheduling Algorithms Suite',
    repo: 'CPU-Scheduling-Algorithms',
    category: 'software',
    categoryLabel: 'Operating Systems',
    badge: 'C · 8 Algorithms',
    image: 'assets/img/covers/cpu-scheduling-algorithms.svg',
    summary: 'Complete C implementations of 8 core OS CPU scheduling policies comparing turnaround, waiting, and response behavior across preemptive and non-preemptive workloads.',
    highlights: [
      'Includes FCFS, SJF, SRTF, Round Robin, Priority (Non-Preemptive), Priority (RR), Multilevel Queue, and Multilevel Feedback Queue.',
      'Modular Code::Blocks projects with clean C source files for each scheduler.'
    ],
    tags: ['C', 'Operating Systems', 'CPU Scheduling', 'Algorithms'],
    url: 'https://github.com/Mo-3mad/CPU-Scheduling-Algorithms'
  },
  {
    id: 'smart-image-enhancement',
    name: 'Smart Image Enhancement System',
    repo: 'Smart-Image-Enhancement-System',
    category: 'ai',
    categoryLabel: 'Computer Vision & DIP',
    badge: 'Python · Tkinter',
    image: 'assets/img/covers/smart-image-enhancement.svg',
    summary: 'Interactive desktop image processing suite in Python & Tkinter implementing spatial/frequency enhancement filters, histogram operations, thresholding, and noise reduction.',
    highlights: [
      'Real-time GUI controls for contrast stretching, log/power-law transforms, smoothing, and sharpening.',
      'Built in Python with OpenCV/NumPy/Pillow inside a documented Jupyter Notebook.'
    ],
    tags: ['Python', 'Image Processing', 'OpenCV', 'Tkinter', 'NumPy'],
    url: 'https://github.com/Mo-3mad/Smart-Image-Enhancement-System'
  },
  {
    id: 'random-variables-analysis',
    name: 'Random Variables Statistical Analysis',
    repo: 'Random-Variables-Statistical-Analysis',
    category: 'ai',
    categoryLabel: 'Data & Probability',
    badge: 'Python · SciPy',
    image: 'assets/img/covers/random-variables-analysis.svg',
    summary: 'Statistical modeling and visualization of discrete (Bernoulli, Binomial, Geometric, Uniform, Poisson) and continuous (Uniform, Exponential, Gaussian) random variables applied to real-world datasets.',
    highlights: [
      'Computes and plots PMFs, PDFs, CDFs, expectation, and variance using SciPy & Matplotlib.',
      'Includes real-world analyses for student grade distributions, earthquake intervals, and AFCON goal Poisson modeling.'
    ],
    tags: ['Python', 'SciPy', 'NumPy', 'Matplotlib', 'Statistics'],
    url: 'https://github.com/Mo-3mad/Random-Variables-Statistical-Analysis'
  },
  {
    id: 'lm386-audio-amplifier',
    name: 'LM386 Audio Amplifier PCB',
    repo: 'LM386-Audio-Amplifier-PCB',
    category: 'embedded',
    categoryLabel: 'Analog & PCB Design',
    badge: 'Proteus PCB',
    image: 'assets/img/covers/lm386-audio-amplifier.svg',
    summary: 'Low-voltage LM386 audio power amplifier designed, simulated with WAV audio signals, routed as a single-layer PCB in Proteus, and fabricated on copper-clad board.',
    highlights: [
      'Complete Proteus schematic simulation (System/) with audio test signals and gain/decoupling network.',
      'Clean DRC/CRC-verified single-layer copper PCB layout (PCB.pdf) ready for etching.'
    ],
    tags: ['Proteus', 'PCB Layout', 'LM386', 'Analog Electronics'],
    url: 'https://github.com/Mo-3mad/LM386-Audio-Amplifier-PCB'
  },
  {
    id: 'bluetooth-car',
    name: 'ESP32 Bluetooth RC Car',
    repo: 'Bluetooth-Car',
    category: 'embedded',
    categoryLabel: 'Embedded & Robotics',
    badge: 'ESP32 · Bluetooth',
    image: 'assets/img/covers/bluetooth-car.svg',
    summary: 'ESP32 wireless RC car firmware utilizing BluetoothSerial classic Bluetooth SPP and an L298N dual H-bridge motor driver with PWM speed control.',
    highlights: [
      'Supports directional drive commands (F, B, L, R, S) and 11 PWM speed steps (0–9, q).',
      'Uses ESP32 LEDC hardware PWM channels for smooth motor speed modulation.'
    ],
    tags: ['ESP32', 'BluetoothSerial', 'Arduino C++', 'L298N', 'PWM'],
    url: 'https://github.com/Mo-3mad/Bluetooth-Car'
  },
  {
    id: 'dc-power-supply-pcb',
    name: 'DC Power Supply PCB',
    repo: 'DC-Power-Supply-PCB',
    category: 'embedded',
    categoryLabel: 'Power Electronics & PCB',
    badge: 'Proteus PCB',
    image: 'assets/img/covers/dc-power-supply-pcb.svg',
    summary: 'Regulated DC power supply schematic, autorouted PCB layout, and exportable copper trace artwork (Board.pdf) built in Proteus.',
    highlights: [
      'Includes schematic/PCB project files (New Project.pdsprj), routing backups, and printable etching mask (Board.pdf).'
    ],
    tags: ['Proteus', 'PCB Design', 'Power Electronics'],
    url: 'https://github.com/Mo-3mad/DC-Power-Supply-PCB'
  },
  {
    id: 'metal-detector-circuit',
    name: 'Metal Detector Circuit & PCB',
    repo: 'Metal-Detector-Circuit',
    category: 'embedded',
    categoryLabel: 'Analog & PCB Design',
    badge: 'Proteus PCB',
    image: 'assets/img/covers/metal-detector-circuit.svg',
    summary: 'Inductive metal detector circuit schematic and multi-panel printable PCB artwork designed in Proteus.',
    highlights: [
      'Includes Proteus circuit & PCB project (metal detector.pdsprj) and multi-copy transfer layout (metal detector.pdf).'
    ],
    tags: ['Proteus', 'PCB Layout', 'Analog Sensors'],
    url: 'https://github.com/Mo-3mad/Metal-Detector-Circuit'
  },
  {
    id: '4-bit-shift-register',
    name: '4-Bit Shift Register (Logisim)',
    repo: '4-Bit-Shift-Register-Logisim',
    category: 'embedded',
    categoryLabel: 'Digital Logic',
    badge: 'Logisim',
    image: 'assets/img/covers/4-bit-shift-register.svg',
    summary: '4-bit sequential shift register with parallel load implemented in Logisim using four clocked D flip-flops and 2:1 multiplexers.',
    highlights: [
      'Supports synchronized serial shifting and parallel loading controlled via a shared mode select line.'
    ],
    tags: ['Digital Logic', 'Logisim', 'Flip-Flops', 'Multiplexers'],
    url: 'https://github.com/Mo-3mad/4-Bit-Shift-Register-Logisim'
  },
  {
    id: 'binary-search-mips',
    name: 'Binary Search in MIPS Assembly',
    repo: 'Binary-Search-MIPS',
    category: 'software',
    categoryLabel: 'Computer Architecture',
    badge: 'MIPS · MARS',
    image: 'assets/img/covers/binary-search-mips.svg',
    summary: 'MIPS Assembly implementation of iterative binary search for the MARS simulator with register-preserving stack frames and syscall I/O.',
    highlights: [
      'Cleanly saves/restores $ra, $a0–$a3, $s0–$s1 across $sp stack frames.',
      'Handles found index output and not-found edge cases via MARS syscalls.'
    ],
    tags: ['MIPS Assembly', 'MARS', 'Algorithms', 'Computer Organization'],
    url: 'https://github.com/Mo-3mad/Binary-Search-MIPS'
  },
  {
    id: 'mips-assembly-programs',
    name: 'MIPS Assembly Programs Collection',
    repo: 'MIPS-Assembly-Programs',
    category: 'software',
    categoryLabel: 'Computer Architecture',
    badge: 'MIPS · MARS',
    image: 'assets/img/covers/mips-assembly-programs.svg',
    summary: 'Four low-level MIPS Assembly programs covering floating-point arithmetic, iterative/subroutine math, array sorting, and stack-safe string copying.',
    highlights: [
      'Fahrenheit-to-Celsius converter using IEEE-754 double-precision coprocessor 1 (ldc1, add.d, mul.d, div.d).',
      'Factorial calculator, array sorting, and byte-level strcpy subroutine (lbu/sb).'
    ],
    tags: ['MIPS Assembly', 'FPU', 'MARS Simulator', 'Low-Level Programming'],
    url: 'https://github.com/Mo-3mad/MIPS-Assembly-Programs'
  }
];
