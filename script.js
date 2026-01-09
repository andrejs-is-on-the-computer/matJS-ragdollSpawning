// module aliases
var Engine = Matter.Engine,
    Render = Matter.Render,
    Runner = Matter.Runner,
    Bodies = Matter.Bodies,
    Common = Matter.Common,
    Body = Matter.Body,
    Constraint = Matter.Constraint,
    MouseConstraint = Matter.MouseConstraint,
    Mouse = Matter.Mouse,
    Composite = Matter.Composite;

// create an engine
var engine = Engine.create();

// create a renderer
var render = Render.create({
    element: document.body,
    engine: engine
});

// create two boxes and a ground
const world = [
  Bodies.rectangle(400, 200, 80, 80),
  Bodies.rectangle(450, 50, 80, 80),
  Bodies.rectangle(400, 580, 810, 60, { isStatic: true }),
  Bodies.rectangle(0, 400, 20, 800, { isStatic: true }),
  Bodies.rectangle(800, 400, 20, 800, { isStatic: true }),
  //Bodies.rectangle(400, 580, 810, 60, { isStatic: true }),
];

Composite.add(engine.world, world);

var mouse = Mouse.create(render.canvas),
    mouseConstraint = MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: {
            stiffness: 0.6,
            length: 0,
            angularStiffness: 0,
            render: {
                visible: false
            }
        }
    });

Composite.add(engine.world, mouseConstraint);

// keep the mouse in sync with rendering
render.mouse = mouse;

// run the renderer
Render.run(render);

// create runner
var runner = Runner.create();

// run the engine
Runner.run(runner, engine);

onkeydown = (event) => {
  if (event.code === 'Space') {
    console.log('space');
    Composite.add(engine.world, makeRagdoll(400, 200, 1));
  }
};
