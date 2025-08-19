import Matter from 'matter-js';

export function initializePhysicsDescon(note) {
  const box = Matter.Bodies.rectangle(
    note.position.x,
    note.position.y,
    120,
    120
  );
  Matter.Body.setStatic(box, true);
  note.boxBody = box;

  return note;
}


export function initializePhysicsWindows(note) {
  const box = Matter.Bodies.rectangle(
    note.position.x,
    note.position.y,
    120,
    120
  );
  Matter.Body.setStatic(box, true);
  note.boxBody = box;
//   note.content = `boxInitialized: ${box}, ${note.position.x}, ${note.position.y}`;
  return note;
}

