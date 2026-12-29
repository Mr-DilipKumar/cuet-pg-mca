'use strict';
// Each lesson has 1-based syllabus IDs and question numbers for 2024, 2025 and
// 2026, in that order. Assign each question to one primary skill, even if the
// archive's broad unit tag or a multi-part question spans several skills.
const CUET_PLAN = (() => {
  function ids(year, numbers) { return numbers.map(n=>year+'-'+n); }
  function lesson(title, syllabus, papers, extra, steps, review){
    const recent=papers.flatMap((ns,i)=>ids(2024+i,ns));
    const practice=[...ids(2024,papers[0]),...ids(2025,papers[1]),...ids(2023,extra[1]),...ids(2022,extra[0])];
    return {title,syllabus,recent,practice,steps,review};
  }
  function checkpoint(title,questions,steps,review){
    return {title,practice:questions,steps,review,timed:true};
  }
  const paper=year=>ids(year,Array.from({length:75},(_,i)=>i+1));
  const days=[
    // Week 1
    lesson('Logic gates & Boolean algebra',[49,50,51],
      [[68,71],[63,73,75],[65,66,71,74]],[[57,62,65,90],[56,82,83]],[
        ['Truth tables','Write all four input pairs for AND, OR and XOR. Invert the outputs to get NAND, NOR and XNOR.'],
        ['Boolean identities','Apply De Morgan’s laws and absorption. Build AND and OR using only NAND gates.'],
        ['Karnaugh maps','Plot a three-variable function in Gray code order. Group adjacent ones, including wraparound pairs.']
      ],'Simplify one expression twice, using identities and a K-map. Check that the truth tables agree.'),
    lesson('Combinational & sequential circuits',[52,53,54,55,56,57],
      [[66,72,75],[66,68,69,72],[64,67,68,69,70,72,73]], [[],[63]],[
        ['Adders and subtractors','Derive sum, carry, difference and borrow. Compare a half adder with a full adder.'],
        ['Data selection','Trace a decoder, encoder, MUX and demultiplexer. Count the select lines and sketch a 4-to-1 MUX.'],
        ['State and storage','Trace SR, JK, D and T flip-flops through clock edges. Contrast registers, counters and combinational ICs.']
      ],'Draw the next-state table for JK from memory. Explain how a toggle changes a counter.'),
    lesson('Matrices & progressions',[14,15,11,12,13],
      [[16,22,25],[21,22,25],[22,30,31,34,37,38]],[[36,55],[36,80]],[
        ['Determinants','Use row operations on a 3 × 3 determinant. Track which operations change its value or sign.'],
        ['Matrix operations','Check dimensions before multiplying. Find a 2 × 2 inverse and verify it by multiplication.'],
        ['AP, GP and HP','Compare successive differences, ratios and reciprocals. Find missing terms and sums of finite series.']
      ],'List the conditions for an inverse and for an infinite geometric sum. Write one counterexample to each.'),
    lesson('Processes & CPU scheduling',[59,60,61,62,65],
      [[52],[36,40,46],[41,42,43,44]], [[],[]],[
        ['Processes and system calls','Draw the ready, running and blocked states. Trace how many processes a short sequence of fork calls creates.'],
        ['Threads and IPC','Compare process and thread resources. Explain shared memory, message passing and context switches.'],
        ['CPU scheduling','Draw Gantt charts for FCFS, shortest job, priority and round robin. Compute waiting and turnaround times.']
      ],'Repeat a scheduling example with a smaller time quantum. Check every arrival and completion time.'),
    lesson('Synchronization & deadlocks',[63,64,67,68,69],
      [[48,49,50,53],[37,41,42,43,48],[45,46,49,51]], [[],[]],[
        ['Critical sections','Trace two processes updating a shared counter. Check mutual exclusion, progress and bounded waiting.'],
        ['Locks and semaphores','Write the order of wait and signal operations for a bounded buffer. Trace conflicting operations in a schedule.'],
        ['Deadlock and safety','List the four deadlock conditions. Use allocation, maximum demand and available resources to find a safe sequence.']
      ],'Run Banker’s algorithm again after one resource request. Explain the difference between unsafe and deadlocked states.'),
    lesson('Number series & coding',[95,96,98],
      [[1,2,12,14],[1,2,4,9,10,14],[1,5,12,20]],[[18,35],[]],[
        ['Number patterns','Test differences, ratios, squares and alternating steps. Check your rule on every known term.'],
        ['Letter sequences','Number the alphabet, then inspect jumps and paired positions. Separate alternating subsequences.'],
        ['Codes and missing entries','Build a letter-to-symbol table from common examples. Test row and column rules on a number grid.']
      ],'Write down the first clue you missed for each wrong answer. Re-solve the two slowest patterns without notes.'),
    checkpoint('Week 1 recall test',
      [...ids(2024,[68,72,16,52,49,2,71,75,22,48,14]),...ids(2025,[36,46,41,9])],[
        ['Recall first','Without notes, reproduce a gate table, a scheduling chart, two progression formulas and the deadlock conditions.'],
        ['Take the 18-minute test','Answer 15 questions from days 1–6. Skip any question that takes more than 90 seconds on the first pass.'],
        ['Correct and repeat','Compare wrong and skipped questions with the solutions. Rework one example from each weak topic.']
      ],'Pick two errors to retry on Day 14. Note whether the issue was a missing concept, a misread condition or time pressure.'),
    // Week 2
    lesson('Virtual memory, files & I/O',[70,71,72,66,73],
      [[46,47,51,54,55],[38,39,44,45,47],[47,48]], [[],[65,98]],[
        ['Memory allocation','Compare contiguous allocation, paging and segmentation. Split a logical address into page number and offset.'],
        ['Virtual memory','Trace FIFO, LRU and optimal replacement for one reference string. Convert all time units before calculating access time.'],
        ['Files and devices','Sketch file allocation and directories. Compare drivers, interrupts, disk seek time and disk scheduling policies.']
      ],'Count page faults a second time. Circle every reference that was a hit, then explain which page was evicted.'),
    lesson('Algebra & equations',[6,7,10,8,9],
      [[18,19,23,24,42],[23,24],[]],[[21,70],[44,50,62]],[
        ['Simplification','Expand and factor common identities. Solve an inequality and check when its direction reverses.'],
        ['Indices and logarithms','Reduce powers to a common base. Check domains before applying log rules.'],
        ['Equations and roots','Solve a simultaneous system by elimination, then use the discriminant and relations between roots for quadratics.']
      ],'Substitute each proposed root back into the original equation. Keep a short list of excluded values.'),
    lesson('Limits & differentiation',[25,26,27,28,29],
      [[35,36,37,39,40,41],[31,32,35],[28,29,35,40]],[[41],[27,40]],[
        ['Limits and continuity','Check the domain and range. Try substitution, factoring and rationalisation. Compare one-sided limits with the value at a breakpoint.'],
        ['Differentiation','Use the product, quotient and chain rules. Compute a slope from a parametric curve.'],
        ['Geometry and extrema','Write tangent and normal equations. Check derivative signs around stationary points and test endpoints.']
      ],'Sketch a discontinuous function and a continuous function with a corner. Explain which limits and derivatives exist.'),
    lesson('Analogies & classification',[97,100],
      [[6,13],[3,8,12,13],[2,3,8,13,15]],[[26],[19,20,91]],[
        ['Word pairs','State the relationship in a sentence. Preserve the direction when testing the answer pairs.'],
        ['Letter and number pairs','Try a fixed shift, a reversal or a simple arithmetic rule. Verify it using a second pair.'],
        ['Odd one out','Find a property shared by all but one option. Check that it excludes exactly one choice.']
      ],'For every incorrect analogy, write the precise relationship. Reject a second plausible answer explicitly.'),
    lesson('Arrays, lists, stacks & queues',[75,76,80,77,78,81,82],
      [[57,59,61],[61],[52,55,59,63]], [[],[]],[
        ['Arrays and sparse matrices','Calculate array length with nonzero lower bounds. Compare row-major addresses with a sparse triplet representation.'],
        ['Linked lists and queues','Trace insertion and deletion on singly, doubly and circular lists. Update front and rear in a circular queue.'],
        ['Stacks and calls','Convert infix to postfix, evaluate it, then trace a recursive call stack. Compare passing a value with passing a reference.']
      ],'Trace one operation on an empty structure and one on a single-element structure. Check the boundary conditions.'),
    lesson('Trees, heaps & search trees',[83,84,85,86,87,88,79],
      [[56,58,60,62],[52,58,62],[54,62]], [[],[]],[
        ['Tree structure','Sketch a tree and a forest. Visit a binary tree in preorder, inorder and postorder, then mark the threads.'],
        ['Search trees','Insert and delete keys in a BST. Practise the four AVL rotation cases and compare B, B+ and B* trees.'],
        ['Heaps and priority queues','Build a heap from an array. Remove the root, restore the heap and compare its order with a BST.']
      ],'Reconstruct a small tree from two traversals. Check the answer by producing the third traversal.'),
    checkpoint('Two-week mixed test',
      [...ids(2024,[46,18,37,6,59,60,54,23,41,13,61,62,68,72,16,52,49,2]),...ids(2025,[38,24,35,8,61,58,63])],[
        ['Recall the weak spots','Retry the two errors you saved on Day 7. Sketch a page table and a binary tree from memory.'],
        ['Take the 30-minute test','Solve 25 questions across both weeks. Use the palette to flag lengthy calculations for a second pass.'],
        ['Analyse the result','Check wrong and skipped items by subject. Recreate the solution before comparing it with the explanation.']
      ],'Write a three-item revision list for the next week. Include at least one question you got right by guessing.'),
    // Week 3
    lesson('Graphs & traversal',[89,90,91],
      [[64],[50,51,55,57],[53,57,58,61]], [[],[]],[
        ['Graph representation','Convert a graph to an adjacency list and a matrix. Compare space usage on sparse and dense graphs.'],
        ['BFS and DFS','Trace the queue for breadth-first search and the stack for depth-first search. Choose a fixed neighbour order.'],
        ['Applications','Use disjoint sets to detect a cycle. Match common algorithms to spanning trees, topological order and paths.']
      ],'Draw a disconnected graph. Count the traversal starts needed to visit all vertices and state the running time.'),
    lesson('Coordinates, lines & circles',[16,17,18,19,20,21],
      [[28,29,30,33,34],[27,28,29],[25,36]],[[43,45],[11,38,47]],[
        ['Points and distances','Apply the distance and section formulas. Use triangle area to test whether three points are collinear.'],
        ['Lines','Convert slope, intercept and general forms. Find intersections, parallel distances and the angle between a pair of lines.'],
        ['Circles','Complete the square to locate centre and radius. Compare the distance between centres with the sum and difference of radii.']
      ],'Sketch each line or circle before calculating. Check a vertical line separately, since its slope is undefined.'),
    lesson('Searching, sorting & hashing',[92,93,94],
      [[63,65],[53,54,56,59,60],[56,60]], [[],[]],[
        ['Search and complexity','Trace linear and binary search. Compare growth rates and simple recurrences by counting operations.'],
        ['Sorting','Run one pass of bubble, selection, insertion, quick, merge and heap sort. Compare stability and worst-case time.'],
        ['Hashing','Use a small hash table to trace separate chaining and linear probing. Track collisions and the load factor.']
      ],'Rebuild your complexity table without notes. For each algorithm, give one input that produces its worst case.'),
    lesson('Sets & counting',[1,2,3,4,5],
      [[21,26,27],[16,17,18,19],[21,39]],[[37,61,76,91],[84]],[
        ['Sets and operations','Switch between roster and set-builder forms. Shade union, intersection, difference and symmetric difference.'],
        ['Cardinality','Fill the centre of a three-set Venn diagram first. Use inclusion–exclusion to find exactly one and at least one.'],
        ['Counting','Decide whether order matters. Apply sum and product rules before using permutations or combinations.']
      ],'Turn one selection question into an arrangement question. Explain precisely why the number of outcomes changes.'),
    lesson('Figures, directions & relationships',[101,102,103],
      [[7,8,9,11],[5,7,15],[6,7,16,18,19]],[[16,30,34],[17,18]],[
        ['Visual reasoning','Compare rotation, reflection and shading. Trace a figure through a matrix one feature at a time.'],
        ['Relationships','Draw a family tree for coded relationships. Track generation and direction before inferring a link.'],
        ['Ordering and direction','Use a row of slots for seating and ranking, then a small coordinate grid for turns and distances.']
      ],'Redo one visual question with a labelled sketch. Write down which constraint eliminated the last wrong choice.'),
    lesson('Integration & area',[30,31,32,33,34],
      [[38,43,44,45],[33],[23,26]],[[42],[48,79]],[
        ['Substitution and parts','Identify the inner function and its derivative. For a product, choose which factor to differentiate.'],
        ['Partial fractions','Factor the denominator, split a rational function and solve for its coefficients. Differentiate to verify.'],
        ['Definite integrals and area','Use symmetry, update limits after substitution and split the interval at intersections or sign changes.']
      ],'Compare signed integral and geometric area for a curve crossing the x-axis. Redo one problem with a sketch.'),
    checkpoint('2024 paper rehearsal',paper(2024),[
        ['Set a baseline','Use the whole 2024 paper, including questions you have seen. Label unfamiliar topics separately from mistakes.'],
        ['Sit the 90-minute paper','Allow 35 minutes for direct questions, 40 for calculations and 15 for checking flagged answers.'],
        ['Review for 30 minutes','Record marks, attempts and accuracy. Separate missing concepts from calculation slips and unanswered questions.']
      ],'Identify your slowest subject and choose one question from it to revisit before the next paper.'),
    // Week 4
    lesson('Number systems & arithmetic',[42,43,44,47,45,46],
      [[67,69],[65,67,70,71],[]],[[59,63,64],[57,58,92]],[
        ['Bases and character codes','Convert binary, octal, decimal and hexadecimal values. Relate the number of bits to the number of possible symbols.'],
        ['Signed arithmetic','Represent negative numbers in both complement systems. Trace addition, subtraction, multiplication and division at fixed width.'],
        ['Precision and errors','Separate sign, exponent and fraction bits. Compare fixed and floating point, then check parity and Hamming distance.']
      ],'Predict the signed and unsigned ranges of an 8-bit word. Check overflow using two examples.'),
    lesson('Parabola, ellipse & hyperbola',[22,23,24],
      [[31,32],[26,30],[24,32]], [[],[39,46]],[
        ['Recognise the conic','Complete squares to identify the standard form. Locate the centre or vertex before finding other parameters.'],
        ['Parabola','Find focus, directrix and latus rectum. Sketch horizontal and vertical cases.'],
        ['Ellipse and hyperbola','Compare axes and eccentricity. Locate foci and draw the asymptotes of a hyperbola.']
      ],'Start with a blank page and draw the three conics. Label each with its standard equation and focal relation.'),
    lesson('Syllogisms & verbal reasoning',[104,105,106],
      [[5,10],[],[4,9,10,11]],[[68,81,88,89,98],[16]],[
        ['Syllogisms','Use Venn diagrams to test all, some and no statements. Look for a counterexample before accepting a conclusion.'],
        ['Arguments and inference','Separate facts from assumptions. Order sentences by logical dependency and identify what must follow.'],
        ['Assertion and reason','Evaluate each statement independently, then check whether the reason actually explains the assertion.']
      ],'Write an example where both statements are true but one does not explain the other.'),
    lesson('CPU, memory & system software',[48,58,74],
      [[70,73,74],[49,64,74],[50,75]],[[72,79],[64,70,77]],[
        ['CPU architecture','Trace fetch, decode and execute. Identify the roles of the program counter, instruction and address registers.'],
        ['Memory hierarchy','Compare cache, RAM and ROM. Calculate address and data lines for a given memory capacity.'],
        ['Operating system families','Compare DOS, UNIX and Windows. Relate shells, kernels and device drivers to a file read.']
      ],'Draw the path from a CPU request to memory and back. Annotate each register and bus involved.'),
    lesson('Probability & statistics',[35,36,37,38,39,40,41],
      [[17,20],[20,34],[27,33]],[[38,56,78],[28,35,66]],[
        ['Sample spaces','List possible outcomes and use complements. Check whether events are mutually exclusive or independent.'],
        ['Conditional probability','Use a two-way table or tree for dependent events. Reverse a conditional probability with Bayes’ theorem.'],
        ['Statistics','Find mean, median and mode from a frequency table. Compute range, mean deviation, variance and standard deviation.']
      ],'Add a constant to every observation. Predict how the mean and variance change, then check by calculation.'),
    lesson('Numerical problem solving',[99],
      [[3,4,15],[6,11],[14,17]],[[19,22,23],[13,43]],[
        ['Translate the question','Identify the unknown and write a single equation for a ratio, percentage or scoring problem.'],
        ['Find the rule','Check number grids and related number pairs using arithmetic, powers and digit operations.'],
        ['Operator substitution','Replace the symbols before evaluating. Respect the order of operations and estimate the result.']
      ],'Revisit your Day 21 mistakes. Prepare a single page of formulas, common traps and steps you tend to skip.'),
    checkpoint('2025 paper rehearsal',paper(2025),[
        ['Prepare the second run','Review the pacing note from Day 21. Keep the formula sheet closed once the timer starts.'],
        ['Sit the 90-minute paper','Retake the 2025 questions together under test conditions. Mark uncertain answers for review.'],
        ['Review for 30 minutes','Compare accuracy and skips by subject with Day 21. Identify one useful change to your exam order.']
      ],'Write down the three errors most likely to cost you marks again. Correct them before the final mock.'),
    // Final two days
    checkpoint('2026 full mock',paper(2026),[
        ['Recreate exam conditions','The daily sets have held this paper back. Silence notifications and use a clean sheet for calculations.'],
        ['Sit the 90-minute paper','Use your chosen subject order. Move past long calculations on the first pass and leave a final checking window.'],
        ['Review for 30 minutes','Read the analysis for wrong and skipped questions. Identify the two concepts that cost the most marks.']
      ],'Re-solve the most expensive errors without looking at the options. Keep a short list for tomorrow.'),
    {title:'Final revision & error review',steps:[
        ['Review your mistakes','Start with missed questions from the final mock. Explain why each wrong option failed before rechecking the answer.'],
        ['Recall the essentials','Draw a K-map, a page replacement trace and a BST. Write determinant, derivative, integration and conic formulas from memory.'],
        ['Finish with reasoning','Check a series, an analogy and a syllogism. Review your pacing plan and stop after the recap.']
      ],review:'Keep only the formulas and reminders you still need on one page. Leave new topics for another study cycle.'}
  ];
  return days.map((item,i)=>({...item,day:i+1}));
})();

// The last day uses the learner's own missed questions, then a short set if
// they have no mistakes saved. Never change the stored answers to build a set.
function planPractice(item){
  if(item.practice)return item.practice;
  const missed=new Set();
  const mock=read('history',[]).find(a=>a.planDay===29);
  if(mock)for(const id of mock.ids){
    if(mock.answers[id]!==questions.get(id)?.answer)missed.add(id);
  }
  const saved=read('answers',{});
  for(const lesson of CUET_PLAN.filter(d=>d.syllabus)){
    for(const id of lesson.practice){
      if(Number.isInteger(saved[id])&&saved[id]!==questions.get(id).answer)missed.add(id);
    }
  }
  return missed.size?[...missed].slice(0,12):[1,2,3,4,5,6,8,10,11,13,16,24].map(day=>CUET_PLAN[day-1].practice[0]);
}
