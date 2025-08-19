import React, { useEffect, useRef, useState } from 'react';
import { DndContext } from '@dnd-kit/core';
import Matter from 'matter-js';
import { Button } from 'retro-react';

import desconInitialData from '../data/desconData';
import { PhysicsObject } from '../components/PhysicsObject';
import { Draggable } from '../components/Draggable';
import { Droppable } from '../components/Droppable';
import { initializePhysicsDescon } from '../utils/physicsHelpers';

export const Descon = () => {
  const engineRef = useRef(null)
  const [descon, setDescon] = useState([...desconInitialData]);
  const [isFrozen, setIsFrozen] = useState(true);

  const handleDragEnd = (ev) => {
    const note = descon.find(x => x.id === ev.active.id);
    note.isDragged = false;

    Matter.Body.setPosition(note.boxBody, {
      x: ev.delta.x + note.boxBody.position.x,
      y: ev.delta.y + note.boxBody.position.y
    });
    Matter.Body.setStatic(note.boxBody, isFrozen);

    // note.content = `${note.boxBody.position.x} ${note.boxBody.position.y}`;
    setDescon(descon.map(x => (x.id === note.id ? note : x)));
  };

  const handleDragStart = (ev) => {
    const note = descon.find(x => x.id === ev.active.id);
    note.isDragged = true;

    Matter.Body.setStatic(note.boxBody, true);
    Matter.Body.setAngle(note.boxBody, 0);

    // note.content = `${note.boxBody.position.x} ${note.boxBody.position.y}`;
    setDescon(descon.map(x => (x.id === note.id ? note : x)));
  };

  const freezePhysics = () => {
    const newFrozen = !isFrozen;
    setIsFrozen(newFrozen);

    setDescon(descon.map(x => {
      Matter.Body.setStatic(x.boxBody, newFrozen);
      // x.content = `${newFrozen}`;
      return x;
    }));
  };

  function makeDesconHTML(desconLogo, desconLabel){
    return (
      <div>
        <img src={desconLogo} className="Descon-logo" alt="logo"/>
        <div className="Descon-label">
            {desconLabel}
        </div>
      </div>
    )
  }

  // this will only run once! use it to initialize all my stuff! 
  // i'll also probaly use this to messily add all my OnDoubleClick stuff until 
  // i find a better way of doing it lol
  useEffect(() => {
    const engine = Matter.Engine.create();

    // const render = Matter.Render.create({
    //   element: document.body,
    //   engine: engine,
    // });


    const updatedDescon = descon.map(note => {
      const updatedNote = initializePhysicsDescon(note);
      Matter.Composite.add(engine.world, updatedNote.boxBody);
      return updatedNote;
    });

    setDescon(updatedDescon);

    const ground = Matter.Bodies.rectangle(400, 600, 810, 60, { isStatic: true });
    Matter.Composite.add(engine.world, [ground]);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);
    // Matter.Render.run(render);

    return () => {
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      // render.canvas.remove();
      // Matter.Render.stop(render);
    };
  }, []);

  return (
    <div>
      <Button onClick={freezePhysics}>Click me</Button>
      <DndContext onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
        <Droppable>
          {descon.map(note => (
            <PhysicsObject key={note.id} body={note.boxBody}>
              <Draggable
                id={note.id}
                content={makeDesconHTML(note.image, note.content)}
                styles={{
                  position: "absolute",
                  left: "-60px",
                  top: "-40px",
                }}
              />
            </PhysicsObject>
          ))}
        </Droppable>
      </DndContext>
    </div>
  );
};