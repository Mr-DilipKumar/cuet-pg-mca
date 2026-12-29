const SYLLABUS = [
  {
    "id": "math",
    "title": "Mathematics",
    "caption": "High-scoring foundational discipline covering 10+2 & Bachelor Level Mathematics",
    "badge": "Shared foundations",
    "chapters": [
      {
        "title": "Set Theory & Counting Principles",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Concept of Sets (Definition, Types & Representation)",
          "Union, Intersection, Difference & Symmetric Difference",
          "Cardinality of Sets & Venn Diagrams",
          "Elementary Counting Principles",
          "Permutations and Combinations (P&C)"
        ]
      },
      {
        "title": "Algebra",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Fundamental Operations in Algebra",
          "Expansions and Factorization",
          "Simultaneous Linear Equations",
          "Quadratic Equations & Roots Relations",
          "Indices and Logarithms",
          "Progressions: Arithmetic Progression (AP)",
          "Progressions: Geometric Progression (GP)",
          "Progressions: Harmonic Progression (HP)",
          "Determinants and Matrix Properties",
          "Matrices and Matrix Inversion"
        ]
      },
      {
        "title": "Coordinate Geometry",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Rectangular Cartesian Coordinates & Distance Formulae",
          "Section Formula and Collinearity",
          "Equation of a Straight Line & Slope Forms",
          "Intersection of Lines & Distance between Parallel Lines",
          "Pair of Straight Lines",
          "Circle and Standard Equations",
          "Parabola and its Standard Properties",
          "Ellipse and Standard Equations",
          "Hyperbola and Asymptotes"
        ]
      },
      {
        "title": "Calculus",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Limit of Functions & Standard Limit Theorems",
          "Continuous Functions & Discontinuity Types",
          "Differentiation of Functions & Chain Rule",
          "Tangents and Normals to Curves",
          "Maxima and Minima (Simple Real-world Examples)",
          "Indefinite Integration by Substitution",
          "Integration by Parts",
          "Integration by Partial Fractions",
          "Definite Integrals & Properties",
          "Applications of Definite Integrals to Areas"
        ]
      },
      {
        "title": "Probability and Statistics",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Basic Concepts of Probability Theory",
          "Dependent and Independent Events",
          "Conditional Probability & Bayes' Theorem",
          "Frequency Distributions",
          "Measures of Central Tendency: Averages (Mean, Median, Mode)",
          "Measures of Dispersion: Range, Mean Deviation & Standard Deviation",
          "Variance and Properties"
        ]
      }
    ]
  },
  {
    "id": "cs",
    "title": "Computer Science & Information Technology",
    "caption": "Core technical rank-decider for JNU, BHU, DU & Top Central Universities",
    "badge": "Digital logic · OS · DSA",
    "chapters": [
      {
        "title": "Digital Fundamentals & Architecture",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Data Types & Character Representation",
          "Number Systems (Binary, Octal, Decimal, Hexadecimal) & Conversions",
          "Complements (1's & 2's Complement Representation)",
          "Fixed Point & Floating Point Representation",
          "Error Detection Codes (Parity, Hamming Codes, Checksum)",
          "Computer Arithmetic: Addition, Subtraction, Multiplication & Division",
          "Digital Computers & Architecture Basics",
          "Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR)",
          "Boolean Algebra & Logic Simplification",
          "Map Simplifications (Karnaugh Maps / K-Maps)",
          "Combinational Circuits (Half/Full Adders, Subtractors)",
          "Decoders, Encoders, Multiplexers (MUX) & De-multiplexers",
          "Sequential Circuits & Flip-Flops (SR, JK, D, T)",
          "Integrated Circuits (IC Types & Logic Families)",
          "Registers and Shift Registers",
          "Counters (Synchronous & Asynchronous)",
          "Memory Unit (RAM, ROM, Cache Memory Hierarchy)"
        ]
      },
      {
        "title": "Operating Systems",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Main Functions and Architecture of Operating Systems",
          "Processes & Process States",
          "Threads and Multithreading Concepts",
          "Interprocess Communication (IPC)",
          "Concurrency and Critical Section Problem",
          "Process Synchronization (Mutexes, Semaphores)",
          "CPU Scheduling Algorithms (FCFS, SJF, Round Robin, Priority)",
          "I/O Scheduling and Disk Management",
          "Resource Scheduling & Deadlock Concepts",
          "Deadlock Conditions, Prevention and Avoidance",
          "Banker's Algorithm for Deadlock Handling",
          "Memory Management: Contiguous, Paging & Segmentation",
          "Virtual Memory & Page Replacement Algorithms (FIFO, LRU, Optimal)",
          "File Systems & Directory Structures",
          "I/O Systems and Device Drivers",
          "Case Studies: DOS, UNIX & Windows OS Architectures"
        ]
      },
      {
        "title": "Data Structures & Algorithms",
        "shared": false,
        "badge": "CUET-PG focus (Super Rank Booster)",
        "topics": [
          "Arrays and their Multi-dimensional Applications",
          "Sparse Matrix Representation",
          "Stacks and Applications (Infix, Postfix, Prefix)",
          "Queues, Circular Queues & Deque",
          "Priority Queues & Heap Concepts",
          "Linked Lists (Singly, Doubly, Circular Linked Lists)",
          "Functions, Recursion and Stack Frames",
          "Parameter Passing (Call by Value vs Call by Reference)",
          "Trees and Forest Definitions",
          "Binary Trees & Tree Traversals (Inorder, Preorder, Postorder)",
          "Threaded Binary Tree",
          "Binary Search Tree (BST) Operations & Searching",
          "AVL Tree (Balance Factor & Single/Double Tree Rotations)",
          "B Tree, B+ Tree and B* Tree Operations",
          "Data Structure for Sets (Disjoint Set Union)",
          "Graphs & Representation (Adjacency Matrix, Adjacency List)",
          "Graph Traversal: Breadth-First Search (BFS) & Depth-First Search (DFS)",
          "Searching Algorithms: Linear Search and Binary Search",
          "Sorting Algorithms: Bubble, Selection, Insertion, Quick, Merge & Heap Sort",
          "Hashing Techniques, Hash Functions & Collision Resolution"
        ]
      }
    ]
  },
  {
    "id": "reasoning",
    "title": "Reasoning, Aptitude & Science",
    "caption": "Analytical logic, quantitative pattern recognition, spatial reasoning & science aptitude",
    "badge": "Shared foundations",
    "chapters": [
      {
        "title": "Pattern Recognition & Numerical Logic",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Completion of Numerical Series based on Pattern/Logic",
          "Fill in the Blanks of the Series (Numerical & Alphabetical)",
          "Selection of Related Letters / Words / Numbers / Figures (Analogies)",
          "Finding Patterns and Mathematical Trends",
          "Creative Thinking & Quantitative Problem Solving"
        ]
      },
      {
        "title": "Classification & Non-Verbal Logic",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Identification of Odd Thing / Item Out from a Group (Odd One Out)",
          "Geometrical Designs & Shape Identification",
          "Assessment of Figures & Diagrams (Spatial & Visual Reasoning)",
          "Unfamiliar Relationships and Analytical Decoding"
        ]
      },
      {
        "title": "Deductive Logic & Syllogisms",
        "shared": true,
        "badge": "Shared foundations",
        "topics": [
          "Syllogisms (Logic-based Statements & Conclusions)",
          "Identification of Logic & Selection of Correct Answers based on Logic",
          "Verbal Reasoning & Critical Decision Making"
        ]
      }
    ]
  }
];
