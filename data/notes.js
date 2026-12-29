'use strict';
// Keys follow the 1-based ids in the CUET-PG syllabus. Each note includes
// a title, explanation, key rule, question, solution and common pitfall.
const CUET_NOTES = {
  1:[
    "Sets & subsets",
    "A set collects distinct objects. A roster lists them, while set-builder notation gives a membership rule. Every element of a subset must belong to the parent set.",
    "An $n$-element set has $2^n$ subsets and $2^n-1$ proper subsets. Each element can be included or left out.",
    "How many subsets does $\\{1,1,2,3\\}$ have?",
    "The duplicate 1 contributes no new element. The three distinct elements give $2^3=8$ subsets, including the empty set.",
    "$\\varnothing$ has zero elements. The set $\\{\\varnothing\\}$ has one."
  ],
  2:[
    "Operations on sets",
    "Union accepts an element from either set, intersection needs both, and difference keeps elements in the first set only. A complement is taken relative to a specified universe.",
    "$A\\triangle B=(A\\cup B)\\setminus(A\\cap B)$. De Morgan’s law gives $(A\\cup B)^c=A^c\\cap B^c$.",
    "Find the symmetric difference of $\\{1,2,4\\}$ and $\\{2,3,4\\}$.",
    "The union is $\\{1,2,3,4\\}$ and the overlap is $\\{2,4\\}$. Removing the overlap leaves $\\{1,3\\}$.",
    "Difference depends on the order of the two sets. Symmetric difference does not."
  ],
  3:[
    "Cardinality & Venn diagrams",
    "For two sets, subtract the overlap once because adding the two totals counts it twice. For three sets, add the triple intersection back after subtracting all pairwise intersections.",
    "$|A\\cup B|=|A|+|B|-|A\\cap B|$. For three sets, use singles minus pairs plus the triple.",
    "Of 60 students, 34 know C, 26 know Java and 11 know both. How many know neither?",
    "The union contains $34+26-11=49$. Its complement contains $60-49=11$.",
    "An inclusive pairwise intersection in a three-set diagram also contains those in all three sets. Fill the centre first."
  ],
  4:[
    "Counting choices",
    "Add the sizes of mutually exclusive cases. Multiply choices for successive stages when the number of options at each stage is fixed across earlier choices. Split into cases when it varies.",
    "Total outcomes for fixed choice counts $=m_1m_2\\cdots m_k$. For “at least one”, try total minus none.",
    "How many three-digit even numbers use 1, 2, 3, 4 without repetition?",
    "Choose the final digit first, either 2 or 4. The hundreds digit has 3 choices and the tens digit 2. Total $=2\\cdot3\\cdot2=12$.",
    "A leading zero is allowed in a code but cannot start a three-digit number."
  ],
  5:[
    "Permutations & combinations",
    "A permutation assigns positions. A combination chooses members without assigning roles. Divide ordered arrangements by the number of ways to reorder the chosen members.",
    "Without replacement, $P(n,r)=n!/(n-r)!$ and $\\binom nr=P(n,r)/r!$. For identical repeats divide $n!$ by each repetition factorial.",
    "How many ways can six students form a pair and then select one of that pair as captain?",
    "Choose the pair in $\\binom62=15$ ways. Either member can captain, so $15\\cdot2=30$.",
    "If a role or position changes the outcome, a combination alone undercounts it."
  ],
  6:[
    "Algebra & inequalities",
    "Simplify common factors, retain the original domain and isolate the variable. For a product or quotient inequality, split the number line at each zero and undefined point.",
    "Multiplying or dividing an inequality by a negative number reverses its direction. Also, $|x|<a$ means $-a<x<a$ for $a>0$.",
    "Solve $(x-2)/(x+1)>0$.",
    "The critical values are $-1$ and $2$. Both factors have the same sign for $x<-1$ or $x>2$. Neither endpoint is included.",
    "Multiplying through by an expression of unknown sign can lose an entire interval."
  ],
  7:[
    "Expansion & factorisation",
    "Look for a common factor, a difference of squares or a perfect square before expanding everything. Factoring exposes roots and cancellations.",
    "$a^2-b^2=(a-b)(a+b)$, $(a\\pm b)^2=a^2\\pm2ab+b^2$ and $a^3-b^3=(a-b)(a^2+ab+b^2)$.",
    "Simplify $(x^3-8)/(x-2)$ and state the restriction.",
    "Factor the numerator as $(x-2)(x^2+2x+4)$. Cancel the common factor to get $x^2+2x+4$ for $x\\ne2$.",
    "A cancelled denominator still excludes its original zero."
  ],
  8:[
    "Simultaneous equations",
    "Elimination removes one variable by combining equations. For two linear equations, the determinant tells you whether the lines intersect uniquely.",
    "For $ax+by=e$ and $cx+dy=f$, let $D=ad-bc$. If $D\\ne0$, then $x=(ed-bf)/D$ and $y=(af-ec)/D$.",
    "Solve $2x+y=7$ and $x-y=2$.",
    "Add the equations to obtain $3x=9$, so $x=3$. Substitute in the second equation to get $y=1$.",
    "When $D=0$, compare the constants too. The system can be inconsistent or have infinitely many solutions."
  ],
  9:[
    "Quadratic roots",
    "For $ax^2+bx+c=0$ with $a\\ne0$, the discriminant decides whether the roots are distinct real, equal real or a non-real conjugate pair for real coefficients.",
    "$D=b^2-4ac$, $x=(-b\\pm\\sqrt D)/(2a)$. If the roots are $\\alpha,\\beta$, then $\\alpha+\\beta=-b/a$ and $\\alpha\\beta=c/a$.",
    "For $2x^2-5x+2=0$, find the sum of the squares of its roots.",
    "Use $(\\alpha+\\beta)^2-2\\alpha\\beta$. The result is $(5/2)^2-2(1)=17/4$.",
    "Use the negative sign in the sum of roots. A zero discriminant gives a repeated root."
  ],
  10:[
    "Indices & logarithms",
    "A logarithm is the exponent needed to reach a positive number from a positive base other than 1. Convert products to sums to simplify equations.",
    "$a^ma^n=a^{m+n}$, $\\log_b(xy)=\\log_bx+\\log_by$, and $\\log_bx=\\ln x/\\ln b$.",
    "Solve $\\log_2(x-1)+\\log_2(x+1)=3$.",
    "Both arguments must be positive, so $x>1$. Combine the logs to get $x^2-1=8$. Only $x=3$ satisfies the domain.",
    "There is no rule that splits the logarithm of a sum into a sum of logarithms."
  ],
  11:[
    "Arithmetic progression",
    "An AP adds a constant difference $d$. Subtract consecutive terms to test the pattern, then count how many steps separate the given terms.",
    "$a_n=a+(n-1)d$ and $S_n=\\frac n2[2a+(n-1)d]=\\frac n2(a+a_n)$.",
    "What is the sum of the first 12 terms of $5,8,11,\\ldots$?",
    "The last term is $5+11(3)=38$. Pair the first and last terms to obtain $S_{12}=6(5+38)=258$.",
    "There are $n-1$ jumps from the first term to the nth term."
  ],
  12:[
    "Geometric progression",
    "A GP multiplies each term by a common ratio $r$. A negative ratio alternates signs. A nonzero infinite GP has a finite sum only when $|r|<1$.",
    "$a_n=ar^{n-1}$. For $r\\ne1$, $S_n=a(1-r^n)/(1-r)$. When $|r|<1$, $S_\\infty=a/(1-r)$.",
    "Find the infinite sum $12-6+3-1.5+\\cdots$.",
    "Here $a=12$ and $r=-1/2$. The sum is $12/(1+1/2)=8$.",
    "At $r=1$, use the finite sum $na$. The usual fraction would divide by zero."
  ],
  13:[
    "Harmonic progression",
    "Nonzero terms form an HP when their reciprocals form an AP. Work entirely in the reciprocals until the final step.",
    "If $1/a_n=A+(n-1)d$, then $a_n=1/[A+(n-1)d]$. For positive $x,y$, their harmonic mean is $2xy/(x+y)$.",
    "Find the fourth term of $1/3,1/7,1/11,\\ldots$ in HP.",
    "The reciprocal sequence is $3,7,11,\\ldots$. Its fourth term is $15$, giving $1/15$ in the original HP.",
    "An AP sum formula applied to reciprocals gives the sum of reciprocals, not the sum of HP terms."
  ],
  14:[
    "Determinants",
    "A determinant measures signed scaling and detects singularity. Swapping rows flips its sign. Multiplying one row by a scalar multiplies the determinant by that scalar. Adding a multiple of another row preserves it.",
    "For a triangular matrix, multiply the diagonal. For square matrices, $\\det(AB)=\\det(A)\\det(B)$ and $\\det(kA)=k^n\\det(A)$ for order $n$.",
    "If a $3\\times3$ matrix has determinant 4, what is the determinant of twice the matrix after one row swap?",
    "Scaling all three rows gives $2^3(4)=32$. Swapping two rows changes the sign, so the result is $-32$.",
    "A repeated or proportional pair of rows makes the determinant zero."
  ],
  15:[
    "Matrix products & inverses",
    "Multiply rows of the first matrix by columns of the second. An $m\\times n$ matrix times an $n\\times p$ matrix gives an $m\\times p$ result. A square matrix has an inverse exactly when its determinant is nonzero.",
    "For $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, $A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$.",
    "Find the inverse of $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$.",
    "The determinant is $2(1)-1(1)=1$. Exchange the diagonal entries and negate the off-diagonal entries to get $\\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix}$.",
    "Order matters. For invertible matrices, $(AB)^{-1}=B^{-1}A^{-1}$."
  ],
  16:[
    "Distance & midpoint",
    "A displacement has a horizontal component and a vertical component. Their squared lengths add by Pythagoras. Average the coordinates to locate the midpoint.",
    "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$ and $M=((x_1+x_2)/2,(y_1+y_2)/2)$.",
    "Find the distance and midpoint between $(-2,1)$ and $(4,9)$.",
    "The changes are 6 and 8. Distance $=\\sqrt{36+64}=10$. The midpoint is $(1,5)$.",
    "For comparing lengths you can compare squared distances and skip the square roots."
  ],
  17:[
    "Section formula & collinearity",
    "An internal division point is a weighted average of the endpoints. Three points lie on a line if the triangle they form has zero signed area.",
    "For $AP:PB=m:n$, $P=(nA+mB)/(m+n)$ coordinate by coordinate. Test collinearity using $(x_B-x_A)(y_C-y_A)=(y_B-y_A)(x_C-x_A)$.",
    "Divide the line segment from $(1,2)$ to $(7,8)$ internally in the ratio $1:2$.",
    "Take one third of the displacement $(6,6)$ from the first endpoint. This gives $(3,4)$.",
    "The endpoint closer to the division point receives the larger weight. Avoid slope division when the line is vertical."
  ],
  18:[
    "Slope & straight lines",
    "Slope measures vertical change per unit horizontal change. Use point-slope form for a known point and slope. Use intercept form when the axes intercepts are supplied.",
    "$y-y_1=m(x-x_1)$, $m=(y_2-y_1)/(x_2-x_1)$ and $x/a+y/b=1$ for nonzero intercepts $a,b$.",
    "Which line passes through $(2,3)$ and is perpendicular to $y=2x+7$?",
    "The required slope is $-1/2$. Substitute the point to obtain $y-3=-(x-2)/2$, or $x+2y=8$.",
    "Vertical lines have undefined slope. A horizontal line through $(a,b)$ has equation $y=b$."
  ],
  19:[
    "Intersections & parallel lines",
    "Solve two line equations simultaneously to find a common point. For parallel lines, first scale both equations to the same coefficients of $x$ and $y$.",
    "Distance from $(u,v)$ to $ax+by+c=0$ is $|au+bv+c|/\\sqrt{a^2+b^2}$. Between parallel lines use $|c_1-c_2|/\\sqrt{a^2+b^2}$.",
    "Find the distance between $3x+4y-5=0$ and $6x+8y+10=0$.",
    "Halve the second equation. The constants are now $-5$ and $5$. Their absolute difference is 10, and the normal length is 5. Distance $=2$.",
    "Using unmatched coefficients in the distance formula produces a scale-dependent answer."
  ],
  20:[
    "Pairs of lines",
    "A homogeneous quadratic in $x,y$ can represent two lines through the origin. Factor it directly when possible. Substituting $y=mx$ finds the nonvertical slopes.",
    "For $ax^2+2hxy+by^2=0$, solve $bm^2+2hm+a=0$. Distinct real lines require $h^2>ab$. Perpendicular lines have $a+b=0$.",
    "Find the lines represented by $x^2-5xy+6y^2=0$.",
    "Factor to get $(x-2y)(x-3y)=0$. The two lines have slopes $1/2$ and $1/3$.",
    "The coefficient of $xy$ is $2h$. Dividing by $x^2$ may hide a vertical line."
  ],
  21:[
    "Circles",
    "A circle consists of points at a fixed distance from a centre. Complete squares to identify that centre, then compare centre distance with the sum and difference of radii.",
    "For $x^2+y^2+2gx+2fy+c=0$, the centre is $(-g,-f)$ and $r^2=g^2+f^2-c$.",
    "Find the centre and radius of $x^2+y^2-6x+4y-12=0$.",
    "Complete the squares to obtain $(x-3)^2+(y+2)^2=25$. The centre is $(3,-2)$ and radius 5.",
    "For two distinct circles, external tangency requires $d=r_1+r_2$. Internal tangency requires $d=|r_1-r_2|$."
  ],
  22:[
    "Parabolas",
    "A parabola has equal distances to a focus and a directrix. Its eccentricity is 1. The variable appearing to the first power indicates the axis direction.",
    "For $y^2=4ax$ with $a>0$, the focus is $(a,0)$, directrix $x=-a$ and latus rectum length $4a$. Swap coordinates for $x^2=4ay$.",
    "Find the focus of $(y-2)^2=12(x+1)$.",
    "The vertex is $(-1,2)$ and $4a=12$. Move 3 units right from the vertex to reach $(2,2)$.",
    "The coefficient of the linear term is four times the focal distance in standard form."
  ],
  23:[
    "Ellipses",
    "The sum of distances to the two foci is constant. In standard form, the larger denominator identifies the major axis.",
    "For $x^2/a^2+y^2/b^2=1$, $a>b>0$, the foci are $(\\pm c,0)$ where $c^2=a^2-b^2$. Eccentricity $e=c/a$ and latus rectum length $2b^2/a$.",
    "Find the foci and eccentricity of $x^2/9+y^2/25=1$.",
    "The major axis is vertical. With $a=5,b=3$, $c=4$. Thus the foci are $(0,\\pm4)$ and $e=4/5$.",
    "Use the semi-axis lengths in formulas. The denominators are their squares."
  ],
  24:[
    "Hyperbolas & asymptotes",
    "A hyperbola keeps the absolute difference of focal distances constant. The positive squared term indicates the transverse axis.",
    "For $x^2/a^2-y^2/b^2=1$, $c^2=a^2+b^2$, $e=c/a>1$ and the asymptotes are $y=\\pm(b/a)x$.",
    "Find the asymptotes of $(x-2)^2/16-(y+1)^2/9=1$.",
    "Translate to the centre $(2,-1)$ and set the difference of squared terms to zero. This gives $y+1=\\pm3(x-2)/4$.",
    "For a vertical hyperbola, swap the roles of the coordinates before reading off slopes."
  ],
  25:[
    "Limits",
    "A limit describes nearby values. Try substitution first. For $0/0$, factor, rationalise or isolate a known standard limit. At infinity compare the dominant powers.",
    "As $x\\to0$, $\\sin x/x\\to1$, $(e^x-1)/x\\to1$ and $\\ln(1+x)/x\\to1$. Use radians for trigonometric limits.",
    "Evaluate $\\lim_{x\\to0}(\\sqrt{1+3x}-1)/x$.",
    "Multiply by the conjugate above and below. The quotient becomes $3/(\\sqrt{1+3x}+1)$, giving $3/2$.",
    "A two-sided limit exists only when both one-sided limits agree. An indeterminate form needs further work."
  ],
  26:[
    "Continuity",
    "A function is continuous at a point when its value is defined there and agrees with the limit. A hole can be repaired by defining the missing value if both sides approach the same finite number.",
    "At an interior point $a$, check $\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=f(a)$.",
    "For $x\\ne2$ let $f(x)=(x^2-4)/(x-2)$. Which value of $f(2)$ makes it continuous?",
    "Away from 2 the rule reduces to $x+2$. Both sides approach 4, so choose $f(2)=4$.",
    "Differentiability implies continuity. The converse fails at the corner of $|x|$ at zero."
  ],
  27:[
    "Differentiation & chain rule",
    "A derivative is an instantaneous rate of change. Identify products, quotients and nested functions before selecting a rule. For a composite function multiply by the derivative of the inside.",
    "$(uv)'=u'v+uv'$, $(u/v)'=(u'v-uv')/v^2$ and $[f(g(x))]'=f'(g(x))g'(x)$.",
    "Differentiate $x^2\\sin(3x)$.",
    "The product rule gives $2x\\sin(3x)+x^2(\\sin(3x))'$. The chain rule supplies the factor 3, giving $2x\\sin(3x)+3x^2\\cos(3x)$.",
    "For a parametric curve divide $dy/dt$ by $dx/dt$ only where the latter is nonzero."
  ],
  28:[
    "Tangents & normals",
    "A tangent follows the instantaneous direction of a curve. A normal is perpendicular to it at the same point.",
    "At $(a,f(a))$ the tangent has slope $f'(a)$. For finite nonzero tangent slope $m$, the normal has slope $-1/m$. Use $y-f(a)=m(x-a)$ for the tangent.",
    "Find the normal to $y=x^2$ at $x=1$.",
    "The point is $(1,1)$ and the slope of the tangent is 2. The normal is $y-1=-(x-1)/2$.",
    "When a tangent is horizontal the normal is vertical. Write $x=a$ instead of dividing by zero."
  ],
  29:[
    "Maxima & minima",
    "Find interior points where the derivative vanishes or fails to exist. Inspect the derivative on both sides to decide whether the curve changes direction.",
    "A change from positive to negative means a local maximum, and negative to positive means a local minimum. On a closed interval compare all candidates with both endpoints.",
    "A rectangle has perimeter 20. What is the largest possible area?",
    "Write $A=x(10-x)$. Since $A'=10-2x$, the stationary point is $x=5$. The second derivative is $-2$, giving maximum area 25.",
    "A zero first derivative alone does not prove an extremum. At zero, $x^3$ keeps increasing."
  ],
  30:[
    "Integration by substitution",
    "Reverse the chain rule. Pick an inner expression whose derivative also appears in the integrand, then rewrite the whole integral in the new variable.",
    "If $u=g(x)$ and $du=g'(x)\\,dx$, then $\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$.",
    "Evaluate $\\int 2x/(1+x^2)\\,dx$.",
    "Set $u=1+x^2$. Then $du=2x\\,dx$ and the integral is $\\ln|u|+C=\\ln(1+x^2)+C$.",
    "For definite integrals, transform the limits too or return to the original variable before evaluation."
  ],
  31:[
    "Integration by parts",
    "Reverse the product rule. Choose a factor that becomes simpler when differentiated, and make sure you can integrate the other factor.",
    "$\\int u\\,dv=uv-\\int v\\,du$. For a definite integral evaluate the product at both bounds.",
    "Find $\\int xe^x\\,dx$.",
    "Set $u=x$ and $dv=e^x\\,dx$. Then $du=dx$ and $v=e^x$, giving $xe^x-e^x+C$.",
    "The second integral is subtracted. Differentiate your answer to catch a sign or missing factor."
  ],
  32:[
    "Partial fractions",
    "For a rational function, first divide if the numerator degree is at least the denominator degree. Factor the denominator, then introduce unknown numerators and compare coefficients.",
    "A repeated factor $(x-a)^k$ needs terms for every power from 1 to $k$. An irreducible quadratic factor takes a linear numerator $Ax+B$.",
    "Integrate $1/[x(x+1)]$.",
    "Split the integrand as $1/x-1/(x+1)$. Integrate to get $\\ln|x|-\\ln|x+1|+C$ on an interval avoiding the poles.",
    "A single constant numerator over a general irreducible quadratic can miss a necessary term."
  ],
  33:[
    "Definite integrals",
    "If $F'=f$ and $f$ is continuous on the interval, the signed accumulation is the difference between endpoint values of $F$. Symmetry can eliminate most of the work.",
    "$\\int_a^b f(x)\\,dx=F(b)-F(a)$. Reflection gives $\\int_a^b f(x)\\,dx=\\int_a^b f(a+b-x)\\,dx$.",
    "Evaluate $\\int_{-2}^{2}(x^3+x^2)\\,dx$.",
    "The odd cubic contributes zero. The even term contributes $2\\int_0^2 x^2\\,dx=16/3$.",
    "Odd-function cancellation requires symmetric bounds and a well-defined integral. Check for singularities first."
  ],
  34:[
    "Area between curves",
    "Find intersection points, then determine which curve is above the other on each interval. Split the calculation wherever that order switches.",
    "Area $=\\int_a^b |f(x)-g(x)|\\,dx$. For horizontal strips integrate the right boundary minus the left with respect to $y$.",
    "Find the area enclosed by $y=x$ and $y=x^2$.",
    "Their intersections are at 0 and 1. On that interval $x\\ge x^2$, so area $=\\int_0^1(x-x^2)\\,dx=1/2-1/3=1/6$.",
    "Taking the absolute value of the final signed integral can underestimate area when the curves cross inside the interval."
  ],
  35:[
    "Probability basics",
    "Use a sample space of equally likely elementary outcomes when counting favourable cases. For overlapping events, subtract the intersection once.",
    "$P(A^c)=1-P(A)$ and $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$.",
    "What is the probability of at least one 6 when two fair dice are rolled independently?",
    "The chance of no 6 is $(5/6)^2=25/36$. Its complement is $11/36$.",
    "The eleven possible sums of two dice have different probabilities. The 36 ordered pairs are equally likely."
  ],
  36:[
    "Independent & dependent events",
    "Independent events leave each other’s probabilities unchanged. Drawing without replacement usually changes the composition of the remaining pool.",
    "Always use $P(A\\cap B)=P(A)P(B\\mid A)$ when $P(A)>0$. Under independence this becomes $P(A)P(B)$.",
    "A bag contains 3 red and 2 blue balls. Find the probability of two reds without replacement.",
    "The first red has probability $3/5$. Then 2 red balls remain among 4, so the result is $(3/5)(2/4)=3/10$.",
    "Mutually exclusive events of positive probability cannot be independent. Their intersection is empty."
  ],
  37:[
    "Conditional probability & Bayes’ theorem",
    "Conditioning restricts the sample space. To reverse the direction of a condition, compute the share of all observed outcomes that came from the requested source.",
    "$P(A\\mid B)=P(B\\mid A)P(A)/P(B)$ for $P(B)>0$. For a partition into sources, $P(B)=\\sum_i P(B\\mid A_i)P(A_i)$.",
    "Choose box A or B equally. Red occurs with probabilities $3/4$ in A and $1/4$ in B. Given red, what is the chance of A?",
    "The red branches have probabilities $3/8$ and $1/8$. Divide the A branch by their sum to obtain $3/4$.",
    "The rate within one box alone cannot determine the reverse probability. Include the prior chance of choosing each box."
  ],
  38:[
    "Frequency distributions",
    "A frequency is a count. Relative frequency is its share of the total, and cumulative frequency adds counts through a given class. Locate a median by finding the class containing the middle observation.",
    "$N=\\sum f_i$. Relative frequency $=f_i/N$. For grouped data, the class midpoint is the average of its bounds.",
    "Three classes have frequencies 3, 7 and 5. Which class contains the median?",
    "There are 15 observations, so the median is the eighth. Cumulative totals are 3, 10 and 15. The eighth belongs to class two.",
    "With unequal class widths, use frequency density for histogram height so that area represents frequency."
  ],
  39:[
    "Mean, median & mode",
    "The mean balances all values. The median locates the middle after sorting. A mode is a value of greatest frequency, so ties can yield several modes.",
    "$\\bar x=\\sum f_ix_i/\\sum f_i$. For an even number of observations, average the two central values for the median.",
    "Find all three measures for $1,2,2,3,12$.",
    "The total is 20 and the count is 5, giving mean 4. The middle value is 2 and the most frequent value is also 2.",
    "To combine groups, weight each mean by its group size. A simple average works for equal group sizes."
  ],
  40:[
    "Measures of dispersion",
    "Range uses only the extremes. Mean absolute deviation uses the average absolute distance from a chosen centre. Standard deviation uses squared distances and returns to the original units.",
    "Range $=\\max x-\\min x$. Mean absolute deviation about the mean $=\\sum |x_i-\\bar x|/n$. Population standard deviation $=\\sqrt{\\sum(x_i-\\bar x)^2/n}$.",
    "Find the range and mean absolute deviation of $2,4,6$.",
    "The range is $6-2=4$. Distances from the mean 4 are 2, 0 and 2. Their mean is $4/3$.",
    "Signed deviations from the mean sum to zero. Use absolute values or squares to measure spread."
  ],
  41:[
    "Variance & transformations",
    "Variance measures squared spread about the mean. The computational form uses the second raw moment and the square of the mean.",
    "$\\operatorname{Var}(X)=E[X^2]-(E[X])^2$. For $Y=aX+b$, $\\operatorname{Var}(Y)=a^2\\operatorname{Var}(X)$ and $\\sigma_Y=|a|\\sigma_X$.",
    "If $X$ has variance 9, find the variance and standard deviation of $5-2X$.",
    "The shift has no effect on spread. The scale factor gives variance $4\\cdot9=36$ and standard deviation 6.",
    "Use $n$ for population variance. The usual unbiased sample variance divides the sum of squared deviations by $n-1$."
  ],
  42:[
    "Data types & character codes",
    "A bit has two states. Eight bits make a byte. Interpretation determines whether the same bit pattern is a number, an instruction or part of a character. ASCII uses 7-bit codes. Unicode assigns code points and UTF-8 encodes them using 1 to 4 bytes.",
    "$n$ bits give $2^n$ distinct patterns. An unsigned integer spans $0$ through $2^n-1$.",
    "What is the minimum fixed width for 100 distinct symbols?",
    "Six bits represent 64 patterns and seven bits represent 128. Seven is the first width large enough.",
    "A character can take multiple bytes in UTF-8. Storage size depends on the encoding."
  ],
  43:[
    "Number systems",
    "In base $b$, each position has weight $b^i$, starting at $i=0$ immediately left of the radix point. Positions to the right use negative exponents.",
    "Group binary digits in threes for octal and fours for hexadecimal, starting at the radix point and moving outward.",
    "Convert $(101101.01)_2$ to decimal and hexadecimal.",
    "The value is $32+8+4+1+1/4=45.25$. Pad as $0010\\;1101.0100$ to obtain $(2D.4)_{16}$.",
    "Every digit must be smaller than its base. A number containing digit 7 needs base 8 or higher."
  ],
  44:[
    "Signed numbers & complements",
    "For a fixed width, flip every bit for the one’s complement. Add one to that result for the two’s complement and retain only the chosen width.",
    "An $n$-bit two’s complement integer spans $-2^{n-1}$ through $2^{n-1}-1$. The most significant bit has weight $-2^{n-1}$.",
    "Represent $-13$ using eight bits in two’s complement.",
    "Write 13 as 00001101. Invert to 11110010, then add 1 to get 11110011. Unsigned 243 minus 256 confirms the value.",
    "One’s complement has two zero patterns. Two’s complement has one and an extra negative value."
  ],
  45:[
    "Fixed & floating point",
    "Fixed point reserves a known number of bits for the fractional part. Floating point uses a sign, biased exponent and fraction to trade uniform spacing for a wider range.",
    "With $f$ fractional bits the fixed-point step is $2^{-f}$. For normal IEEE 754 binary32 values use $(-1)^s(1.F)_2\\,2^{E-127}$ with 1 sign, 8 exponent and 23 fraction bits.",
    "Normalise $6.5$ in binary and find its binary32 exponent field.",
    "$(110.1)_2=(1.101)_2\\,2^2$. Add 127 to the exponent 2 to obtain 129, written 10000001.",
    "Exponent fields of all zeros or all ones have special meanings. NaN compares unequal to itself under ordinary floating-point equality."
  ],
  46:[
    "Error detection & correction",
    "A parity bit enforces an even or odd number of ones. Hamming codes use several parity checks to locate an erroneous bit. A checksum combines blocks into a value the receiver can recompute.",
    "Minimum Hamming distance $d$ guarantees detection of up to $d-1$ errors or correction of $\\lfloor(d-1)/2\\rfloor$ errors. For single-error correction, choose $r$ parity bits so $2^r\\ge m+r+1$ for $m$ data bits.",
    "How many parity bits are required for 11 data bits in a single-error-correcting Hamming code?",
    "Three bits give only 8 syndromes. Four give 16, exactly enough for 15 bit positions and the no-error case.",
    "One parity bit detects an odd number of flips. Two flips can pass unnoticed."
  ],
  47:[
    "Binary arithmetic",
    "Addition propagates a carry. Subtraction can add the two’s complement of the subtrahend. Unsigned multiplication adds shifted copies, and binary long division compares, subtracts and shifts.",
    "For fixed-width signed addition, overflow occurs when equal-sign inputs give an opposite-sign result. For unsigned addition, inspect the carry out.",
    "What happens when four-bit 0111 and 0011 are added?",
    "The sum is 1010. As unsigned numbers this is 10. As signed numbers the intended sum exceeds 7 and the stored bits represent $-6$, so signed overflow occurred.",
    "A carry out and signed overflow are different tests. The example overflows without a carry out."
  ],
  48:[
    "CPU architecture & instruction cycle",
    "The arithmetic logic unit performs operations, the control unit sequences them, and registers hold immediate working values. The program counter tracks the next instruction address and the instruction register holds the instruction being decoded.",
    "In a simple fetch, copy PC to the memory address register, read memory into the data register, transfer the instruction to IR, and advance the PC for sequential execution.",
    "A byte-addressed CPU fetches a four-byte instruction at address 100. Without a branch, what address follows?",
    "The instruction occupies addresses 100 through 103. The next instruction begins at 104.",
    "The address of a memory location and the data stored there belong in different registers."
  ],
  49:[
    "Logic gates & truth tables",
    "AND requires every input to be 1. OR needs at least one 1. NOT flips a bit. NAND and NOR invert AND and OR respectively. Either NAND or NOR alone can build any Boolean function.",
    "For two inputs, XOR is $A\\bar B+\\bar A B$. XNOR is $AB+\\bar A\\bar B$. A truth table for $n$ binary inputs needs $2^n$ rows.",
    "How can one NAND gate implement NOT?",
    "Connect both inputs to $A$. The output is $\\overline{A\\cdot A}=\\bar A$ because $A\\cdot A=A$.",
    "For more than two inputs, chained XOR tests odd parity. Three ones also produce 1."
  ],
  50:[
    "Boolean algebra",
    "Use $+$ for OR, a product for AND and an overbar for NOT. Factor common literals and simplify complements or absorbed terms before building a circuit.",
    "$A+AB=A$, $A+\\bar A=1$, $\\overline{AB}=\\bar A+\\bar B$ and $\\overline{A+B}=\\bar A\\bar B$.",
    "Simplify $A+\\bar A B$.",
    "Distribute to obtain $(A+\\bar A)(A+B)$. The first bracket is 1, so the expression reduces to $A+B$.",
    "Complementing a group flips AND and OR as well as each literal. Preserve parentheses until the complement is fully applied."
  ],
  51:[
    "Karnaugh maps",
    "A K-map uses Gray-code ordering so neighbouring cells differ in one bit. For a sum of products, cover all ones with the largest useful rectangular groups that contain no zeros. Edges wrap and groups may overlap.",
    "A group of $2^k$ cells removes $k$ changing variables. Keep the literals that remain constant. For a product of sums, group zeros instead.",
    "Simplify $F(A,B,C)=\\sum m(0,2,4,6)$ with $A$ as the high bit.",
    "The minterms are 000, 010, 100 and 110. Across the four cells $A$ and $B$ vary, while $C$ stays 0. Thus $F=\\bar C$.",
    "Diagonal cells are never adjacent. Use a don’t-care only when it helps simplify a valid group."
  ],
  52:[
    "Adders & subtractors",
    "A half adder adds two bits. A full adder also receives a carry from the previous position. A half subtractor produces difference and borrow, and a full subtractor also accepts an incoming borrow.",
    "For addition $S=A\\oplus B\\oplus C_{in}$ and $C_{out}=AB+C_{in}(A\\oplus B)$. For half subtraction $A-B$, difference is $A\\oplus B$ and borrow is $\\bar A B$.",
    "A full adder receives 1, 0 and carry-in 1. What are its outputs?",
    "The numeric sum is 2, written 10 in binary. The low bit is sum 0 and the high bit is carry 1.",
    "A half adder has no carry input. Do not use it alone for a higher bit that receives a carry."
  ],
  53:[
    "Encoders, decoders & multiplexers",
    "A decoder selects an output line from a binary code. An encoder reports the code of an active input. A multiplexer routes one selected input to one output, while a demultiplexer directs one input to a selected output.",
    "A $2^s$-to-1 MUX uses $s$ select lines. A full $s$-input binary decoder provides $2^s$ outputs, excluding extra control lines.",
    "How many 2-to-1 MUX units build a 16-to-1 MUX as a binary tree?",
    "The stages reduce 16 inputs to 8, then 4, 2 and 1. Add $8+4+2+1=15$ units with four select bits.",
    "A basic encoder expects a single active input. A priority encoder defines which input wins when several are active."
  ],
  54:[
    "Flip-flops & sequential logic",
    "Combinational outputs depend on present inputs. Sequential circuits retain state. A flip-flop stores one bit and normally updates on a specified clock edge.",
    "For JK inputs 00 hold, 01 reset, 10 set and 11 toggle. A D flip-flop loads $D$. A T flip-flop changes state only when $T=1$.",
    "A JK flip-flop starts at 0 and receives 11, 11, 10 over three active edges. What is the final state?",
    "The first toggle changes 0 to 1 and the second returns to 0. The final set input gives 1.",
    "For the active-high NOR SR latch, 11 is forbidden. For a JK flip-flop, 11 means toggle."
  ],
  55:[
    "Integrated circuits & logic families",
    "An integrated circuit combines components on a chip. SSI, MSI, LSI and VLSI describe rising integration levels. TTL uses bipolar transistors. CMOS uses complementary MOS devices and typically has low static power.",
    "Propagation delay is the input-to-output transition time. Fan-out measures how many standard input loads an output can drive within specifications.",
    "Three gates in series each have a worst-case delay of 8 ns. Estimate the path delay ignoring wires.",
    "Transitions must pass through all three gates. The worst-case sum is $3\\cdot8=24$ ns.",
    "Parallel paths are compared by their delays. Use the slowest required path instead of adding every gate on the chip."
  ],
  56:[
    "Registers & shifting",
    "A register groups flip-flops to store a word. Shift registers move bits one position per active clock. SISO, SIPO, PISO and PIPO specify serial or parallel input and output.",
    "An $n$-bit register needs $n$ storage bits. Logical shifts fill with zeros. Arithmetic right shifts repeat the sign bit for signed two’s complement values.",
    "Shift 10010000 one place right, first logically and then arithmetically.",
    "The logical shift gives 01001000. Preserving the original sign bit gives 11001000 for the arithmetic shift.",
    "Rotation feeds a discarded bit back into the other end. A shift normally discards it."
  ],
  57:[
    "Counters",
    "A modulo-$M$ counter cycles through $M$ distinct states. A ripple counter clocks later stages from earlier outputs. A synchronous counter drives all stages from a common clock edge.",
    "Minimum binary storage $=\\lceil\\log_2 M\\rceil$ flip-flops. An unrestricted $n$-bit binary counter cycles over $2^n$ states.",
    "How many flip-flops are required for a decade counter, and how many binary states go unused?",
    "Three flip-flops allow 8 states, so use four. Of the 16 available states, 10 are used and 6 are unused.",
    "A modulo-10 up-counter normally displays 0 through 9. It resets before a stable count of 10."
  ],
  58:[
    "Memory & cache",
    "Registers and cache trade capacity for speed. SRAM commonly serves cache and DRAM commonly serves main memory. DRAM needs refresh. ROM retains information without power.",
    "For $2^a$ addressable words of $w$ bits, capacity is $2^aw$ bits with $a$ address lines. Average access time in a simple cache model is hit time plus miss rate times extra miss penalty.",
    "How many address lines and data lines does a word-addressed $32\\mathrm{K}\\times16$ memory need, with K equal to 1024?",
    "There are $2^{15}$ words, each 16 bits wide. Use 15 address lines and 16 data lines. Capacity is 64 KiB.",
    "Byte addressing changes the number of addressable locations. Check whether the question asks about words, bytes or bits."
  ],
  59:[
    "OS functions & system calls",
    "An operating system allocates CPU time, memory, files and devices, while keeping processes isolated. User programs request privileged services through system calls. The kernel handles the protected operation and returns a result.",
    "A system call enters kernel mode through a controlled entry point. Returning to the same process may change privilege level without changing the scheduled process.",
    "Does a process have to give up the CPU each time it makes a system call?",
    "No. A quick request may finish and return directly to that process. If it blocks for I/O, the scheduler can run a different process.",
    "A switch between user and kernel mode is distinct from a switch between process contexts."
  ],
  60:[
    "Processes & states",
    "A process is a running instance of a program with its own address space and execution state. A process control block records information such as registers, program counter, state and scheduling data.",
    "Ready means waiting for CPU time. Running means executing. Waiting or blocked means an event must occur before the process can run again.",
    "Starting with one process, how many processes exist after three successive successful fork calls executed by every process?",
    "Each call doubles the count. The totals are 2, 4 and 8. Of the eight processes, seven are newly created.",
    "A blocked process normally becomes ready when I/O completes. The dispatcher still has to select it to run."
  ],
  61:[
    "Threads & multithreading",
    "Threads of one process usually share its code, global data, heap and open files. Each thread has its own program counter, registers and stack. Kernel-supported threads can run simultaneously on different cores.",
    "Many-to-one maps multiple user threads onto one kernel thread. One-to-one gives each user thread a kernel thread. Deferred cancellation takes effect at cancellation points.",
    "Two threads of one process each allocate a local variable and both update a global counter. Which storage is shared?",
    "The ordinary stack locals occupy separate thread stacks. The global counter is shared, so concurrent updates need coordination.",
    "Concurrent threads can interleave on one core. Parallel execution requires more than one execution resource."
  ],
  62:[
    "Interprocess communication",
    "Processes can exchange information with messages, pipes, sockets or a shared memory region. Message passing exchanges explicit data, while shared memory lets both participants access common storage.",
    "A blocking receive waits for a message. A nonblocking receive can return immediately when none is available. Shared updates require an agreed synchronisation protocol.",
    "A producer writes a block into shared memory. How does the consumer know the whole block is ready?",
    "Use a synchronised signal after the write, for example a semaphore. The consumer waits for that signal before reading the completed block.",
    "Mapping the same memory into two processes does not, by itself, order their accesses."
  ],
  63:[
    "Concurrency & critical sections",
    "A race occurs when the result depends on the order of conflicting accesses. A critical section contains work that must be protected against competing access to the same state.",
    "Check mutual exclusion, progress when entry is possible, and bounded waiting so no requester is bypassed indefinitely.",
    "Two threads both increment a shared variable initially equal to 5. How could the final value be 6?",
    "Both read 5 before either writes. Each computes 6 and stores it. The last write overwrites the first result, losing one increment.",
    "An increment written as one source-code statement may involve separate read, modify and write operations."
  ],
  64:[
    "Mutexes & semaphores",
    "A mutex protects a critical section through ownership. A counting semaphore tracks available permits. An atomic wait acquires a permit or blocks, while signal releases a permit or wakes a waiter.",
    "For an initially empty buffer of size $N$, initialise empty to $N$, full to 0 and the mutex to unlocked. A producer waits for space before acquiring the mutex.",
    "Why might a producer deadlock by locking the mutex before waiting for a free slot?",
    "If the buffer is full the producer blocks while holding the mutex. The consumer needs that mutex to remove an item, so a slot can never be freed.",
    "A semaphore may be signalled by another thread. An ownership-based mutex should be unlocked by its owner."
  ],
  65:[
    "CPU scheduling",
    "FCFS runs in arrival order. Non-preemptive SJF chooses the shortest available next burst. SRTF preempts for a shorter remaining burst. Round robin gives each ready process a time quantum. Priority scheduling selects by rank.",
    "Turnaround $=$ completion $-$ arrival. For a single CPU burst, waiting $=$ turnaround $-$ burst. Response $=$ first start $-$ arrival.",
    "Three jobs arrive at 0 with bursts 5, 2 and 3. Find average waiting time under non-preemptive SJF.",
    "Run bursts 2, 3 and 5 in order. Waiting times are 0, 2 and 5. The average is $7/3$ time units.",
    "At each scheduling decision consider only jobs already released. Check whether smaller numbers mean higher priority."
  ],
  66:[
    "Disk & I/O scheduling",
    "For a mechanical disk, seek moves the head, rotational latency waits for a sector and transfer moves the data. FCFS follows arrival order. SSTF chooses the nearest pending track. SCAN sweeps to the boundary before reversing and LOOK turns at the last request.",
    "Total head movement is the sum of absolute changes in track number. At $r$ rpm the average rotational delay is $30/r$ seconds for a uniformly random starting angle.",
    "The head is at 50. Requests are 70, 44 and 90. Find the SSTF service order and movement.",
    "The closest track is 44. Then visit 70, then 90. Total movement $=6+26+20=52$ tracks.",
    "SCAN and LOOK can have different totals even when they visit the requests in the same order."
  ],
  67:[
    "Resource allocation graphs",
    "A process requests a resource, uses it, then releases it. In a resource allocation graph a request points from a process to a resource, while an assignment points from an instance to its holder.",
    "Without a directed cycle there is no deadlock in the standard resource model. A cycle implies deadlock when each involved resource type has only one instance.",
    "P holds A and requests B. Q holds B and requests A. Each resource has one instance. Can either finish?",
    "The cycle is P → B → Q → A → P. If neither releases its holding until it obtains the other resource, both are blocked.",
    "With multiple instances a cycle alone is inconclusive. Another process might free a usable instance."
  ],
  68:[
    "Deadlock prevention & avoidance",
    "Deadlock requires mutual exclusion, hold and wait, no preemption and circular wait. Prevention rules out a necessary condition. Avoidance tests whether granting a request keeps completion possible. Detection and recovery allow a deadlock to arise first.",
    "A global resource order breaks circular wait. Requiring all resources up front breaks hold and wait. Recovery may involve rollback or ending a process.",
    "Every process must acquire a printer before a scanner if it needs both. Which condition is targeted?",
    "The order prevents one process holding the scanner and then requesting the printer while another does the opposite. It targets circular wait.",
    "Starvation can occur while the system keeps making progress. Deadlocked participants are stuck waiting on each other."
  ],
  69:[
    "Banker’s algorithm",
    "A safe state has at least one sequence in which every process can obtain its remaining maximum demand, finish and return its allocation. First check that a new request fits both the remaining need and the available supply.",
    "Need $=$ maximum $-$ allocation. Start work at available. Pick an unfinished process with need no greater than work in every component. Add its allocation to work and repeat.",
    "Available is 2 units. P holds 1 and may need 3 more. Q holds 2 and may need 2 more. Is this safe?",
    "Q can finish first because its need is 2. It returns 2 held units, making work 4. Now P can finish. A safe sequence is Q, P.",
    "Failing the safety check means completion cannot be guaranteed under maximum demand. Deadlock need not have occurred yet."
  ],
  70:[
    "Paging & segmentation",
    "Contiguous allocation gives a process one continuous region. Paging splits logical space into fixed-size pages and physical space into matching frames. Segmentation uses variable-length logical units such as code or data.",
    "For logical byte address $A$ and page size $P$, page $=\\lfloor A/P\\rfloor$ and offset $=A\\bmod P$. Physical address $=$ frame number $\\times P+$ offset.",
    "A 1024-byte page system maps page 2 to frame 7. Translate logical address 2500.",
    "Page number is 2 and offset is $2500-2048=452$. The physical address is $7(1024)+452=7620$.",
    "Paging can waste space inside the final page. Variable-size contiguous regions can leave unusable holes between allocations."
  ],
  71:[
    "Virtual memory & replacement",
    "A page fault occurs when a referenced page must be brought into memory. FIFO removes the oldest arrival. LRU removes the page unused for the longest past interval. Optimal replacement evicts the page whose next use is farthest in the future.",
    "For fault probability $p$, effective time is $(1-p)t_{\\rm hit}+pt_{\\rm fault}$ when the fault time includes the entire faulting access. Convert times to the same unit first.",
    "With three empty frames and references 1, 2, 3, 1, 4, 1, how many faults occur under FIFO and LRU?",
    "Both fault on the first three. On 4, FIFO evicts 1 and LRU evicts 2. The last 1 faults only on FIFO. Totals are 5 for FIFO and 4 for LRU.",
    "A hit updates recency under LRU. It does not change a page’s arrival time under FIFO."
  ],
  72:[
    "File systems & directories",
    "A directory maps names to file information. A tree organizes absolute and relative paths. Contiguous allocation stores adjacent blocks, linked allocation chains blocks, and indexed allocation uses a separate block of pointers.",
    "If one index block has $B$ bytes and each pointer takes $p$ bytes, a single-level index can reference $\\lfloor B/p\\rfloor$ data blocks.",
    "A 4 KiB index block holds four-byte addresses. How much data can it address if each data block is also 4 KiB?",
    "There are 1024 pointers. Their data blocks hold $1024\\cdot4096$ bytes, or 4 MiB.",
    "An index block contains metadata. Do not count it as a user data block."
  ],
  73:[
    "Device drivers & I/O",
    "A driver translates general OS requests into device-specific operations. Polling checks status repeatedly, interrupts report events, and direct memory access lets a controller transfer a block to or from memory after setup.",
    "In memory-mapped I/O, device registers occupy addresses accessed by ordinary memory operations. Isolated I/O uses a separate address space and special instructions.",
    "Which mechanism lets a disk controller transfer a block to RAM while the CPU performs other work?",
    "DMA handles the block transfer after the CPU sets it up. A completion interrupt can notify the CPU when the operation finishes.",
    "DMA reduces processor involvement in moving individual bytes. Setup and completion still require coordination."
  ],
  74:[
    "DOS, UNIX & Windows",
    "Classical MS-DOS was designed mainly for single-user, single-task operation. UNIX provides a multiuser process model and a rooted file tree. Modern Windows NT systems use protected address spaces, preemptive scheduling and system services.",
    "Distinguish the shell that interprets commands, the kernel that manages resources and drivers that operate devices. UNIX paths begin at the root slash. Windows commonly uses drive letters.",
    "In a UNIX terminal, which component interprets a command pipeline and which supplies the underlying process operations?",
    "The shell parses the pipeline and arranges the commands. The kernel supplies process creation, file descriptors and pipe mechanisms through system calls.",
    "An operating system can offer more than one shell. Changing the command interpreter does not replace the kernel."
  ],
  75:[
    "Arrays & address calculation",
    "An array stores fixed-size elements in consecutive locations. Direct indexing takes constant time. Inserting at the front of a packed array can shift every existing element.",
    "For bounds $L$ through $U$, length is $U-L+1$. In a zero-based row-major array with $C$ columns and element size $w$, address $=B+w(iC+j)$.",
    "A zero-based array has 5 columns, four-byte elements and base address 1000. Find the address of element $[2][3]$.",
    "Two complete rows and three more elements come first. The offset is $4(2\\cdot5+3)=52$ bytes. The address is 1052.",
    "Column-major storage uses the row count as its stride. For nonzero lower bounds, subtract them before flattening."
  ],
  76:[
    "Sparse matrices",
    "A sparse matrix contains many zeros. A triplet stores the row, column and value of one nonzero entry. Compressed sparse row storage groups values by row and records row boundaries.",
    "For $k$ nonzero entries, triplet storage takes $3k$ fields excluding the header. A dense $m\\times n$ array takes $mn$ value fields.",
    "A $100\\times80$ matrix has 20 nonzero entries. Compare triplet and dense field counts.",
    "Triplets require 60 fields plus metadata. Dense storage uses 8000 values. The byte saving depends on the sizes of values and indices.",
    "Index storage also costs memory. For a nearly dense matrix, sparse storage may require more space."
  ],
  77:[
    "Stacks & expression evaluation",
    "A stack follows last in, first out. Push and pop act on the top. Infix puts an operator between operands, prefix before them and postfix after them. A stack helps preserve precedence and parentheses.",
    "To evaluate postfix, scan left to right. Push operands. For a binary operator, pop the right operand first and the left second, then push the result.",
    "Evaluate the postfix expression 8 3 2 × −.",
    "Push 8, 3 and 2. Multiplication replaces 3 and 2 with 6. Subtraction gives $8-6=2$.",
    "Reversing the two pops changes subtraction and division. Keep equal-precedence associativity in mind when converting infix."
  ],
  78:[
    "Queues, circular queues & deques",
    "A queue serves the earliest arrival first. Enqueue at the rear and dequeue at the front. A deque allows both operations at either end. A circular array reuses locations vacated at the front.",
    "For capacity $N$, advance an index with $(i+1)\\bmod N$. With rear as the next free slot and one slot reserved, full means $(rear+1)\\bmod N=front$.",
    "An array of length 6 uses the reserved-slot convention. Front is 2 and rear is 1. Can another item be inserted?",
    "The next rear would be $(1+1)\\bmod6=2$, equal to front. The queue is full and holds 5 items.",
    "A version that stores a count may use all $N$ slots. Identify how the problem distinguishes full from empty."
  ],
  79:[
    "Heaps & priority queues",
    "A priority queue removes the most urgent item. A binary heap is a complete binary tree with parent keys no larger than their children in a min-heap, or no smaller in a max-heap.",
    "With zero-based indexing, children of $i$ are $2i+1$ and $2i+2$. Peek is $O(1)$, insert and extract are $O(\\log n)$ and bottom-up construction is $O(n)$.",
    "Insert 2 into the min-heap represented by 3, 5, 7, 9.",
    "Append 2 beneath 5. Swap it with 5 and then 3. The array becomes 2, 3, 7, 9, 5.",
    "A heap orders parents relative to their children. It does not sort siblings or provide binary-search order."
  ],
  80:[
    "Linked lists",
    "A singly linked node holds a next link. A doubly linked node also holds a previous link. In a nonempty circular list the last node leads back to the first. Sequential search is linear.",
    "Insertion after a known node is $O(1)$. Set the new node’s next link to the old successor before updating the predecessor’s next link.",
    "Insert X after A in the singly linked list A → B → C. Which two links must change?",
    "Set X.next to B, then A.next to X. The result is A → X → B → C.",
    "Overwriting A.next before saving its old value can lose the rest of the list. A circular traversal needs an explicit stop condition."
  ],
  81:[
    "Functions, recursion & call stacks",
    "A function call creates an activation record containing the information needed to resume its caller. A recursive function needs a base case and a step that makes progress toward it.",
    "Stack space follows maximum simultaneous call depth. Running time follows the total work across all invocations. For a simple recurrence $T(n)=T(n-1)+O(1)$, time is $O(n)$.",
    "How many factorial calls are active at maximum depth for fact(4) if fact(0) is the base case?",
    "The active chain is 4 → 3 → 2 → 1 → 0. There are five factorial frames before the first return, assuming ordinary calls without optimisation.",
    "Two recursive calls can produce exponentially many total calls while maximum depth stays linear."
  ],
  82:[
    "Parameter passing",
    "Pass by value copies the argument value into a local parameter. Pass by reference gives the parameter access to the original storage. A copied pointer can still point at the caller’s data.",
    "In C, arguments are passed by value. Passing an address lets a function update the pointed-to object by dereferencing its local pointer copy.",
    "A C function receives a pointer to an integer with value 4. It stores 9 through that pointer and then sets its local pointer to null. What changes for the caller?",
    "The caller’s integer becomes 9. The caller’s pointer still holds its original address because only the function’s pointer copy was reassigned.",
    "Changing a reference variable and changing the object it identifies are separate operations."
  ],
  83:[
    "Trees & forests",
    "A tree is a connected acyclic undirected graph. Choosing a root defines parents, children, depths and subtrees. A forest consists of disjoint trees, including possible isolated vertices.",
    "A tree with $n$ vertices has $n-1$ edges. A forest with $n$ vertices and $c$ components has $n-c$ edges. A rooted tree with edge-count height 0 has only its root.",
    "A forest contains 18 vertices and 13 edges. How many trees does it contain?",
    "Apply $13=18-c$ to obtain $c=5$ trees.",
    "Some papers count levels instead of edges when defining height. Check how a single-node tree is measured."
  ],
  84:[
    "Binary trees & traversal",
    "In a binary tree each node has at most two ordered children. In a full binary tree each internal node has two children. A complete binary tree fills its last level from left to right.",
    "Preorder visits root, left, right. Inorder visits left, root, right. Postorder visits left, right, root. Level order uses a queue.",
    "A has children B and C. B has left child D. Find preorder, inorder and postorder.",
    "Preorder is A B D C. Inorder is D B A C. Postorder is D B C A. Each visit rule applies recursively to the entire subtree.",
    "Inorder gives sorted keys only when the tree obeys the binary search ordering rule."
  ],
  85:[
    "Threaded binary trees",
    "Threads reuse missing child pointers to link a node to its traversal predecessor or successor. A tag distinguishes a real child from a thread. Inorder threading supports traversal without a separate stack.",
    "For an inorder successor, follow the right thread if present. Otherwise follow the real right child and descend to its leftmost node.",
    "A binary tree has root 8 with left child 4 and right child 12. Where does 4’s inorder successor thread point?",
    "Inorder visits 4, 8, 12. Node 4 has no real right child, so its right thread points to 8.",
    "Treating a thread as an ordinary child can revisit an ancestor indefinitely."
  ],
  86:[
    "Binary search trees",
    "For distinct keys, all keys in a node’s left subtree are smaller, and all keys on its right are larger. Search, insertion and deletion take time proportional to height.",
    "To delete a node with two children, replace its key with the inorder successor or predecessor, then remove that replacement from its old position.",
    "Insert 8, 3, 10, 6, 9 into an empty BST. Which key is the inorder successor of 8?",
    "The right subtree starts at 10. Its leftmost key is 9, which is the smallest stored key greater than 8.",
    "Sorted insertions can form a chain. Worst-case search in an ordinary BST is $O(n)$."
  ],
  87:[
    "AVL balancing",
    "An AVL tree keeps the left and right subtree heights of every node within one of each other. Restore balance at the first unbalanced ancestor after insertion.",
    "Using $BF=h_L-h_R$, allowed values are $-1,0,1$. LL needs a right rotation, RR a left rotation, LR a left then right rotation, and RL a right then left rotation.",
    "Insert 30, 10, 20 into an empty AVL tree. What rotation is required?",
    "The insertion path from 30 goes left, then right. Rotate left at 10 and right at 30. The resulting root is 20 with children 10 and 30.",
    "The case name describes the heavy path. The single rotation goes in the opposite direction."
  ],
  88:[
    "B, B+ & B* trees",
    "Balanced multiway search trees keep all leaves at the same depth, reducing disk reads. A B-tree can store records in internal nodes. A B+ tree stores the data entries at the leaves and links leaves for range traversal.",
    "With order $m$ defined as maximum children, a node holds at most $m-1$ keys. B* trees favour redistribution with a sibling before splitting two full nodes into three.",
    "For a B+ tree with an internal node holding 6 separator keys, how many child pointers does that node normally have?",
    "Six keys partition the search range into seven intervals, so the internal node has seven child pointers.",
    "Some books define order by minimum degree. Use the convention in the question, especially for occupancy limits."
  ],
  89:[
    "Disjoint sets",
    "A disjoint-set union structure partitions elements into nonoverlapping components. Find follows parent links to a representative. Union joins two distinct representatives. Path compression shortens future searches.",
    "Union by rank or size combined with path compression gives amortised $O(\\alpha(n))$ per operation. For an undirected graph, an edge whose endpoints share a representative closes a cycle.",
    "After union(1,2), union(3,4) and union(2,3), are 1 and 4 connected?",
    "The first two unions form two pairs. The last union merges their representatives, so find(1) and find(4) agree.",
    "Comparing immediate parents can give the wrong conclusion. Compare the roots returned by find."
  ],
  90:[
    "Graph representations",
    "An adjacency matrix stores a cell for each ordered pair of vertices. An adjacency list stores neighbours. For an undirected graph, each ordinary edge appears in both endpoint lists.",
    "Matrix space is $O(V^2)$ and edge lookup is $O(1)$. List space is $O(V+E)$. Undirected degrees sum to $2E$. Directed indegrees and outdegrees each sum to $E$.",
    "An undirected graph has 10 vertices, each of degree 4. How many edges are there?",
    "The total degree is 40. Every edge contributes twice, so there are 20 edges.",
    "A simple undirected graph has at most $V(V-1)/2$ edges. Both directions count separately in a directed graph."
  ],
  91:[
    "BFS & DFS",
    "Breadth-first search uses a queue to explore distance layers. Depth-first search uses recursion or an explicit stack to follow a branch before backtracking. Restart from unvisited vertices to traverse a disconnected graph.",
    "With adjacency lists both take $O(V+E)$ time for a full traversal. BFS gives minimum edge counts in an unweighted graph. DFS finishing order supports topological sorting of a DAG.",
    "A connects to B and C. B connects to D. C connects to E. Starting at A, visit neighbours alphabetically. What are the orders?",
    "BFS gives A B C D E. Recursive DFS gives A B D C E. Mark vertices when discovered to avoid repeated visits.",
    "BFS does not generally minimise total cost if edge weights differ. Traversal order also depends on neighbour order."
  ],
  92:[
    "Linear & binary search",
    "Linear search checks items one by one. Binary search compares the middle key in a sorted random-access array, then discards the half that cannot contain the target.",
    "Linear search is $O(n)$ in the worst case. Binary search is $O(\\log n)$. For inclusive bounds use $mid=lo+\\lfloor(hi-lo)/2\\rfloor$ and exclude the midpoint after a mismatch.",
    "What is the largest number of midpoint probes needed to search a sorted array of 15 elements?",
    "Remaining lengths can go from 15 to 7 to 3 to 1 to 0. This takes at most four probes.",
    "A sorted linked list lacks constant-time midpoint access. Halving the candidate count does not guarantee logarithmic total time there."
  ],
  93:[
    "Sorting algorithms",
    "Bubble sort swaps adjacent inversions. Selection picks an extreme key. Insertion extends a sorted prefix. Merge combines sorted runs, quicksort partitions around a pivot, and heapsort repeatedly removes an extreme.",
    "In standard array implementations, merge and heap sort guarantee $O(n\\log n)$. Quicksort averages $O(n\\log n)$ with random pivots but can take $O(n^2)$. Insertion is linear on sorted input.",
    "After one left-to-right ascending bubble pass on 4, 1, 3, 2, what remains?",
    "Swapping adjacent inversions yields 1, 4, 3, 2 then 1, 3, 4, 2 then 1, 3, 2, 4. The maximum reaches the end.",
    "Stability preserves relative order among equal keys. It is independent of whether a sort uses extra memory."
  ],
  94:[
    "Hash tables & collisions",
    "A hash function maps a key to a table index. Chaining stores colliding items in a bucket. Open addressing probes other slots using a fixed rule until a match or stopping condition.",
    "Load factor $\\alpha=n/m$ for $n$ keys and $m$ slots. Linear probing uses $(h(k)+i)\\bmod m$. Expected lookup can be constant with good hashing and controlled load. Worst case is linear.",
    "Insert 12, 19, 26 into seven empty slots using $h(k)=k\\bmod7$ and linear probing.",
    "All hash to 5. Place 12 at 5, 19 at 6 and 26 at 0 after wrapping around.",
    "Clearing a slot outright can break a probe chain. A deleted marker allows searches to continue."
  ],
  95:[
    "Number series",
    "Start with consecutive differences and ratios. If neither is simple, inspect second differences, squares, cubes, alternating arithmetic and interleaved subsequences.",
    "Constant first differences suggest a linear rule. Constant nonzero second differences suggest a quadratic pattern. Test the proposed rule against every transition.",
    "What comes next in 3, 8, 15, 24, 35 under the simplest difference pattern?",
    "The gaps are 5, 7, 9 and 11. The next odd gap is 13, so $35+13=48$. Equivalently the terms are consecutive squares minus one.",
    "A pattern that fits only the last two terms is weak evidence. Check earlier steps and the supplied options."
  ],
  96:[
    "Missing terms & letters",
    "Convert letters to numbers with A as 1 and Z as 26. Examine position-by-position changes. For a blank inside a series, use both neighbours to verify your candidate.",
    "For a forward shift of $s$ positions from index $p$, use $1+((p-1+s)\\bmod26)$. For mixed letter-number terms, inspect each stream separately.",
    "Fill the blank in B, E, I, __, T.",
    "The positions are 2, 5, 9, ?, 20. The jumps grow by one, so add 5 to 9 to get 14, or N. Adding 6 confirms T.",
    "Distinguish a jump of three positions from skipping three letters. They differ by one."
  ],
  97:[
    "Analogies",
    "State the first relationship as a short sentence before looking at the options. Common patterns include part and whole, tool and function, young and adult, and a consistent transformation applied to each character.",
    "For $A:B::C:D$, carry the same direction and level of specificity from the first pair to the second. For figures compare rotation, shading and position separately.",
    "If BD becomes EG through a uniform shift, what does KM become?",
    "B moves to E and D to G. Both advance three positions. Applying the same rule gives K → N and M → P, hence NP.",
    "An option may be related to the third item but reverse the required relationship."
  ],
  98:[
    "Trends & recurring patterns",
    "Separate odd and even positions when values alternate sharply. For a number grid, test the same operation in each complete row before using it in the incomplete row.",
    "A repeating cycle of length $k$ places the nth term at position $1+((n-1)\\bmod k)$ inside the cycle.",
    "Find the next term in 2, 20, 5, 17, 8, 14, __ using alternating streams.",
    "Odd positions are 2, 5, 8 and increase by 3. Even positions are 20, 17, 14 and decrease by 3. Position seven is odd, giving 11.",
    "A rule inferred from one grid row should also explain the remaining complete rows."
  ],
  99:[
    "Quantitative problem solving",
    "Choose a variable, translate the conditions into equations and keep units consistent. Ratios describe relative parts, while a percentage is measured from a base value. For substituted operators, replace symbols before evaluating.",
    "For successive percentage changes $a$ and $b$, including negative decreases, multiply by $(1+a/100)(1+b/100)$.",
    "An exam awards 4 marks per correct answer and deducts 1 for each wrong answer. A student attempts 50 and scores 150. How many were correct?",
    "If $c$ are correct then $50-c$ are wrong. Solve $4c-(50-c)=150$, so $5c=200$ and $c=40$.",
    "Keep skipped questions separate from attempted questions. They carry no penalty in this example."
  ],
  100:[
    "Odd one out",
    "Look for a single precise property shared by every item except one. In numbers check divisibility, factors, square or cube status and digit rules. In words check category rather than loose association.",
    "Test the proposed property on every option. A valid classification must exclude exactly one item under the same rule.",
    "Which number is unlike the others by square status among 16, 25, 36, 48 and 64?",
    "The numbers 16, 25, 36 and 64 are squares of 4, 5, 6 and 8. The number 48 lies strictly between $6^2$ and $7^2$, so it is the exception.",
    "Do not change the classification rule halfway through the options."
  ],
  101:[
    "Geometrical designs",
    "Track the number of sides, intersections, symmetry axes and enclosed regions. When counting shapes, separate sizes first so that a shape built from smaller pieces is included exactly once.",
    "An $n\\times n$ square grid contains $\\sum_{j=1}^{n}j^2=n(n+1)(2n+1)/6$ axis-aligned squares.",
    "How many axis-aligned squares appear in a 3 by 3 square grid?",
    "Count nine unit squares, four 2 by 2 squares and one 3 by 3 square. Total $=9+4+1=14$.",
    "Counting only the smallest shapes misses larger composite shapes. Count tilted shapes separately if the prompt allows them."
  ],
  102:[
    "Figures, mirrors & rotations",
    "Follow one distinctive corner or mark at a time. A rotation preserves clockwise order. A reflection reverses it. In a figure matrix, compare position, shape and fill independently.",
    "About the origin, a clockwise quarter-turn sends $(x,y)$ to $(y,-x)$. Reflection across the vertical axis sends it to $(-x,y)$.",
    "A mark starts at the top of a circle and turns 90 degrees clockwise three times. Where does it finish?",
    "It travels from top to right, then bottom, then left. The final position is 9 o’clock.",
    "A vertical mirror swaps left and right. A horizontal mirror swaps top and bottom. Check the orientation of the mirror line."
  ],
  103:[
    "Relationships & decoding",
    "For family questions, draw generations as rows and record each link before reading back the requested relationship. For directions, use east as positive $x$ and north as positive $y$. For codes, map recurring symbols first.",
    "Horizontal displacement is east minus west and vertical displacement is north minus south. Straight-line distance is $\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$.",
    "Riya says that Arun is the son of her mother’s only brother. How is Arun related to Riya?",
    "Her mother’s brother is her maternal uncle. His son Arun is Riya’s cousin.",
    "A relationship is directional. Read the answer from the perspective requested and avoid inferring gender from a name alone."
  ],
  104:[
    "Syllogisms",
    "Treat the premises as exact set constraints. “All A are B” means containment. “No A are B” means disjoint sets. “Some A are B” guarantees at least one member of the overlap.",
    "A conclusion must hold in every arrangement satisfying the premises. A single valid counterexample disproves necessity. Under modern set logic a universal statement alone does not establish existence.",
    "All roses are flowers. Some flowers are red. Must some roses be red?",
    "No. Put all the roses in the non-red part of the flower set and let another flower be red. Both premises remain true.",
    "The converse of “All A are B” need not hold. “Some” guarantees at least one and does not rule out all."
  ],
  105:[
    "Deduction & ordering",
    "Translate a conditional into an implication. For order puzzles, place fixed slots first, then apply adjacent pairs and remaining exclusions. Separate what is possible from what must be true.",
    "The contrapositive of $P\\Rightarrow Q$ is $\\neg Q\\Rightarrow\\neg P$. The converse $Q\\Rightarrow P$ needs independent evidence.",
    "Four books occupy a row. A is immediately before B, D is last and C precedes A. What is the order?",
    "D takes slot four. The adjacent block AB must leave room before it for C. Hence the only order is C, A, B, D.",
    "“Before” allows intervening items. “Immediately before” requires neighbouring positions."
  ],
  106:[
    "Verbal reasoning & assertion–reason",
    "Separate the conclusion from the supporting statements. An inference must follow from the supplied facts. An assumption is an unstated premise the argument relies on. A suitable course of action must address the stated problem.",
    "For assertion–reason items, judge each statement independently. Only if both are true should you ask whether the reason explains the assertion. Match that result to the option wording.",
    "Consider the assertion “Every multiple of 4 is even” and the reason “Every multiple of 4 is divisible by 2”. Do both statements hold, and does the reason explain the assertion?",
    "Write the number as $4k=2(2k)$ for an integer $k$. It is divisible by 2, which is the definition of even. Both are true and the reason explains the assertion.",
    "Truth alone does not establish an explanation. Be alert to words such as all, only, must and may."
  ]
};

