import {React, useState} from 'react';
// import man from './man-inator.png';

import { useDraggable } from "@dnd-kit/core";

const CustomStyle = {
  display: "flex",
  flexDirection: 'column' 
};

export function Draggable({ id, content, styles, itDoubleClicked=() =>{} }) {
    // get the stuff from the draggable id (seperate from droppables)
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id
    });

    // store the 'style' HOLY SHIT HOMOGRAPHY ok so the transform is 
    // the change in location *as* its being dragged i think
    const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`
        }
    : {};

    function handleDoubleClick(e){
        e.target.style.backgroundColor = "red";
        // // setClicked(!clicked);
        // e.target.style.animation = "none";
        itDoubleClicked(e);
    }
        

    return (
    <div
        ref={setNodeRef}
        style={{ ...style, ...CustomStyle, ...styles }}
        {...listeners}
        {...attributes}
        onDoubleClick={handleDoubleClick}
    >
        {content}
    </div>
    );
}
