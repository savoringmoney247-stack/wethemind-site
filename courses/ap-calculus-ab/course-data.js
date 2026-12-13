window.COURSE={
slug:"ap-calculus-ab",title:"AP Calculus AB",price:"$79",
units:[
{n:1,t:"Limits and Continuity",l:[
{id:"1.1",t:"Can change occur at an instant?",m:1,
s:"<div class=\"st\"><h3>Story: The speedometer</h3><p>Maya drives sixty miles in one hour, so her average speed is sixty miles per hour. But her speedometer shows a number at every single moment. How can there be a speed at one instant, when no time passes? Calculus answers exactly this.</p></div><h3>Average rate of change</h3><div class=\"f\"><div><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mtext>average rate</mtext><mo>=</mo><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mfrac><mrow><mi>f</mi><mo stretchy=\"false\">(</mo><mi>b</mi><mo stretchy=\"false\">)</mo><mo>−</mo><mi>f</mi><mo stretchy=\"false\">(</mo><mi>a</mi><mo stretchy=\"false\">)</mo></mrow><mrow><mi>b</mi><mo>−</mo><mi>a</mi></mrow></mfrac></mstyle></mrow></semantics></math></div><div>It is the slope of a <b>secant line</b></div></div><ul><li>The average rate of change is the change in output divided by the change in input.</li><li>On a graph, it is the slope of the line through two points.</li></ul><h3>The trouble at one instant</h3><div class=\"f\"><div>At one instant, <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><mi>b</mi></mrow></semantics></math></div><div><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mfrac><mn>0</mn><mn>0</mn></mfrac></mstyle></mrow></semantics></math> has <b>no value</b></div></div><ul><li>At a single instant there is no change in time and no change in distance.</li><li>So the formula gives zero over zero, which has no value.</li></ul><h3>Shrink the interval</h3><div class=\"f\"><div><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo stretchy=\"false\">(</mo><mi>t</mi><mo stretchy=\"false\">)</mo><mo>=</mo><msup><mi>t</mi><mn>2</mn></msup></mrow></semantics></math> near <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>1</mn></mrow></semantics></math></div><div><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\">[</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>2</mn><mo stretchy=\"false\">]</mo></mrow></semantics></math>: <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn></mrow></semantics></math>  &nbsp;  <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\">[</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>1.1</mn><mo stretchy=\"false\">]</mo></mrow></semantics></math>: <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2.1</mn></mrow></semantics></math></div><div><math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\">[</mo><mn>1</mn><mo separator=\"true\">,</mo><mn>1.01</mn><mo stretchy=\"false\">]</mo></mrow></semantics></math>: <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2.01</mn></mrow></semantics></math></div></div><ul><li>Take distance equals t squared.</li><li>From one to two, the average rate is three.</li><li>From one to one point one, it is two point one.</li><li>From one to one point zero one, it is two point zero one.</li></ul><h3>The idea of calculus</h3><div class=\"f\"><div>The averages head toward <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn mathvariant=\"bold\">2</mn></mrow></semantics></math></div><div>That limit is the rate <b>at the instant</b></div></div><ul><li>The averages are heading toward two.</li><li>We call that limiting value the rate of change at the instant.</li><li>The tool that makes this exact is the limit.</li></ul>",
q:[{"q": "For s(t) = t², what is the average rate of change on [1, 3]?", "o": ["4", "2", "9", "8"], "e": "(9 − 1)/(3 − 1) = 4.", "a": 0}, {"q": "Why can't we compute a rate at one instant with the average rate formula?", "o": ["The function is not defined", "It gives 0/0", "It gives a negative number", "Time cannot be measured"], "e": "Both the change in output and the change in input are zero.", "a": 1}, {"q": "The average rate of change is the slope of which line?", "o": ["A secant line", "A vertical line", "A horizontal asymptote", "The x-axis"], "e": "A secant line passes through two points of the graph.", "a": 0}]},
{id:"1.2",t:"Defining limits and limit notation",m:2,p:1},
{id:"1.3",t:"Estimating limits from graphs",m:2,p:1},
{id:"1.4",t:"Estimating limits from tables",m:1,p:1},
{id:"1.5",t:"Limit laws and direct substitution",m:2,p:1},
{id:"1.6",t:"Limits by algebraic manipulation",m:2,p:1},
{id:"1.7",t:"Choosing a method for limits",m:1,p:1},
{id:"1.8",t:"The Squeeze Theorem",m:1,p:1},
{id:"1.9",t:"Connecting representations of limits",m:1,p:1},
{id:"1.10",t:"Types of discontinuities",m:1,p:1},
{id:"1.11",t:"Continuity at a point",m:1,p:1},
{id:"1.12",t:"Continuity over an interval",m:1,p:1},
{id:"1.13",t:"Removing discontinuities",m:1,p:1},
{id:"1.14",t:"Infinite limits and vertical asymptotes",m:1,p:1},
{id:"1.15",t:"Limits at infinity and asymptotes",m:2,p:1},
{id:"1.16",t:"Continuity and the Intermediate Value Theorem",m:2,p:1}
]},
{n:2,t:"Differentiation: Definition and Fundamental Properties",l:[
{id:"2.1",t:"Average vs instantaneous rate of change",m:2,p:1},
{id:"2.2",t:"The derivative as a limit",m:2,p:1},
{id:"2.3",t:"Estimating derivatives at a point",m:1,p:1},
{id:"2.4",t:"Differentiability and continuity",m:1,p:1},
{id:"2.5",t:"Power rule and constant multiples",m:2,p:1},
{id:"2.6",t:"Constant, sum and difference rules",m:1,p:1},
{id:"2.7",t:"Derivatives of sin, cos, e^x and ln x",m:1,p:1},
{id:"2.8",t:"The product rule (and a first look at quotients)",m:1,p:1},
{id:"2.9",t:"The quotient rule",m:1,p:1},
{id:"2.10",t:"Derivatives of tan, cot, sec and csc",m:1,p:1}
]},
{n:3,t:"Differentiation: Composite, Implicit, and Inverse Functions",l:[
{id:"3.1",t:"The chain rule",m:1,p:1},
{id:"3.2",t:"Implicit differentiation",m:1,p:1},
{id:"3.3",t:"Derivatives of inverse functions",m:1,p:1},
{id:"3.4",t:"Inverse trig derivatives",m:1,p:1},
{id:"3.5",t:"Choosing a derivative rule",m:1,p:1},
{id:"3.6",t:"Higher-order derivatives",m:1,p:1}
]},
{n:4,t:"Contextual Applications of Differentiation",l:[
{id:"4.1",t:"The meaning of the derivative in context",m:1,p:1},
{id:"4.2",t:"Motion: position, velocity, acceleration",m:1,p:1},
{id:"4.3",t:"Rates of change beyond motion",m:1,p:1},
{id:"4.4",t:"Introduction to related rates",m:1,p:1},
{id:"4.5",t:"Related rates",m:1,p:1},
{id:"4.6",t:"Linearization and approximation",m:1,p:1},
{id:"4.7",t:"L'Hôpital's Rule",m:1,p:1}
]},
{n:5,t:"Analytical Applications of Differentiation",l:[
{id:"5.1",t:"Mean Value Theorem",m:1,p:1},
{id:"5.2",t:"Extreme Value Theorem and critical points",m:1,p:1},
{id:"5.3",t:"Increasing, decreasing and the first derivative test",m:1,p:1},
{id:"5.4",t:"The First Derivative Test",m:1,p:1},
{id:"5.5",t:"The Candidates Test",m:1,p:1},
{id:"5.6",t:"Concavity and the second derivative test",m:1,p:1},
{id:"5.7",t:"The Second Derivative Test",m:1,p:1},
{id:"5.8",t:"Sketching a function and its derivative",m:1,p:1},
{id:"5.9",t:"Reading graphs of f, f' and f''",m:1,p:1},
{id:"5.10",t:"Introduction to optimization",m:1,p:1},
{id:"5.11",t:"Optimization",m:1,p:1},
{id:"5.12",t:"Behaviors of implicit relations",m:1,p:1}
]},
{n:6,t:"Integration and Accumulation of Change",l:[
{id:"6.1",t:"Exploring accumulations of change",m:1,p:1},
{id:"6.2",t:"Accumulation and Riemann sums",m:1,p:1},
{id:"6.3",t:"The definite integral",m:1,p:1},
{id:"6.4",t:"Accumulation functions and the FTC",m:1,p:1},
{id:"6.5",t:"Behavior of accumulation functions",m:1,p:1},
{id:"6.6",t:"Properties of definite integrals",m:1,p:1},
{id:"6.7",t:"Fundamental Theorem of Calculus",m:1,p:1},
{id:"6.8",t:"Antiderivatives and basic integrals",m:1,p:1},
{id:"6.9",t:"u-substitution",m:1,p:1},
{id:"6.10",t:"Integration by long division and completing the square",m:1,p:1},
{id:"6.14",t:"Choosing an integration technique",m:1,p:1}
]},
{n:7,t:"Differential Equations",l:[
{id:"7.1",t:"Modeling with differential equations",m:1,p:1},
{id:"7.2",t:"Verifying solutions",m:1,p:1},
{id:"7.3",t:"Slope fields",m:1,p:1},
{id:"7.4",t:"Reasoning with slope fields",m:1,p:1},
{id:"7.6",t:"Separation of variables",m:1,p:1},
{id:"7.7",t:"Particular solutions and initial conditions",m:1,p:1},
{id:"7.8",t:"Exponential growth and decay",m:1,p:1}
]},
{n:8,t:"Applications of Integration",l:[
{id:"8.1",t:"Average value of a function",m:1,p:1},
{id:"8.2",t:"Motion with integrals: displacement and distance",m:1,p:1},
{id:"8.3",t:"Accumulation in applied contexts",m:1,p:1},
{id:"8.4",t:"Area between curves",m:1,p:1},
{id:"8.5",t:"Area between curves as functions of y",m:1,p:1},
{id:"8.6",t:"Curves that cross more than twice",m:1,p:1},
{id:"8.7",t:"Volume: cross sections",m:1,p:1},
{id:"8.8",t:"Cross sections: triangles and semicircles",m:1,p:1},
{id:"8.9",t:"Volume: discs and washers",m:1,p:1},
{id:"8.10",t:"Discs about other axes",m:1,p:1},
{id:"8.11",t:"The washer method",m:1,p:1},
{id:"8.12",t:"Washers about other axes",m:1,p:1}
]}
]};