// The first row provides column headings. Body rows use the first cell as
// the row heading so the tables can also be read with a screen reader.
const NOTE_TABLES = {
  25:['Common limit forms as x approaches zero',[
    ['Expression','Limit','Condition'],
    ['$\\sin(kx)/x$','$k$','Radians'],
    ['$(1-\\cos x)/x^2$','$1/2$','Radians'],
    ['$(a^x-1)/x$','$\\ln a$','$a>0$'],
    ['$(1+x)^{1/x}$','$e$','Real x near zero']
  ]],
  27:['Derivatives for quick recall',[
    ['Function','Derivative'],
    ['$x^n$','$nx^{n-1}$'],
    ['$e^x$','$e^x$'],
    ['$\\ln x$','$1/x$ for $x>0$'],
    ['$\\sin x$','$\\cos x$'],
    ['$\\cos x$','$-\\sin x$'],
    ['$\\tan x$','$\\sec^2 x$']
  ]],
  30:['Antiderivatives on a suitable interval, plus a constant',[
    ['Integrand','Antiderivative'],
    ['$x^n$','$x^{n+1}/(n+1)$ for $n\\ne-1$'],
    ['$1/x$','$\\ln|x|$'],
    ['$e^x$','$e^x$'],
    ['$\\sin x$','$-\\cos x$'],
    ['$\\cos x$','$\\sin x$'],
    ['$1/(1+x^2)$','$\\arctan x$']
  ]],
  49:['Two-input truth table',[
    ['A','B','AND','OR','XOR','NAND','NOR','XNOR'],
    ['0','0','0','0','0','1','1','1'],
    ['0','1','0','1','1','1','0','0'],
    ['1','0','0','1','1','1','0','0'],
    ['1','1','1','1','0','0','0','1']
  ]],
  51:['Three-variable map with minterm numbers in Gray code order',[
    ['A / BC','00','01','11','10'],
    ['0','m₀','m₁','m₃','m₂'],
    ['1','m₄','m₅','m₇','m₆']
  ]],
  54:['Next state for an active-high SR latch and a JK flip-flop',[
    ['Input pair','SR','JK'],
    ['0 0','Hold','Hold'],['0 1','Reset','Reset'],
    ['1 0','Set','Set'],['1 1','Forbidden','Toggle']
  ]],
  65:['Choosing the next process',[
    ['Policy','Selection rule','Preemption'],
    ['FCFS','First ready','No'],['SJF','Shortest available burst','No'],
    ['SRTF','Shortest remaining time','Yes'],['Round robin','Next in queue','On quantum expiry'],
    ['Priority','Highest priority','Depends on policy']
  ]],
  71:['Frame trace after references 1, 2, 3, 1, 4, 1',[
    ['Reference','FIFO frames','FIFO','LRU frames','LRU'],
    ['1','1 – –','Fault','1 – –','Fault'],['2','1 2 –','Fault','1 2 –','Fault'],
    ['3','1 2 3','Fault','1 2 3','Fault'],['1','1 2 3','Hit','1 2 3','Hit'],
    ['4','4 2 3','Fault','1 4 3','Fault'],['1','4 1 3','Fault','1 4 3','Hit']
  ]],
  93:['Standard array sorts on distinct keys, with early exit for bubble sort',[
    ['Algorithm','Best','Average','Worst','Stable'],
    ['Bubble','n','n²','n²','Yes'],['Selection','n²','n²','n²','No'],
    ['Insertion','n','n²','n²','Yes'],['Merge','n log n','n log n','n log n','Yes'],
    ['Quick','n log n','n log n','n²','No'],['Heap','n log n','n log n','n log n','No']
  ]],
  104:['Testing conclusions with sets',[
    ['Premise','Diagram instruction'],
    ['All A are B','Exclude the part of A outside B.'],
    ['No A are B','Exclude the intersection.'],
    ['Some A are B','Place a witness inside the intersection.'],
    ['Some A are not B','Place a witness inside A and outside B.']
  ]]
};
