import logo from '../assets/logo.svg';
import man from '../assets/man-inator.png';
import crab from '../assets/crab-inator.png';
import crust from '../assets/crust-inator.gif';
import king from '../assets/king-inator.png';


/**
 * List of possible functions to do:
 *      - One for freezing physics (an icecube icon perhaps? (melts and refreezes))
 *      - One for opening authors tag and stuff, maybe also for credits idk
 *      - For any cool effects to trigger?
 */

const desconData = [
  {
    id: "1",
    content: "Study English",
    position: { x: 50+60, y: 70 },
    image: logo,
    isDragged: false,
    onActivateEvent: undefined,
  },
  {
    id: "2",
    content: "Study Spain",
    position: { x: 200+60, y: 70 },
    image: man,
    isDragged: false,
    onActivateEvent: undefined,
  },
  {
    id: "3",
    content: "Study Poop",
    position: { x: 350+60, y: 70 },
    image: crab,
    isDragged: false,
    onActivateEvent: undefined,
  },
  {
    id: "4",
    content: "Study Golf",
    position: { x: 500+60, y: 70 },
    image: crust,
    isDragged: false,
    onActivateEvent: undefined,
  },
];

export default desconData;