'use strict';
// Indexed by the same syllabus IDs as CUET_NOTES. Each question is original.
const CS_NOTES = {
  42: {
    sections: [
      ["Separate the bits from their meaning","A byte containing 01000001 represents unsigned 65, the ASCII letter A, or one component of a larger object. The processor follows the operation and the program’s interpretation. The signedness and width matter when comparing numbers, while the character encoding matters when decoding text."],
      ["Count bytes before converting units","ASCII assigns codes 0–127. In UTF-8 these take one byte each. Most Devanagari code points take three bytes each. A displayed character can comprise multiple code points, such as a letter plus a vowel sign. For storage calculations, count the specified encoding units. Use 1024 bytes per KiB and 1000 per kB."]
    ],
    problem: "A file stores 800 ASCII letters, 100 occurrences of the single code point क and 50 occurrences of the single code point 😀. How large is its UTF-8 payload?",
    steps: [
      "Each ASCII letter needs one byte, so the first group occupies 800 bytes.",
      "क uses three bytes in UTF-8 and 😀 uses four. Their groups contribute 300 and 200 bytes.",
      "Add the groups to get 1300 bytes or 10,400 bits. No header, separator or terminator was specified."
    ],
    quiz: {"prompt":"A fixed-width code must distinguish 256 symbols and one extra end marker. How many bits are required?","choices":["8","9","16"],"correct":1,"why":"Eight bits cover exactly 256 patterns. Reserving one more pattern means the width must increase to nine."}
  },
  43: {
    sections: [
      ["Convert in either direction","For a whole number, repeated division by the target base produces remainders from least to most significant. Read them upward. For a fractional part, multiply repeatedly by the base and record each integer part in the order obtained. Continue with the fractional remainder alone."],
      ["Check whether a fraction terminates","In lowest terms, the denominator must divide a power of the base for a finite expansion. Binary fractions therefore terminate exactly when that denominator is a power of two. For an unknown base, expand each position into a power of the base and reject roots that are too small for any digit."]
    ],
    problem: "Convert decimal 26.625 to binary, then to octal.",
    steps: [
      "Divide 26 by 2 repeatedly. The remainders in generation order are 0, 1, 0, 1, 1. Reversing gives 11010.",
      "Multiply 0.625 by 2 to get 1.25. The next products from the remainders are 0.5 and 1.0. The fractional bits are 101.",
      "Group as 011 010 . 101. The octal digits are 3, 2 and 5, giving $(32.5)_8$. Check with $3(8)+2+5/8$."
    ],
    quiz: {"prompt":"If $(132)_b$ equals 42 in decimal, what is the base?","choices":["4","5","6"],"correct":1,"why":"Solve $b^2+3b+2=42$. The roots are 5 and −8. Only 5 is a valid positive base containing digit 3."}
  },
  44: {
    sections: [
      ["Compare the three signed encodings","In sign-magnitude the leading bit gives the sign and the remaining bits store the magnitude. In one’s complement, negative values invert the positive representation. In two’s complement, a negative bit pattern with unsigned value $U$ has signed value $U-2^n$. A leading one therefore has different meanings in the three schemes."],
      ["Extend and negate safely","To widen a two’s complement word, copy the sign bit into every new high position. To widen an unsigned word, insert zeros. Negation by inversion and addition is a fixed-width operation. The most negative signed value has no positive partner at the same width."]
    ],
    problem: "Interpret the six-bit word 101101 using all three signed representations.",
    steps: [
      "In sign-magnitude the leading 1 denotes negative and the magnitude 01101 equals 13. The value is −13.",
      "For one’s complement, invert all bits to 010010. This is 18, so the original value is −18.",
      "The unsigned value is 45. Two’s complement gives $45-64=-19$. Its eight-bit sign extension is 11101101."
    ],
    quiz: {"prompt":"What happens when you negate 10000000 in eight-bit two’s complement?","choices":["It becomes zero","It becomes positive 128","The bits stay the same and signed overflow occurs"],"correct":2,"why":"The mathematical result 128 is outside the signed range. Inverting and adding one returns 10000000."}
  },
  45: {
    sections: [
      ["Place the binary point","For a signed fixed-point number with $f$ fraction bits, first interpret the whole word as a signed integer, then divide by $2^f$. Moving a bit from the integer side to the fractional side halves both the spacing and the approximate maximum magnitude."],
      ["Decode an IEEE 754 word","Separate sign, stored exponent and fraction. A normal binary32 value has 24 significant binary digits because the leading 1 is implicit. Exponent zero denotes signed zero or a subnormal with leading 0 and exponent −126. Exponent 255 denotes infinity for a zero fraction and NaN otherwise. Positive and negative zero compare equal."]
    ],
    problem: "Decode binary32 fields 1, 10000001 and 011 followed by twenty zeros.",
    steps: [
      "The sign bit is 1. The exponent field is 129, so subtract the bias 127 to get 2.",
      "The normal significand is $(1.011)_2=1+1/4+1/8=1.375$. The first fractional bit is zero.",
      "Apply the scale and sign. The result is $-1.375\\times2^2=-5.5$. As a check, $5.5=(101.1)_2$."
    ],
    quiz: {"prompt":"Two adjacent signed fixed-point codes have four fractional bits. What is their spacing away from wraparound?","choices":["1/4","1/16","1/32"],"correct":1,"why":"The least significant bit has weight $2^{-4}=1/16$. The sign bit affects range rather than this spacing."}
  },
  46: {
    sections: [
      ["Build a Hamming code","Number bit positions from 1. Reserve powers of two for check bits and put data in the remaining positions. Check bit 1 covers positions whose binary index ends in 1. Check bit 2 covers indices with the second bit set, and the pattern continues. Set each parity bit to make its own group even when even parity is requested."],
      ["Interpret a syndrome","Write a 1 for every failed check. The weighted sum of failed check positions gives the erroneous position under the single-error assumption. A standard distance-three Hamming code can miscorrect two errors if it always assumes one error. An extra overall parity bit supports single-error correction and double-error detection."]
    ],
    problem: "A seven-bit even-parity Hamming word arrives as 0 1 1 0 1 1 1 in positions 1 through 7. Locate the single error.",
    steps: [
      "Positions 1, 3, 5 and 7 contain three ones. The check of weight 1 fails.",
      "Positions 2, 3, 6 and 7 contain four ones, so weight 2 passes. Positions 4, 5, 6 and 7 contain three ones, so weight 4 fails.",
      "Add the failed weights to get $1+4=5$. Flip position 5 from 1 to 0. The corrected word 0 1 1 0 0 1 1 now passes all three checks."
    ],
    quiz: {"prompt":"What minimum distance guarantees correction of two bit errors?","choices":["3","4","5"],"correct":2,"why":"For correction of $t$ errors the codewords must be at least $2t+1$ apart. Here that distance is 5."}
  },
  47: {
    sections: [
      ["Work at the given width","For addition, compute each sum bit and carry from right to left. For subtraction $A-B$, add $A$ to the two’s complement of $B$. With unsigned subtraction in this form, a final carry indicates no borrow. Check signed overflow separately by comparing signs."],
      ["Multiply and divide by place value","For unsigned multiplication, shift the multiplicand left once per multiplier position and add it only when that multiplier bit is 1. A full product of two $n$-bit words may need $2n$ bits. Long division brings down one bit at a time, subtracts the divisor whenever possible and records the quotient bit."]
    ],
    problem: "Multiply $(1011)_2$ by $(110)_2$ and check the result by division.",
    steps: [
      "The multiplier has ones at positions 1 and 2 counting from zero. Position 0 contributes nothing.",
      "Shift 1011 left once to obtain 010110 and twice to obtain 101100. Their sum is 1000010.",
      "The product is $64+2=66$. Dividing 66 by 6 returns 11 with remainder 0. Storing just four bits would lose the high part."
    ],
    quiz: {"prompt":"An eight-bit unsigned addition gives 11111111 + 00000001. What is stored?","choices":["00000000 with carry 1","10000000 with carry 0","11111111 with carry 1"],"correct":0,"why":"The exact result is 256. Only the low eight zero bits remain. Interpreted as signed operands, −1 and 1 sum to zero without signed overflow."}
  },
  48: {
    sections: [
      ["Follow data through the processor","The address bus identifies a location, the data bus carries the value and control signals specify actions such as read or write. The memory address register (MAR) selects the location. The memory data register (MDR) buffers the value. The instruction register (IR) retains the current instruction during decoding."],
      ["Distinguish instruction and operand fetch","The processor first obtains the instruction using the program counter. Decoding determines the operation and addressing mode. Immediate addressing embeds a value. Direct addressing supplies a memory address. Memory-indirect addressing supplies the address of another address. Additional memory reads depend on this distinction."]
    ],
    problem: "Memory location 40 holds 90 and location 90 holds 7. Compare LOAD with the operand 40 under three addressing modes, ignoring the instruction fetch.",
    steps: [
      "Immediate mode places the literal 40 into the destination. No operand memory read is needed.",
      "Direct mode reads location 40 and obtains 90. That costs one operand read.",
      "Memory-indirect mode first reads 90 from location 40, then reads 7 from location 90. That costs two operand reads."
    ],
    quiz: {"prompt":"A machine has 16 address lines and each address selects a 16-bit word. How many bytes can it address?","choices":["64 KiB","128 KiB","256 KiB"],"correct":1,"why":"There are $2^{16}$ addresses with two bytes per word, giving $2^{17}$ bytes."}
  },
  49: {
    sections: [
      ["Read a circuit one gate at a time","Name the output of each intermediate gate. Write its expression before substituting it into the next gate. A small bubble on an input complements that input, while an output bubble complements the entire gate result. Use a separate truth-table column for each named wire when several gates share the same signal."],
      ["Build with universal gates","Tying both inputs of NAND together gives an inverter. Inverting a NAND result gives AND. Applying NAND to two inverted inputs gives OR by De Morgan’s law. For a two-input XOR, think of a controlled inverter. A control of 0 passes the other input through and a control of 1 reverses it."]
    ],
    problem: "A circuit first computes $P=A\\,\\mathrm{NAND}\\,B$, then $Q=A\\,\\mathrm{NAND}\\,P$ and $R=B\\,\\mathrm{NAND}\\,P$. Which function is $Q\\,\\mathrm{NAND}\\,R$?",
    steps: [
      "With inputs 00, $P=1$ and both $Q$ and $R$ are 1. The final NAND gives 0.",
      "With inputs 01 or 10, $P=1$ and exactly one of the two intermediate outputs is 0. The final NAND gives 1.",
      "With inputs 11, $P=0$ and both intermediate outputs are 1. The final output pattern 0, 1, 1, 0 identifies XOR."
    ],
    quiz: {"prompt":"Which gate gives 1 exactly when two input bits agree?","choices":["XOR","XNOR","NOR"],"correct":1,"why":"XNOR complements the different-input cases of XOR. NOR fails the equal-input case 11."}
  },
  50: {
    sections: [
      ["Choose an expression form","In sum of products (SOP), each product describes a condition that makes the output 1. In product of sums (POS), each sum excludes a condition where the output is 0. For a canonical minterm use a complemented variable for a zero input. For a canonical maxterm the polarity reverses."],
      ["Remove redundant literals","Look first for equal terms, complementary pairs and absorption. Products differing in exactly one complemented literal can be combined because $X(Y+\\bar Y)=X$. The consensus identity $AB+\\bar AC+BC=AB+\\bar AC$ removes the last product because one of the first two already covers every case where $BC=1$."]
    ],
    problem: "Reduce $F=\\bar A\\bar B C+\\bar A B C+A\\bar B C+ABC$ and predict how many input rows give 1.",
    steps: [
      "Factor $\\bar A C$ from the first two products. The remaining factor $\\bar B+B$ equals 1.",
      "The last two products similarly combine to $AC$. Now $F=\\bar A C+AC=C$.",
      "Only C matters. A and B can independently take either value, so four of the eight input rows give 1."
    ],
    quiz: {"prompt":"Which maxterm vanishes at $A=1,B=0,C=1$?","choices":["$A+\\bar B+C$","$\\bar A+\\bar B+\\bar C$","$\\bar A+B+\\bar C$"],"correct":2,"why":"A sum is zero only when every literal is zero. Complement both inputs whose value is 1."}
  },
  51: {
    sections: [
      ["Translate from minterm numbers","Fix the variable order before drawing the map. For three variables, A can label rows and BC the columns 00, 01, 11, 10. The first and last columns differ in a single bit and are neighbours. For four variables, the top and bottom edges wrap too. All four corners can form one group."],
      ["Choose an economical cover","A prime implicant is a valid group that cannot expand into a larger valid group. Select essential groups first, meaning those covering a required 1 that no other prime implicant covers. Use overlap or don’t-care cells to remove literals, then cover the remaining ones with as few simple terms as possible."]
    ],
    problem: "Minimise $F(A,B,C)=\\sum m(0,1,2,5,6,7)$ using three pairs.",
    steps: [
      "Pair 0 with 1 across columns 00 and 01 in row 0. Only C changes, leaving $\\bar A\\bar B$.",
      "Pair 2 with 6 vertically in column 10. Only A changes, leaving $B\\bar C$. Pair 5 with 7 across columns 01 and 11 in row 1, leaving $AC$.",
      "All six ones are covered with $F=\\bar A\\bar B+B\\bar C+AC$. No group of four avoids both zero cells 3 and 4."
    ],
    quiz: {"prompt":"A four-variable K-map has ones only at its four corners. How many literals remain in the simplified product?","choices":["2","3","4"],"correct":0,"why":"The corners form a wraparound group of four. Two independent variables change and two stay fixed."}
  },
  52: {
    sections: [
      ["Build a full adder from two half adders","The first half adder combines A and B. Its outputs are the propagate signal $P=A\\oplus B$ and the generate signal $G=AB$. The second half adder combines P with the incoming carry. OR the two carry outputs to obtain $C_{out}=G+PC_{in}$. Cascading stages forms a ripple-carry adder."],
      ["Use the same hardware to subtract","An adder-subtractor can XOR each B bit with a control M and feed M into the first carry input. For $M=0$ the circuit adds. For $M=1$ it computes $A+\\bar B+1$. In a full subtractor, a borrow occurs if the subtrahend plus incoming borrow exceeds the minuend bit."]
    ],
    problem: "Use a four-bit adder-subtractor to calculate unsigned 9 minus 5.",
    steps: [
      "Write $A=1001$ and $B=0101$. Select subtraction with $M=1$.",
      "Invert the B inputs to obtain 1010 and add the initial carry. The full sum is $1001+1010+0001=10100$ in binary.",
      "Keep 0100, which is 4. The final carry of 1 indicates no unsigned borrow. This calculation uses unsigned operands because positive 9 is outside the signed four-bit range."
    ],
    quiz: {"prompt":"What is the carry out of a full adder when exactly two of its three inputs are 1?","choices":["0","1","It depends on which two"],"correct":1,"why":"The numeric sum is two in every such case, so the sum bit is 0 and the carry bit is 1."}
  },
  53: {
    sections: [
      ["Select, route or recognise","A decoder recognises one binary input pattern on each output line. With active-high outputs and enable asserted, exactly one line is high. A demultiplexer also needs a data input. A multiplexer (MUX) selects a single data line. An encoder reports the active input index and may need a valid-output flag to distinguish no input from input zero."],
      ["Implement logic with a MUX","Choose variables for the select lines. For each select code, evaluate the function as the remaining variable goes from 0 to 1. Output pairs 00, 11, 01 and 10 correspond respectively to constant 0, constant 1, the variable itself and its complement. Connect the selected data input accordingly."]
    ],
    problem: "Implement $F(A,B,C)=\\sum m(1,2,6,7)$ with a 4-to-1 MUX using A and B as high and low select bits.",
    steps: [
      "For AB = 00 inspect minterms 0 and 1. Their values are 0 and 1, so connect input 0 to C.",
      "For AB = 01 the values for minterms 2 and 3 are 1 and 0. Connect input 1 to $\\bar C$. For AB = 10 both values are 0, so ground input 2.",
      "For AB = 11 both rows give 1. Connect input 3 to logic 1. The four inputs in order are $C,\\bar C,0,1$."
    ],
    quiz: {"prompt":"An 8-to-3 priority encoder receives active lines 2, 5 and 6. Highest index wins. What is its output?","choices":["010","101","110"],"correct":2,"why":"Line 6 has priority and its three-bit binary index is 110."}
  },
  54: {
    sections: [
      ["Separate the clock from the data","A level-sensitive latch can follow its input throughout its enabled interval. An edge-triggered flip-flop samples at a specified transition. Setup time is the minimum stable interval before the edge and hold time is the minimum after it. An asynchronous clear can override normal clocked behaviour."],
      ["Predict a transition or design one","A characteristic equation gives the next state from present inputs. An excitation table asks which inputs cause a requested transition. For JK, $Q_{next}=J\\bar Q+\\bar K Q$. For T, $Q_{next}=Q\\oplus T$. To make a JK device behave like a T device, tie both inputs to T."]
    ],
    problem: "A JK device currently stores 1. Which values allow it to change to 0? Which values then keep it at 0?",
    steps: [
      "Substitute $Q=1$ in the characteristic equation. The first term vanishes and the result is $\\bar K$.",
      "To reach zero require $K=1$. J can be either value. This allows both reset and toggle.",
      "Once $Q=0$, the equation reduces to J. To hold zero require $J=0$ and allow either value of K."
    ],
    quiz: {"prompt":"A D flip-flop has its inverted output wired to D. What happens at each active edge?","choices":["It toggles","It always sets","It retains its state"],"correct":0,"why":"The sampled value is the complement of the current state, so the next state must be opposite."}
  },
  55: {
    sections: [
      ["Test electrical compatibility","A logic family specifies voltage ranges for guaranteed output levels and accepted input levels. The high noise margin is $V_{OH(min)}-V_{IH(min)}$. The low margin is $V_{IL(max)}-V_{OL(max)}$. Positive margins show how much unwanted voltage can be tolerated in the specified static model."],
      ["Separate speed, load and power","Fan-in counts gate inputs. Fan-out is limited by the loads a driver can support in both logic states. Compare source and sink current limits separately and take the smaller integer count. CMOS also draws dynamic power as capacitances charge and discharge, so increasing switching frequency or voltage can increase power even when static current is small."]
    ],
    problem: "One output guarantees a high of at least 2.4 V and a low of at most 0.4 V. The receiver accepts highs from 2.0 V and lows through 0.8 V. Find both margins.",
    steps: [
      "For a high, start at the worst guaranteed output high. Subtract the minimum recognised high to obtain $2.4-2.0=0.4$ V.",
      "For a low, take the maximum accepted low minus the largest low output, giving $0.8-0.4=0.4$ V.",
      "The smaller margin is 0.4 V. This is a voltage tolerance, independent of propagation delay."
    ],
    quiz: {"prompt":"A gate supports 12 identical loads in the high state and 8 in the low state. What is its guaranteed fan-out?","choices":["20","8","12"],"correct":1,"why":"All connected loads must work in both states, so the lower limit determines fan-out."}
  },
  56: {
    sections: [
      ["Choose a register by its interfaces","Serial-in, serial-out (SISO) provides a clocked delay. Serial-in, parallel-out (SIPO) assembles a word from incoming bits. Parallel-in, serial-out (PISO) loads a whole word and transmits it sequentially. Parallel-in, parallel-out (PIPO) captures and transfers complete words together."],
      ["Trace all bits simultaneously","Write the old word before an active edge. Each storage element samples its input from the old state, so one clock moves a bit only one stage. For a right shift, the least significant bit exits. A logical shift inserts zero, arithmetic right shift copies the old sign bit, and rotate right reinserts the outgoing bit."]
    ],
    problem: "A four-bit right-shift register begins at 1011. Bits 0, 1, 1 enter at the left on successive edges. What word and outgoing stream result?",
    steps: [
      "First edge shifts 1011 to 0101 and sends out 1.",
      "Second edge inserts 1, producing 1010 and sending out 1.",
      "Third edge produces 1101 and sends out 0. The output sequence in time order is 1, 1, 0."
    ],
    quiz: {"prompt":"How many clock edges load a complete eight-bit word into an initially empty SIPO register at one bit per edge?","choices":["1","4","8"],"correct":2,"why":"All eight bits must enter sequentially even though the final word is read in parallel."}
  },
  57: {
    sections: [
      ["Divide a clock by counting","A toggle flip-flop changes once per active edge. It takes two edges to repeat the output state, so its frequency is half the input frequency. In a binary ripple chain, stage $i$ counted from 1 divides by $2^i$. A truncated counter has a shorter repeating sequence than the full binary chain."],
      ["Compare counter designs","A ripple chain accumulates delay as each stage drives the next. In a synchronous counter all stages sample together and combinational logic decides which toggle. A ring counter circulating one 1 through $n$ stages has $n$ intended states. A Johnson counter feeds back the inverted last bit and has $2n$ intended states when correctly initialised."]
    ],
    problem: "Design a divider that produces one short output pulse every 12 input edges from a 24 kHz clock.",
    steps: [
      "Use four binary flip-flops since $2^3<12\\le2^4$. Choose the stable count sequence 0 to 11.",
      "When the current count is 11, assert terminal count and arrange for zero on the next edge. This makes the period exactly 12 input cycles.",
      "The pulse repetition frequency is $24/12=2$ kHz. A one-cycle pulse has duty cycle $1/12$, so it is not a 50 percent square wave."
    ],
    quiz: {"prompt":"How many intended states does a correctly initialised five-stage Johnson counter have?","choices":["10","5","32"],"correct":0,"why":"The inverted feedback first fills and then empties the register. Each phase lasts five edges."}
  },
  58: {
    sections: [
      ["Split an address into fields","A cache stores blocks of memory. In a direct-mapped cache a block has one possible line. In a set-associative cache it has a fixed set but can occupy any way within that set. Fully associative placement allows any line. The tag identifies the particular memory block currently occupying the line."],
      ["Calculate with consistent units","For byte addressing and powers of two, offset bits are $\\log_2$ of bytes per block. Sets equal data capacity divided by block size and associativity. Set index bits are $\\log_2$ of the set count. Remaining address bits form the tag. Ignore metadata unless explicitly requested. A valid bit says a line contains usable data and a dirty bit records a modified write-back line."]
    ],
    problem: "A 32-bit byte address accesses a 16 KiB four-way cache with 64-byte blocks. Find offset, set index and tag sizes.",
    steps: [
      "A 64-byte block requires 6 offset bits. The data capacity gives $16384/64=256$ cache lines.",
      "Four lines per set produce $256/4=64$ sets, requiring 6 index bits.",
      "Subtract the two fields from 32. The tag has 20 bits. Verify that $64\\times4\\times64$ bytes recovers the stated capacity."
    ],
    quiz: {"prompt":"A cache hit takes 2 ns and a miss adds 50 ns. With a 96% hit rate, what is average access time?","choices":["2 ns","4 ns","52 ns"],"correct":1,"why":"The extra cost applies with probability 0.04. The average is $2+0.04(50)=4$ ns."}
  },
  59: {
    sections: [
      ["Trace a request across the kernel boundary","An application usually calls a library function. If it needs a privileged service, a wrapper places the request number and arguments where the operating system expects them and executes a controlled trap. The kernel checks access rights and arguments before dispatching the handler. An ordinary library calculation can finish entirely in user mode."],
      ["Identify the event that transfers control","A system call originates in an executing instruction. A fault such as a missing page also relates to the current instruction and may be resolved before it is retried. A device interrupt can arrive independently of the current program. The OS saves enough state to resume execution after handling the event."]
    ],
    problem: "An application reads a file twice. The first block is already cached. The second requires a disk request. Where might a process switch occur?",
    steps: [
      "Both reads can enter the kernel to validate the file descriptor and locate bytes. Entering privileged mode alone does not require another process.",
      "For the cached block, the kernel can copy the bytes and return immediately. For the missing block it can request I/O and put the caller into a waiting state.",
      "The scheduler may dispatch a different ready process. When the device reports completion, the waiting process can become ready and later resume its system call."
    ],
    quiz: {"prompt":"Which event normally arrives asynchronously with respect to the executing instruction?","choices":["A divide-by-zero exception","A keyboard interrupt","A system call"],"correct":1,"why":"The keyboard controller can signal input between instructions. The other events are tied to specific instructions executed by the process."}
  },
  60: {
    sections: [
      ["Map each transition to its cause","Admission makes a new process ready. Dispatch moves it from ready to running. Preemption returns it to ready if it can still execute. A request that cannot complete immediately moves it from running to waiting. Finishing the I/O returns it to ready, and exit moves it to terminated."],
      ["Follow creation and termination","After a successful UNIX fork the child gets zero as its return value and the parent gets the child’s positive process ID. Both continue after the call. A successful exec replaces the process image while retaining the process ID. A terminated child whose status has not yet been collected can remain as a zombie."]
    ],
    problem: "One process calls fork. Only the child calls fork again. All surviving processes then perform one more fork. How many processes reach the end?",
    steps: [
      "The first call gives a parent P and child C. Only C enters the conditional branch.",
      "C creates a second child. The branch ends with three live processes, since P took no second fork.",
      "Each of the three now creates one child. Six processes reach the end, of which five were newly created."
    ],
    quiz: {"prompt":"A running process exhausts its time slice with work remaining and no blocking request. What state comes next?","choices":["Ready","Waiting for I/O","Terminated"],"correct":0,"why":"The process can execute as soon as it is dispatched again. It has no outstanding event to wait for."}
  },
  61: {
    sections: [
      ["Distinguish a thread switch from a process switch","The scheduler changes the saved register state, program counter and stack pointer when it selects a different thread. Threads of the same process can continue using the same address mappings. Changing processes also changes the active address-space context. A thread’s stack is for its own calls, although another thread may access an object there through a valid shared pointer."],
      ["Predict blocking and cancellation","In a many-to-one model, a blocking kernel call on the only kernel thread can stall every user thread mapped to it. In a one-to-one model another kernel thread may continue. Deferred cancellation lets a thread reach a cancellation point, where cleanup handlers can release resources. Immediate cancellation can interrupt a shared update."]
    ],
    problem: "A computation spends 20% of its original time in serial work. The rest splits perfectly across four cores. What ideal speedup is possible?",
    steps: [
      "Normalise the one-core running time to 1. The serial part still costs 0.20.",
      "The parallel portion costs $0.80/4=0.20$ with perfect distribution. Total time is 0.40.",
      "Speedup is $1/0.40=2.5$. Even infinitely many cores would be limited to a speedup of 5 by the serial portion."
    ],
    quiz: {"prompt":"Four threads of one process enter the same function. Which item normally has a separate instance for each active call?","choices":["Global variable","Open file table","Automatic local variable"],"correct":2,"why":"Ordinary automatic variables belong to individual activations. Global data and the process file table are shared."}
  },
  62: {
    sections: [
      ["Select a communication mechanism","A pipe delivers an ordered byte stream. The reader must know where a logical message ends. A message queue preserves boundaries. A shared region suits frequent access to the same data but requires an agreement about ownership. A socket can connect programs on the same host or different hosts."],
      ["Reason about buffering","With zero-capacity message passing the sender and receiver must rendezvous. A bounded queue lets the producer run ahead until all slots fill. A blocking receive waits on an empty queue. A nonblocking call returns a status so the caller can decide whether to retry or do other work."]
    ],
    problem: "An empty FIFO queue holds two messages. A producer sends A, B and C using blocking sends. The consumer starts after the first two sends. When can C enter and in what order will the messages leave?",
    steps: [
      "A occupies the first slot and B the second. The queue has no free slot.",
      "If the third send occurs before a receive, the producer must wait. Once the consumer removes A, one slot becomes available.",
      "The producer can enqueue C. For a FIFO queue the next messages removed will be B and then C."
    ],
    quiz: {"prompt":"A reader receives one buffer containing parts of two writes. Which mechanism commonly permits this?","choices":["A byte-stream pipe","A message queue with separate records","A zero-capacity exchange of whole records"],"correct":0,"why":"A byte stream preserves byte order but does not guarantee that read boundaries match write boundaries."}
  },
  63: {
    sections: [
      ["Use an interleaving to test correctness","Split each shared operation into reads, local computation and writes. Preserve each thread’s own order while interleaving the two sequences. A single permitted execution with a wrong result disproves correctness. Protect the whole operation that maintains the shared condition, including any check that decides whether to update."],
      ["Check three separate guarantees","Mutual exclusion limits entry to one participant. Progress prevents outsiders that do not want to enter from postponing a choice indefinitely. Bounded waiting limits how often other participants can enter after a request. A scheme can satisfy mutual exclusion while failing progress, as strict alternation illustrates."]
    ],
    problem: "Two threads take turns using a shared turn bit. Thread 0 has finished, sets turn to 1 and immediately requests entry again. Thread 1 stays outside indefinitely. Which property fails?",
    steps: [
      "Thread 0 tests the turn bit and must wait. Thread 1 has no interest in entering, so it never passes the turn back.",
      "The critical section is empty throughout, and only thread 0 is asking to enter.",
      "Progress fails because a nonparticipant prevents entry. At no point did both threads enter together, so this example does not violate mutual exclusion."
    ],
    quiz: {"prompt":"Which test best checks bounded waiting?","choices":["Can two threads enter together?","Can others repeatedly enter ahead of a waiting thread without limit?","Is the critical section short?"],"correct":1,"why":"Bounded waiting is about the number of intervening entries a requester can suffer. It does not prescribe a fixed duration for the protected code."}
  },
  64: {
    sections: [
      ["Choose the meaning of each permit","A mutex represents ownership of a protected update. A counting semaphore represents a quantity such as available buffer slots. The wait operation must acquire a permit atomically. A signal restores one permit or allows a blocked waiter to continue. A condition variable instead lets a thread sleep while releasing a mutex and reacquire it on waking."],
      ["Trace the bounded-buffer protocol","A producer waits on empty, locks the buffer, inserts, unlocks and signals full. A consumer waits on full, locks, removes, unlocks and signals empty. Keep the availability wait outside the critical section. With a condition variable, recheck the condition in a loop after waking because another thread may have consumed the available item."]
    ],
    problem: "A buffer has three slots and starts empty. Two producers each complete one insertion, a consumer removes one item and a third producer inserts one item. Track the two semaphore counts.",
    steps: [
      "Begin with empty = 3 and full = 0. Each completed insertion consumes one empty slot and publishes one full slot.",
      "After two insertions the counts are 1 and 2. A completed removal changes them to 2 and 1.",
      "The last insertion leaves empty = 1 and full = 2. At these completed-operation boundaries their sum equals the capacity."
    ],
    quiz: {"prompt":"A shared pool contains five identical devices. Which initial semaphore value expresses the number of devices available?","choices":["0","1","5"],"correct":2,"why":"Each acquisition needs one permit and all five devices start free. A mutex alone would unnecessarily restrict independent use."}
  },
  65: {
    sections: [
      ["Build the timeline before calculating averages","Write arrival and burst times in separate columns. At each dispatch, update the ready set. For a preemptive policy also reconsider the running job at relevant arrival events. Mark idle time when no job is ready. With round robin, specify the order used when an arrival coincides with a quantum ending."],
      ["Read three metrics from the chart","Completion is the right edge of the final CPU segment. Response uses the first start, even if the job is later preempted. For a CPU-only problem waiting equals turnaround minus total burst. With blocking I/O also subtract the time blocked. A short quantum improves opportunities to run but increases switch overhead."]
    ],
    problem: "Under shortest remaining time first (SRTF), P1, P2 and P3 arrive at times 0, 1 and 2 with bursts 7, 4 and 1. Find the mean waiting time, ignoring switch cost.",
    steps: [
      "P1 runs from 0 to 1 and has 6 units left. At 1, P2 needs 4, so it preempts P1. At 2, P3 needs only 1 and preempts P2.",
      "P3 finishes at 3. P2 has 3 left and finishes at 6. P1 has 6 left and finishes at 12. Completion times in process order are 12, 6 and 3.",
      "Subtract arrivals and bursts. Waiting times are $12-0-7=5$, $6-1-4=1$ and $3-2-1=0$. Their mean is 2. All first responses took zero time."
    ],
    quiz: {"prompt":"Two CPU-only jobs arrive at zero with bursts 6 and 2. They run in that order with round-robin quantum 2. When does the second job finish?","choices":["2","4","8"],"correct":1,"why":"The first process uses times 0–2. The second then receives its entire burst at 2–4 and finishes at time 4."}
  },
  66: {
    sections: [
      ["Draw the track number line","Mark the current head, all pending requests, the initial direction and the physical endpoints. FCFS follows the supplied order. SSTF greedily chooses the nearest pending track, which can delay a distant request. SCAN goes to a physical end before reversing. LOOK reverses after the final request in its direction."],
      ["Account for the return trip","C-SCAN serves requests in one direction, goes to the end and returns to the other end. C-LOOK jumps between the outermost pending requests instead. Include the physical return distance unless the question explicitly excludes it. Head movement measures tracks, while access time also includes seek characteristics, rotation and data transfer."]
    ],
    problem: "A disk has tracks 0 through 199. The head is at 50, moving upward. The pending requests are 20, 35, 70 and 90. Compare LOOK and SCAN until the last request is served.",
    steps: [
      "Both policies visit 70 and 90 first. This costs $90-50=40$ tracks.",
      "LOOK turns at 90 and visits 35 and 20. Total movement is $40+(90-20)=110$ tracks.",
      "SCAN continues to 199 before returning through 35 to 20. Movement is $(199-50)+(199-20)=328$ tracks. Stop at 20 because the queue is now empty."
    ],
    quiz: {"prompt":"What is the average rotational delay of a 6000 rpm hard disk under uniform random arrival?","choices":["10 ms","5 ms","0.5 ms"],"correct":1,"why":"6000 rpm means 100 revolutions per second. One revolution takes 10 ms, and the average wait is half a revolution."}
  },
  67: {
    sections: [
      ["Translate a resource question into a graph","Draw one circle per process and one box per resource type, with a dot inside for each instance. Draw an arrow from a process to a type for an outstanding request. Draw an assignment from a specific instance to its holder. A resource with a free instance may let a waiting process move forward even if another instance forms part of a cycle."],
      ["Use a completion test for multiple instances","Start with the free resources. Look for a process whose current outstanding requests can be met. Assume it completes, add its existing holdings to the free vector and remove that process from consideration. Repeat. Detection uses current outstanding requests, while the Banker safety test works with possible remaining claims."]
    ],
    problem: "There are two instances of A and one of B. P holds one A and needs B. Q holds B and needs A. R holds one A and needs nothing else. Does the P–Q cycle force a deadlock?",
    steps: [
      "All instances start allocated. P waits for Q’s B and Q requests an A. The graph contains a cycle.",
      "R can finish immediately and release one A. That A lets Q finish and release B.",
      "P can now obtain B. The completion order R, Q, P demonstrates why the cycle alone is inconclusive."
    ],
    quiz: {"prompt":"In a resource allocation graph, which arrow indicates that process P currently holds resource instance r?","choices":["r → P","P → another process","P → r"],"correct":0,"why":"An assignment points from a specific instance to its holder. Requests point from the process toward a resource type."}
  },
  68: {
    sections: [
      ["Match a policy to the condition it breaks","Sharing a read-only object can eliminate mutual exclusion for that object. Asking for all resources before execution prevents hold and wait, but may leave devices idle. Taking back a safely restorable resource attacks no preemption. Ordering resource acquisition eliminates circular wait because a strictly increasing sequence cannot loop back."],
      ["Separate prevention, avoidance and recovery","Prevention restricts permitted requests in advance. Avoidance permits a request only if a safe completion sequence remains. Detection examines actual waits, then recovery can terminate a process or roll its state back. Repeatedly selecting the cheapest victim can cause starvation, so past rollbacks matter in victim selection."]
    ],
    problem: "Four processes may each need at most three identical devices. What is the minimum number guaranteeing no resource deadlock when devices are acquired one at a time and released at completion?",
    steps: [
      "In the worst incomplete state each of the four processes holds two devices. With eight devices, all four could be waiting for a third.",
      "A ninth device allows at least one such process to reach its maximum, complete and release three devices.",
      "Thus the threshold is $4(3-1)+1=9$. This argument assumes one resource type, no other blocking dependencies and completion after the declared need is met."
    ],
    quiz: {"prompt":"A scheduler denies an available resource because granting it would leave an unsafe state. Which strategy is this?","choices":["Avoidance","Detection","Recovery"],"correct":0,"why":"It evaluates a possible future allocation before committing the request. Detection and recovery operate on existing waits."}
  },
  69: {
    sections: [
      ["Check the request before simulating it","For each resource type calculate Need = Max − Allocation. Reject a claim above Need. If the request exceeds Available, the process must wait. Otherwise try the allocation on a copy. Decrease Available and Need by the request and increase Allocation by it. Compare vectors component by component."],
      ["Prove safety with a sequence","Set Work equal to the trial Available vector. Find any unfinished row with Need no greater than Work in every column. Once that process finishes, its net contribution to Work is its current Allocation. The extra resources lent to meet Need have just been returned. Continue until every row finishes or no row qualifies."]
    ],
    problem: "Available is (1,1). P holds (1,0) and needs (1,2). Q holds (1,1) and needs (1,0). R holds (0,1) and needs (2,1). Can P immediately receive (1,0)?",
    steps: [
      "First check the original state. Q can finish and raise Work to (2,2). P and then R can finish. The original state is safe.",
      "The request fits both P’s remaining claim and Available. The trial update leaves Work = (0,1), P holding (2,0) and P needing (0,2).",
      "P now lacks one unit of the second resource, while Q and R both need the first. No process qualifies. Roll back the trial and defer the request."
    ],
    quiz: {"prompt":"A process holds (2,1) and needs (1,2). If Work = (1,3), what is Work after the process finishes in the safety test?","choices":["(2,5)","(4,6)","(3,4)"],"correct":2,"why":"The comparison succeeds in both columns. Add the allocation to Work, obtaining $(1,3)+(2,1)=(3,4)$."}
  },
  70: {
    sections: [
      ["Translate a virtual address","With a power-of-two page size, the low bits provide the offset and the remaining bits select a virtual page. A valid page table entry supplies the physical frame number and permissions. A translation lookaside buffer (TLB) caches recent mappings. A TLB miss can be resolved by reading an entry for a page already in memory."],
      ["Compare allocation schemes","First fit picks the first adequate hole, best fit the smallest adequate hole and worst fit the largest. Contiguous allocation can fail despite enough total free space because holes are separated. Pure segmentation uses a base and length for each segment. Validate the offset against the length before adding the base."]
    ],
    problem: "A process has a 32-bit virtual byte address, 4 KiB pages and 4-byte page table entries. How large is a fully allocated single-level page table? What if pages are 8 KiB?",
    steps: [
      "A 4 KiB page contains $2^{12}$ bytes. The virtual page number uses $32-12=20$ bits.",
      "There are $2^{20}$ entries at 4 bytes each, giving $2^{22}$ bytes or 4 MiB. The physical memory size does not set this entry count.",
      "With 8 KiB pages the offset grows to 13 bits. The table has half as many entries and occupies 2 MiB, at the potential cost of more unused space in final pages."
    ],
    quiz: {"prompt":"A segment has base 1200 and length 300 bytes. Which logical offset is the largest valid one?","choices":["300","299","1499"],"correct":1,"why":"Offsets start at zero. The highest valid offset is 299, whose physical address is 1499."}
  },
  71: {
    sections: [
      ["Trace a demand page fault","If the mapping is absent, the CPU transfers control to the OS. The OS checks that the access is valid, locates the needed data and selects a frame. A dirty victim may require a write before reuse. After the page arrives, the OS updates the mapping, maintains translation consistency and restarts the instruction."],
      ["Compare replacement policies on the same string","Draw one column per reference and leave unchanged frames in place. Mark a hit before changing any tracking information. FIFO changes order only on loads. LRU updates on every touch. Optimal replacement uses future references as a theoretical benchmark. FIFO can exhibit Belady’s anomaly, where adding frames increases faults. LRU and optimal have the stack property and avoid that anomaly."]
    ],
    problem: "A resident access costs 100 ns. An access that faults takes 8 ms in total. With one fault per 100,000 accesses on average, what is the effective access time?",
    steps: [
      "Convert 8 ms to 8,000,000 ns. The fault probability is $10^{-5}$.",
      "Weight the two complete access times. The resident contribution is $0.99999(100)=99.999$ ns.",
      "The fault contribution is $0.00001(8{,}000{,}000)=80$ ns. Together they give 179.999 ns, approximately 180 ns."
    ],
    quiz: {"prompt":"A TLB lookup misses but the page table marks the page present and accessible. Must the OS fetch the page from disk?","choices":["Only under FIFO","Yes, on every miss","No"],"correct":2,"why":"The missing item is a cached translation. The data page is already resident."}
  },
  72: {
    sections: [
      ["Follow the name to the file","An absolute path starts at the root. For each component the system consults the current directory to find the next object. On a UNIX-like system, a directory entry associates a name with an inode number. The inode stores metadata and references to the data. An open file descriptor gives a process a handle for subsequent operations."],
      ["Compare allocation and linking","Contiguous blocks provide efficient sequential and direct access but make growth harder. Linked allocation supports growth but direct access may require following a chain. Indexed allocation spends extra space on pointers to support block lookup. Hard links share an inode. A symbolic link stores a path and can dangle when the target disappears."]
    ],
    problem: "A simplified inode contains 10 direct block pointers and one single-indirect pointer. Blocks are 4 KiB and pointers occupy 4 bytes. What is the maximum file data size?",
    steps: [
      "The direct pointers address ten data blocks. The indirect pointer addresses a block that holds pointers rather than user data.",
      "That index block holds $4096/4=1024$ pointers. Total data blocks are $10+1024=1034$.",
      "Multiply by 4 KiB to get 4136 KiB, or 4 MiB plus 40 KiB. The index block itself is additional disk usage."
    ],
    quiz: {"prompt":"Two names are hard links to the same file. One name is removed. What can the remaining name access?","choices":["Only a copied snapshot","No data","The same underlying file"],"correct":2,"why":"Removing a name decreases its link count. The other directory entry still references the original inode."}
  },
  73: {
    sections: [
      ["Distinguish the layers of an I/O request","An application uses a file or device interface. The kernel checks the request and may place it in a queue. The driver programs device registers. The controller moves data or manages the hardware operation. On completion an interrupt handler acknowledges the event and the OS can wake the waiting process."],
      ["Compare buffering, caching and spooling","A buffer absorbs mismatches in transfer size or speed, as when bytes arrive before the application consumes them. A cache retains a copy to speed future reuse. A spool holds whole jobs for a device such as a printer. Double buffering lets one buffer be filled while another is processed."]
    ],
    problem: "Four blocks must be read and processed. Reading takes 5 ms per block and processing takes 3 ms. Compare sequential operation with ideal double buffering.",
    steps: [
      "Without overlap each block uses $5+3=8$ ms. Four blocks therefore take 32 ms.",
      "With double buffering the first read finishes at 5 ms. Process block 1 while reading block 2. The device completes a new block every 5 ms because reading is slower.",
      "The fourth read finishes at 20 ms. Its processing ends at 23 ms. The saving is 9 ms, assuming independent resources and no setup cost."
    ],
    quiz: {"prompt":"Which mechanism lets several programs submit complete print jobs without interleaving their pages?","choices":["Spooling","A CPU register","A page table"],"correct":0,"why":"A spool queues distinct jobs for a device that serves them one at a time."}
  },
  74: {
    sections: [
      ["Place a service in its layer","In a common teaching model of MS-DOS, applications and the command interpreter use resident system services above device drivers and ROM BIOS routines. Classical DOS programs could also reach hardware directly. In UNIX-like systems a shell is a user process and requests kernel services through system calls. In Windows NT, user-mode applications and services work with kernel-mode executive services and drivers."],
      ["Compare the same action across systems","A UNIX shell can connect the standard output of one process to the standard input of another using a pipe. A Windows command interpreter can also arrange redirection. The shell understands the command syntax, while the OS manages underlying objects, permissions and scheduling. Thus similar command syntax alone tells you little about the kernel architecture."]
    ],
    problem: "A UNIX user types a command that sends a program’s output to a new file. Trace the responsibilities before and during execution.",
    steps: [
      "The shell interprets the redirection operator and requests that the file be opened or created with the appropriate permissions.",
      "The shell arranges for the program’s standard output descriptor to refer to that file, commonly in a child process before exec.",
      "The program writes to standard output as usual. Kernel file-system and driver code handle the underlying writes."
    ],
    quiz: {"prompt":"Which component can normally be replaced to change interactive command syntax while leaving a UNIX kernel unchanged?","choices":["The scheduler","The shell","The page table"],"correct":1,"why":"The command interpreter is a user-level program. Different shells can use the same kernel services."}
  },
  75: {
    sections: [
      ["Convert indices to offsets","Start by counting elements per dimension, including both endpoints. Subtract each lower bound to convert a legal index into a zero-based offset. In row-major layout, moving down a row skips every column of the preceding row. In column-major layout, moving right skips every row of the preceding column."],
      ["Separate element counts and byte addresses","For $R$ rows and $C$ columns with adjusted indices $i,j$, the row-major offset in elements is $iC+j$ and the column-major offset is $jR+i$. Multiply the offset by the element width once, then add the address of the first legal element. For a three-dimensional row-major array the last index changes fastest."]
    ],
    problem: "An array has row bounds −2 to 2 and column bounds 3 to 8. Its first element is at byte address 1000 and each element uses four bytes. Find the address at row 1, column 5 in both layouts.",
    steps: [
      "There are 5 rows and 6 columns. Adjust the indices to $1-(-2)=3$ and $5-3=2$.",
      "Row-major storage skips $3(6)+2=20$ elements. The address is $1000+4(20)=1080$.",
      "Column-major storage skips $2(5)+3=13$ elements. The address is $1000+4(13)=1052$."
    ],
    quiz: {"prompt":"Removing the first item from a packed array of 25 elements while preserving order requires how many element shifts?","choices":["25","24","1"],"correct":1,"why":"Each of the 24 remaining elements moves left by one slot."}
  },
  76: {
    sections: [
      ["Choose a sparse representation","A coordinate list stores one row, column and value for each nonzero entry. It is easy to assemble as measurements arrive. In compressed sparse row (CSR) format, entries of the same row are grouped together. A value array and column array describe the entries. A row pointer array marks where each row starts and stores the final end position."],
      ["Read a row without scanning the matrix","With zero-based indexing, row $i$ uses positions from $p_i$ up to but excluding $p_{i+1}$. Equal consecutive pointers signal an empty row. CSR uses $2k+R+1$ fields for $k$ nonzeros and $R$ rows. Its row access is fast, but inserting a new entry into the middle may require shifts and pointer updates."]
    ],
    problem: "A 3 by 4 matrix has nonzeros (0,1,5), (0,3,8) and (2,0,6), listed as row, column, value. Build its CSR arrays.",
    steps: [
      "Read nonzeros in row order. Values are [5, 8, 6] and column indices are [1, 3, 0].",
      "Row counts are 2, 0 and 1. Begin with 0 and add each row count to the previous total, giving row pointers [0, 2, 2, 3].",
      "Row 1 occupies positions from 2 to just before 2, confirming that it is empty. Row 2 uses only position 2, giving value 6 in column 0."
    ],
    quiz: {"prompt":"How many row pointer entries does CSR use for a matrix with 10 rows and 100 columns?","choices":["10","100","11"],"correct":2,"why":"Each row needs a start and the final row also needs an end boundary. The column count does not set this length."}
  },
  77: {
    sections: [
      ["Convert infix to postfix","Scan left to right. Send operands straight to the output. Push an opening parenthesis. For an operator, pop higher-precedence operators first. Also pop equal-precedence ones when the incoming operator is left-associative. Stop at an opening parenthesis. On a closing parenthesis, pop through its matching opener and discard the pair."],
      ["Validate a postfix expression","Every operand increases the stack depth by one. A binary operator requires two existing operands and reduces the depth by one. A complete valid expression leaves exactly one result. The largest depth reached tells you the minimum stack capacity for that evaluation."]
    ],
    problem: "Convert $(A+B)\\times(C-D/E)$ to postfix and find the maximum evaluation stack depth.",
    steps: [
      "Finish the first parenthesised group as A B +. The output already represents one value, so it occupies one stack slot during evaluation.",
      "Inside the second group division has priority. Write C D E / −. The three operands temporarily sit above the first group’s result, giving a depth of four.",
      "Append the multiplication. The complete order is A B + C D E / − ×. The final three operators reduce the stack to one value."
    ],
    quiz: {"prompt":"Using right-associative exponentiation, how does $A^{B^C}$ appear in postfix?","choices":["A B C ^ ^","A B ^ C ^","^ A ^ B C"],"correct":0,"why":"The inner power B raised to C must be evaluated first. The next power uses A as the base."}
  },
  78: {
    sections: [
      ["Track what front and rear mean","Write the convention beside the array. Here front points to the next item to remove and rear points to the next slot to fill. Both start at zero. Enqueue writes first and advances rear. Dequeue reads first and advances front. Modular arithmetic wraps the final index to zero."],
      ["Compare implementations","With one reserved slot, the current size is $(rear-front+N)\\bmod N$ and the usable capacity is $N-1$. Keeping a separate count makes all slots usable. A deque supports either end. An input-restricted deque inserts at one end and removes at both, while an output-restricted deque reverses that restriction."]
    ],
    problem: "A six-slot circular queue reserves one slot. It has front = 4 and rear = 1. Perform two removals and three insertions. Find the final indices and count.",
    steps: [
      "Initially the occupied slots are 4, 5 and 0. The size formula gives $(1-4+6)\\bmod6=3$.",
      "Removing twice advances front from 4 to 5 to 0, leaving the item in slot 0.",
      "The three inserts write slots 1, 2 and 3. Rear becomes 4 and front remains 0. Four items are present and one more fits."
    ],
    quiz: {"prompt":"Which standard traversal uses a FIFO queue to process vertices in distance layers?","choices":["Recursive DFS","Breadth-first search","Postorder recursion"],"correct":1,"why":"Vertices are removed in the order discovered, so the current layer is processed before the next one."}
  },
  79: {
    sections: [
      ["Restore the shape before the order","A binary heap fills levels from left to right. In a min-heap every parent is at most its children. To insert, append the key and move it up while smaller than its parent. To delete the minimum, move the final item to the root and repeatedly swap it with the smaller child when necessary."],
      ["Explain the cost of building a heap","In a zero-indexed array the last internal node is at $\\lfloor n/2\\rfloor-1$. Bottom-up building sifts internal nodes down from there to the root. Most nodes are near the bottom and move very little. Summing their heights gives linear work, whereas inserting all items individually can cost $O(n\\log n)$."]
    ],
    problem: "Remove the minimum from the array heap [2, 5, 4, 9, 7, 8, 6]. Show every swap.",
    steps: [
      "Save 2 for output. Move the last value 6 to the root and shrink the array to [6, 5, 4, 9, 7, 8].",
      "The children are 5 and 4. Swap with 4, producing [4, 5, 6, 9, 7, 8].",
      "At index 2 the only child is 8. Since 6 is already smaller, stop. Every parent now satisfies the min-heap condition."
    ],
    quiz: {"prompt":"Where can a maximum key be found in a nonempty min-heap with distinct keys?","choices":["At a leaf","Always at index 1","Always at the final index"],"correct":0,"why":"An internal node has a strictly larger child. The maximum must therefore be a leaf, but the leaves have no required order."}
  },
  80: {
    sections: [
      ["Count the work needed to reach the edit","A pointer update can be constant time even when finding the correct node costs linear time. In a singly linked list, removing a known node normally needs its predecessor. In a doubly linked list, a known node has access to both neighbours. Maintaining a tail speeds up appending but does not give the predecessor of the tail in a singly linked list."],
      ["Preserve reachability while reversing","Keep previous, current and next references. Save the current node’s original successor before redirecting its next pointer toward previous. Advance both working references. At the end, previous points to the new head. For a circular list, stop after returning to the starting node and repair the closing link separately."]
    ],
    problem: "Reverse the ordinary singly linked list A → B → C in place. Which nodes are reachable through previous after each iteration?",
    steps: [
      "Initially previous is null. Save B and direct A to null. The reversed part now contains A alone.",
      "Save C and point B to A. Previous now reaches B → A, while current is C.",
      "Save the null successor and point C to B. Current becomes null. Set the new head to C. This uses linear time and constant auxiliary space."
    ],
    quiz: {"prompt":"A singly linked list stores both head and tail. Which operation still takes linear time in general?","choices":["Remove the tail","Append at the tail","Insert before the head"],"correct":0,"why":"Deletion needs the penultimate node to become the new tail. Following next links from the head may require a full scan."}
  },
  81: {
    sections: [
      ["Draw a call tree and a stack separately","A call tree counts all invocations. The run-time stack contains only the active chain of calls. A recursive function typically keeps its local data and a return point until its child finishes. Auxiliary space also depends on how much storage each active call allocates."],
      ["Recognise common recurrences","With a constant amount of work in each call, reducing $n$ by one gives linear time and halving $n$ gives logarithmic time. Two half-size calls and linear combining work give $T(n)=2T(n/2)+\\Theta(n)$, or $\\Theta(n\\log n)$. Each level contributes linear work and there are logarithmically many levels."]
    ],
    problem: "A function calls itself twice on half the input until size 1, performs constant work per call and executes its children one after another. At size 8, how many calls and active frames occur?",
    steps: [
      "Draw the levels for sizes 8, 4, 2 and 1. The level counts are 1, 2, 4 and 8.",
      "Adding them gives 15 total invocations. The base cases are the eight leaves.",
      "The deepest active chain is 8 → 4 → 2 → 1, so only four frames are active together. Constant local storage per frame gives logarithmic stack space."
    ],
    quiz: {"prompt":"Which recurrence matches binary search on a random-access sorted array?","choices":["$T(n-1)+1$","$T(n/2)+1$","$2T(n/2)+1$"],"correct":1,"why":"One midpoint comparison determines the only half that can still contain the target. The discarded half produces no recursive call."}
  },
  82: {
    sections: [
      ["Trace storage locations as well as values","Under call by value a parameter receives a copy. Under call by reference it denotes the caller’s variable. Passing a pointer by value creates two pointer variables with the same starting address. Reassigning the local pointer changes that copy, while writing through it changes the pointed-to object."],
      ["Watch for aliasing","When two parameters refer to the same storage, an update through one can change what the other reads. In C, an array argument normally becomes a pointer to its first element. A function receiving that pointer needs the length separately if it must process the whole array. A local pointer’s size cannot recover the original array length."]
    ],
    problem: "A procedure first performs $a\\gets a+1$ and then $b\\gets b+a$. The caller supplies x for both arguments with x initially 3. Compare value and reference semantics.",
    steps: [
      "With value parameters, local a and b start as two copies of 3. The first statement makes a equal to 4.",
      "The second statement makes local b equal to 7. With no returned assignment the caller’s x stays 3.",
      "With reference parameters both names denote x. After the increment x is 4. The second statement reads 4 through both names and stores 8 into x."
    ],
    quiz: {"prompt":"A C function must replace the caller’s head pointer and returns no value. What should it receive?","choices":["A copy of the list length","Only the first node’s data","The address of the caller’s head pointer"],"correct":2,"why":"A pointer to the head pointer lets the function store a new address into the caller’s pointer variable."}
  },
  83: {
    sections: [
      ["Distinguish depth, height and degree","Depth counts the edges from the root down to a node. Height counts the edges in the longest downward path from that node to a leaf. Under this convention a leaf has height zero. In a rooted tree the number of a node’s children is its outdegree. In the underlying undirected graph, a non-root node also has a parent edge."],
      ["Count leaves without drawing the tree","For a binary tree write $n_0,n_1,n_2$ for the numbers of nodes with zero, one and two children. Count edges once by children and again as total vertices minus one. The equality $n_1+2n_2=n_0+n_1+n_2-1$ gives $n_0=n_2+1$. Nodes with one child cancel."]
    ],
    problem: "A rooted binary tree has 30 nodes, including 7 nodes with exactly one child. How many leaves does it have?",
    steps: [
      "Subtract the one-child nodes to obtain $n_0+n_2=23$.",
      "Substitute $n_0=n_2+1$. Solving $2n_2+1=23$ gives eleven two-child nodes.",
      "There are twelve leaves. Verify the edge count by adding $7+2(11)=29$, one less than the number of nodes."
    ],
    quiz: {"prompt":"Removing the root from a nonempty rooted tree with four root children leaves how many component trees?","choices":["4","3","5"],"correct":0,"why":"Each child becomes the root of a separate component because a tree has no alternative path connecting those branches."}
  },
  84: {
    sections: [
      ["Use inorder to separate the subtrees","With distinct labels, the first preorder key or the last postorder key gives the root. Its position in inorder divides the left and right subtrees. Their sizes tell you exactly how many keys belong to each recursive part of the other traversal. Preorder and postorder alone generally leave the side of a lone child ambiguous."],
      ["Relate tree shape to height","At depth $i$ a binary tree has at most $2^i$ nodes. A perfect binary tree of edge height $h$ has $2^{h+1}-1$ nodes. A complete tree with $n>0$ nodes has height $\\lfloor\\log_2 n\\rfloor$. In a chain the same node count gives height $n-1$."]
    ],
    problem: "Preorder is A B D E C F. Inorder is D B E A F C. Reconstruct the tree and produce postorder.",
    steps: [
      "Preorder starts with A. Inorder splits around A into D B E and F C. Thus the left subtree has three nodes.",
      "The next three preorder labels are B D E, so B has left child D and right child E. The remaining preorder C F and inorder F C give C a left child F.",
      "Visit both subtrees before their root. The left part yields D E B and the right yields F C. Append A to obtain D E B F C A."
    ],
    quiz: {"prompt":"Which traversal of an expression tree produces postfix notation without extra parentheses?","choices":["Preorder","Level order","Postorder"],"correct":2,"why":"Postorder produces the left operand expression, then the right one, then their operator."}
  },
  85: {
    sections: [
      ["Identify where the threads can go","An ordinary binary tree with $n$ nodes has $2n$ child-pointer slots. Only $n-1$ slots hold genuine edges, leaving $n+1$ null positions. A right-threaded representation can replace absent right pointers with inorder successors. A doubly threaded version can also use absent left pointers for inorder predecessors."],
      ["Move to a successor safely","Check the link tag first. A right thread leads directly to the successor. For a real right subtree, move right once and then follow real left children to the leftmost node. The final successor can be null or a header node according to convention. A complete inorder scan is linear even though one descent can take several steps."]
    ],
    problem: "A BST contains root 20 with children 10 and 30. Node 10 has right child 15. Which route gives the successor of 10 and then the successor of 15?",
    steps: [
      "Node 10 has a real right child, so move to 15. It has no real left child, making it the first node in that subtree.",
      "Node 15 has no real right child. In a right-threaded representation its successor pointer therefore leads to 20.",
      "The inorder sequence is 10, 15, 20, 30. The thread from 15 to 20 supplies the return path that recursion would otherwise remember."
    ],
    quiz: {"prompt":"How many missing child links exist in an ordinary 12-node binary tree before threading?","choices":["11","13","24"],"correct":1,"why":"There are 24 pointer slots and 11 real edges. The other 13 slots are available as missing links."}
  },
  86: {
    sections: [
      ["Use bounds for the whole subtree","When searching for a smaller key, move left and tighten the possible upper bound. Moving right tightens the lower bound. A tree can satisfy every immediate parent-child comparison yet violate an ancestor’s bound. Checking the full inorder sequence for strictly increasing keys is another test when keys must be distinct."],
      ["Handle all deletion cases","A leaf can be detached directly. For one child, connect the parent to that child. With two children, take the smallest key in the right subtree or largest in the left, then delete that replacement at its old location. An inorder successor from the right subtree has no left child, so its old position is easy to repair."]
    ],
    problem: "Insert 50, 30, 80, 60, 90, 65 in that order. Delete 50 using its successor. Where does 65 end up?",
    steps: [
      "Before deletion, 60 is the left child of 80 and 65 is the right child of 60. The leftmost node in the right subtree of 50 is 60.",
      "Use 60 as the replacement root. The original 60 has only one child, so reconnect 80’s left pointer to 65.",
      "The final inorder is 30, 60, 65, 80, 90. All keys are present exactly once except the removed 50."
    ],
    quiz: {"prompt":"A BST has root 40. Its left child is 20 and the right child of 20 is 45. Is it a valid BST?","choices":["Yes, because 45 exceeds 20","Yes, because 40 has no right child","No, because 45 is in the left subtree of 40"],"correct":2,"why":"Every descendant of the left child must be less than the root under the distinct-key convention."}
  },
  87: {
    sections: [
      ["Locate the first imbalance","Insert exactly as in an ordinary BST. Walk upward updating heights. At a node with balance factor $+2$ or $-2$, inspect its heavy child and the path of insertion. A straight path needs a single rotation. A bent path needs an initial rotation at the child to straighten it, then one at the unbalanced ancestor."],
      ["Preserve the middle subtree","A right rotation promotes the left child. Its former right subtree lies between the two keys, so it becomes the old root’s left subtree. A left rotation is symmetric. Recompute the demoted node’s height before the promoted node’s height. Insertions typically require one rebalancing site, while deletions can require work at several ancestors."]
    ],
    problem: "Insert 20, 40 and 30 into an empty AVL tree. Use left height minus right height. Show the correction.",
    steps: [
      "The third key goes left of 40. At 20 the right subtree is two levels taller. The path is right then left, so this is an RL case.",
      "Rotate right at 40, making 30 the right child of 20, with 40 now to the right of 30.",
      "Rotate left at 20. The root is 30 with children 20 and 40. Inorder still reads 20, 30, 40, and every balance factor is zero."
    ],
    quiz: {"prompt":"A new key enters the left subtree of the left child of the first imbalanced ancestor. Which repair is needed there?","choices":["Left rotation","Right rotation","Two left rotations"],"correct":1,"why":"This is a straight LL insertion path. Promote the left child with a right rotation."}
  },
  88: {
    sections: [
      ["Calculate legal occupancy","Under the convention that order $m$ means maximum children, a non-root internal B-tree node has between $\\lceil m/2\\rceil$ and $m$ children. Its key count is one smaller. A non-leaf root can have as few as two children. In a B+ tree the leaf capacity may be specified separately because leaf entries and internal separators have different sizes."],
      ["Follow a split and a range search","A B-tree split promotes a middle key. In a common B+ leaf split the first key of the new right leaf is copied to the parent and retained in the leaf. Leaf links let a range query move through consecutive data entries after one initial descent. B* variants first try redistribution and may split two full siblings into three."]
    ],
    problem: "An order-5 B-tree allows four keys per node. A leaf contains 10, 20, 40 and 50. Insert 30 using a split after overflow. Assume the parent has space.",
    steps: [
      "Place the new key in order to obtain 10, 20, 30, 40, 50. Five keys exceed the allowed four.",
      "Promote the median 30 to the parent. The two leaf nodes hold [10, 20] and [40, 50].",
      "The parent gains a separator and one additional child link. Each new leaf has two keys, meeting the minimum under this convention."
    ],
    quiz: {"prompt":"Why are leaf links especially useful in a B+ tree?","choices":["They let a range query continue sequentially after locating its first entry","They make every lookup constant time","They eliminate all internal nodes"],"correct":0,"why":"The initial search follows the index down to one leaf. Successive entries can then be read by walking leaf links."}
  },
  89: {
    sections: [
      ["Represent a partition with parent pointers","Start with one rooted tree per item and each root pointing to itself. Find follows parents to the root. Two items belong to the same set exactly when their roots agree. Union first finds both roots, then links one root to the other. Linking arbitrary internal nodes can detach an existing subtree."],
      ["Use both speedups","Union by size attaches the smaller tree under the larger one. Each increase in an item’s depth then requires its containing set to at least double. Path compression changes the parent of each visited node to the discovered root. These updates preserve membership even though the forest shape changes. The near-constant cost is an amortised guarantee across operations."]
    ],
    problem: "Items 1–5 begin separately. Apply union(1,2), union(3,4), union(1,3), then find(4). Break size ties in favour of the smaller root. What does compression change?",
    steps: [
      "The first two operations attach 2 under 1 and 4 under 3. The two resulting trees have equal size.",
      "The third operation attaches root 3 under 1. Before compression the path from 4 is 4 → 3 → 1.",
      "Find returns 1 and rewires 4 directly to 1. The two remaining components are {1,2,3,4} and {5}."
    ],
    quiz: {"prompt":"An undirected graph starts with seven isolated vertices. Four successful unions connect previously distinct components. How many components remain?","choices":["4","3","2"],"correct":1,"why":"Each successful union reduces the component count by one. An edge within a component would not reduce it."}
  },
  90: {
    sections: [
      ["Choose by the operation being tested","A matrix uses one row and column per vertex. Testing one directed edge is constant time, but listing all outgoing neighbours scans an entire row. An adjacency list enumerates the stored neighbours of a vertex in time proportional to its degree. With an unsorted ordinary list, testing a single edge may require scanning that list."],
      ["Read directed and weighted graphs","For an unweighted directed matrix where row $u$ is the source, a row sum gives outdegree and a column sum gives indegree. An undirected matrix is symmetric. In a weighted matrix a zero-cost edge is legal, so use a distinct absent-edge marker when needed. To transpose a directed graph reverse every edge."]
    ],
    problem: "A simple undirected graph has 8 vertices and 13 edges. Compare an adjacency matrix and an adjacency list, then find the number of missing edges required to make the graph complete.",
    steps: [
      "The full adjacency matrix contains $8^2=64$ cells. There are two entries equal to 1 per edge, giving 26 ones.",
      "An ordinary adjacency list needs eight list heads and 26 neighbour entries. Ignore representation-specific pointer widths when counting entries.",
      "The complete graph has $8(7)/2=28$ edges. Subtract 13 to obtain 15 missing edges."
    ],
    quiz: {"prompt":"For a directed graph with 18 edges, what is the sum of all indegrees plus all outdegrees?","choices":["36","9","18"],"correct":0,"why":"Each directed edge contributes one to a source outdegree and one to a destination indegree."}
  },
  91: {
    sections: [
      ["Trace the frontier","BFS marks a vertex when it enters the queue and records its parent on first discovery. This prevents duplicate enqueues and yields shortest paths by edge count. Recursive DFS marks on entry and completes a child’s entire branch before proceeding to the next neighbour. A stack implementation must respect the required visit order."],
      ["Pick the right application","BFS finds minimum hops in an unweighted graph. DFS can identify connected components in undirected graphs, detect a back edge to an active ancestor in a directed graph, and generate reverse finishing order for topological sorting of a DAG. A traversal from a single start reaches only vertices accessible from it. Full traversal with a matrix scans $V$ entries per row."]
    ],
    problem: "Use directed edges A→B, A→C, B→D, B→E, C→E and D→F. Visit neighbours alphabetically. Compare BFS with recursive DFS starting at A.",
    steps: [
      "After A, the BFS queue holds B, C. Processing B adds D, E. Processing C sees E already marked. D adds F, giving order A B C D E F.",
      "DFS follows A → B → D → F. It returns to B to visit E, then returns to A to visit C. The order is A B D F E C.",
      "The BFS parent of E is B because B discovered it first. The alternative route through C also has two edges, so shortest paths need not be unique."
    ],
    quiz: {"prompt":"Which structure stores the pending vertices of a standard iterative breadth-first traversal?","choices":["LIFO stack","Max-heap","FIFO queue"],"correct":2,"why":"Processing the oldest pending vertex first keeps successive distance layers in order."}
  },
  92: {
    sections: [
      ["Keep the search interval consistent","With inclusive bounds, begin with low 0 and high $n-1$, and continue while low is at most high. If the midpoint is too small move low to mid + 1, otherwise move high to mid − 1 after ruling out equality. With half-open bounds the high endpoint is excluded and the update rules change."],
      ["Adapt binary search to duplicates","Ordinary binary search may stop at any equal element. To find the first occurrence, record a match and continue searching to its left. To find the last, continue to its right. With inclusive bounds and $n>0$, the worst-case number of midpoint probes for ordinary search is $\\lfloor\\log_2 n\\rfloor+1$."]
    ],
    problem: "Find the first occurrence of 5 in [1, 3, 5, 5, 5, 8, 9] using inclusive zero-based bounds and a midpoint rounded down.",
    steps: [
      "The first midpoint is index 3. Record it as a possible answer and move high to 2.",
      "Now midpoint 1 contains 3, which is too small. Move low to 2. Midpoint 2 holds another 5.",
      "Replace the saved answer by 2 and move high to 1. Low now exceeds high, so return index 2."
    ],
    quiz: {"prompt":"Binary search for a missing key in 31 sorted entries uses at most how many midpoint probes?","choices":["4","5","6"],"correct":1,"why":"The largest remaining intervals have lengths 31, 15, 7, 3 and 1. One probe is made at each of these five lengths."}
  },
  93: {
    sections: [
      ["Recognise an algorithm from a partial array","After one forward bubble pass the largest unsettled key is at the end. Selection sort puts the smallest remaining key at the next prefix position. Insertion sort maintains a sorted prefix of the elements seen so far. A quicksort partition separates values around a pivot but generally leaves both sides internally unsorted."],
      ["Connect the recurrence to the work","Merge sort processes two halves and merges in linear time. A well-balanced quicksort has similar growth, but splitting into zero and $n-1$ repeatedly gives a quadratic sum. Heapsort builds a heap in linear time, then repeatedly extracts a root in logarithmic time. Standard array merge sort uses linear extra space. Heapsort can operate in place."],
      ["Check stability with tagged values","Label equal keys by their starting positions. A stable algorithm preserves that order. Insertion and bubble sort remain stable when equal elements do not cross. During a merge take the left entry first on a tie. The long swap used by ordinary selection sort can reverse equivalent keys."]
    ],
    problem: "Sort [4a, 2, 4b, 1] by ordinary selection sort, choosing the minimum of the remaining suffix. Does the initial order of the two 4s survive?",
    steps: [
      "The first minimum is 1. Swap it with 4a to get [1, 2, 4b, 4a].",
      "The next suffix already starts with 2. The equal 4s need no further exchange when the first minimum is selected.",
      "The final value order is correct, but 4b precedes 4a. The first long swap supplies a counterexample to stability."
    ],
    quiz: {"prompt":"Which of these comparison sorts guarantees $O(n\\log n)$ worst-case time and uses constant auxiliary space in its standard iterative, in-place implementation?","choices":["Quicksort","Ordinary array merge sort","Heapsort"],"correct":2,"why":"Repeatedly exchanging the heap root with the last active item and sifting down bounds each removal by logarithmic time."}
  },
  94: {
    sections: [
      ["Distinguish collisions from duplicate keys","Different keys can map to the same initial bucket. Separate chaining keeps a collection at each bucket, so its load factor can exceed 1. Open addressing keeps one entry per slot and searches an alternative sequence. Insertion needs a free or reusable slot unless an existing key is being updated."],
      ["Predict the probe path","Linear probing visits adjacent slots and can create long clusters. Quadratic probing uses squared or polynomial offsets and its coverage depends on the table size and constants. Double hashing advances by a key-dependent step. To visit every slot, the step must be relatively prime to the table length. A deleted marker lets lookup continue to later entries."]
    ],
    problem: "A table with indices 0–6 places 10, 17 and 24 by linear probing with initial index key modulo 7. Remove 17 and then look up 24. Which slots are inspected?",
    steps: [
      "All three keys start at 3. They occupy slots 3, 4 and 5 in insertion order.",
      "Deleting 17 leaves a deleted marker at 4. Looking for 24 first examines 3, whose key is 10, then 4, whose marker says to continue.",
      "Slot 5 contains 24, so the search succeeds after three probes. Treating slot 4 as never used would incorrectly stop the search early."
    ],
    quiz: {"prompt":"A table has 12 slots. Which fixed step visits every slot before repeating?","choices":["5","4","6"],"correct":0,"why":"A step of 5 is coprime to 12. The other steps revisit their starting slots after only three or two jumps."}
  },
};
